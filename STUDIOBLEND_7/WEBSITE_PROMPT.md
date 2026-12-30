# STUDIOBLEND 7 — 3D Digital Marketing Website Master Prompt

## 1. Brand Positioning & Visual Direction
- **Brand Name:** STUDIOBLEND 7 (3D Digital Marketing, Growth, SEO & Motion Graphics Studio)
- **Design Aesthetic:** Ultra-modern dark editorial + spatial 3D tech aesthetic (Awwwards / FWA level).
- **Color Palette:**
  - Background: Obsidian `#06070B` & Deep Graphite `#0E111A`
  - Primary Accent: Electric Violet `#7C3AED` → Cyan `#06B6D4` gradient
  - Secondary Highlight: Subtle Acid Lime `#C6FF3D` (for live metrics, growth arrows & active pills)
  - Glass Surfaces: `rgba(255, 255, 255, 0.04)` with `backdrop-filter: blur(18px)` and `1px solid rgba(255, 255, 255, 0.08)` borders
  - Typography: `Space Grotesk` (display headlines) + `Inter` (clean body) + `JetBrains Mono` (SEO data labels & metrics)
- **Visual Rules:** Subtle animated film-grain noise overlay, soft radial mesh-gradient aura lighting, spacious Bento Grid layouts, sharp contrast, crisp hierarchy, zero clutter.

## 2. Founder / Creative Director Photo Integration
- **Source Photo:** `public/images/founder.jpg` (copied from uploaded photo `media_1797780527699_f829bacf.jpg`).
- **Presentation & Framing:**
  - Preserve the exact person, face, beard, hair, expression, maroon-navy plaid shirt, and pose completely unaltered.
  - Use clean portrait cropping and dark vignette gradient masks (`linear-gradient` / `radial-gradient`) to blend out the background wall switchboards and room furniture seamlessly into the obsidian aesthetic.
  - Wrap the portrait inside an **interactive 3D perspective tilt glass frame** with subtle rim-lighting (`box-shadow` glow in violet/cyan), floating micro-badges (`SEO Strategist`, `3D & Motion Lead`, `AI Growth Architect`), and smooth parallax depth on mouse move.
  - Feature in both the **Hero Section** (floating visual focal card alongside the 3D scene) and **Founder / About Section** (editorial spotlight card with bio, credentials, E-E-A-T trust signals, and social links).
  - Use descriptive SEO-friendly `alt` text, `priority` loading for LCP, and responsive `next/image` sizing.

## 3. Tech Stack & Project Architecture
- **Framework:** Next.js (App Router) + TypeScript + Tailwind CSS
- **3D / WebGL:** Three.js + React Three Fiber + `@react-three/drei` (with graceful lightweight fallback for low-GPU / mobile devices)
- **Animations & Smooth Scroll:** Lenis smooth scrolling, GSAP + ScrollTrigger, Framer Motion, Lucide React
- **Performance:** Dynamic imports (`ssr: false`) for WebGL canvases, `prefers-reduced-motion` support, GPU-composited 60fps animations.

## 4. 3D Experience & Motion Graphics
- Interactive 3D Hero Canvas: Floating iridescent glass/chrome geometric sculpture + orbiting data rings reacting to pointer movement and scroll depth.
- Kinetic Typography: Masked line-by-line hero reveals, dual-direction marquee tickers.
- Motion UI: Minimalist preloader, custom magnetic glowing cursor, 3D hover-tilt spotlight cards, animated SVG growth graphs, rolling number counters, floating orbital glass stat chips.

## 5. Complete Page Sections
1. Floating Glass Navbar
2. Hero Section (3D WebGL backdrop + Kinetic headline + Founder 3D glass card)
3. Trust & Platform Marquee
4. Services Bento Grid (AI SEO/GEO, 3D Web, Motion Graphics, Performance Ads, CRO, Analytics)
5. Current-Trend SEO & GEO Command Section (animated Core Web Vitals, AI Overview citations, Keyword Velocity, Entity graph)
6. Filterable Case Studies / Selected Work with Detail Modal
7. Founder & E-E-A-T Spotlight (featuring `public/images/founder.jpg`)
8. 4-Step Interactive Process Timeline
9. Interactive SEO & Growth Estimator / Quick Audit CTA
10. Testimonials Carousel & FAQ Accordion (mapped to `FAQPage` JSON-LD)
11. High-Impact Footer with Oversized Wordmark & Back-to-Top

## 6. 2026 Current-Trend SEO, GEO & Technical Optimization
- Semantic HTML5, Metadata API, Open Graph & Twitter Cards
- JSON-LD Structured Data: `Organization` / `ProfessionalService`, `Person`, `WebSite`, `Service`, `FAQPage`
- `public/llms.txt`, `src/app/sitemap.ts`, `src/app/robots.ts`
- Core Web Vitals optimization (`LCP < 2.5s`, `INP < 200ms`, `CLS < 0.1`)

## 7. Bonus AI Studio Photo Enhancement Prompt
> Using the exact person from the uploaded photo, keep 100% identical face, beard, hair, skin tone, calm confident expression, maroon-and-navy plaid shirt, and seated posture. Completely remove the beige couch, wall electrical switchboards, glass coffee table, and room background. Place the subject on a clean, seamless dark obsidian studio background (#06070B) with subtle soft electric violet rim lighting on the left shoulder/hair edge and subtle cyan rim lighting on the right edge, matching a high-end luxury 3D digital marketing agency website aesthetic. Soft cinematic key light on the face, natural skin texture, crisp editorial commercial photography, sharp focus, ultra-clean edges suitable for cutout overlay. No text, no watermarks, no altered facial features.
