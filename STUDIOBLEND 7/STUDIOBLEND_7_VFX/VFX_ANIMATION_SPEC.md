# StudioBlend 7 — Spatial 3D VFX Spec (Blue, White & Gold Edition)

## 1. Strict 3-Color Palette
- **Midnight / Royal Blue:** `#030718` (obsidian navy), `#061033` (card fill), `#1D4ED8` (royal), `#3B82F6` / `#60A5FA` (highlights & glass rims)
- **Pure White:** `#FFFFFF` (primary text & specular edges), `#CBD5E1` / `#94A3B8` (muted copy & mono labels)
- **Metallic Gold:** `#D4A853` (logo rim, borders, active pills), `#F2CC7E` / `#FCE3A4` (buttons, stars, gradient accents, telemetry deltas)

## 2. Three Explicit Z-Planes (`#sbSpatialRig`)
1. **Plane 1 (`z = -240px`, `scale(1.22)`):** DPR-capped (`≤ 2.0`) caustic/nebula canvas (`#1D4ED8`, `#3B82F6`, `#60A5FA`, `#D4A853`, `#FFFFFF` motes & photon beams).
2. **Plane 2 (`z = -40px` to `+140px`):** Six glassmorphic squircle orbs (`UI/UX Design` `+110px`, `Video Editing` `+140px`, `Graphic Design` `+65px`, `Analytics` `-20px`, `Brand & CRM` `-40px`, `AI SEO / GEO` `+40px`) with 4-layer Z-translated SVG glyphs (`+9px/+19px/+31px/+42px`), independent phase offsets, `0.62–1.14 Hz` sinusoidal bobbing, damped pointer yaw/pitch parallax, moving HDR sheen, shallow DOF blur on negative-Z nodes, and 3-ring click shockwaves.
3. **Plane 3 (`z = +20px`):** Highlighted `108×108px` 3D StudioBlend logo medallion (dual counter-rotating gold/white/blue orbital rings + burst spin), display `<h1>`, gold **Pulse Brand Showcase** CTA, and frosted Telemetry HUD with `1px` gold/white/blue specular gradient border, corner reticles, founder portrait chip, sparklines, and live channel readout.

## 3. Comfort & Responsive Rules
- **DPR Cap:** `Math.min(window.devicePixelRatio || 1, 2)`.
- **Reduced Motion:** Honors `prefers-reduced-motion: reduce` automatically + manual **Drift On / Paused** toggle (`#sbToggleMotion`). Freezes orbital drift, spinning rings, and grain shift while keeping hover inspection, magnetic tilt, and click selection active.
- **Depth View (`#sbToggleDepth`):** Tilts rig (`scale(0.86) rotateX(17deg) rotateY(-21deg)`) revealing plane coordinate tags.
- **Mobile Reflow (`< 1024px`):** Flanking arc smoothly stacks into a `3×2` floating 3D grid between the hero anchor and Telemetry HUD.
