/* ============================================================================
   STUDIOBLEND 7 — BLUE, WHITE & GOLD SPATIAL 3D VFX ENGINE
   Strict palette: Deep Royal Blue (#1D4ED8/#3B82F6/#60A5FA), Pure White (#FFFFFF),
   and Metallic Gold (#D4A853/#F2CC7E/#FCE3A4).
   ============================================================================ */
(() => {
  'use strict';

  /* ---------- 1. Offline / CSP-safe Inline SVG Icon Fallback ---------- */
  const LUCIDE_SVGS = {
    'arrow-right': '<path d="M5 12h14M13 5l7 7-7 7"/>',
    'arrow-up': '<path d="M12 19V5M5 12l7-7 7 7"/>',
    'arrow-up-right': '<path d="M7 17L17 7M7 7h10v10"/>',
    'award': '<circle cx="12" cy="8" r="6"/><path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11"/>',
    'box': '<path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5M12 22V12"/>',
    'calendar': '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
    'check': '<path d="M20 6L9 17l-5-5"/>',
    'clapperboard': '<path d="M20.2 6 3 11l-.9-2.4c-.3-1.1.3-2.2 1.3-2.5l13.5-4c1.1-.3 2.2.3 2.5 1.3Z"/><path d="m6.2 5.3 3.1 3.9M12.4 3.4l3.1 4M3 11h18v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z"/>',
    'figma': '<path d="M5 5.5A3.5 3.5 0 0 1 8.5 2H12v7H8.5A3.5 3.5 0 0 1 5 5.5Z"/><path d="M12 2h3.5a3.5 3.5 0 1 1 0 7H12V2Z"/><path d="M12 12.5a3.5 3.5 0 1 1 7 0 3.5 3.5 0 1 1-7 0Z"/><path d="M5 19.5A3.5 3.5 0 0 1 8.5 16H12v3.5a3.5 3.5 0 1 1-7 0Z"/><path d="M5 12.5A3.5 3.5 0 0 1 8.5 9H12v7H8.5A3.5 3.5 0 0 1 5 12.5Z"/>',
    'instagram': '<rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/>',
    'mail': '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',
    'message-circle': '<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/>',
    'palette': '<circle cx="13.5" cy="6.5" r=".7" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".7" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".7" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".7" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2Z"/>',
    'phone': '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92Z"/>',
    'play': '<polygon points="6 3 20 12 6 21 6 3"/>',
    'plus': '<path d="M5 12h14M12 5v14"/>',
    'radar': '<path d="M19.07 4.93A10 10 0 0 0 6.99 3.34"/><path d="M4 6h.01"/><path d="M2.29 9.62A10 10 0 1 0 21.31 8.35"/><circle cx="12" cy="12" r="2"/><path d="m13.41 10.59 5.66-5.66"/>',
    'rocket': '<path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09Z"/><path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2Z"/>',
    'search': '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
    'send': '<path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/>',
    'smartphone': '<rect x="5" y="2" width="14" height="20" rx="2"/><path d="M12 18h.01"/>',
    'trending-up': '<path d="m22 7-8.5 8.5-5-5L2 17"/><path d="M16 7h6v6"/>',
    'zap': '<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>'
  };

  function hydrateInlineIcons() {
    document.querySelectorAll('i[data-lucide]').forEach((el) => {
      if (el.querySelector('svg')) return;
      const name = el.getAttribute('data-lucide');
      const body = LUCIDE_SVGS[name];
      if (!body) return;
      const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      svg.setAttribute('viewBox', '0 0 24 24');
      svg.setAttribute('width', '18');
      svg.setAttribute('height', '18');
      svg.setAttribute('fill', 'none');
      svg.setAttribute('stroke', 'currentColor');
      svg.setAttribute('stroke-width', '1.9');
      svg.setAttribute('stroke-linecap', 'round');
      svg.setAttribute('stroke-linejoin', 'round');
      svg.setAttribute('aria-hidden', 'true');
      svg.innerHTML = body;
      el.replaceWith(svg);
    });
  }
  setTimeout(() => { if (!window.lucide) hydrateInlineIcons(); }, 150);

  /* ---------- 2. StudioBlend Core Disciplines (Strict Blue / White / Gold) ---------- */
  const BLENDED = {
    id: 'blended',
    name: 'StudioBlend Creative Studio',
    short: 'All Services',
    accent: '#F2CC7E',
    secondary: '#60A5FA',
    glow: 'rgba(212, 168, 83, 0.42)',
    zLabel: 'z = -40px .. +140px',
    roasVal: 3.80,
    roasUnit: '×',
    roasLabel: 'Avg Growth Lift',
    roasDelta: '+180% Eng.',
    velVal: 180,
    velUnit: '%',
    velPrefix: '+',
    velLabel: 'Reach Velocity',
    velDelta: '60-day sprint',
    rigsVal: 50,
    rigsSuffix: '+',
    rigsDelta: '30+ TN Clients',
    rigLoad: 86,
    rigSub: 'Jolarpettai HQ · Overall Tamil Nadu',
    desc: 'Bespoke UI/UX design, high-retention video editing, and executive graphic design crafted in Jolarpettai for ambitious brands across Tamil Nadu & India. Select any 3D orb to inspect deliverables.',
    stats: [
      { label: 'Rating', value: '4.9★' },
      { label: 'Avg Drift', value: '0.85 Hz' },
      { label: 'Turnaround', value: '48–72h' }
    ],
    sparkRoas: [2.1, 2.35, 2.6, 2.75, 2.95, 3.1, 3.35, 3.52, 3.68, 3.80],
    sparkVel: [42, 58, 76, 92, 110, 126, 144, 158, 171, 180]
  };

  const CHANNELS = [
    {
      id: 'ads',
      name: 'UI/UX Design',
      fullName: 'UI/UX Design & Prototyping',
      shortMetric: 'Figma · Web',
      accent: '#F2CC7E',
      secondary: '#60A5FA',
      glow: 'rgba(212, 168, 83, 0.44)',
      zDepth: 110,
      zLabel: 'z = +110px',
      freqHz: 0.88,
      phase: 0.0,
      bobAmp: 7.2,
      roasVal: 4.20,
      roasUnit: '×',
      roasLabel: 'Conversion Lift',
      roasDelta: 'CRO-focused',
      velVal: 90,
      velUnit: '%',
      velPrefix: '+',
      velLabel: 'Lead Quality',
      velDelta: 'Mobile-first',
      rigsVal: 18,
      rigsSuffix: '+',
      rigsDelta: 'Design systems',
      rigLoad: 86,
      rigSub: 'Figma Wireframes · Prototypes · Web UI',
      desc: 'Conversion-ready UI/UX design for websites, landing pages, and dashboards — built in Figma with clean typography, responsive grids, and SEO structure.',
      stats: [
        { label: 'Stack', value: 'Figma UI' },
        { label: 'Node Drift', value: '0.88 Hz' },
        { label: 'CWV Score', value: '98 / 100' }
      ],
      sparkRoas: [2.3, 2.6, 2.85, 3.05, 3.25, 3.45, 3.68, 3.86, 4.04, 4.2],
      sparkVel: [20, 28, 36, 44, 52, 60, 68, 76, 84, 90],
      svg: {
        back: '<svg viewBox="0 0 64 64" fill="none"><rect x="10" y="10" width="44" height="44" rx="12" fill="#1D4ED8"/></svg>',
        mid: '<svg viewBox="0 0 64 64" fill="none"><rect x="12" y="12" width="40" height="40" rx="8" stroke="#60A5FA" stroke-width="1.6" stroke-dasharray="4 4"/></svg>',
        front: '<svg viewBox="0 0 64 64" fill="none"><rect x="12" y="13" width="40" height="38" rx="7" fill="rgba(29,78,216,0.28)" stroke="#FFFFFF" stroke-width="2.4"/><rect x="18" y="29" width="11" height="15" rx="3" fill="rgba(96,165,250,0.42)" stroke="#FFFFFF" stroke-width="1.8"/><rect x="33" y="29" width="13" height="7" rx="2.5" fill="rgba(212,168,83,0.45)" stroke="#F2CC7E" stroke-width="1.8"/><rect x="33" y="40" width="13" height="4" rx="2" fill="#FFFFFF"/><circle cx="19" cy="20" r="2.1" fill="#F2CC7E"/><circle cx="26" cy="20" r="2.1" fill="#60A5FA"/></svg>',
        glint: '<svg viewBox="0 0 64 64" fill="none"><circle cx="44" cy="20" r="2.4" fill="#FFFFFF"/></svg>'
      }
    },
    {
      id: 'analytics',
      name: 'Analytics',
      fullName: 'GA4 & Core Web Vitals',
      shortMetric: '1.4s LCP',
      accent: '#60A5FA',
      secondary: '#FFFFFF',
      glow: 'rgba(96, 165, 250, 0.44)',
      zDepth: -20,
      zLabel: 'z = -20px',
      freqHz: 0.66,
      phase: 1.15,
      bobAmp: 6.0,
      roasVal: 4.10,
      roasUnit: '×',
      roasLabel: 'Tracked ROAS',
      roasDelta: '96.4% GA4',
      velVal: 140,
      velUnit: '%',
      velPrefix: '+',
      velLabel: 'Reach Velocity',
      velDelta: 'INP 68 ms',
      rigsVal: 8,
      rigsSuffix: '',
      rigsDelta: 'Tracked funnels',
      rigLoad: 68,
      rigSub: 'LCP 1.4s · INP 68ms · CLS 0.01',
      desc: 'GA4 analytics, Core Web Vitals optimization, and structured data tracking linking creative quality directly to qualified leads across Tamil Nadu.',
      stats: [
        { label: 'LCP / CLS', value: '1.4s / .01' },
        { label: 'Node Drift', value: '0.66 Hz' },
        { label: 'INP Speed', value: '68 ms' }
      ],
      sparkRoas: [2.6, 2.8, 3.0, 3.15, 3.3, 3.5, 3.68, 3.82, 3.96, 4.1],
      sparkVel: [40, 52, 65, 78, 90, 102, 114, 124, 132, 140],
      svg: {
        back: '<svg viewBox="0 0 64 64" fill="none"><rect x="10" y="14" width="44" height="36" rx="8" fill="#1D4ED8"/></svg>',
        mid: '<svg viewBox="0 0 64 64" fill="none"><rect x="16" y="34" width="6" height="12" rx="2" fill="rgba(96,165,250,0.65)"/><rect x="28" y="26" width="6" height="20" rx="2" fill="rgba(255,255,255,0.65)"/><rect x="40" y="18" width="6" height="28" rx="2" fill="rgba(212,168,83,0.75)"/></svg>',
        front: '<svg viewBox="0 0 64 64" fill="none"><path d="M13 42L24 31L33 36L50 18" stroke="#FFFFFF" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/><circle cx="24" cy="31" r="3" fill="#030718" stroke="#60A5FA" stroke-width="2.2"/><circle cx="33" cy="36" r="3" fill="#030718" stroke="#FFFFFF" stroke-width="2.2"/><circle cx="50" cy="18" r="3.6" fill="#F2CC7E"/></svg>',
        glint: '<svg viewBox="0 0 64 64" fill="none"><circle cx="50" cy="18" r="2.2" fill="#FFFFFF"/></svg>'
      }
    },
    {
      id: 'social',
      name: 'Graphic Design',
      fullName: 'Graphic Design & Brand Kits',
      shortMetric: 'Brand Kits',
      accent: '#D4A853',
      secondary: '#FFFFFF',
      glow: 'rgba(212, 168, 83, 0.42)',
      zDepth: 65,
      zLabel: 'z = +65px',
      freqHz: 1.04,
      phase: 2.3,
      bobAmp: 8.0,
      roasVal: 3.90,
      roasUnit: '×',
      roasLabel: 'Brand Recall',
      roasDelta: '+180% Eng.',
      velVal: 200,
      velUnit: '%',
      velPrefix: '+',
      velLabel: 'Awareness',
      velDelta: 'Identity kits',
      rigsVal: 22,
      rigsSuffix: '+',
      rigsDelta: 'Delivered kits',
      rigLoad: 80,
      rigSub: 'Logos · Brand Systems · Social Creatives',
      desc: 'Signature logos, luxury brand identity kits, social carousels, posters, and packaging crafted in refined visual harmony for digital and print.',
      stats: [
        { label: 'Awareness', value: '+200%' },
        { label: 'Node Drift', value: '1.04 Hz' },
        { label: 'Delivery', value: '48–72h' }
      ],
      sparkRoas: [2.0, 2.25, 2.48, 2.7, 2.9, 3.12, 3.35, 3.55, 3.74, 3.9],
      sparkVel: [32, 50, 72, 94, 118, 138, 158, 174, 188, 200],
      svg: {
        back: '<svg viewBox="0 0 64 64" fill="none"><circle cx="32" cy="32" r="20" fill="#D4A853"/></svg>',
        mid: '<svg viewBox="0 0 64 64" fill="none"><circle cx="32" cy="32" r="19" stroke="#60A5FA" stroke-width="1.6" stroke-dasharray="4 4"/></svg>',
        front: '<svg viewBox="0 0 64 64" fill="none"><path d="M16 48L24 30L42 12L52 22L34 40L16 48Z" fill="rgba(212,168,83,0.28)" stroke="#FFFFFF" stroke-width="2.4" stroke-linejoin="round"/><path d="M36 18L46 28" stroke="#F2CC7E" stroke-width="2.2" stroke-linecap="round"/><circle cx="29" cy="35" r="2.6" fill="#60A5FA" stroke="#FFFFFF" stroke-width="1.5"/></svg>',
        glint: '<svg viewBox="0 0 64 64" fill="none"><circle cx="42" cy="14" r="2.2" fill="#FFFFFF"/></svg>'
      }
    },
    {
      id: 'vfx',
      name: 'Video Editing',
      fullName: 'Video Editing & Motion VFX',
      shortMetric: '50K+ Views',
      accent: '#F2CC7E',
      secondary: '#3B82F6',
      glow: 'rgba(242, 204, 126, 0.46)',
      zDepth: 140,
      zLabel: 'z = +140px',
      freqHz: 0.74,
      phase: 3.45,
      bobAmp: 8.6,
      roasVal: 4.65,
      roasUnit: '×',
      roasLabel: 'Reel Impact',
      roasDelta: '50K+ organic',
      velVal: 200,
      velUnit: '%',
      velPrefix: '+',
      velLabel: 'Retention Lift',
      velDelta: 'Reels series',
      rigsVal: 16,
      rigsSuffix: '+',
      rigsDelta: 'Motion suites',
      rigLoad: 92,
      rigSub: 'Reels · YouTube · Promos · Motion GFX',
      desc: 'Precision-cut Instagram Reels, YouTube edits, brand films, and kinetic titles with seamless transitions, sound design, and color grading in 48–72 hrs.',
      stats: [
        { label: 'Organic', value: '50K+' },
        { label: 'Node Drift', value: '0.74 Hz' },
        { label: 'Delivery', value: '48–72h' }
      ],
      sparkRoas: [2.4, 2.7, 3.0, 3.25, 3.5, 3.8, 4.02, 4.28, 4.48, 4.65],
      sparkVel: [44, 62, 82, 102, 122, 140, 158, 174, 188, 200],
      svg: {
        back: '<svg viewBox="0 0 64 64" fill="none"><polygon points="32,8 54,21 54,43 32,56 10,43 10,21" fill="#1D4ED8"/></svg>',
        mid: '<svg viewBox="0 0 64 64" fill="none"><polygon points="32,12 50,22 50,42 32,52 14,42 14,22" stroke="#F2CC7E" stroke-width="1.6" stroke-dasharray="4 3"/></svg>',
        front: '<svg viewBox="0 0 64 64" fill="none"><path d="M25 21L44 32L25 43V21Z" fill="rgba(212,168,83,0.34)" stroke="#FFFFFF" stroke-width="2.6" stroke-linejoin="round"/><rect x="11" y="15" width="42" height="34" rx="9" stroke="#FFFFFF" stroke-width="1.7"/></svg>',
        glint: '<svg viewBox="0 0 64 64" fill="none"><path d="M46 14L47.5 18.5L52 20L47.5 21.5L46 26L44.5 21.5L40 20L44.5 18.5L46 14Z" fill="#F2CC7E"/></svg>'
      }
    },
    {
      id: 'crm',
      name: 'Brand & CRM',
      fullName: 'Retention, Ads & CRM',
      shortMetric: '42% Open',
      accent: '#D4A853',
      secondary: '#60A5FA',
      glow: 'rgba(212, 168, 83, 0.38)',
      zDepth: -40,
      zLabel: 'z = -40px',
      freqHz: 0.62,
      phase: 4.5,
      bobAmp: 5.5,
      roasVal: 3.80,
      roasUnit: '×',
      roasLabel: 'Ads & CRM ROAS',
      roasDelta: 'F&B + E-comm',
      velVal: 42,
      velUnit: '%',
      velPrefix: '',
      velLabel: 'Email Open Rate',
      velDelta: 'Lifecycle seq.',
      rigsVal: 5,
      rigsSuffix: '',
      rigsDelta: 'Active flows',
      rigLoad: 58,
      rigSub: 'Meta Ads 3.8× · Email 42% Open Rate',
      desc: 'Automated email retention flows, Meta & Google Ads creatives, and WhatsApp lead scripts converting brand visibility into loyal repeat clients.',
      stats: [
        { label: 'Open Rate', value: '42%' },
        { label: 'Node Drift', value: '0.62 Hz' },
        { label: 'Ad ROAS', value: '3.8×' }
      ],
      sparkRoas: [2.2, 2.45, 2.68, 2.88, 3.05, 3.24, 3.4, 3.55, 3.68, 3.8],
      sparkVel: [18, 22, 26, 29, 32, 35, 37, 39, 41, 42],
      svg: {
        back: '<svg viewBox="0 0 64 64" fill="none"><ellipse cx="32" cy="32" rx="22" ry="18" fill="#D4A853"/></svg>',
        mid: '<svg viewBox="0 0 64 64" fill="none"><ellipse cx="32" cy="20" rx="16" ry="7" stroke="#60A5FA" stroke-width="1.8"/><path d="M16 32C16 35.8 23.2 39 32 39C40.8 39 48 35.8 48 32" stroke="#F2CC7E" stroke-width="1.8"/></svg>',
        front: '<svg viewBox="0 0 64 64" fill="none"><ellipse cx="32" cy="19" rx="15" ry="6.5" fill="rgba(212,168,83,0.22)" stroke="#FFFFFF" stroke-width="2.2"/><path d="M17 19V43C17 46.6 23.7 49.5 32 49.5C40.3 49.5 47 46.6 47 43V19" stroke="#FFFFFF" stroke-width="2.2"/><path d="M17 31C17 34.6 23.7 37.5 32 37.5C40.3 37.5 47 34.6 47 31" stroke="#F2CC7E" stroke-width="2"/></svg>',
        glint: '<svg viewBox="0 0 64 64" fill="none"><circle cx="24" cy="17" r="2.2" fill="#FFFFFF"/></svg>'
      }
    },
    {
      id: 'search',
      name: 'AI SEO / GEO',
      fullName: 'AI SEO · GEO / AEO',
      shortMetric: '8 Pg-1 KWs',
      accent: '#60A5FA',
      secondary: '#F2CC7E',
      glow: 'rgba(96, 165, 250, 0.44)',
      zDepth: 40,
      zLabel: 'z = +40px',
      freqHz: 1.14,
      phase: 5.55,
      bobAmp: 7.0,
      roasVal: 4.35,
      roasUnit: '×',
      roasLabel: 'Search ROI',
      roasDelta: 'Google Page 1',
      velVal: 8,
      velUnit: ' KWs',
      velPrefix: '',
      velLabel: 'Page-1 Rankings',
      velDelta: 'In 3 months',
      rigsVal: 6,
      rigsSuffix: '',
      rigsDelta: 'Schema + llms.txt',
      rigLoad: 74,
      rigSub: 'Jolarpettai & Overall Tamil Nadu SEO',
      desc: 'Local SEO for Jolarpettai, Tirupattur, Vellore, Chennai & overall Tamil Nadu — JSON-LD schema and GEO helping brands rank in Google & AI Overviews.',
      stats: [
        { label: 'Rankings', value: '8 Pg-1' },
        { label: 'Node Drift', value: '1.14 Hz' },
        { label: 'Timeline', value: '3 mos' }
      ],
      sparkRoas: [2.3, 2.55, 2.85, 3.1, 3.35, 3.6, 3.82, 4.02, 4.2, 4.35],
      sparkVel: [1, 2, 2, 3, 4, 5, 6, 7, 7, 8],
      svg: {
        back: '<svg viewBox="0 0 64 64" fill="none"><circle cx="28" cy="28" r="16" fill="#1D4ED8"/></svg>',
        mid: '<svg viewBox="0 0 64 64" fill="none"><circle cx="28" cy="28" r="18" stroke="#F2CC7E" stroke-width="1.6" stroke-dasharray="5 4"/><path d="M22 28H34M28 22V34" stroke="#60A5FA" stroke-width="1.8" stroke-linecap="round"/></svg>',
        front: '<svg viewBox="0 0 64 64" fill="none"><circle cx="28" cy="28" r="13.5" fill="rgba(59,130,246,0.22)" stroke="#FFFFFF" stroke-width="2.5"/><path d="M38.5 38.5L51 51" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round"/><path d="M22 22C24 20 26.8 19 29.5 19" stroke="#F2CC7E" stroke-width="2" stroke-linecap="round"/></svg>',
        glint: '<svg viewBox="0 0 64 64" fill="none"><circle cx="22.5" cy="22" r="2.2" fill="#FFFFFF"/></svg>'
      }
    }
  ];

  /* ---------- 3. State & References ---------- */
  const heroEl = document.getElementById('hero');
  const rigEl = document.getElementById('sbSpatialRig');
  const constellationEl = document.getElementById('sbConstellation');
  const heroTitleEl = document.getElementById('sbHeroTitle');
  const canvas = document.getElementById('sbCausticCanvas');
  if (!heroEl || !rigEl || !constellationEl || !canvas) return;
  const ctx = canvas.getContext('2d', { alpha: true });

  const $ = (id) => document.getElementById(id);
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)');

  const state = {
    activeId: 'blended',
    driftEnabled: !prefersReduced.matches,
    reducedByOS: prefersReduced.matches,
    depthMode: false,
    burstCount: 0,
    isBursting: false,
    dpr: Math.min(window.devicePixelRatio || 1, 2),
    pointerTargetX: 0,
    pointerTargetY: 0,
    pointerX: 0,
    pointerY: 0,
    clientX: window.innerWidth * 0.5,
    clientY: window.innerHeight * 0.45,
    burstEnergy: 0,
    tint: { r: 212, g: 168, b: 83 },
    tintTarget: { r: 212, g: 168, b: 83 },
    photons: [],
    orbNodes: []
  };

  function hexToRgb(hex) {
    const num = parseInt(hex.replace('#', ''), 16);
    return { r: (num >> 16) & 255, g: (num >> 8) & 255, b: num & 255 };
  }

  function applyMotionUI() {
    document.body.classList.toggle('reduced-motion', !state.driftEnabled);
    const btn = $('sbToggleMotion');
    if (btn) btn.setAttribute('aria-pressed', String(state.driftEnabled));
    if ($('sbMotionLabel')) $('sbMotionLabel').textContent = state.driftEnabled ? 'Drift On' : 'Drift Paused';
    if ($('sbHudDpr')) $('sbHudDpr').textContent = `DPR ${state.dpr.toFixed(1)} cap`;
  }

  if (prefersReduced.addEventListener) {
    prefersReduced.addEventListener('change', (e) => {
      state.reducedByOS = e.matches;
      state.driftEnabled = !e.matches;
      applyMotionUI();
    });
  }

  /* ---------- 4. Build Constellation ---------- */
  function buildOrbs() {
    constellationEl.innerHTML = '';
    state.orbNodes = CHANNELS.map((ch) => {
      const anchor = document.createElement('div');
      anchor.className = 'sb-orb-anchor';
      anchor.dataset.channel = ch.id;
      anchor.style.setProperty('--orb-accent', ch.accent);
      anchor.style.setProperty('--orb-secondary', ch.secondary);
      anchor.style.setProperty('--orb-glow', ch.glow);

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'sb-orb-button';
      btn.id = `sb-orb-${ch.id}`;
      btn.setAttribute('aria-label', `${ch.fullName}: ${ch.shortMetric} at ${ch.zLabel}`);
      btn.innerHTML = `
        <span class="sb-orb-halo" aria-hidden="true"></span>
        <span class="sb-wave-host" aria-hidden="true"></span>
        <span class="sb-orb">
          <span class="sb-orb-roughness" aria-hidden="true"></span>
          <span class="sb-glyph-stage" aria-hidden="true">
            <span class="sb-glyph-layer back">${ch.svg.back}</span>
            <span class="sb-glyph-layer mid">${ch.svg.mid}</span>
            <span class="sb-glyph-layer front">${ch.svg.front}</span>
            <span class="sb-glyph-layer glint">${ch.svg.glint}</span>
          </span>
        </span>
      `;

      const meta = document.createElement('div');
      meta.className = 'sb-orb-meta';
      meta.innerHTML = `
        <span class="sb-orb-label">${ch.name}</span>
        <span class="sb-orb-sub"><strong>${ch.shortMetric}</strong><span>${ch.zDepth >= 0 ? '+' : ''}${ch.zDepth}px</span></span>
      `;

      anchor.appendChild(btn);
      anchor.appendChild(meta);
      constellationEl.appendChild(anchor);

      const node = {
        channel: ch, anchor, btn,
        waveHost: btn.querySelector('.sb-wave-host'),
        hovered: false, yaw: 0, pitch: 0, hoverMix: 0, pulseLift: 0
      };

      anchor.addEventListener('pointerenter', () => { node.hovered = true; });
      anchor.addEventListener('pointerleave', () => { node.hovered = false; });
      btn.addEventListener('click', () => {
        triggerShockwave(node, ch.accent, ch.secondary);
        spawnPhoton(node, ch.accent);
        selectChannel(ch.id);
      });

      return node;
    });
  }

  /* ---------- 5. HUD Readout & Sparklines ---------- */
  const tweenIds = new Map();
  function tweenNum(el, target, fmt, duration = 400) {
    if (!el) return;
    const prev = parseFloat(el.dataset.val ?? target);
    el.dataset.val = String(target);
    if (!state.driftEnabled && state.reducedByOS) { el.textContent = fmt(target); return; }
    const start = performance.now();
    if (tweenIds.has(el.id)) cancelAnimationFrame(tweenIds.get(el.id));
    function step(now) {
      const p = Math.min((now - start) / duration, 1);
      el.textContent = fmt(prev + (target - prev) * (1 - Math.pow(1 - p, 3)));
      if (p < 1) tweenIds.set(el.id, requestAnimationFrame(step));
      else tweenIds.delete(el.id);
    }
    tweenIds.set(el.id, requestAnimationFrame(step));
  }

  function renderSpark(svgId, vals, color) {
    const svg = $(svgId);
    if (!svg) return;
    const w = 180, h = 22, pad = 3;
    const min = Math.min(...vals), max = Math.max(...vals);
    const span = Math.max(max - min, 0.01);
    const pts = vals.map((v, i) => [(i / (vals.length - 1)) * w, h - pad - ((v - min) / span) * (h - pad * 2)]);
    const lineD = pts.map((p, i) => `${i === 0 ? 'M' : 'L'}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ');
    const areaD = `${lineD} L${w},${h} L0,${h} Z`;
    const last = pts[pts.length - 1];
    svg.innerHTML = `
      <defs>
        <linearGradient id="sb-sp-${svgId}" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="${color}" stop-opacity="0.34"/>
          <stop offset="100%" stop-color="${color}" stop-opacity="0"/>
        </linearGradient>
      </defs>
      <path d="${areaD}" fill="url(#sb-sp-${svgId})"/>
      <path d="${lineD}" fill="none" stroke="${color}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="${last[0].toFixed(1)}" cy="${last[1].toFixed(1)}" r="2.6" fill="#FFFFFF" stroke="${color}" stroke-width="1.5"/>
    `;
  }

  function flashKpis() {
    ['sbKpi1', 'sbKpi2', 'sbKpi3'].forEach((id) => {
      const el = $(id);
      if (!el) return;
      el.classList.remove('flash');
      void el.offsetWidth;
      el.classList.add('flash');
      setTimeout(() => el.classList.remove('flash'), 340);
    });
  }

  function selectChannel(id) {
    state.activeId = id;
    const item = id === 'blended' ? BLENDED : CHANNELS.find((c) => c.id === id) || BLENDED;
    document.documentElement.style.setProperty('--vfx-accent', item.accent);
    document.documentElement.style.setProperty('--vfx-secondary', item.secondary);
    document.documentElement.style.setProperty('--vfx-glow', item.glow);
    state.tintTarget = hexToRgb(item.accent);

    state.orbNodes.forEach((n) => n.anchor.classList.toggle('is-active', n.channel.id === id));
    if ($('sbBtnBlended')) $('sbBtnBlended').classList.toggle('active', id === 'blended');

    $('sbHudMode').textContent = id === 'blended' ? 'StudioBlend · UI/UX · Video · Graphic Design' : `Active Discipline · ${item.fullName}`;
    $('sbKpi1Label').textContent = item.roasLabel;
    $('sbKpi1Tag').textContent = id === 'blended' ? 'BLENDED' : 'ISOLATED';
    tweenNum($('sbKpi1Val'), item.roasVal, (v) => `${v.toFixed(2)}${item.roasUnit}`);
    $('sbKpi1Delta').textContent = item.roasDelta;

    $('sbKpi2Label').textContent = item.velLabel;
    tweenNum($('sbKpi2Val'), item.velVal, (v) => `${item.velPrefix || ''}${Math.round(v)}${item.velUnit}`);
    $('sbKpi2Delta').textContent = item.velDelta;

    tweenNum($('sbKpi3Val'), item.rigsVal, (v) => `${Math.round(v)}${item.rigsSuffix}`);
    $('sbKpi3Delta').textContent = item.rigsDelta;
    $('sbRigFill').style.width = `${item.rigLoad}%`;
    $('sbRigSub').textContent = item.rigSub;

    renderSpark('sbSpark1', item.sparkRoas, item.accent);
    renderSpark('sbSpark2', item.sparkVel, item.secondary);

    $('sbReadoutName').textContent = item.fullName || item.name;
    $('sbReadoutZ').textContent = item.zLabel;
    $('sbReadoutDesc').textContent = item.desc;
    item.stats.forEach((s, i) => {
      $(`sbMs${i + 1}L`).textContent = s.label;
      $(`sbMs${i + 1}V`).textContent = s.value;
    });
    flashKpis();
  }

  /* ---------- 6. Shockwaves & Staggered Signal Burst ---------- */
  function triggerShockwave(node, primary, secondary) {
    node.pulseLift = 1.0;
    node.anchor.classList.add('is-bursting');
    setTimeout(() => node.anchor.classList.remove('is-bursting'), 680);

    [primary, secondary, '#FFFFFF'].forEach((col, i) => {
      const ring = document.createElement('span');
      ring.className = `sb-wave-ring ${i > 0 ? 'ring-chroma' : ''}`;
      ring.style.setProperty('--wave-color', col);
      ring.style.animationDelay = `${i * 75}ms`;
      node.waveHost.appendChild(ring);
      setTimeout(() => ring.remove(), 1250);
    });
  }

  function spawnPhoton(node, colorHex) {
    const cRect = canvas.getBoundingClientRect();
    const bRect = node.btn.getBoundingClientRect();
    const hudEl = document.querySelector('.sb-hud-panel');
    if (!hudEl) return;
    const hRect = hudEl.getBoundingClientRect();
    state.photons.push({
      sx: bRect.left + bRect.width * 0.5 - cRect.left,
      sy: bRect.top + bRect.height * 0.5 - cRect.top,
      ex: hRect.left + hRect.width * 0.5 - cRect.left,
      ey: hRect.top + hRect.height * 0.36 - cRect.top,
      t: 0, speed: 0.03 + Math.random() * 0.012, color: colorHex, curve: (Math.random() - 0.5) * 140
    });
  }

  function launchBurst() {
    if (state.isBursting) return;
    state.isBursting = true;
    state.burstCount += 1;
    state.burstEnergy = 1.0;
    if ($('sbBurstCount')) $('sbBurstCount').textContent = `Bursts: ${state.burstCount}`;
    if (heroTitleEl) {
      heroTitleEl.classList.add('chroma-surge');
      setTimeout(() => heroTitleEl.classList.remove('chroma-surge'), 950);
    }
    const medallion = $('sbLogoMedallion');
    if (medallion) {
      medallion.classList.remove('is-burst-spin');
      void medallion.offsetWidth;
      medallion.classList.add('is-burst-spin');
      setTimeout(() => medallion.classList.remove('is-burst-spin'), 1000);
    }
    ['ads', 'analytics', 'social', 'search', 'vfx', 'crm'].forEach((id, i) => {
      setTimeout(() => {
        const node = state.orbNodes.find((n) => n.channel.id === id);
        if (!node) return;
        triggerShockwave(node, node.channel.accent, node.channel.secondary);
        spawnPhoton(node, node.channel.accent);
        if (i === 0 || i === 5) flashKpis();
      }, i * 125);
    });
    setTimeout(() => { state.isBursting = false; }, 1230);
  }

  /* ---------- 7. Volumetric Caustic Canvas (Blue / White / Gold ONLY) ---------- */
  let cW = 1280, cH = 720;
  const motes = Array.from({ length: 44 }, (_, i) => ({
    x: Math.random(), y: Math.random(), r: 1.2 + Math.random() * 3.4,
    speed: 0.008 + Math.random() * 0.015, phase: Math.random() * Math.PI * 2,
    hue: i % 3 === 0 ? '212,168,83' : (i % 3 === 1 ? '96,165,250' : '255,255,255'),
    alpha: 0.14 + Math.random() * 0.28
  }));

  function resize() {
    const rect = canvas.parentElement.getBoundingClientRect();
    state.dpr = Math.min(window.devicePixelRatio || 1, 2);
    cW = Math.max(320, Math.round(rect.width));
    cH = Math.max(320, Math.round(rect.height));
    canvas.width = Math.round(cW * state.dpr);
    canvas.height = Math.round(cH * state.dpr);
    ctx.setTransform(state.dpr, 0, 0, state.dpr, 0, 0);
    applyMotionUI();
  }

  function drawCaustics(t) {
    ctx.clearRect(0, 0, cW, cH);
    state.tint.r += (state.tintTarget.r - state.tint.r) * 0.04;
    state.tint.g += (state.tintTarget.g - state.tint.g) * 0.04;
    state.tint.b += (state.tintTarget.b - state.tint.b) * 0.04;
    state.burstEnergy = Math.max(0, state.burstEnergy - 0.015);

    const px = state.pointerX * 36;
    const py = state.pointerY * 24;
    const boost = 1 + state.burstEnergy * 0.5;

    ctx.save();
    ctx.globalCompositeOperation = 'screen';

    const clouds = [
      { x: cW * (0.22 + Math.sin(t * 0.22) * 0.05) + px * 0.6, y: cH * (0.34 + Math.cos(t * 0.19) * 0.05) + py * 0.5, r: cW * 0.40, col: '29,78,216', a: 0.26 * boost },
      { x: cW * (0.78 + Math.cos(t * 0.18) * 0.05) - px * 0.5, y: cH * (0.32 + Math.sin(t * 0.24) * 0.05) + py * 0.4, r: cW * 0.39, col: '59,130,246', a: 0.20 * boost },
      { x: cW * (0.50 + Math.sin(t * 0.16) * 0.04) + px * 0.7, y: cH * 0.24 + py * 0.4, r: cW * 0.30, col: '212,168,83', a: 0.16 * boost },
      { x: cW * 0.50 + px * 0.3, y: cH * 0.78 - py * 0.4, r: cW * 0.30, col: '96,165,250', a: 0.10 * boost }
    ];

    for (const cl of clouds) {
      const g = ctx.createRadialGradient(cl.x, cl.y, 0, cl.x, cl.y, cl.r);
      g.addColorStop(0, `rgba(${cl.col}, ${cl.a.toFixed(3)})`);
      g.addColorStop(0.55, `rgba(${cl.col}, ${(cl.a * 0.28).toFixed(3)})`);
      g.addColorStop(1, `rgba(${cl.col}, 0)`);
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(cl.x, cl.y, cl.r, 0, Math.PI * 2);
      ctx.fill();
    }

    // Subtle Volumetric Gold & Royal Blue God-Ray Sweeps behind logo centerpiece
    const rayCx = cW * 0.5 + px * 0.55;
    const rayCy = cH * 0.28 + py * 0.35;
    for (let i = 0; i < 4; i++) {
      const angle = -0.45 + i * 0.30 + (state.driftEnabled ? Math.sin(t * 0.32 + i * 1.1) * 0.08 : 0);
      const len = cW * 0.72;
      const spread = 0.085 + (i % 2) * 0.03;
      const rg = ctx.createLinearGradient(rayCx, rayCy, rayCx + Math.sin(angle) * len, rayCy + Math.cos(angle) * len);
      const col = i % 2 === 0 ? '212,168,83' : '96,165,250';
      rg.addColorStop(0, `rgba(${col}, ${(0.085 * boost).toFixed(3)})`);
      rg.addColorStop(0.55, `rgba(${col}, ${(0.032 * boost).toFixed(3)})`);
      rg.addColorStop(1, `rgba(${col}, 0)`);
      ctx.fillStyle = rg;
      ctx.beginPath();
      ctx.moveTo(rayCx, rayCy);
      ctx.lineTo(rayCx + Math.sin(angle - spread) * len, rayCy + Math.cos(angle - spread) * len);
      ctx.lineTo(rayCx + Math.sin(angle + spread) * len, rayCy + Math.cos(angle + spread) * len);
      ctx.closePath();
      ctx.fill();
    }

    const ribbons = [
      { yBase: 0.28, amp: 56, freq: 2.1, phase: 0.0, col: '212,168,83', w: 2.0, alpha: 0.18 * boost },
      { yBase: 0.42, amp: 70, freq: 1.7, phase: 1.4, col: '96,165,250', w: 2.4, alpha: 0.20 * boost },
      { yBase: 0.58, amp: 58, freq: 2.3, phase: 2.8, col: '255,255,255', w: 1.2, alpha: 0.11 * boost },
      { yBase: 0.52, amp: 84, freq: 1.4, phase: 4.1, col: '29,78,216', w: 2.2, alpha: 0.22 * boost }
    ];

    ribbons.forEach((rb, ri) => {
      ctx.beginPath();
      for (let i = 0; i <= 28; i++) {
        const u = i / 28;
        const x = u * cW;
        const y = cH * rb.yBase + Math.sin(u * Math.PI * rb.freq + t * (0.45 + ri * 0.08) + rb.phase) * rb.amp + Math.cos(u * Math.PI * 3.1 - t * 0.32 + ri) * (rb.amp * 0.34) + py * 0.45;
        if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = `rgba(${rb.col}, ${rb.alpha.toFixed(3)})`;
      ctx.lineWidth = rb.w * (1 + state.burstEnergy * 0.7);
      ctx.shadowBlur = 18 + state.burstEnergy * 24;
      ctx.shadowColor = `rgba(${rb.col}, 0.55)`;
      ctx.stroke();
    });
    ctx.shadowBlur = 0;

    for (const m of motes) {
      const dx = state.driftEnabled ? Math.sin(t * m.speed * 10 + m.phase) * 0.024 : 0;
      const dy = state.driftEnabled ? Math.cos(t * m.speed * 8 + m.phase) * 0.022 : 0;
      const x = (m.x + dx) * cW + px * (m.r * 0.16);
      const y = (m.y + dy) * cH + py * (m.r * 0.16);
      const tw = 0.72 + Math.sin(t * 1.4 + m.phase) * 0.28;
      const grad = ctx.createRadialGradient(x, y, 0, x, y, m.r * 2.8);
      grad.addColorStop(0, `rgba(${m.hue}, ${(m.alpha * tw * boost).toFixed(3)})`);
      grad.addColorStop(1, `rgba(${m.hue}, 0)`);
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(x, y, m.r * 2.8, 0, Math.PI * 2);
      ctx.fill();
    }

    for (let i = state.photons.length - 1; i >= 0; i--) {
      const p = state.photons[i];
      p.t += p.speed;
      if (p.t >= 1) { state.photons.splice(i, 1); continue; }
      const ease = 1 - Math.pow(1 - p.t, 2.2);
      const mx = (p.sx + p.ex) * 0.5 + p.curve;
      const my = (p.sy + p.ey) * 0.5 - Math.abs(p.curve) * 0.24;
      const bx = (1 - ease) * (1 - ease) * p.sx + 2 * (1 - ease) * ease * mx + ease * ease * p.ex;
      const by = (1 - ease) * (1 - ease) * p.sy + 2 * (1 - ease) * ease * my + ease * ease * p.ey;
      const rgb = hexToRgb(p.color);
      const alpha = Math.sin(p.t * Math.PI);
      ctx.strokeStyle = `rgba(${rgb.r},${rgb.g},${rgb.b},${(alpha * 0.58).toFixed(3)})`;
      ctx.lineWidth = 2.1;
      ctx.beginPath(); ctx.moveTo(p.sx, p.sy); ctx.quadraticCurveTo(mx, my, bx, by); ctx.stroke();
      const pg = ctx.createRadialGradient(bx, by, 0, bx, by, 18);
      pg.addColorStop(0, `rgba(255,255,255,${alpha.toFixed(3)})`);
      pg.addColorStop(0.4, `rgba(${rgb.r},${rgb.g},${rgb.b},${(alpha * 0.85).toFixed(3)})`);
      pg.addColorStop(1, `rgba(${rgb.r},${rgb.g},${rgb.b},0)`);
      ctx.fillStyle = pg; ctx.beginPath(); ctx.arc(bx, by, 18, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();
  }

  /* ---------- 8. Main Animation Loop ---------- */
  let animT = 0, lastNow = performance.now();
  function tick(now) {
    const dt = Math.min((now - lastNow) / 1000, 0.05);
    lastNow = now;
    if (state.driftEnabled) animT += dt;

    state.pointerX += (state.pointerTargetX - state.pointerX) * 0.085;
    state.pointerY += (state.pointerTargetY - state.pointerY) * 0.085;

    const scrollRatio = state.driftEnabled ? Math.min(window.scrollY / Math.max(window.innerHeight, 600), 1) : 0;
    const basePitch = (state.depthMode ? 17 : 0) + scrollRatio * 9;
    const baseYaw = state.depthMode ? -21 : 0;
    const baseScale = (state.depthMode ? 0.86 : 1) - scrollRatio * 0.04;
    const scrollLiftY = scrollRatio * -28;
    rigEl.style.transform = `translate3d(0, ${scrollLiftY.toFixed(1)}px, 0) scale(${baseScale.toFixed(3)}) rotateX(${(basePitch - state.pointerY * 4.5).toFixed(3)}deg) rotateY(${(baseYaw + state.pointerX * 6.5).toFixed(3)}deg)`;

    const medallionEl = $('sbLogoMedallion');
    if (medallionEl && !medallionEl.classList.contains('is-burst-spin') && !state.reducedByOS) {
      const mYaw = state.pointerX * 16;
      const mPitch = -state.pointerY * 14;
      const mFloat = state.driftEnabled ? Math.sin(animT * 1.4) * -4.5 : 0;
      medallionEl.style.transform = `perspective(900px) translate3d(0, ${mFloat.toFixed(2)}px, 24px) rotateX(${mPitch.toFixed(2)}deg) rotateY(${mYaw.toFixed(2)}deg)`;
    }

    const stacked = window.innerWidth < 1024;
    for (const node of state.orbNodes) {
      const ch = node.channel;
      const r = node.btn.getBoundingClientRect();
      const dx = Math.max(-1, Math.min(1, (state.clientX - (r.left + r.width * 0.5)) / Math.max(window.innerWidth * 0.42, 240)));
      const dy = Math.max(-1, Math.min(1, (state.clientY - (r.top + r.height * 0.5)) / Math.max(window.innerHeight * 0.42, 240)));

      node.yaw += ((node.hovered ? dx * 26 : dx * 13) - node.yaw) * 0.12;
      node.pitch += ((node.hovered ? -dy * 22 : -dy * 11) - node.pitch) * 0.12;
      node.hoverMix += ((node.hovered ? 1 : 0) - node.hoverMix) * 0.15;
      node.pulseLift *= 0.88;

      const omega = 2 * Math.PI * ch.freqHz;
      const bobY = state.driftEnabled ? Math.sin(animT * omega + ch.phase) * ch.bobAmp : 0;
      const bobX = state.driftEnabled ? Math.cos(animT * omega * 0.5 + ch.phase) * (ch.bobAmp * 0.42) : 0;
      const bobRoll = state.driftEnabled ? Math.sin(animT * omega * 0.7 + ch.phase) * 2.1 : 0;

      const zBase = stacked ? (ch.zDepth > 40 ? 28 : 8) : ch.zDepth;
      const zFinal = zBase + (node.anchor.classList.contains('is-active') ? 22 : 0) + node.hoverMix * 36 + node.pulseLift * 24;
      const scale = 1 + node.hoverMix * 0.085 + node.pulseLift * 0.09 + (node.anchor.classList.contains('is-active') ? 0.035 : 0);

      node.anchor.style.transform =
        `translate3d(${bobX.toFixed(2)}px, ${bobY.toFixed(2)}px, ${zFinal.toFixed(2)}px) ` +
        `rotateX(${node.pitch.toFixed(2)}deg) rotateY(${node.yaw.toFixed(2)}deg) rotateZ(${bobRoll.toFixed(2)}deg) scale(${scale.toFixed(3)})`;

      if (!stacked && ch.zDepth < 0 && !node.anchor.classList.contains('is-active')) {
        const blurPx = (1 - node.hoverMix) * (Math.abs(ch.zDepth) / 72);
        node.anchor.style.filter = blurPx > 0.04 ? `blur(${blurPx.toFixed(2)}px)` : 'none';
        node.anchor.style.opacity = (0.88 + node.hoverMix * 0.12).toFixed(2);
      } else {
        node.anchor.style.filter = 'none';
        node.anchor.style.opacity = '1';
      }

      node.anchor.style.setProperty('--sheen-x', `${Math.max(12, Math.min(88, 50 - dx * 34)).toFixed(1)}%`);
      node.anchor.style.setProperty('--sheen-y', `${Math.max(10, Math.min(84, 44 - dy * 34)).toFixed(1)}%`);
    }

    drawCaustics(animT);
    requestAnimationFrame(tick);
  }

  /* ---------- 9. Controls ---------- */
  window.addEventListener('pointermove', (e) => {
    state.clientX = e.clientX; state.clientY = e.clientY;
    state.pointerTargetX = (e.clientX / window.innerWidth) * 2 - 1;
    state.pointerTargetY = (e.clientY / window.innerHeight) * 2 - 1;
  }, { passive: true });
  window.addEventListener('pointerleave', () => { state.pointerTargetX = 0; state.pointerTargetY = 0; });
  window.addEventListener('resize', resize);

  $('sbBtnBurst')?.addEventListener('click', launchBurst);
  $('sbLogoMedallion')?.addEventListener('click', launchBurst);
  $('sbBtnBlended')?.addEventListener('click', () => selectChannel('blended'));
  $('sbToggleDepth')?.addEventListener('click', () => {
    state.depthMode = !state.depthMode;
    heroEl.classList.toggle('depth-mode', state.depthMode);
    $('sbToggleDepth').setAttribute('aria-pressed', String(state.depthMode));
  });
  $('sbToggleMotion')?.addEventListener('click', () => {
    state.driftEnabled = !state.driftEnabled;
    applyMotionUI();
  });

  buildOrbs();
  resize();
  applyMotionUI();
  selectChannel('blended');
  requestAnimationFrame(tick);

  /* ---------- 10. Interactive Client Review Box (Overall Tamil Nadu) ---------- */
  const REVIEW_STORE_KEY = 'sb_client_reviews_v1';
  const BASE_REVIEWS = [
    { name: 'Karthik Raj', city: 'Jolarpettai, Tirupattur', service: 'UI/UX Design', rating: 5 },
    { name: 'Ramesh Kumar', city: 'T. Nagar, Chennai', service: 'Social Media & Reels', rating: 5 },
    { name: 'Priya Mohan', city: 'Anna Nagar, Chennai', service: 'Graphic Design & Brand Kit', rating: 5 },
    { name: 'Santhosh Venkatesan', city: 'Chennai, TN', service: 'Video Editing & Reels', rating: 5 }
  ];
  const STAR_LABELS = { 1: '1 / 5 — Needs work', 2: '2 / 5 — Fair', 3: '3 / 5 — Good', 4: '4 / 5 — Very Good', 5: '5 / 5 — Excellent!' };

  function esc(str) {
    return String(str).replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
  }
  function loadSavedReviews() {
    try { const parsed = JSON.parse(localStorage.getItem(REVIEW_STORE_KEY) || '[]'); return Array.isArray(parsed) ? parsed : []; } catch { return []; }
  }
  function saveReviews(list) {
    try { localStorage.setItem(REVIEW_STORE_KEY, JSON.stringify(list)); } catch { /* ignore */ }
  }

  function initReviewBox() {
    const grid = $('reviewsGrid');
    const form = $('sbReviewForm');
    if (!grid || !form) return;
    const starBtns = Array.from(form.querySelectorAll('.sb-star-btn'));
    const starLabel = $('sbStarLabel');
    const statusEl = $('sbReviewStatus');
    const scoreNum = $('sbAvgRating');
    const scoreMeta = $('sbReviewCountText');
    let selectedStars = 5;

    function updateStarUI(val) {
      selectedStars = val;
      starBtns.forEach((b) => {
        const s = Number(b.dataset.star);
        b.classList.toggle('active', s <= val);
        b.setAttribute('aria-pressed', String(s === val));
      });
      if (starLabel) starLabel.textContent = STAR_LABELS[val] || `${val} / 5`;
    }

    function updateSummary(saved) {
      const all = [...BASE_REVIEWS.map((r) => r.rating), ...saved.map((r) => r.rating)];
      const avg = all.reduce((a, b) => a + b, 0) / Math.max(all.length, 1);
      if (scoreNum) scoreNum.textContent = `${avg.toFixed(1)}★`;
      if (scoreMeta) scoreMeta.textContent = `Based on ${30 + saved.length}+ verified clients across Jolarpettai & Tamil Nadu`;
    }

    function renderReviewCard(item, animate = false) {
      const card = document.createElement('blockquote');
      card.className = `quote-card glass-card reveal is-visible${animate ? ' is-new-review' : ''}`;
      card.innerHTML = `
        <span class="review-service-tag">${esc(item.service)}</span>
        <div class="stars" aria-label="${item.rating} out of 5 stars">${'★'.repeat(item.rating)}${'☆'.repeat(5 - item.rating)}</div>
        <p>&ldquo;${esc(item.text)}&rdquo;</p>
        <footer><strong>${esc(item.name)}</strong><span>${esc(item.city)} &bull; Verified Review</span></footer>
      `;
      grid.prepend(card);
    }

    const saved = loadSavedReviews();
    saved.forEach((r) => renderReviewCard(r, false));
    updateSummary(saved);
    updateStarUI(5);
    starBtns.forEach((btn) => btn.addEventListener('click', () => updateStarUI(Number(btn.dataset.star))));

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = ($('revName')?.value || '').trim();
      const city = ($('revCity')?.value || '').trim() || 'Jolarpettai, Tamil Nadu';
      const service = ($('revService')?.value || 'UI/UX Design').trim();
      const text = ($('revText')?.value || '').trim();
      if (!name || !text) { if (statusEl) statusEl.textContent = 'Please enter your name and review message.'; return; }
      const entry = { name, city, service, rating: selectedStars, text, ts: Date.now() };
      const current = loadSavedReviews();
      current.push(entry);
      saveReviews(current);
      renderReviewCard(entry, true);
      updateSummary(current);
      form.reset();
      updateStarUI(5);
      if (statusEl) statusEl.textContent = '✓ Thank you! Your review is now live above.';
    });

    $('sbSendReviewWa')?.addEventListener('click', () => {
      const name = ($('revName')?.value || '').trim() || 'Client';
      const city = ($('revCity')?.value || '').trim() || 'Tamil Nadu';
      const service = ($('revService')?.value || 'UI/UX Design').trim();
      const text = ($('revText')?.value || '').trim() || 'Loved working with StudioBlend!';
      window.open(`https://wa.me/918610511096?text=${encodeURIComponent(`Hi Logeshwaran (StudioBlend),\n\nClient Review (${selectedStars}/5 Stars)\nName: ${name}\nLocation: ${city}\nService: ${service}\nReview: "${text}"`)}`, '_blank', 'noopener,noreferrer');
    });
  }
  initReviewBox();

  /* ---------- 11. 3D Scroll Reveal Observer ---------- */
  if ('IntersectionObserver' in window) {
    const revIO = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) { en.target.classList.add('is-visible'); revIO.unobserve(en.target); }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll('.reveal, .section-head').forEach((el) => revIO.observe(el));
  } else {
    document.querySelectorAll('.reveal, .section-head').forEach((el) => el.classList.add('is-visible'));
  }

  /* ---------- 12. Cursor-Tracking 3D Card Spotlight ---------- */
  document.querySelectorAll('.bento-card, .work-card, .price-card, .quote-card, .process-step, .sb-review-box').forEach((card) => {
    card.addEventListener('pointermove', (e) => {
      const r = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${(e.clientX - r.left).toFixed(1)}px`);
      card.style.setProperty('--my', `${(e.clientY - r.top).toFixed(1)}px`);
    }, { passive: true });
  });

  /* ---------- 13. Subtle Magnetic Pull on Primary Gold CTAs ---------- */
  if (!window.matchMedia('(hover: none), (pointer: coarse)').matches) {
    document.querySelectorAll('.sb-btn-burst, .nav-actions .btn-primary').forEach((btn) => {
      btn.addEventListener('pointermove', (e) => {
        if (!state.driftEnabled) return;
        const r = btn.getBoundingClientRect();
        const x = (e.clientX - (r.left + r.width * 0.5)) * 0.16;
        const y = (e.clientY - (r.top + r.height * 0.5)) * 0.18;
        btn.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) scale(1.03)`;
      });
      btn.addEventListener('pointerleave', () => { btn.style.transform = ''; });
    });
  }

  /* ---------- 14. Floating Chapter Progress Rail ---------- */
  const railChapters = [
    { id: 'hero', label: 'Overview' },
    { id: 'services', label: 'Services' },
    { id: 'seo-engine', label: 'SEO / GEO' },
    { id: 'work', label: 'Portfolio' },
    { id: 'founder', label: 'Founder' },
    { id: 'pricing', label: 'Pricing' },
    { id: 'reviews', label: 'Reviews' },
    { id: 'faq', label: 'FAQ' }
  ].filter((c) => document.getElementById(c.id));

  if (railChapters.length > 0 && !document.querySelector('.sb-chapter-rail')) {
    const rail = document.createElement('nav');
    rail.className = 'sb-chapter-rail';
    rail.setAttribute('aria-label', 'Page sections');
    rail.innerHTML = railChapters
      .map((c, idx) => `<a href="#${c.id}" class="sb-rail-dot${idx === 0 ? ' active' : ''}" data-target="${c.id}" data-label="${c.label}" aria-label="Jump to ${c.label}"></a>`)
      .join('');
    document.body.appendChild(rail);

    const dots = Array.from(rail.querySelectorAll('.sb-rail-dot'));
    const syncRail = () => {
      const mid = window.scrollY + window.innerHeight * 0.38;
      let activeId = railChapters[0].id;
      for (const ch of railChapters) {
        const sec = document.getElementById(ch.id);
        if (sec && sec.offsetTop <= mid) activeId = ch.id;
      }
      dots.forEach((d) => d.classList.toggle('active', d.dataset.target === activeId));
    };
    window.addEventListener('scroll', syncRail, { passive: true });
    syncRail();
  }
})();
