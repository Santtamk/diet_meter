# BhojanBalance – Coming Soon Landing Page

A fast, accessible, India-centric waitlist landing page for an affordable diet course. Built with Next.js, TypeScript, Tailwind CSS, and Framer Motion.

## 🌟 Features

- **✨ Modern Stack**: Next.js 16 (App Router), TypeScript, Tailwind CSS v4
- **🎨 India-Themed Design**: Turmeric, leaf green, indigo palette; food-themed SVG icons
- **♿ Accessibility**: WCAG AA compliant, semantic HTML, keyboard navigation
- **🔒 Security**: Zod validation, rate limiting, honeypot anti-bot
- **🚀 Performance**: Edge runtime, optimized images, minimal JS bundle
- **📱 Responsive**: Mobile-first design
- **🎭 Subtle Animations**: Framer Motion with reduced-motion support

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Generate SVG icons
npm run gen:icons

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## 📦 Scripts

- `npm run dev` - Development server
- `npm run build` - Production build
- `npm run gen:icons` - Generate SVG icons
- `npm test` - Run tests

## 🔧 Environment Variables

Create `.env.local`:

```env
WAITLIST_WEBHOOK_URL=https://your-webhook-service.com/endpoint
```

## 🖼️ Images

Generate hero image using prompts in `scripts/seed-images.md`

Place as `/public/hero-thali.jpg` (2400×1600)

## 🔒 Security

- ✅ Zod validation (client + server)
- ✅ Honeypot + timing anti-bot
- ✅ Rate limiting (1 req/IP/20s)
- ✅ Input sanitization

## 🚀 Deploy

Push to GitHub → Import to [Vercel](https://vercel.com/new)

---

**Built with ❤️ in India** 🇮🇳
