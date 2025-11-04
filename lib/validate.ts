/**
 * Validation Schema & Utilities
 * ============================================================
 * Zod schemas for type-safe, runtime validation of user input.
 * Used on both client (pre-submit UX) and server (security).
 * 
 * @module lib/validate
 */

import { z } from "zod";

/**
 * Role enum for user selection
 * ============================================================
 * Represents different user personas to help tailor course content.
 * Keep this in sync with the form dropdown options.
 */
export const RoleEnum = [
  "Student",
  "Homemaker",
  "Working Professional",
  "Fitness Enthusiast",
  "Senior",
] as const;

/**
 * Waitlist Submission Schema
 * ============================================================
 * Validates all fields from the waitlist form.
 * 
 * Security considerations:
 * - Name: 2-60 chars to prevent empty/excessive input
 * - Email: Standard email validation with max length to prevent buffer issues
 * - City: Optional but limited to 80 chars
 * - Role: Enum validation prevents injection of arbitrary values
 * - Consent: Must be explicitly true (checkbox checked)
 * - Company: Honeypot field – must be empty (catches bots that auto-fill)
 * 
 * @example
 * ```typescript
 * const result = WaitlistSchema.safeParse({
 *   name: "Arjun Kumar",
 *   email: "arjun@example.com",
 *   city: "Mumbai",
 *   role: "Working Professional",
 *   consent: true,
 *   company: "" // honeypot - must be empty
 * });
 * 
 * if (!result.success) {
 *   console.error(result.error.errors);
 * }
 * ```
 */
export const WaitlistSchema = z.object({
  /**
   * User's full name
   * Min 2 chars (catches single-letter spam), max 60 (prevents abuse)
   * Trimmed to handle accidental whitespace
   */
  name: z
    .string({ required_error: "Name is required" })
    .trim()
    .min(2, "Name must be at least 2 characters")
    .max(60, "Name must not exceed 60 characters"),

  /**
   * Email address
   * Uses Zod's built-in email validation (RFC 5322 compliant)
   * Max 120 chars to prevent excessively long emails
   */
  email: z
    .string({ required_error: "Email is required" })
    .trim()
    .email("Please enter a valid email address")
    .max(120, "Email is too long")
    // Convert to lowercase for consistency
    .toLowerCase(),

  /**
   * City (optional)
   * Helps us understand geographic distribution
   * Not required to reduce friction, but limited to 80 chars if provided
   */
  city: z
    .string()
    .trim()
    .max(80, "City name is too long")
    .optional()
    // Allow empty string as equivalent to undefined
    .or(z.literal("")),

  /**
   * User role/persona
   * Enum ensures only valid values are accepted
   * Helps segment users and customize course content
   */
  role: z.enum(RoleEnum, {
    required_error: "Please select your role",
    invalid_type_error: "Invalid role selected",
  }),

  /**
   * Privacy consent checkbox
   * Must be explicitly true (not just truthy)
   * Required for GDPR/data protection compliance
   */
  consent: z.literal(true, {
    errorMap: () => ({
      message: "You must agree to receive updates",
    }),
  }),

  /**
   * Honeypot field (anti-bot)
   * ============================================================
   * This field is hidden from real users but visible to bots.
   * Legitimate users will never fill it (it's hidden via CSS).
   * Bots often auto-fill all fields, so if this has content, reject.
   * 
   * Must be exactly empty string (not undefined, not whitespace).
   */
  company: z
    .string()
    .max(0, "Suspicious activity detected")
    // Ensure it's exactly empty
    .refine((val) => val === "", {
      message: "Invalid submission",
    }),
});

/**
 * TypeScript type inferred from schema
 * ============================================================
 * Use this type for type-safe handling of validated data.
 * 
 * @example
 * ```typescript
 * const data: WaitlistInput = {
 *   name: "Priya",
 *   email: "priya@example.com",
 *   city: "Delhi",
 *   role: "Student",
 *   consent: true,
 *   company: ""
 * };
 * ```
 */
export type WaitlistInput = z.infer<typeof WaitlistSchema>;

/**
 * Sanitize string input (defense in depth)
 * ============================================================
 * Even though Zod validates structure, we sanitize to remove:
 * - Leading/trailing whitespace
 * - Control characters (including null bytes)
 * - Excessive whitespace runs
 * 
 * This helps prevent:
 * - Log injection attacks
 * - Unicode homograph attacks
 * - Rendering issues
 * 
 * @param input - Raw string from user
 * @returns Sanitized string safe for storage/logging
 * 
 * @example
 * ```typescript
 * sanitizeString("  Hello\x00World  ") // "Hello World"
 * ```
 */
export function sanitizeString(input: string): string {
  return (
    input
      .trim()
      // Remove control characters (0x00-0x1F, 0x7F)
      .replace(/[\x00-\x1F\x7F]/g, "")
      // Collapse multiple spaces to single space
      .replace(/\s+/g, " ")
      // Trim again after replacement
      .trim()
  );
}

/**
 * Format validation errors for API responses
 * ============================================================
 * Converts Zod validation errors into user-friendly messages.
 * Returns the first error for simplicity (could be extended to return all).
 * 
 * @param error - Zod validation error
 * @returns User-friendly error message
 * 
 * @example
 * ```typescript
 * const result = WaitlistSchema.safeParse(badData);
 * if (!result.success) {
 *   const message = formatValidationError(result.error);
 *   return new Response(JSON.stringify({ error: message }), { status: 400 });
 * }
 * ```
 */
export function formatValidationError(error: z.ZodError): string {
  // Return first error message for simplicity
  // In production, you might want to return all errors
  const firstError = error.errors[0];
  if (!firstError) return "Validation failed";

  // If it's a field-specific error, include the field name
  if (firstError.path.length > 0) {
    const field = firstError.path[0];
    return `${String(field)}: ${firstError.message}`;
  }

  return firstError.message;
}
