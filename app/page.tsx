/**
 * Home Page
 * ============================================================
 * Coming Soon landing page for BhojanBalance diet course.
 * 
 * Sections:
 * 1. Header (nav + badge)
 * 2. Hero (full-bleed image + heading + CTA)
 * 3. Feature strip (icons + benefits)
 * 4. Waitlist form
 * 5. Footer (links + copyright)
 * 
 * Performance:
 * - Server-rendered (except WaitlistForm which needs client state)
 * - Optimized images via next/image
 * - Minimal JavaScript bundle
 * 
 * Accessibility:
 * - Semantic HTML landmarks
 * - Skip links for keyboard nav
 * - ARIA labels where needed
 * - WCAG AA contrast compliance
 * 
 * @module app/page
 */

"use client";

import React from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import Badge from "@/components/Badge";
import FeatureStrip from "@/components/FeatureStrip";
import WaitlistForm from "@/components/WaitlistForm";

/**
 * Home Page Component
 * ============================================================
 * Main landing page composition.
 * 
 * TODO before deployment:
 * 1. Replace /public/hero-thali.jpg with actual hero image
 *    (Use prompts from scripts/seed-images.md)
 * 2. Update social media links in footer
 * 3. Add actual Privacy Policy and Terms pages
 * 4. Configure WAITLIST_WEBHOOK_URL in ENV
 */
export default function Home() {
  /**
   * Check if user prefers reduced motion
   * Affects animations throughout the page
   */
  const prefersReducedMotion = useReducedMotion();

  /**
   * Animation variants for hero content
   * Subtle fade + slide up effect
   */
  const heroContentVariants = {
    hidden: { opacity: 0, y: prefersReducedMotion ? 0 : 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: prefersReducedMotion ? 0.01 : 0.8,
        ease: "easeOut",
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: prefersReducedMotion ? 0 : 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: prefersReducedMotion ? 0.01 : 0.6,
      },
    },
  };

  /**
   * Scroll to waitlist form (smooth scroll)
   * Triggered by hero CTA button
   */
  const scrollToWaitlist = () => {
    const waitlistSection = document.getElementById("waitlist");
    if (waitlistSection) {
      waitlistSection.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="min-h-screen bg-[#FFF7E9]">
      {/* 
        Skip link for keyboard navigation (accessibility)
        ============================================================
        Hidden visually but available to screen readers.
        Allows users to skip directly to main content.
      */}
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:text-[#1B2559] focus:shadow-lg"
      >
        Skip to main content
      </a>

      {/* 
        Header
        ============================================================
        Simple header with logo/brand and "Made in India" badge.
      */}
      <header className="relative z-10 bg-transparent">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          {/* Logo / Brand */}
          <div className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-[#D4A017] to-[#2E7D32]">
              <span className="text-lg font-bold text-white">BN</span>
            </div>
            <span className="text-xl font-bold text-[#1B2559]">
              BrandName
            </span>
          </div>

          {/* Badge */}
          <Badge variant="neutral" ariaLabel="Website origin">
            Made in Mirik
          </Badge>
        </div>
      </header>

      {/* 
        Main Content
        ============================================================
      */}
      <main id="main">
        {/* 
          Hero Section
          ============================================================
          Full-bleed background image with overlay and centered content.
          
          Image requirements:
          - Filename: /public/hero-thali.jpg
          - Dimensions: 2400×1600 (3:2 ratio)
          - Subject: Indian thali with millet roti, dal, sabzi, etc.
          - See scripts/seed-images.md for detailed prompt
          
          If image doesn't exist, Next.js will show error.
          TODO: Replace with actual image before deployment.
        */}
        <section className="relative h-[600px] w-full overflow-hidden bg-[#1B2559]">
          {/* Background Image */}
          <div className="absolute inset-0">
            {/* 
              TODO: Replace with actual hero image
              Current placeholder will error - that's intentional to remind you.
              Generate image using prompt from scripts/seed-images.md
            */}
            <div className="h-full w-full bg-gradient-to-br from-[#2E7D32] via-[#D4A017] to-[#1B2559] opacity-30" />
            {/* 
            Uncomment when you have the actual image:
            <Image
              src="/hero-thali.jpg"
              alt="Traditional Indian thali with millet roti, dal, and seasonal vegetables"
              fill
              priority
              className="object-cover"
              sizes="100vw"
            />
            */}
          </div>

          {/* Overlay gradient (improves text readability) */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 to-black/20" />

          {/* Hero Content */}
          <div className="relative z-10 flex h-full items-center">
            <div className="mx-auto max-w-4xl px-6 text-center">
              <motion.div
                initial="hidden"
                animate="visible"
                variants={heroContentVariants}
              >
                {/* Coming Soon Badge */}
                <motion.div variants={itemVariants} className="mb-6">
                  <Badge variant="primary">Coming Soon</Badge>
                </motion.div>

                {/* Main Heading */}
                <motion.h1
                  variants={itemVariants}
                  className="mb-4 text-4xl font-bold leading-tight !text-white sm:text-5xl lg:text-6xl"
                >
                  A Practical Diet Course
                  <br />
                  for Every Walk of Life
                </motion.h1>

                {/* English Subheading */}
                <motion.p
                  variants={itemVariants}
                  className="mb-3 text-xl text-white/90 sm:text-2xl"
                >
                  Rooted in Indian foods, local wisdom, and everyday budgets.
                </motion.p>

                {/* Hindi Subheading (Noto Serif Devanagari font) */}
                <motion.p
                  variants={itemVariants}
                  className="mb-8 font-serif text-lg text-white/80 sm:text-xl"
                  lang="hi"
                >
                  स्थानीय समझ के साथ, भारतीय भोजन पर आधारित।
                </motion.p>

                {/* CTA Button */}
                <motion.div variants={itemVariants}>
                  <button
                    onClick={scrollToWaitlist}
                    className="cursor-pointer rounded-2xl bg-[#D4A017] px-8 py-4 text-lg font-semibold text-[#1B2559] shadow-xl transition-all hover:bg-[#B8890F] hover:shadow-2xl focus:outline-none focus:ring-2 focus:ring-[#D4A017] focus:ring-offset-2 focus:ring-offset-[#1B2559]"
                  >
                    Join the Waitlist
                  </button>
                </motion.div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* 
          Feature Strip
          ============================================================
          Displays 4 key benefits with icons.
          Icons are generated by scripts/generate-svgs.ts
        */}
        <FeatureStrip />

        {/* 
          Waitlist Section
          ============================================================
          Centered form with shadow card.
        */}
        <section
          id="waitlist"
          className="w-full bg-[#FFF7E9] py-16 sm:py-24"
          aria-labelledby="waitlist-heading"
        >
          <div className="mx-auto max-w-6xl px-6">
            {/* Section heading (visually hidden, available to screen readers) */}
            <h2 id="waitlist-heading" className="sr-only">
              Join Our Waitlist
            </h2>

            {/* Centered form */}
            <div className="flex justify-center">
              <WaitlistForm />
            </div>
          </div>
        </section>
      </main>

      {/* 
        Footer
        ============================================================
        Simple footer with links and copyright.
      */}
      <footer className="border-t border-gray-200 bg-white py-8">
        <div className="mx-auto max-w-6xl px-6">
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            {/* Copyright */}
            <div className="text-sm text-gray-600">
              © {new Date().getFullYear()} BrandName. All rights reserved.
            </div>

            {/* Links */}
            <div className="flex gap-6 text-sm">
              <a
                href="#"
                className="cursor-pointer text-gray-600 hover:text-[#D4A017] focus:outline-none focus:ring-2 focus:ring-[#D4A017] focus:ring-offset-2"
              >
                Privacy Policy
              </a>
              <a
                href="#"
                className="cursor-pointer text-gray-600 hover:text-[#D4A017] focus:outline-none focus:ring-2 focus:ring-[#D4A017] focus:ring-offset-2"
              >
                Terms of Service
              </a>
              {/* Social placeholders - update with actual links */}
              <a
                href="https://twitter.com/bhojanbalance"
                target="_blank"
                rel="noopener noreferrer"
                className="cursor-pointer text-gray-600 hover:text-[#D4A017] focus:outline-none focus:ring-2 focus:ring-[#D4A017] focus:ring-offset-2"
                aria-label="Follow us on Twitter"
              >
                Twitter
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
