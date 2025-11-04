import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import { Noto_Serif_Devanagari } from "next/font/google";
import "../styles/globals.css";

/**
 * Font Configuration
 * ============================================================
 * Manrope: Modern, geometric sans-serif for UI elements (buttons, body text)
 * Noto Serif Devanagari: For the Hindi subheading to ensure proper Devanagari rendering
 * 
 * Both fonts are loaded with 'swap' display to prevent FOIT (Flash of Invisible Text).
 * We use CSS variables to inject these into the global stylesheet.
 */
const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const notoSerifDevanagari = Noto_Serif_Devanagari({
  variable: "--font-noto-serif-devanagari",
  subsets: ["devanagari"],
  display: "swap",
  weight: ["400", "600"],
});

/**
 * SEO Metadata
 * ============================================================
 * Comprehensive metadata for search engines, social media, and accessibility.
 * 
 * Open Graph: Facebook, LinkedIn previews
 * Twitter Card: Twitter/X previews
 * Canonical URL: Prevents duplicate content issues
 */
export const metadata: Metadata = {
  // Basic metadata
  title: "BhojanBalance – Practical Diet Course for Every Walk of Life | Coming Soon",
  description:
    "A practical, affordable diet course rooted in Indian foods, local wisdom, and everyday budgets. Millet-forward plans, regional swaps, and low-cost habits. Join the waitlist today.",
  
  // Keywords for SEO (though less important in modern SEO)
  keywords: [
    "Indian diet course",
    "affordable nutrition",
    "millet diet",
    "regional Indian food",
    "diet plan India",
    "vegetarian diet",
    "seasonal eating",
    "budget-friendly nutrition",
  ],
  
  // Author and creator
  authors: [{ name: "BhojanBalance Team" }],
  creator: "BhojanBalance",
  publisher: "BhojanBalance",
  
  // Canonical URL (update with your production domain)
  alternates: {
    canonical: "https://bhojanbalance.com",
  },
  
  // Open Graph metadata for social sharing
  openGraph: {
    type: "website",
    locale: "en_IN", // Indian English
    url: "https://bhojanbalance.com",
    siteName: "BhojanBalance",
    title: "BhojanBalance – Practical Diet Course | Coming Soon",
    description:
      "Join the waitlist for an affordable diet course rooted in Indian foods, local wisdom, and everyday budgets.",
    images: [
      {
        url: "/og-image.jpg", // TODO: Create OG image (1200×630)
        width: 1200,
        height: 630,
        alt: "BhojanBalance – Practical Diet Course for India",
      },
    ],
  },
  
  // Twitter Card metadata
  twitter: {
    card: "summary_large_image",
    title: "BhojanBalance – Practical Diet Course | Coming Soon",
    description:
      "Affordable diet course rooted in Indian foods and local wisdom. Join the waitlist.",
    images: ["/og-image.jpg"], // Same as OG image
    creator: "@bhojanbalance", // TODO: Update with actual Twitter handle
  },
  
  // Robots directives
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

/**
 * Viewport Configuration
 * ============================================================
 * Separate export for viewport metadata (Next.js 14+ requirement).
 * Allows zooming for accessibility.
 */
export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5, // Allow zoom for accessibility
};

/**
 * Root Layout Component
 * ============================================================
 * Wraps all pages with consistent HTML structure, fonts, and metadata.
 * 
 * JSON-LD structured data is included for search engines to understand:
 * - What the site is (WebSite)
 * - Who runs it (Organization)
 * - Contact and social information
 * 
 * This helps with rich snippets in Google search results.
 */
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  /**
   * JSON-LD Structured Data
   * ============================================================
   * Machine-readable metadata for search engines.
   * Update URLs, contact info, and social handles for production.
   */
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": "https://bhojanbalance.com/#website",
        url: "https://bhojanbalance.com",
        name: "BhojanBalance",
        description:
          "Practical diet course rooted in Indian foods, local wisdom, and everyday budgets.",
        inLanguage: "en-IN",
      },
      {
        "@type": "Organization",
        "@id": "https://bhojanbalance.com/#organization",
        name: "BhojanBalance",
        url: "https://bhojanbalance.com",
        logo: {
          "@type": "ImageObject",
          url: "https://bhojanbalance.com/logo.png", // TODO: Add actual logo
        },
        description:
          "Affordable, India-centric diet and nutrition education focusing on traditional foods and sustainable eating habits.",
        address: {
          "@type": "PostalAddress",
          addressCountry: "IN",
        },
        // Social media links (update with actual handles)
        sameAs: [
          "https://twitter.com/bhojanbalance",
          "https://instagram.com/bhojanbalance",
          "https://facebook.com/bhojanbalance",
        ],
      },
    ],
  };

  return (
    <html lang="en" className="scroll-smooth">
      <head>
        {/* JSON-LD structured data injected into head */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body
        className={`${manrope.variable} ${notoSerifDevanagari.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
