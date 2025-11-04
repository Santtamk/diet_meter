"use client";

import { useState } from "react";

/**
 * Subscribe component
 * - Email subscription section with nature-themed decorative elements
 * - Inspired by the "We Are Almost Ready to Launch!" design
 * - Client component to handle form state
 */
export default function Subscribe() {
  const [email, setEmail] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: Integrate with your email service (e.g., Mailchimp, ConvertKit)
    console.log("Email submitted:", email);
    alert("Thanks for subscribing! We'll be in touch soon.");
    setEmail("");
  };

  return (
    <section className="relative w-full overflow-hidden bg-gradient-to-br from-amber-50 via-sky-50 to-emerald-50 py-20">
      {/* Decorative sun rays - top left */}
      <div className="pointer-events-none absolute left-8 top-8 hidden sm:block">
        <svg width="120" height="120" viewBox="0 0 120 120" fill="none">
          <circle cx="20" cy="20" r="18" fill="#FCD34D" opacity="0.6" />
          <line x1="20" y1="20" x2="20" y2="80" stroke="#FCD34D" strokeWidth="3" opacity="0.5" />
          <line x1="20" y1="20" x2="60" y2="40" stroke="#FCD34D" strokeWidth="3" opacity="0.5" />
          <line x1="20" y1="20" x2="70" y2="20" stroke="#FCD34D" strokeWidth="3" opacity="0.5" />
          <line x1="20" y1="20" x2="60" y2="5" stroke="#FCD34D" strokeWidth="3" opacity="0.5" />
          <line x1="20" y1="20" x2="40" y2="60" stroke="#FCD34D" strokeWidth="3" opacity="0.5" />
        </svg>
      </div>

      {/* Main content card */}
      <div className="relative mx-auto max-w-4xl px-6">
        <div className="rounded-3xl bg-white/40 p-8 shadow-xl backdrop-blur-sm sm:p-12">
          {/* Logo placeholder - you can replace with your actual logo */}
          <div className="mb-6 flex items-center justify-center gap-2 text-zinc-700">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2L4 7v10l8 5 8-5V7l-8-5zm0 2.18L17.82 7 12 9.82 6.18 7 12 4.18zM6 8.82l5 2.87v5.49l-5-2.87V8.82zm7 8.36v-5.49l5-2.87v5.49l-5 2.87z"/>
            </svg>
            <span className="text-sm font-semibold uppercase tracking-wide">DietMeter Course</span>
          </div>

          {/* Heading */}
          <h2 className="mb-4 text-center text-4xl font-serif font-light tracking-wide text-zinc-800 sm:text-5xl">
            We Are Almost
            <br />
            <span className="font-normal">Ready to Launch!</span>
          </h2>

          {/* Subheading */}
          <p className="mx-auto mb-8 max-w-2xl text-center text-base text-zinc-600 sm:text-lg">
            Subscribe to be the first to know about all the events and get a discount on your first order!
          </p>

          {/* Email form */}
          <form onSubmit={handleSubmit} className="mx-auto flex max-w-lg flex-col gap-3 sm:flex-row sm:items-center">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Please enter your email address"
              required
              className="flex-1 rounded-full border border-zinc-300 bg-white px-6 py-3 text-sm text-zinc-700 placeholder-zinc-400 shadow-sm focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
            />
            <button
              type="submit"
              className="rounded-full bg-amber-400 px-8 py-3 text-sm font-semibold text-zinc-800 shadow-md transition-all hover:bg-amber-500 hover:shadow-lg"
            >
              Subscribe
            </button>
          </form>

          {/* Decorative nature elements - bottom */}
          <div className="pointer-events-none relative mt-12 flex items-end justify-between">
            {/* Trees left */}
            <div className="flex items-end gap-1 opacity-60">
              <svg width="40" height="60" viewBox="0 0 40 60" fill="#5B7553">
                <polygon points="20,10 10,30 15,30 5,45 15,45 10,60 20,60 20,45 30,45 30,30 35,30 25,10" />
              </svg>
              <svg width="30" height="50" viewBox="0 0 30 50" fill="#5B7553">
                <polygon points="15,5 8,20 12,20 5,35 12,35 8,50 15,50 15,35 22,35 22,20 25,20 18,5" />
              </svg>
            </div>

            {/* Water with birds - center (simplified) */}
            <div className="hidden items-end gap-4 sm:flex">
              <svg width="60" height="40" viewBox="0 0 60 40" fill="#94A3B8">
                <ellipse cx="30" cy="35" rx="25" ry="5" />
                <path d="M 15 30 Q 12 25 15 22 Q 18 25 15 30" fill="#CBD5E1" />
                <path d="M 45 30 Q 42 25 45 22 Q 48 25 45 30" fill="#CBD5E1" />
              </svg>
            </div>

            {/* Trees right */}
            <div className="flex items-end gap-1 opacity-60">
              <svg width="35" height="55" viewBox="0 0 35 55" fill="#5B7553">
                <polygon points="17,8 9,25 13,25 6,40 13,40 9,55 17,55 17,40 25,40 25,25 29,25 22,8" />
              </svg>
              <svg width="45" height="65" viewBox="0 0 45 65" fill="#5B7553">
                <polygon points="22,12 12,32 17,32 8,50 17,50 12,65 22,65 22,50 32,50 32,32 37,32 27,12" />
              </svg>
            </div>
          </div>

          {/* Decorative leaves - bottom accent */}
          <div className="pointer-events-none absolute -bottom-4 left-0 right-0 flex justify-between px-4">
            <svg width="100" height="40" viewBox="0 0 100 40" fill="#FCD34D" opacity="0.8">
              <path d="M 10 30 Q 5 20 10 10 Q 20 15 25 10 Q 30 20 25 30 Q 20 25 10 30" />
            </svg>
            <svg width="100" height="40" viewBox="0 0 100 40" fill="#FCD34D" opacity="0.8">
              <path d="M 90 30 Q 85 20 90 10 Q 80 15 75 10 Q 70 20 75 30 Q 80 25 90 30" />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
