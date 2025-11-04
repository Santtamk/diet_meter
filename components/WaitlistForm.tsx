"use client";

/**
 * WaitlistForm Component
 * ============================================================
 * Secure, accessible form for collecting waitlist signups.
 * 
 * Security features:
 * - Client + server-side validation (Zod)
 * - Honeypot field (anti-bot)
 * - Artificial delay (1s minimum) to prevent rapid-fire submissions
 * - CSRF protection via Next.js (built-in for API routes)
 * 
 * Accessibility features:
 * - Explicit labels for all fields
 * - Helper text for clarity
 * - Visible focus indicators
 * - aria-live region for status messages
 * - Error messages linked to fields via aria-describedby
 * 
 * UX features:
 * - Loading state with spinner
 * - Success/error feedback
 * - Form reset after successful submission
 * - Keyboard navigation friendly
 * 
 * @module components/WaitlistForm
 */

import React, { useState, useRef, useEffect } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { WaitlistSchema, RoleEnum, type WaitlistInput } from "@/lib/validate";

/**
 * Form submission state enum
 */
type FormStatus = "idle" | "submitting" | "success" | "error";

/**
 * WaitlistForm Component
 * ============================================================
 * Main form component with full validation and UX polish.
 * 
 * Implementation notes:
 * - Uses controlled inputs for validation
 * - Prevents double-submission via state
 * - Respects user's motion preferences
 * - Provides clear feedback at each step
 */
export default function WaitlistForm() {
  // ============================================================
  // State Management
  // ============================================================

  /**
   * Form field values
   */
  const [formData, setFormData] = useState<WaitlistInput>({
    name: "",
    email: "",
    city: "",
    role: "Student", // Default to first option
    consent: true as true, // Type assertion for literal type
    company: "", // Honeypot - must stay empty
  });

  /**
   * Form submission status
   */
  const [status, setStatus] = useState<FormStatus>("idle");

  /**
   * Error message (if submission fails)
   */
  const [errorMessage, setErrorMessage] = useState<string>("");

  /**
   * Field-specific validation errors
   * Maps field name to error message
   */
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  /**
   * Timestamp when form was rendered (for anti-bot delay)
   * Bots typically submit forms instantly; humans take at least 1-2 seconds
   */
  const formMountTime = useRef<number>(Date.now());

  /**
   * Check if user prefers reduced motion (accessibility)
   */
  const prefersReducedMotion = useReducedMotion();

  // ============================================================
  // Event Handlers
  // ============================================================

  /**
   * Handle input changes
   * Updates form data state and clears field-specific errors
   */
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value, type } = e.target;

    // Handle checkbox separately (consent field)
    const newValue =
      type === "checkbox" ? (e.target as HTMLInputElement).checked : value;

    setFormData((prev) => ({
      ...prev,
      [name]: newValue,
    }));

    // Clear error for this field when user starts typing
    setFieldErrors((prev) => {
      const updated = { ...prev };
      delete updated[name];
      return updated;
    });
  };

  /**
   * Validate form data on client side (pre-submit)
   * Provides instant feedback before network request
   * 
   * @returns true if valid, false otherwise
   */
  const validateForm = (): boolean => {
    const result = WaitlistSchema.safeParse(formData);

    if (!result.success) {
      // Convert Zod errors to field-specific error map
      const errors: Record<string, string> = {};
      result.error.errors.forEach((err) => {
        const fieldName = err.path[0] as string;
        errors[fieldName] = err.message;
      });
      setFieldErrors(errors);
      return false;
    }

    setFieldErrors({});
    return true;
  };

  /**
   * Handle form submission
   * ============================================================
   * Flow:
   * 1. Prevent default form behavior
   * 2. Validate on client side
   * 3. Check artificial delay (anti-bot)
   * 4. Submit to API
   * 5. Handle response
   */
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Prevent double-submission
    if (status === "submitting") return;

    // Client-side validation
    if (!validateForm()) {
      setStatus("error");
      setErrorMessage("Please fix the errors above");
      return;
    }

    setStatus("submitting");
    setErrorMessage("");

    try {
      /**
       * Anti-bot timing check
       * ============================================================
       * Bots typically submit forms in <500ms.
       * Humans rarely fill a 5-field form in <1s.
       * If submission happens too fast, it's likely a bot.
       * 
       * We enforce a minimum 1-second delay from mount to submit.
       */
      const timeElapsed = Date.now() - formMountTime.current;
      const minimumDelay = 1000; // 1 second

      if (timeElapsed < minimumDelay) {
        // Wait for remaining time
        await new Promise((resolve) =>
          setTimeout(resolve, minimumDelay - timeElapsed)
        );
      }

      /**
       * Submit to API route
       * ============================================================
       * POST to /api/waitlist with JSON payload.
       * API route will:
       * - Re-validate on server (security)
       * - Check rate limits
       * - Forward to webhook if configured
       */
      const response = await fetch("/api/waitlist", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        // Server returned error
        throw new Error(data.error || "Submission failed. Please try again.");
      }

      /**
       * Success!
       * ============================================================
       * - Show success message
       * - Reset form
       * - Clear any errors
       */
      setStatus("success");
      setFormData({
        name: "",
        email: "",
        city: "",
        role: "Student",
        consent: true as true, // Type assertion for literal type
        company: "",
      });
      setFieldErrors({});

      // Auto-dismiss success message after 10 seconds
      setTimeout(() => {
        if (status === "success") setStatus("idle");
      }, 10000);
    } catch (error) {
      /**
       * Error handling
       * ============================================================
       * Could be:
       * - Network error
       * - Server error (500)
       * - Validation error (400)
       * - Rate limit error (429)
       */
      setStatus("error");
      setErrorMessage(
        error instanceof Error ? error.message : "Something went wrong. Please try again."
      );
    }
  };

  // ============================================================
  // Animation Variants (Framer Motion)
  // ============================================================

  /**
   * Subtle fade-in animation for the form card
   * Respects prefers-reduced-motion
   */
  const cardVariants = {
    hidden: { opacity: 0, y: prefersReducedMotion ? 0 : 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: prefersReducedMotion ? 0.01 : 0.6,
        ease: "easeOut",
      },
    },
  };

  // ============================================================
  // Render
  // ============================================================

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={cardVariants}
      className="w-full max-w-md"
    >
      <div className="rounded-2xl bg-white p-8 shadow-xl">
        {/* Form heading */}
        <h2 className="mb-6 text-2xl font-semibold text-[#1B2559]">
          Join the Waitlist
        </h2>

        {/* 
          Status message area (aria-live for screen readers)
          ============================================================
          - aria-live="polite": announces changes without interrupting
          - role="status": indicates this is a status message
        */}
        <div
          aria-live="polite"
          aria-atomic="true"
          role="status"
          className="mb-4 min-h-[1.5rem]"
        >
          {status === "success" && (
            <div className="rounded-lg bg-[#2E7D32] bg-opacity-10 p-3 text-sm text-[#2E7D32]">
              <strong>आप जुड़ गए!</strong> We'll email you when we open.
            </div>
          )}
          {status === "error" && errorMessage && (
            <div className="rounded-lg bg-red-50 p-3 text-sm text-red-700">
              {errorMessage}
            </div>
          )}
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} noValidate>
          {/* 
            Name field
            ============================================================
            - Required field
            - Linked to error via aria-describedby
            - Explicit label (no placeholder-only)
          */}
          <div className="mb-4">
            <label
              htmlFor="name"
              className="mb-1 block text-sm font-medium text-gray-700"
            >
              Full Name <span className="text-red-500" aria-label="required">*</span>
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              aria-required="true"
              aria-invalid={!!fieldErrors.name}
              aria-describedby={fieldErrors.name ? "name-error" : undefined}
              disabled={status === "submitting"}
              data-testid="waitlist-name"
              className={`
                w-full rounded-lg border px-4 py-2.5 text-gray-900
                focus:outline-none focus:ring-2 focus:ring-[#D4A017] focus:ring-offset-2
                disabled:bg-gray-100 disabled:cursor-not-allowed
                ${fieldErrors.name ? "border-red-500" : "border-gray-300"}
              `}
            />
            {fieldErrors.name && (
              <p id="name-error" className="mt-1 text-sm text-red-600">
                {fieldErrors.name}
              </p>
            )}
          </div>

          {/* 
            Email field
            ============================================================
          */}
          <div className="mb-4">
            <label
              htmlFor="email"
              className="mb-1 block text-sm font-medium text-gray-700"
            >
              Email <span className="text-red-500" aria-label="required">*</span>
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              aria-required="true"
              aria-invalid={!!fieldErrors.email}
              aria-describedby={fieldErrors.email ? "email-error" : undefined}
              disabled={status === "submitting"}
              data-testid="waitlist-email"
              className={`
                w-full rounded-lg border px-4 py-2.5 text-gray-900
                focus:outline-none focus:ring-2 focus:ring-[#D4A017] focus:ring-offset-2
                disabled:bg-gray-100 disabled:cursor-not-allowed
                ${fieldErrors.email ? "border-red-500" : "border-gray-300"}
              `}
            />
            {fieldErrors.email && (
              <p id="email-error" className="mt-1 text-sm text-red-600">
                {fieldErrors.email}
              </p>
            )}
          </div>

          {/* 
            City field (optional)
            ============================================================
          */}
          <div className="mb-4">
            <label
              htmlFor="city"
              className="mb-1 block text-sm font-medium text-gray-700"
            >
              City <span className="text-xs text-gray-500">(optional)</span>
            </label>
            <input
              type="text"
              id="city"
              name="city"
              value={formData.city}
              onChange={handleChange}
              disabled={status === "submitting"}
              data-testid="waitlist-city"
              className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#D4A017] focus:ring-offset-2 disabled:bg-gray-100 disabled:cursor-not-allowed"
            />
          </div>

          {/* 
            Role field (dropdown)
            ============================================================
          */}
          <div className="mb-4">
            <label
              htmlFor="role"
              className="mb-1 block text-sm font-medium text-gray-700"
            >
              I am a <span className="text-red-500" aria-label="required">*</span>
            </label>
            <select
              id="role"
              name="role"
              value={formData.role}
              onChange={handleChange}
              required
              aria-required="true"
              aria-invalid={!!fieldErrors.role}
              aria-describedby={fieldErrors.role ? "role-error" : undefined}
              disabled={status === "submitting"}
              data-testid="waitlist-role"
              className={`
                w-full rounded-lg border px-4 py-2.5 text-gray-900
                focus:outline-none focus:ring-2 focus:ring-[#D4A017] focus:ring-offset-2
                disabled:bg-gray-100 disabled:cursor-not-allowed
                ${fieldErrors.role ? "border-red-500" : "border-gray-300"}
              `}
            >
              {RoleEnum.map((role) => (
                <option key={role} value={role}>
                  {role}
                </option>
              ))}
            </select>
            {fieldErrors.role && (
              <p id="role-error" className="mt-1 text-sm text-red-600">
                {fieldErrors.role}
              </p>
            )}
          </div>

          {/* 
            Consent checkbox
            ============================================================
            Required for data protection compliance (GDPR, etc.)
          */}
          <div className="mb-6">
            <label className="flex items-start gap-2">
              <input
                type="checkbox"
                name="consent"
                checked={formData.consent}
                onChange={handleChange}
                required
                aria-required="true"
                aria-invalid={!!fieldErrors.consent}
                aria-describedby={fieldErrors.consent ? "consent-error" : undefined}
                disabled={status === "submitting"}
                data-testid="waitlist-consent"
                className="mt-0.5 h-4 w-4 rounded border-gray-300 text-[#D4A017] focus:ring-2 focus:ring-[#D4A017] focus:ring-offset-2 disabled:cursor-not-allowed"
              />
              <span className="text-sm text-gray-700">
                I agree to receive updates about the course{" "}
                <span className="text-red-500" aria-label="required">*</span>
              </span>
            </label>
            {fieldErrors.consent && (
              <p id="consent-error" className="mt-1 text-sm text-red-600">
                {fieldErrors.consent}
              </p>
            )}
          </div>

          {/* 
            Honeypot field (anti-bot)
            ============================================================
            Hidden from real users, but visible to bots.
            Real users never fill this; bots often do.
            Styled to look like a real field (tricks advanced bots).
          */}
          <div className="absolute left-[-9999px]" aria-hidden="true">
            <label htmlFor="company">
              Company (leave blank)
            </label>
            <input
              type="text"
              id="company"
              name="company"
              value={formData.company}
              onChange={handleChange}
              tabIndex={-1}
              autoComplete="off"
            />
          </div>

          {/* 
            Submit button
            ============================================================
          */}
                    {/* Submit Button */}
          <button
            type="submit"
            disabled={status === "submitting"}
            data-testid="waitlist-submit"
            className="w-full cursor-pointer rounded-2xl bg-[#D4A017] px-6 py-3 text-base font-semibold text-[#1B2559] shadow-md transition-all hover:bg-[#B8890F] hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-[#D4A017] focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {status === "submitting" ? (
              <span className="flex items-center justify-center gap-2">
                {/* Loading spinner */}
                <svg
                  className="h-5 w-5 animate-spin"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  />
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  />
                </svg>
                Submitting...
              </span>
            ) : (
              "Join the Waitlist"
            )}
          </button>

          {/* Helper text */}
          <p className="mt-3 text-center text-xs text-gray-500">
            No spam. Unsubscribe anytime.
          </p>
        </form>
      </div>
    </motion.div>
  );
}
