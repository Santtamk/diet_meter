/**
 * Waitlist API Route
 * ============================================================
 * POST endpoint for collecting waitlist signups.
 * Runs on Edge Runtime for global low-latency response.
 * 
 * Security layers:
 * 1. Input validation (Zod schema)
 * 2. Rate limiting (IP-based, in-memory)
 * 3. Honeypot field check
 * 4. Sanitization (defense in depth)
 * 
 * Flow:
 * 1. Parse JSON body
 * 2. Validate against schema
 * 3. Check rate limit
 * 4. Forward to webhook (if ENV configured) OR log to console
 * 5. Return success/error response
 * 
 * @module app/api/waitlist/route
 */

import { NextRequest, NextResponse } from "next/server";
import {
  WaitlistSchema,
  sanitizeString,
  formatValidationError,
  type WaitlistInput,
} from "@/lib/validate";

/**
 * Edge Runtime Configuration
 * ============================================================
 * Edge runtime provides:
 * - Global distribution (low latency worldwide)
 * - Fast cold starts
 * - Auto-scaling
 * 
 * Trade-offs:
 * - No Node.js APIs (fs, etc.)
 * - Limited compute time
 * - In-memory state is ephemeral (rate limit resets on redeploy)
 */
export const runtime = "edge";

/**
 * Rate Limit Configuration
 * ============================================================
 * Simple in-memory rate limiter to prevent spam.
 * 
 * Limitations:
 * - Resets on server restart/redeploy
 * - Not shared across edge locations
 * - Can be bypassed with VPN/proxy rotation
 * 
 * For production, consider:
 * - Redis-based rate limiting (Upstash)
 * - Cloudflare Rate Limiting
 * - Vercel Edge Config
 */
const RATE_LIMIT_WINDOW = 20000; // 20 seconds
const rateLimitMap = new Map<string, number>();

/**
 * Check if IP has exceeded rate limit
 * ============================================================
 * Allows 1 request per IP per 20 seconds.
 * 
 * @param ip - Client IP address
 * @returns true if rate limit exceeded, false otherwise
 */
function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const lastRequest = rateLimitMap.get(ip);

  if (lastRequest && now - lastRequest < RATE_LIMIT_WINDOW) {
    return true; // Too soon
  }

  // Update last request time
  rateLimitMap.set(ip, now);

  // Clean up old entries (prevent memory leak)
  // Run cleanup every 100 requests (probabilistic)
  if (Math.random() < 0.01) {
    cleanupRateLimitMap();
  }

  return false;
}

/**
 * Clean up expired rate limit entries
 * ============================================================
 * Prevents memory leak by removing stale entries.
 * In production, this would be handled by Redis TTL.
 */
function cleanupRateLimitMap(): void {
  const now = Date.now();
  const keysToDelete: string[] = [];

  rateLimitMap.forEach((timestamp, ip) => {
    if (now - timestamp > RATE_LIMIT_WINDOW) {
      keysToDelete.push(ip);
    }
  });

  keysToDelete.forEach((key) => rateLimitMap.delete(key));
}

/**
 * Get client IP address from request
 * ============================================================
 * Checks multiple headers in order of preference:
 * 1. X-Real-IP (Nginx)
 * 2. X-Forwarded-For (most proxies)
 * 3. CF-Connecting-IP (Cloudflare)
 * 4. Fallback to "unknown"
 * 
 * Note: These headers can be spoofed. For production, use:
 * - Vercel's built-in IP detection
 * - Cloudflare's CF-Connecting-IP (if behind Cloudflare)
 */
function getClientIP(request: NextRequest): string {
  const forwarded = request.headers.get("x-forwarded-for");
  const realIP = request.headers.get("x-real-ip");
  const cfIP = request.headers.get("cf-connecting-ip");

  if (cfIP) return cfIP;
  if (realIP) return realIP;
  if (forwarded) return forwarded.split(",")[0].trim();

  return "unknown";
}

/**
 * Forward submission to webhook
 * ============================================================
 * If WAITLIST_WEBHOOK_URL is set in ENV, POST the data there.
 * This allows integration with:
 * - Email marketing tools (Mailchimp, ConvertKit, Loops)
 * - CRM systems (HubSpot, Salesforce)
 * - Notification services (Slack, Discord)
 * - Custom backend
 * 
 * @param data - Validated waitlist data
 * @throws Error if webhook fails (non-2xx response)
 */
async function forwardToWebhook(data: WaitlistInput): Promise<void> {
  const webhookUrl = process.env.WAITLIST_WEBHOOK_URL;

  if (!webhookUrl) {
    // No webhook configured - log to console (for dev/testing)
    console.log("[Waitlist Signup]", JSON.stringify(data, null, 2));
    return;
  }

  try {
    const response = await fetch(webhookUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        // Optional: Add auth header if your webhook requires it
        // "Authorization": `Bearer ${process.env.WEBHOOK_SECRET}`,
      },
      body: JSON.stringify({
        // Include metadata for tracking
        timestamp: new Date().toISOString(),
        source: "website-waitlist",
        ...data,
      }),
    });

    if (!response.ok) {
      throw new Error(`Webhook failed: ${response.status} ${response.statusText}`);
    }
  } catch (error) {
    // Log error but don't fail the user's request
    // In production, you might want to queue for retry
    console.error("[Webhook Error]", error);
    throw error; // Re-throw to return 500 to client
  }
}

/**
 * POST /api/waitlist
 * ============================================================
 * Handle waitlist form submission.
 * 
 * Request body (JSON):
 * ```json
 * {
 *   "name": "Arjun Kumar",
 *   "email": "arjun@example.com",
 *   "city": "Mumbai",
 *   "role": "Working Professional",
 *   "consent": true,
 *   "company": "" // Honeypot - must be empty
 * }
 * ```
 * 
 * Success response (200):
 * ```json
 * {
 *   "success": true,
 *   "message": "Successfully joined waitlist"
 * }
 * ```
 * 
 * Error responses:
 * - 400: Validation error
 * - 429: Rate limit exceeded
 * - 500: Server error
 */
export async function POST(request: NextRequest) {
  try {
    /**
     * Step 1: Check rate limit
     * ============================================================
     * Prevents spam by limiting requests per IP.
     * Returns 429 Too Many Requests if exceeded.
     */
    const clientIP = getClientIP(request);

    if (isRateLimited(clientIP)) {
      return NextResponse.json(
        {
          success: false,
          error: "Too many requests. Please try again in a moment.",
          code: "RATE_LIMIT_EXCEEDED",
        },
        { status: 429 }
      );
    }

    /**
     * Step 2: Parse request body
     * ============================================================
     * Expects JSON. Catches parse errors.
     */
    let body: unknown;

    try {
      body = await request.json();
    } catch (error) {
      return NextResponse.json(
        {
          success: false,
          error: "Invalid JSON in request body",
          code: "INVALID_JSON",
        },
        { status: 400 }
      );
    }

    /**
     * Step 3: Validate with Zod schema
     * ============================================================
     * Validates:
     * - Field types
     * - Required fields
     * - Format (email, etc.)
     * - Length constraints
     * - Honeypot field (must be empty)
     */
    const validationResult = WaitlistSchema.safeParse(body);

    if (!validationResult.success) {
      const errorMessage = formatValidationError(validationResult.error);

      return NextResponse.json(
        {
          success: false,
          error: errorMessage,
          code: "VALIDATION_ERROR",
        },
        { status: 400 }
      );
    }

    const data = validationResult.data;

    /**
     * Step 4: Sanitize inputs (defense in depth)
     * ============================================================
     * Even though Zod validates, we sanitize to remove:
     * - Control characters
     * - Excessive whitespace
     * - Potential injection vectors
     * 
     * This is paranoid but good practice for user input.
     */
    const sanitizedData: WaitlistInput = {
      name: sanitizeString(data.name),
      email: data.email.toLowerCase().trim(), // Email is already validated
      city: data.city ? sanitizeString(data.city) : "",
      role: data.role, // Enum, already safe
      consent: data.consent, // Boolean, already safe
      company: data.company, // Should be empty (validated)
    };

    /**
     * Step 5: Forward to webhook or log
     * ============================================================
     * In production, this would send to:
     * - Email service
     * - Database
     * - CRM
     * - Notification service
     * 
     * For now, we use ENV-based webhook or console.log
     */
    try {
      await forwardToWebhook(sanitizedData);
    } catch (error) {
      // Webhook failed - return 500
      console.error("[Webhook Error]", error);

      return NextResponse.json(
        {
          success: false,
          error: "Failed to process signup. Please try again.",
          code: "WEBHOOK_ERROR",
        },
        { status: 500 }
      );
    }

    /**
     * Step 6: Return success
     * ============================================================
     */
    return NextResponse.json(
      {
        success: true,
        message: "Successfully joined waitlist",
      },
      { status: 200 }
    );
  } catch (error) {
    /**
     * Unexpected error handler
     * ============================================================
     * Catches any unhandled errors (should be rare).
     * Log for debugging but don't expose internals to client.
     */
    console.error("[Waitlist API Error]", error);

    return NextResponse.json(
      {
        success: false,
        error: "An unexpected error occurred. Please try again.",
        code: "INTERNAL_ERROR",
      },
      { status: 500 }
    );
  }
}

/**
 * OPTIONS handler for CORS preflight
 * ============================================================
 * If you need to accept requests from other domains, uncomment this.
 * For same-origin (website → API), this isn't needed.
 */
// export async function OPTIONS(request: NextRequest) {
//   return new NextResponse(null, {
//     status: 200,
//     headers: {
//       "Access-Control-Allow-Origin": "*", // Or specific domain
//       "Access-Control-Allow-Methods": "POST, OPTIONS",
//       "Access-Control-Allow-Headers": "Content-Type",
//     },
//   });
// }
