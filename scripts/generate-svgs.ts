/**
 * SVG Icon Generator
 * ============================================================
 * Generates minimalistic Indian food-themed SVG icons.
 * These icons are used in the FeatureStrip component.
 * 
 * Icons generated (all 24×24, stroke-based, currentColor):
 * 1. dal-bowl.svg - Bowl of dal (lentils)
 * 2. roti.svg - Round flatbread
 * 3. millet.svg - Grain/seed cluster
 * 4. tiffin.svg - Steel tiffin box
 * 5. curd.svg - Bowl of yogurt
 * 6. curry-leaf.svg - Curry leaf sprig
 * 
 * Run: npm run gen:icons
 * Output: /public/icons/*.svg
 * 
 * @module scripts/generate-svgs
 */

import * as fs from "fs";
import * as path from "path";

/**
 * SVG icon definitions
 * ============================================================
 * Each icon is a 24×24 viewBox SVG using:
 * - stroke="currentColor" (inherits text color)
 * - fill="none" (line-based design)
 * - stroke-linecap="round" & stroke-linejoin="round" (smooth corners)
 * - stroke-width="2" (consistent weight)
 */
const icons: Record<string, string> = {
  /**
   * Dal Bowl
   * ============================================================
   * Simple bowl with dal/lentils inside
   */
  "dal-bowl": `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
  <!-- Bowl -->
  <path d="M3 12 Q3 18 12 20 Q21 18 21 12" />
  <line x1="3" y1="12" x2="21" y2="12" />
  <!-- Dal lentils (dots) -->
  <circle cx="8" cy="14" r="0.5" fill="currentColor" />
  <circle cx="12" cy="15" r="0.5" fill="currentColor" />
  <circle cx="16" cy="14" r="0.5" fill="currentColor" />
  <circle cx="10" cy="16" r="0.5" fill="currentColor" />
  <circle cx="14" cy="16" r="0.5" fill="currentColor" />
</svg>`,

  /**
   * Roti (Flatbread)
   * ============================================================
   * Circular flatbread with texture marks
   */
  roti: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
  <!-- Circle -->
  <circle cx="12" cy="12" r="9" />
  <!-- Texture marks -->
  <path d="M8 10 Q10 12 8 14" />
  <path d="M16 10 Q14 12 16 14" />
  <path d="M10 8 Q12 10 14 8" />
  <path d="M10 16 Q12 14 14 16" />
</svg>`,

  /**
   * Millet Grain
   * ============================================================
   * Stylized grain/seed cluster on a stalk
   */
  millet: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
  <!-- Stalk -->
  <line x1="12" y1="20" x2="12" y2="8" />
  <!-- Grain cluster (stylized) -->
  <circle cx="12" cy="6" r="1.5" fill="currentColor" />
  <circle cx="10" cy="8" r="1.5" fill="currentColor" />
  <circle cx="14" cy="8" r="1.5" fill="currentColor" />
  <circle cx="10" cy="11" r="1.5" fill="currentColor" />
  <circle cx="14" cy="11" r="1.5" fill="currentColor" />
  <circle cx="12" cy="13" r="1.5" fill="currentColor" />
</svg>`,

  /**
   * Steel Tiffin Box
   * ============================================================
   * Stacked tiffin container (iconic Indian lunch box)
   */
  tiffin: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
  <!-- Handle -->
  <path d="M8 4 Q12 2 16 4" />
  <!-- Top tier -->
  <rect x="6" y="6" width="12" height="4" rx="1" />
  <!-- Middle tier -->
  <rect x="6" y="11" width="12" height="4" rx="1" />
  <!-- Bottom tier -->
  <rect x="6" y="16" width="12" height="4" rx="1" />
</svg>`,

  /**
   * Curd/Yogurt Bowl
   * ============================================================
   * Bowl with smooth curved surface (representing curd/dahi)
   */
  curd: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
  <!-- Bowl -->
  <path d="M4 10 Q4 16 12 18 Q20 16 20 10" />
  <line x1="4" y1="10" x2="20" y2="10" />
  <!-- Curd surface (smooth curve) -->
  <path d="M6 10 Q12 8 18 10" stroke-width="1" />
</svg>`,

  /**
   * Curry Leaf
   * ============================================================
   * Stylized curry leaf sprig (common Indian herb)
   */
  "curry-leaf": `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
  <!-- Stem -->
  <path d="M12 20 Q12 15 12 10" />
  <!-- Leaves -->
  <path d="M12 10 Q8 8 6 10" />
  <path d="M12 12 Q8 10 7 12" />
  <path d="M12 14 Q8 12 8 14" />
  <path d="M12 10 Q16 8 18 10" />
  <path d="M12 12 Q16 10 17 12" />
  <path d="M12 14 Q16 12 16 14" />
</svg>`,
};

/**
 * Main execution
 * ============================================================
 * Creates /public/icons/ directory and writes all SVG files.
 */
function generateIcons() {
  // Determine output directory
  const publicDir = path.join(process.cwd(), "public");
  const iconsDir = path.join(publicDir, "icons");

  // Create directories if they don't exist
  if (!fs.existsSync(publicDir)) {
    fs.mkdirSync(publicDir, { recursive: true });
  }

  if (!fs.existsSync(iconsDir)) {
    fs.mkdirSync(iconsDir, { recursive: true });
  }

  // Write each icon
  let count = 0;
  Object.entries(icons).forEach(([name, svg]) => {
    const filename = `${name}.svg`;
    const filepath = path.join(iconsDir, filename);

    // Format SVG with proper indentation (optional, for readability)
    const formattedSvg = svg.trim();

    fs.writeFileSync(filepath, formattedSvg, "utf-8");
    count++;
    console.log(`✓ Generated ${filename}`);
  });

  console.log(`\n✨ Successfully generated ${count} SVG icons in /public/icons/`);
}

/**
 * Run the script
 */
try {
  generateIcons();
} catch (error) {
  console.error("❌ Error generating icons:", error);
  process.exit(1);
}
