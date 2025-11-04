# Image Generation Prompts for BhojanBalance

This document contains detailed AI image generation prompts for the BhojanBalance landing page. Use these with MidJourney, DALL-E 3, Stable Diffusion, or other AI image generators.

---

## 1. Hero Image: Indian Thali (Primary)

**Filename**: `hero-thali.jpg`  
**Dimensions**: 2400×1600 (3:2 ratio, landscape)  
**Usage**: Main hero section background

### Prompt

```
Top-down view of a traditional Indian thali meal on a banana leaf or steel plate. Composition includes: one millet roti (slightly charred, golden-brown), small steel katori with dal tadka (yellow lentils with tadka garnish), seasonal sabzi (mixed vegetables in light curry), fresh kachumber salad (diced cucumber, tomato, onion), a wedge of lime, and a small bowl of white curd/yogurt. Natural afternoon sunlight from window, soft shadows, warm color temperature (3500K). Minimal food styling - authentic, homely presentation, not restaurant-quality. Subtle film grain texture. Shot on 50mm lens, f/2.8, shallow depth of field on dal. Neutral wooden or light gray table surface. Leave 40% negative space at top for text overlay. Photorealistic, 8K resolution, high dynamic range.
```

### Technical Notes
- **Color balance**: Warm tones (turmeric yellow, earthy browns)
- **Text overlay area**: Top 40% should be darker or neutral for white text readability
- **Focus point**: Dal katori (center-left)
- **Avoid**: Overly polished styling, Western food items, processed foods

---

## 2. Section Background Pattern: Curry Leaf Watercolor

**Filename**: `curry-leaf-pattern.png`  
**Dimensions**: 1024×1024 (seamless tile)  
**Usage**: Subtle background pattern for sections

### Prompt

```
Seamless tileable pattern of watercolor curry leaves scattered on cream background (#FFF7E9). Leaves in various shades of green (#2E7D32, #4CAF50, #81C784) with soft edges and transparency (30-50% opacity). Organic, hand-painted aesthetic. Leaves at different angles, randomly distributed with 60% negative space. Low contrast to background (suitable for text overlay). No stems, no hard edges. Watercolor bleeding effect, subtle texture. Artisan style, minimal, calming. 300 DPI, seamless edges for tiling.
```

### Technical Notes
- **Opacity**: Must be low enough to not interfere with text (max 50%)
- **Seamless**: Edges must tile perfectly (use edge feathering)
- **Color**: Match brand palette (leaf green #2E7D32)
- **Usage**: Apply as `background-image: url('/curry-leaf-pattern.png')` with `background-repeat: repeat`

---

## 3. Alternate Hero: Inclusive Family Spread

**Filename**: `hero-family-spread.jpg`  
**Dimensions**: 2400×1600 (3:2 ratio, landscape)  
**Usage**: Optional hero variant for social media or landing page A/B test

### Prompt

```
Wide-angle overhead shot of a family-style Indian meal spread on a wooden table. Multiple steel katoris and bowls containing: fish curry (in one katori), paneer tikka (in another katori), dal makhani, jeera rice, whole wheat rotis on a plate, mixed vegetable sabzi, raita, and fresh salad. Inclusive representation of both vegetarian and non-vegetarian options, clearly separated but harmoniously arranged. Hands reaching for food (diverse skin tones, suggesting family gathering). Natural daylight, warm inviting atmosphere. Homely, authentic setting (not restaurant). Cotton table runner with traditional Indian print. Some empty space on right side for text overlay. Photorealistic, 8K, natural colors, slight vignette on edges.
```

### Technical Notes
- **Inclusivity**: Show both veg and non-veg to reflect course philosophy
- **Atmosphere**: Warm, familial, approachable (not formal or commercial)
- **Composition**: Negative space on right 30% for text
- **Cultural authenticity**: Steel utensils, traditional textiles, Indian table setting

---

## Image Optimization Checklist

Before using generated images:

- [ ] **Compress**: Use TinyPNG or ImageOptim to reduce file size (target <300KB for hero)
- [ ] **Format**: Convert to WebP for Next.js (next/image handles this automatically)
- [ ] **Naming**: Use exact filenames specified above
- [ ] **Alt text**: Write descriptive alt text for accessibility (see page.tsx comments)
- [ ] **Dimensions**: Verify exact pixel dimensions match specifications
- [ ] **Test overlay**: Ensure text is readable on images (test with white and dark overlays)

---

## Additional Image Needs (Future)

### Open Graph / Social Share Image
- **Filename**: `og-image.jpg`
- **Dimensions**: 1200×630
- **Content**: Logo + tagline + key visual (thali or millet grains)

### Favicon / App Icons
- **Filename**: `favicon.svg` or `icon.png`
- **Dimensions**: 512×512 (square)
- **Content**: BB monogram or simplified tiffin icon

---

## Tools & Resources

### Recommended AI Image Generators
- **MidJourney**: Best for photorealistic food photography (use `--style raw` for realism)
- **DALL-E 3**: Good for precise composition control
- **Stable Diffusion**: Free, use with ControlNet for exact layouts

### Post-Processing
- **Remove.bg**: Remove backgrounds if needed
- **Photopea**: Free Photoshop alternative for adjustments
- **TinyPNG**: Lossless compression
- **Squoosh**: Google's image optimizer

### Testing
- Test images on multiple devices and screen sizes
- Check contrast ratios for text overlay (use WebAIM contrast checker)
- Validate lazy loading and responsive sizes in Chrome DevTools

---

## Usage in Code

After generating and placing images in `/public/`:

```tsx
// In page.tsx (Hero section)
<Image
  src="/hero-thali.jpg"
  alt="Traditional Indian thali with millet roti, dal, and seasonal vegetables"
  fill
  priority
  className="object-cover"
  sizes="100vw"
/>

// Background pattern (in CSS or Tailwind)
<div className="bg-[url('/curry-leaf-pattern.png')] bg-repeat opacity-30">
  {/* Content */}
</div>
```

---

**Last Updated**: November 2025  
**Version**: 1.0
