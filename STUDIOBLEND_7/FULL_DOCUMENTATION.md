# StudioBlend — Complete Website Documentation (Clean Blue, White & Gold Edition)

**Brand:** StudioBlend (*Creative Mastery*)  
**Founder:** S. Logeshwaran (Logeshwaran S)  
**Headquarters:** Jolarpettai, Tirupattur District, Tamil Nadu `635851`, India  
**Service Area:** Jolarpettai, Tirupattur, Vellore, Chennai, Coimbatore, Madurai, Salem, Trichy & Overall Tamil Nadu / India  
**WhatsApp / Call:** `+91 86105 11096` (`https://wa.me/918610511096`)  
**Email:** `studioblend0@gmail.com`  
**Instagram:** [`@_studioblend_`](https://instagram.com/_studioblend_)  
**Last Updated:** December 30, 2026

---

## 1. Project Overview

**StudioBlend** is a fast, zero-build, zero-lag responsive website for **UI/UX Design, Video Editing & Graphic Design**, built strictly in **Blue, White & Gold** to match the real StudioBlend gold-on-navy logo (`assets/studioblend_logo.jpg`).

It runs instantly with **zero external JS CDNs**, no blocking preloader, no heavy blur/canvas loops, and consistent equal-height grids across desktop, tablet, and mobile. Deploy directly to **GitHub Pages**, **Netlify**, **Vercel**, or **Cloudflare Pages**.

---

## 2. File Structure

| File | Size | Purpose |
|---|---|---|
| `index.html` | ~59 KB | Semantic HTML5 landing page: clean navbar with live IST clock & `Ctrl+K` command search, 2-column hero with masked `<h1>` reveal + AI studio portrait of S. Logeshwaran, Creative Universe marquee, filterable portfolio + modal, Kinetic Statement Band, interactive `#journey` timeline, 6 services, founder bio & courses, 4-step workflow, INR pricing, reviews + interactive Review Box, INR estimator & consultation form, `"In Short"` quick answers + FAQ accordion, monumental footer, chapter pill, WhatsApp CTA, and valid 5-entity `JSON-LD @graph` |
| `styles.css` | ~45 KB | Unified, lightweight Blue/White/Gold design system (`#030718`, `#061030`, `#08153d`, `#2563eb`, `#60a5fa`, `#d4a853`, `#f2cc7e`, `#ffffff`), pure GPU `transform`/`opacity` editorial animations (zero heavy blurs/grain/loops), responsive grids, and `prefers-reduced-motion` safety |
| `script.js` | ~20 KB | Lightweight zero-RAF controller: scroll progress line & active nav highlight, live IST clock (`Asia/Kolkata`), `Ctrl+K` command palette, floating `01 / 08` chapter pill switcher, mobile menu, one-time fade-in observer, portfolio filters & case study modal, interactive `#journey` year-tab switcher, `localStorage`-persisted Client Review Box (XSS-safe), INR reach estimator, pre-filled WhatsApp/Email inquiry links, and FAQ accordion |
| `final_output.html` | ~507 KB | Portable single-file build with CSS, JS, logo, and AI studio portrait base64-inlined |
| `assets/studioblend_logo.jpg` | ~15 KB | Real StudioBlend (*Creative Mastery*) gold-on-navy logo |
| `assets/founder_ai_studio.jpg` | ~104 KB | AI studio clone portrait of S. Logeshwaran (`864×1152`, midnight blue `#030718` backdrop, gold & royal blue rim lighting; original identity preserved) |
| `assets/founder.jpg` | ~150 KB | Original founder portrait backup |
| `sitemap.xml` | <1 KB | Valid XML sitemap with Google Image Sitemap entries |
| `robots.txt` | <1 KB | Allows Googlebot, Bingbot & AI Search crawlers (`GPTBot`, `OAI-SearchBot`, `PerplexityBot`, `ClaudeBot`, `Google-Extended`) |
| `llms.txt` | ~3.7 KB | AI Search / GEO summary brief for StudioBlend |
| `manifest.webmanifest` | <1 KB | Web app manifest (`#030718` theme, logo icon, `en-IN`) |
| `.nojekyll` | 0 B | Ensures GitHub Pages serves static files directly |
| `.gitignore` | <1 KB | Ignores `.DS_Store` and `*.log` |
| `FULL_DOCUMENTATION.md` | — | Complete project handbook (this file) |
| `SEO_AUDIT_CHECKLIST.md` | — | Technical SEO, Local SEO & GEO checklist |
| `WEBSITE_PROMPT.md` | — | Original prompt & AI studio photo enhancement prompt |

---

## 3. Blue, White & Gold Design Tokens (`styles.css`)

| Token | Value | Role |
|---|---|---|
| `--bg` / `--bg-alt` | `#030718` / `#061030` | Midnight navy backgrounds |
| `--card` / `--card-hover` | `#08153d` / `#0b1c4f` | Consistent elevated card surfaces |
| `--blue` / `--sky` | `#2563eb` / `#60a5fa` | Subtle accents & ambient glow |
| `--gold` / `--gold-light` / `--gold-soft` | `#d4a853` / `#f2cc7e` / `#fce3a4` | Logo frame, primary CTAs, metrics, stars, active pills |
| `--white` / `--text` / `--muted` | `#ffffff` / `#e2e8f0` / `#94a3b8` | Crisp legible typography hierarchy |

- **Fonts:** `Space Grotesk` (display) · `Inter` (body) · `JetBrains Mono` (tags/labels/metrics, `tabular-nums`) with clean system fallbacks if offline.

---

## 4. Page Sections & Interactive Features

1. **Sticky Navbar & Command Palette (`Ctrl+K`):** Gold-rimmed StudioBlend logo (`42×42px`), `Work 06` badge, live IST clock (`Asia/Kolkata`), `Search · Ctrl K` quick-jump palette, **`Start a Project`** CTA, and responsive mobile drawer.
2. **Hero (2-Column Editorial Layout — Zero Overlap):**
   - Left: Drifting `STUDIOBLEND` watermark, `••• Welcome to StudioBlend • Jolarpettai, TN •••` kicker, GPU masked line-by-line `<h1>` reveal (`UI/UX Design, Video Editing & Graphic Design.`), SEO summary, **`Start a Project`** & **`View Work (06)`** buttons, and 4 proof metrics (`30+` TN Clients, `50+` Projects, `4.9★` Rating, `48–72h` Turnaround).
   - Right: `.studio-hero-card` featuring the AI studio clone portrait of **S. Logeshwaran** (`assets/founder_ai_studio.jpg`), pinned **StudioBlend** logo lockup pill (`.studio-logo-pill`), gentle floating skill pills (`• UI/UX • Design •` and `• Video • Graphics •`), and availability caption.
3. **Creative Universe Marquee:** Dual-row pure-CSS infinite horizontal marquee showcasing core tools & crafts.
4. **Portfolio (`#work` — Filterable 3×2 Grid + Modal):** Filter tabs (`All`, `Social & Ads`, `Graphic Design`, `Video & Reels`, `SEO & Email`) across 6 real case studies with Escape-closable detail modal.
5. **Kinetic Statement Band & Interactive Journey Timeline (`#journey`):** Pure-CSS statement marquee (`Ideas · Design · Edit · Launch · Repeat · Impact`) followed by interactive year/stage tabs (`2024`, `2025`, `2026`, `Now`, `Next`).
6. **Services (`#services` — 3×2 Grid):** UI/UX Design, Video Editing & Reels, Graphic Design, AI SEO & Local GEO, Social Media & Ads, Email & Analytics.
7. **About Founder (`#founder`):** AI studio portrait of **S. Logeshwaran** (`assets/founder_ai_studio.jpg`), Jolarpettai HQ & Tamil Nadu coverage, 3 certifications (UI/UX Design, Digital Marketing, SEO Optimisation), and direct contact buttons.
8. **4-Step Workflow:** `01 Discovery Call` → `02 Clear Plan` → `03 Design & Edit` → `04 Review & Deliver`.
9. **Transparent Monthly Pricing (`#pricing` — INR):**
   - **Starter:** `₹5,000/mo`
   - **Growth *(Most Popular)*:** `₹12,000/mo`
   - **Premium:** `₹22,000/mo`
10. **Client Reviews & Interactive Review Box (`#reviews`):** Live dynamic rating banner, Tamil Nadu city pills (`Jolarpettai (HQ)`, Tirupattur, Vellore, Chennai, Coimbatore, Madurai, Salem), 4 verified review cards, and a working **Write a Review** form (`localStorage` key `sb_reviews_clean_v1`, XSS-escaped, live counter/average update, plus **Send on WhatsApp**).
11. **Free Consultation & INR Estimator (`#audit`):** Monthly budget slider (`₹5,000–₹50,000/mo`), live reach/deliverable estimates, and pre-filled WhatsApp/Email inquiry form.
12. **Quick Answers (`"In Short"`) & FAQ Accordion (`#faq`):** 3-card GEO summary strip above 7 Q&As matched 100% with the embedded `FAQPage` JSON-LD schema.
13. **Monumental Footer, Chapter Pill & WhatsApp Button:** Floating `01 / 08` chapter switcher pill, monumental `STUDIOBLEND` signoff, logo badge, navigation, direct contact, Jolarpettai HQ Maps link, SEO files (`sitemap.xml`, `robots.txt`, `llms.txt`), and compact WhatsApp button.

---

## 5. SEO, Local SEO & GEO Highlights

- **Single `<h1>`**, clean heading hierarchy, semantic landmarks, descriptive `alt` text, and `loading="lazy"` on below-the-fold founder portrait.
- **Local & Regional Geo Tags:** `IN-TN`, `Jolarpettai, Tirupattur, Tamil Nadu, India`, `12.5678;78.5736`, postal code `635851`, `hreflang="en-in"` & `x-default`.
- **Valid `JSON-LD @graph` (5 entities):** `WebSite`, `BreadcrumbList`, `ProfessionalService`, `Person`, and `FAQPage` (7 Q&As synced with visible HTML).
- **Crawl Files:** `sitemap.xml` (with Image Sitemap entries), `robots.txt` (Googlebot, Bingbot & AI crawlers allowed), `llms.txt`, and `manifest.webmanifest`.

> **Before going live:** Replace placeholder domain `https://studioblend7.com/` in `index.html`, `sitemap.xml`, `robots.txt`, and `llms.txt` with your real GitHub Pages or custom domain URL.

---

## 6. How to Run, Edit & Publish on GitHub Pages

### Preview Locally
- Open `final_output.html` directly in any browser (works completely offline), or open `STUDIOBLEND_7/index.html`.

### Quick Edits
- **Colors / Fonts:** Edit CSS custom properties at the top of `styles.css`.
- **Case Studies:** Edit `PROJECTS` in `script.js` and matching `.work-card` items in `index.html`.
- **Logo / Photo:** Replace `assets/studioblend_logo.jpg` or `assets/founder.jpg` keeping the exact filenames.

### Publish on GitHub Pages
1. **Via Antigravity:** Connect the GitHub plugin in chat and reply with your preferred repo name (e.g. `studioblend7`) — the local Git repo in `/home/antigravity/STUDIOBLEND_7` is committed on `main` and ready to push immediately.
2. **Manual Upload (`https://github.com/new`):** Create a public repo, unzip **`final_output.zip`**, upload all extracted files/folders (including `.nojekyll` and `assets/`), commit to `main`, then open **Settings → Pages → Deploy from a branch → `main` / `/ (root)` → Save**.
3. **Post-Launch:** Submit `sitemap.xml` in Google Search Console & Bing Webmaster Tools, link the live URL in your Google Business Profile (Jolarpettai) and Instagram (`@_studioblend_`), and verify with Rich Results Test & PageSpeed Insights.

---

## 7. Bonus AI Studio Photo Enhancement Prompt

> Using the exact person from the uploaded photo, keep 100% identical face, beard, hair, skin tone, calm confident expression, maroon-and-navy plaid shirt, and seated posture. Completely remove the beige couch, wall electrical switchboards, glass coffee table, and room background. Place the subject on a clean, seamless deep midnight blue studio background (#030718) with subtle soft gold rim lighting on the left shoulder/hair edge and subtle royal blue rim lighting on the right edge, matching a clean Blue, White & Gold creative studio website aesthetic. Soft cinematic key light on the face, natural skin texture, crisp editorial commercial photography, sharp focus, ultra-clean edges. No text, no watermarks, no altered facial features.
