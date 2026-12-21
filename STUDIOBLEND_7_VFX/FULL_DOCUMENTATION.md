# StudioBlend 7 — Complete Website Documentation (Blue, White & Gold Edition)

**Brand:** StudioBlend (*Creative Mastery*)  
**Founder:** S. Logeshwaran (Logeshwaran S)  
**Headquarters:** Jolarpettai, Tirupattur District, Tamil Nadu `635851`, India  
**Service Area:** Jolarpettai, Tirupattur, Vellore, Chennai, Coimbatore, Madurai, Salem, Trichy & Overall Tamil Nadu / India  
**WhatsApp / Call:** `+91 86105 11096` (`https://wa.me/918610511096`)  
**Email:** `studioblend0@gmail.com`  
**Instagram:** [`@_studioblend_`](https://instagram.com/_studioblend_)  
**Last Updated:** December 21, 2026

---

## 1. Project Overview

**StudioBlend 7** is a zero-build, responsive **UI/UX Design, Video Editing & Graphic Design** studio website with a **Spatial 3D VFX Command Rig** engineered strictly in **Blue, White & Gold** to match StudioBlend's real gold-on-navy brand logo (`assets/studioblend_logo.jpg`).

It runs directly from [index.html](file:///home/antigravity/STUDIOBLEND_7/index.html) or as the portable single-file build [StudioBlend_Full_Single_File.html](file:///home/antigravity/STUDIOBLEND_7/StudioBlend_Full_Single_File.html) — with **no build step required** and ready for **GitHub Pages**, **Netlify**, **Vercel**, or **Cloudflare Pages**.

---

## 2. Complete File Manifest

| File | Purpose | Status |
|---|---|---|
| `index.html` | Main semantic HTML5 entry page (highlighted 3D logo hero, 3 Z-plane stage, all sections, interactive Review Box, modal, WhatsApp button, JSON-LD `@graph`) | Ready |
| `styles.css` | Core StudioBlend 7 layout, Bento grid, portfolio filters, pricing, founder portrait masking, modal, FAQ & responsive styles | Preserved |
| `vfx-rig.css` | Strict **Blue / White / Gold** theme overrides, optical VFX overlays (scanlines, film grain, vignette), highlighted 3D brand logo medallion, 3 Z-planes, floating prisms, 3D scroll/hover transitions, and interactive Review Box styles | Final |
| `script.js` | Preloader, Lenis smooth scroll, GSAP reveals, SEO/GEO tabs, portfolio filters/modal, INR estimator, WhatsApp/Email form, FAQ accordion | Preserved |
| `vfx-rig.js` | DPR-capped (`≤ 2.0`) Blue/White/Gold caustic canvas, 6-node 3D orb choreography (`0.62–1.14 Hz`), shockwaves, **Pulse Brand Showcase** burst spin, reduced-motion support, offline Lucide SVG fallback, and `localStorage`-persisted Client Review Box | Final |
| `StudioBlend_Full_Single_File.html` | Self-contained portable build (`~807 KB`) with CSS, JS, logo, and founder portrait base64-inlined | Final |
| `assets/studioblend_logo.jpg` | Real StudioBlend (*Creative Mastery*) gold-on-navy logo | 15 KB |
| `assets/founder.jpg` | Real founder portrait of S. Logeshwaran | 150 KB |
| `sitemap.xml` | Clean XML sitemap with Google Image Sitemap entries (`lastmod: 2026-12-21`) | Valid |
| `robots.txt` | Allows Googlebot, Bingbot & AI crawlers (`GPTBot`, `OAI-SearchBot`, `PerplexityBot`, `ClaudeBot`, `Google-Extended`) | Valid |
| `llms.txt` | AI Search / GEO entity summary (Jolarpettai HQ, Overall Tamil Nadu, UI/UX, Video Editing, Graphic Design) | Final |
| `manifest.webmanifest` | PWA manifest (`#030718` theme, logo icon, `en-IN`) | Valid |
| `.nojekyll` | Tells GitHub Pages to serve all static files directly without Jekyll processing | Ready |
| `.gitignore` | Ignores `.DS_Store` and `*.log` | Ready |
| `FULL_DOCUMENTATION.md` | Master handbook (this file) | Final |
| `VFX_ANIMATION_SPEC.md` | Technical spec for 3 Z-planes, orb physics & Blue/White/Gold lighting | Final |
| `SEO_AUDIT_CHECKLIST.md` | Technical SEO, Local SEO, JSON-LD & GEO audit checklist | Final |
| `WEBSITE_PROMPT.md` | Original prompt & AI studio photo enhancement prompt | Reference |

---

## 3. Strict Blue, White & Gold Design System

All excess purple, violet, lime, coral, and rainbow gradients are removed. The entire site uses a cohesive 3-color luxury palette matching `assets/studioblend_logo.jpg`:

| Token | Value | Usage |
|---|---|---|
| `--sb-navy` (`--bg`) | `#030718` | Primary midnight blue background |
| `--sb-navy-mid` (`--bg-alt`) | `#061033` | Alternate section & glass card fill |
| `--sb-royal` (`--violet`) | `#1D4ED8` | Royal blue depth bloom & caustic ribbons |
| `--sb-blue` / `--sb-sky` (`--cyan`) | `#3B82F6` / `#60A5FA` | Secondary glass rims, orbs & links |
| `--sb-white` (`--text`) | `#FFFFFF` | Primary headlines, crisp readable text |
| `--sb-slate` / `--sb-muted` | `#CBD5E1` / `#94A3B8` | Supporting copy & mono labels |
| `--sb-gold` (`--lime`) | `#D4A853` | Brand logo frame, active badges, CTAs, stars |
| `--sb-gold-bright` / `--sb-gold-soft` | `#F2CC7E` / `#FCE3A4` | Specular gold highlights, gradient text, KPI deltas |

- **Typography:** `Space Grotesk` (display) · `Inter` (body) · `JetBrains Mono` (KPIs, tags & telemetry, `tabular-nums`)

---

## 4. Highlighted Brand Logo Placements

1. **Hero Centerpiece (`#sbLogoMedallion`):** `108×108px` (`92px` core) floating 3D medallion framed by dual counter-rotating gold/white/blue orbital rings, soft gold-and-blue radial glow, glare sweep, and click-to-spin burst trigger.
2. **Floating Navbar (`.brand-logo-3d`):** `46×46px` (`42px` logo) circular emblem with spinning gold/white/blue conic rim and clipped radial shimmer.
3. **Preloader (`.preloader-logo-3d`):** `122×122px` (`110px` logo) floating gold-rimmed emblem on deep midnight blue.
4. **Footer (`.footer-logo-badge`):** `52×52px` gold-bordered emblem paired with `STUDIOBLEND • CREATIVE MASTERY`.
5. **Favicon & PWA Manifest:** `<link rel="icon">`, `<link rel="apple-touch-icon">`, and `manifest.webmanifest`.

---

## 5. Spatial 3D VFX Stage & 6 Core Nodes

### Three Explicit Z-Planes (`#sbSpatialRig`)
- **Plane 1 (`z = -240px`, `scale(1.22)`):** Volumetric caustic/nebula `<canvas>` (`DPR ≤ 2.0`) rendering royal blue, sky blue, white, and metallic gold bloom clouds, flowing caustic ribbons, 44 DOF dust motes, and curved photon streaks.
- **Plane 2 (`z = -40px` to `+140px`):** Six floating glassmorphic squircle orbs in a flanking 3D arc with 4-layer Z-translated SVG glyphs, `0.62–1.14 Hz` independent sinusoidal bobbing, damped pointer yaw/pitch parallax, moving HDR sheen, shallow DOF blur on negative-Z nodes, and 3-ring click shockwaves:

| Node | Z-Depth | Drift | Key Metric | Accent |
|---|---|---|---|---|
| **UI/UX Design** | `+110px` | `0.88 Hz` | `Figma · Web` (`4.20×` lift) | Gold / Sky Blue |
| **Video Editing** | `+140px` | `0.74 Hz` | `50K+ Views` (`4.65×` lift) | Gold / Royal Blue |
| **Graphic Design** | `+65px` | `1.04 Hz` | `Brand Kits` (`3.90×` recall) | Gold / White |
| **Analytics** | `-20px` | `0.66 Hz` | `1.4s LCP` (`4.10×` tracked) | Sky Blue / White |
| **Brand & CRM** | `-40px` | `0.62 Hz` | `42% Open` (`3.80×` ROAS) | Gold / Sky Blue |
| **AI SEO / GEO** | `+40px` | `1.14 Hz` | `8 Pg-1 KWs` (`4.35×` ROI) | Sky Blue / Gold |

- **Plane 3 (`z = +20px`):** Frosted Telemetry HUD with `1px` gold/white/blue specular border, corner reticles, rolling KPIs (**Avg Growth Lift `3.80×`**, **Reach Velocity `+180%`**, **Projects Delivered `50+` / `30+ TN Clients`**), founder avatar chip, and live discipline readout.

### Interactive Controls
- **Pulse Brand Showcase (`#sbBtnBurst`):** Spins the Hero 3D logo medallion and triggers staggered shockwaves + photon streaks across all 6 orbs.
- **Depth View (`#sbToggleDepth`):** Tilts the spatial rig in perspective (`scale(0.86) rotateX(17deg) rotateY(-21deg)`) revealing plane tags (`Plane 1 · z = -240px`, `Plane 3 · z = +20px`).
- **Drift On / Paused (`#sbToggleMotion`):** Automatically honors `prefers-reduced-motion: reduce`, freezing orbital bobbing/rings/grain while preserving hover inspection, magnetic tilt, and click selection.

---

## 6. Interactive Client Review Box (`#reviews`)

- Displays live dynamic rating (`#sbAvgRating`), total client count (`30+` + new submissions), and Tamil Nadu coverage pills (**Jolarpettai (HQ)**, Tirupattur, Vellore, Chennai, Coimbatore, Madurai, Salem).
- Visitors can submit **Name**, **City / District** (Tamil Nadu autocomplete datalist), **Service Used**, **1–5★ Star Rating**, and **Review Text**.
- **Post Review Live:** Validates input, escapes HTML against XSS, prepends the new card with a 3D flip-in animation, updates the live average & client count, and persists in `localStorage` (`sb_client_reviews_v1`).
- **Send on WhatsApp:** Opens a pre-filled WhatsApp review message to `+91 86105 11096`.

---

## 7. Complete SEO, Local SEO & GEO Summary

- **`<title>`:** `StudioBlend — Premium UI/UX Design, Video Editing & Graphic Design | Jolarpettai, Tamil Nadu`
- **Single `<h1>`:** `Design That Builds Trust & Drives Growth.`
- **Geo Signals:** `IN-TN`, `Jolarpettai, Tirupattur, Tamil Nadu, India`, coordinates `12.5678;78.5736`, postal code `635851`, `hreflang="en-in"` & `x-default`.
- **Valid `JSON-LD @graph` (5 entities):**
  1. `WebSite`
  2. `BreadcrumbList`
  3. `ProfessionalService` (`areaServed`: Jolarpettai, Tirupattur, Vellore, Chennai, Coimbatore, Madurai, Salem, Tamil Nadu, India; 9-service `OfferCatalog` led by UI/UX Design, Video Editing & Graphic Design)
  4. `Person` (`S. Logeshwaran`)
  5. `FAQPage` (7 Q&As, 100% synced with visible `#faq` items)
- **Crawl & AI Search Files:** `sitemap.xml` (image sitemap entries), `robots.txt` (AI crawlers allowed), `llms.txt`, and `manifest.webmanifest`.

---

## 8. How to Publish on GitHub Pages

### Option A — Connect GitHub Plugin in Antigravity
Click **Connect** on the GitHub card in chat and reply with your preferred repo name (e.g. `studioblend7`). Your local Git repository in `/home/antigravity/STUDIOBLEND_7` is already initialized and committed on branch `main` (ready to push immediately).

### Option B — Manual Upload in Browser (`~2 minutes`)
1. Go to `https://github.com/new` and create a public repository (e.g. `studioblend7`).
2. Extract **`STUDIOBLEND_7_VFX.zip`** on your computer.
3. Inside the new GitHub repo, click **Add file → Upload files**, drag all extracted files/folders (including `index.html`, `styles.css`, `vfx-rig.css`, `script.js`, `vfx-rig.js`, `assets/`, `sitemap.xml`, `robots.txt`, `llms.txt`, `manifest.webmanifest`, `.nojekyll`), and click **Commit changes**.
4. Open **Settings → Pages** → under **Build and deployment**, select **Deploy from a branch** → Branch: `main` / `/ (root)` → **Save**.
5. Your live website will be published at `https://<your-username>.github.io/studioblend7/`.

### Post-Launch Checklist
1. Replace placeholder domain `https://studioblend7.com/` in `index.html`, `sitemap.xml`, `robots.txt`, and `llms.txt` with your live GitHub Pages or custom domain URL.
2. Submit `sitemap.xml` in **Google Search Console** & **Bing Webmaster Tools**.
3. Create/update **Google Business Profile (Jolarpettai, Tirupattur District, Tamil Nadu)** with your live URL and categories (*Graphic Designer*, *Video Production Service*, *Web Designer*).
4. Validate via **Google Rich Results Test** and **PageSpeed Insights**.

---

## 9. Pricing Reference (INR / month)

| Plan | Price | Key Deliverables |
|---|---|---|
| **Starter** | ₹5,000/mo | 1 platform, 8 posts, basic graphic design, content calendar, WhatsApp support |
| **Growth** *(Popular)* | ₹12,000/mo | 2 platforms, 16 posts + 4 Reels, on-page SEO, calendar, all graphic formats, monthly report, priority WhatsApp |
| **Premium** | ₹22,000/mo | 3 platforms, 24 posts + 8 Reels, full on+off page SEO, scripts + video editing, all graphic formats, bi-weekly calls, Meta Ads |

*(Typical turnaround: 48–72 hours · 2 revision rounds included · Payments: UPI, Bank Transfer, Razorpay.)*

---

## 10. Bonus AI Studio Photo Enhancement Prompt

> Using the exact person from the uploaded photo, keep 100% identical face, beard, hair, skin tone, calm confident expression, maroon-and-navy plaid shirt, and seated posture. Completely remove the beige couch, wall electrical switchboards, glass coffee table, and room background. Place the subject on a clean, seamless deep midnight blue studio background (#030718) with subtle soft gold rim lighting on the left shoulder/hair edge and subtle royal blue rim lighting on the right edge, matching a high-end Blue, White & Gold luxury creative studio website aesthetic. Soft cinematic key light on the face, natural skin texture, crisp editorial commercial photography, sharp focus, ultra-clean edges suitable for cutout overlay. No text, no watermarks, no altered facial features.
