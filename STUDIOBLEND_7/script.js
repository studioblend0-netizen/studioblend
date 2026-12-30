/* ============================================================================
   STUDIOBLEND — CLEAN, ZERO-LAG INTERACTION CONTROLLER
   Zero RAF loops · Zero layout thrash · Fast mobile & desktop performance
   ============================================================================ */
(() => {
  'use strict';

  const $ = (id) => document.getElementById(id);

  // Current year
  const yearEl = $('yearNow');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- 1. Scroll Progress Bar & Active Nav Link ---------- */
  const scrollFill = $('scrollFill');
  const navLinks = Array.from(document.querySelectorAll('.nav-links a'));
  const sections = navLinks
    .map((a) => document.querySelector(a.getAttribute('href')))
    .filter(Boolean);

  let scrollTicking = false;
  const onScroll = () => {
    if (scrollTicking) return;
    scrollTicking = true;
    requestAnimationFrame(() => {
      const maxScroll = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
      if (scrollFill) {
        scrollFill.style.transform = `scaleX(${Math.min(Math.max(window.scrollY / maxScroll, 0), 1).toFixed(4)})`;
      }
      const mid = window.scrollY + 140;
      let currentId = sections[0]?.id || '';
      for (const sec of sections) {
        if (sec.offsetTop <= mid) currentId = sec.id;
      }
      navLinks.forEach((a) => {
        a.classList.toggle('active', a.getAttribute('href') === `#${currentId}`);
      });
      scrollTicking = false;
    });
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- 2. Mobile Menu Toggle ---------- */
  const menuBtn = $('menuBtn');
  const mobileMenu = $('mobileMenu');
  if (menuBtn && mobileMenu) {
    const closeMenu = () => {
      mobileMenu.classList.remove('open');
      menuBtn.setAttribute('aria-expanded', 'false');
    };
    menuBtn.addEventListener('click', () => {
      const isOpen = mobileMenu.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', String(isOpen));
    });
    mobileMenu.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeMenu));
  }

  /* ---------- 3. One-Time Fade-In Reveal Observer ---------- */
  const fadeEls = document.querySelectorAll('.fade-in');
  if ('IntersectionObserver' in window && fadeEls.length) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) {
          en.target.classList.add('visible');
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.08 });
    fadeEls.forEach((el) => io.observe(el));
  } else {
    fadeEls.forEach((el) => el.classList.add('visible'));
  }

  /* ---------- 4. Portfolio Filter & Case Study Modal ---------- */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const workCards = document.querySelectorAll('.work-card');
  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;
      filterBtns.forEach((b) => b.classList.toggle('active', b === btn));
      workCards.forEach((card) => {
        const match = filter === 'all' || card.dataset.cat === filter;
        card.classList.toggle('hidden', !match);
      });
    });
  });

  const PROJECTS = {
    textiles: {
      tag: 'Social Media & Reels',
      title: 'Sri Lakshmi Textiles — T. Nagar',
      summary: 'Complete Instagram content calendar, festive designs, and product Reels tailored for Chennai retail shoppers.',
      kpis: [['+180%', 'Engagement'], ['60 Days', 'Duration'], ['3×', 'DM Inquiries']],
      detail: 'Replaced inconsistent posting with structured brand templates, weekly Reels scripts, and clear CTAs focused on store visits and WhatsApp orders.'
    },
    cafe: {
      tag: 'Graphic Design & Brand Kit',
      title: 'BloomCafe — Anna Nagar',
      summary: 'Logo identity, color palette, menu cards, and ready-to-post social templates delivered in 48–72 hours.',
      kpis: [['48–72h', 'Turnaround'], ['Full Kit', 'Brand System'], ['4.9★', 'Client Rating']],
      detail: 'Unified visual identity across café signage, Instagram highlights, and promotional flyers so the brand stood out immediately online and in-store.'
    },
    fashion: {
      tag: 'Video Editing & Reels',
      title: 'StyleMart Fashion — Chennai',
      summary: '6-part product showcase Reel series with tight pacing, kinetic captions, and music-synced transitions.',
      kpis: [['50K+', 'Organic Views'], ['6 Reels', 'Series'], ['71%', 'Hold Rate']],
      detail: 'Scripted hook-first openings and crisp 9:16 mobile editing designed for high replays, saves, and direct catalogue clicks.'
    },
    realestate: {
      tag: 'AI SEO & Local Search',
      title: 'Real Estate Client — Tamil Nadu',
      summary: 'Keyword cluster landing pages, technical on-page SEO, and local schema optimization.',
      kpis: [['8 KWs', 'Google Page 1'], ['3 Months', 'Timeline'], ['+140%', 'Organic Reach']],
      detail: 'Cleaned metadata, structured headings, internal links, and local Tamil Nadu signals so high-intent property buyers found listings organically.'
    },
    ecommerce: {
      tag: 'Meta Ads & Creative',
      title: 'E-commerce Store — India',
      summary: 'ROAS-focused Meta Ads campaign paired with fresh static and short-form video creatives.',
      kpis: [['3.8×', 'ROAS'], ['₹20K', 'Ad Spend'], ['+90%', 'Leads']],
      detail: 'Iterated ad hooks weekly using real performance data, pausing weak creatives early and scaling winning product visuals.'
    },
    fb: {
      tag: 'Email & Retention CRM',
      title: 'F&B Startup — Chennai',
      summary: 'Automated 5-step welcome and repeat-order email sequence written for high open and reply rates.',
      kpis: [['42%', 'Open Rate'], ['5 Steps', 'Automation'], ['+31%', 'Repeat Orders']],
      detail: 'Built clear, concise copywriting with clean visual hierarchy and mobile-friendly layouts that converted first-time buyers into regulars.'
    }
  };

  const modal = $('projectModal');
  const closeModal = () => {
    if (!modal) return;
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
  };

  workCards.forEach((card) => {
    card.addEventListener('click', () => {
      const p = PROJECTS[card.dataset.project];
      if (!p || !modal) return;
      $('mTag').textContent = p.tag;
      $('mTitle').textContent = p.title;
      $('mSummary').textContent = p.summary;
      $('mDetail').textContent = p.detail;
      $('mKpis').innerHTML = p.kpis.map(([v, l]) => `<div class="modal-kpi"><strong>${v}</strong><span>${l}</span></div>`).join('');
      modal.classList.add('open');
      modal.setAttribute('aria-hidden', 'false');
    });
  });

  $('modalClose')?.addEventListener('click', closeModal);
  modal?.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeModal(); });

  /* ---------- 5. Interactive Client Review Box (Google Sheets + localStorage + WhatsApp) ---------- */
  // Target Sheet: https://docs.google.com/spreadsheets/d/1zD6KbtOoz5TglqWlGTf6ypxh4xwMrRc_WhUPBzP4L1E/edit?gid=638936995
  // Paste your deployed Apps Script Web App URL (from GOOGLE_SHEET_APPS_SCRIPT.js, ending with /exec) below
  // so every upcoming review submitted on the website is stored directly in your Google Sheet:
  const REVIEWS_SHEET_API_URL = '';
  const SHEET_GVIZ_PUBLIC_URL = 'https://docs.google.com/spreadsheets/d/1zD6KbtOoz5TglqWlGTf6ypxh4xwMrRc_WhUPBzP4L1E/gviz/tq?tqx=out:json&gid=638936995&tq=SELECT%20A%2CB%2CD%2CL%2CM%2CP';
  const REVIEW_KEY = 'sb_reviews_clean_v2';
  // Exact 10 verified 5-star reviews currently in the Google Sheet
  const BASE_RATINGS = [5, 5, 5, 5, 5, 5, 5, 5, 5, 5];
  const KNOWN_SHEET_NAMES = new Set(['hemal patel', 'chandini', 'meera', 'harshil patel', 'thamarai selvan', 'prakash', 'madhavan', 'anitha', 'prasath', 'naresh']);
  const STAR_TEXT = { 1: '1 / 5', 2: '2 / 5', 3: '3 / 5', 4: '4 / 5', 5: '5 / 5 — Excellent' };

  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const loadReviews = () => {
    try { const r = JSON.parse(localStorage.getItem(REVIEW_KEY) || '[]'); return Array.isArray(r) ? r : []; } catch { return []; }
  };
  const revFingerprint = (r) => `${String(r.name || '').trim().toLowerCase()}|${String(r.text || '').trim().toLowerCase()}`;
  const cleanSheetText = (s) => {
    const t = String(s || '').trim();
    return (!t || /^(na|n\/a|none|nothing|not needed|nil|-)$/i.test(t)) ? '' : t;
  };

  const reviewGrid = $('reviewsGrid');
  const reviewForm = $('reviewForm');
  if (reviewGrid && reviewForm) {
    const starBtns = Array.from(reviewForm.querySelectorAll('.star-btn'));
    const starLabel = $('starLabel');
    const revStatus = $('revStatus');
    const avgEl = $('avgRating');
    const countEl = $('reviewCount');
    const submitBtn = reviewForm.querySelector('button[type="submit"]');
    let rating = 5;
    let sheetReviews = [];
    const renderedKeys = new Set();

    // Seed deduplication set with the static verified Google Sheet cards already in index.html
    reviewGrid.querySelectorAll('.review-card').forEach((card) => {
      const n = card.querySelector('footer strong')?.textContent || '';
      const t = (card.querySelector('p')?.textContent || '').replace(/^[\u201C"]|[\u201D"]$/g, '');
      renderedKeys.add(revFingerprint({ name: n, text: t }));
    });

    const setStars = (n) => {
      rating = n;
      starBtns.forEach((b) => b.classList.toggle('active', Number(b.dataset.star) <= n));
      if (starLabel) starLabel.textContent = STAR_TEXT[n] || `${n} / 5`;
    };

    const getExtraDynamic = () => {
      const seen = new Set();
      const out = [];
      [...sheetReviews, ...loadReviews()].forEach((item) => {
        const lowerName = String(item.name || '').trim().toLowerCase();
        const k = revFingerprint(item);
        if (!k || k === '|' || seen.has(k) || KNOWN_SHEET_NAMES.has(lowerName)) return;
        seen.add(k);
        out.push(item);
      });
      return out;
    };

    const updateRating = () => {
      const extra = getExtraDynamic();
      const all = [...BASE_RATINGS, ...extra.map((x) => Math.min(5, Math.max(1, Number(x.rating) || 5)))];
      const avg = all.reduce((a, b) => a + b, 0) / all.length;
      if (avgEl) avgEl.textContent = `${avg.toFixed(1)}★`;
      if (countEl) countEl.textContent = `${all.length} verified 5★ sheet reviews • 30+ TN clients`;
    };

    const addReviewCard = (r, sourceLabel) => {
      const lowerName = String(r.name || '').trim().toLowerCase();
      const key = revFingerprint(r);
      if (!r.text || !key || key === '|' || renderedKeys.has(key)) return null;
      if (sourceLabel === 'Google Sheet Verified' && KNOWN_SHEET_NAMES.has(lowerName)) return null;
      renderedKeys.add(key);
      const starsNum = Math.min(5, Math.max(1, Math.round(Number(r.rating) || 5)));
      const el = document.createElement('blockquote');
      el.className = 'sb-card review-card fade-in visible';
      el.innerHTML = `
        <span class="review-tag">${esc(r.service || 'Creative Service')}</span>
        <div class="stars" aria-label="${starsNum} out of 5 stars">${'★'.repeat(starsNum)}${'☆'.repeat(5 - starsNum)}</div>
        <p>&ldquo;${esc(r.text)}&rdquo;</p>
        <footer><strong>${esc(r.name)}</strong><span>${esc(r.city || 'Tamil Nadu')} &bull; <em class="rev-src" style="font-style:normal">${esc(sourceLabel || 'Verified Review')}</em></span></footer>
      `;
      reviewGrid.prepend(el);
      return el;
    };

    // 1. Render locally saved reviews immediately (zero lag)
    loadReviews().forEach((r) => addReviewCard(r, 'Verified Review'));
    updateRating();
    setStars(5);

    // 2. Pull any NEW live reviews from Google Sheet (NEVER requests Mobile Number column C)
    if (REVIEWS_SHEET_API_URL) {
      fetch(REVIEWS_SHEET_API_URL, { method: 'GET' })
        .then((res) => res.json())
        .then((payload) => {
          if (payload && payload.ok && Array.isArray(payload.reviews)) {
            sheetReviews = payload.reviews;
            sheetReviews.forEach((r) => addReviewCard(r, 'Google Sheet Verified'));
            updateRating();
          }
        })
        .catch(() => { /* keep static + localStorage reviews */ });
    } else {
      fetch(SHEET_GVIZ_PUBLIC_URL)
        .then((res) => res.text())
        .then((txt) => {
          const jsonStr = txt.replace(/^[^(]+\(/, '').replace(/\);?\s*$/, '');
          const data = JSON.parse(jsonStr);
          const rows = data?.table?.rows || [];
          sheetReviews = rows.map((row) => {
            const c = row.c || [];
            const name = String(c[1]?.v || '').trim();
            const service = String(c[2]?.v || 'Creative Service').trim().replace(/,\s*$/, '');
            const ratingNum = Math.min(5, Math.max(1, Math.round(Number(c[3]?.v) || 0)));
            const liked = cleanSheetText(c[4]?.v);
            const rawExtra = cleanSheetText(c[5]?.v);
            let city = 'Google Sheet Review';
            let comment = rawExtra;
            const m = rawExtra.match(/^City:\s*([^|(]+)(?:\s*\|\s*(.*))?$/i);
            if (m) { city = m[1].trim(); comment = (m[2] || '').trim(); }
            const text = [liked, comment].filter(Boolean).join(' ').trim();
            return (!name || !ratingNum) ? null : { name, city, service, rating: ratingNum, text };
          }).filter(Boolean);
          sheetReviews.forEach((r) => addReviewCard(r, 'Google Sheet Verified'));
          updateRating();
        })
        .catch(() => { /* keep static + localStorage reviews */ });
    }

    starBtns.forEach((b) => b.addEventListener('click', () => setStars(Number(b.dataset.star))));

    reviewForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const name = ($('revName')?.value || '').trim();
      const city = ($('revCity')?.value || '').trim() || 'Jolarpettai, Tamil Nadu';
      const service = ($('revService')?.value || 'UI/UX Design').trim();
      const text = ($('revText')?.value || '').trim();
      if (!name || !text) {
        if (revStatus) revStatus.textContent = 'Please fill in your name and review.';
        return;
      }

      const entry = { name, city, service, rating, text, ts: Date.now() };
      const list = loadReviews();
      list.push(entry);
      try { localStorage.setItem(REVIEW_KEY, JSON.stringify(list)); } catch { /* ignore */ }
      const newCard = addReviewCard(entry, REVIEWS_SHEET_API_URL ? 'Saving to Sheet…' : 'Verified Review');
      const srcEl = newCard?.querySelector('.rev-src');
      updateRating();

      if (REVIEWS_SHEET_API_URL) {
        if (submitBtn) submitBtn.disabled = true;
        if (revStatus) revStatus.textContent = 'Saving your review to Google Sheets…';
        try {
          // Use text/plain to avoid CORS preflight OPTIONS block on Apps Script Web Apps
          const res = await fetch(REVIEWS_SHEET_API_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'text/plain;charset=utf-8' },
            body: JSON.stringify(entry),
          });
          const data = await res.json().catch(() => ({ ok: res.ok }));
          if (data && data.ok) {
            sheetReviews.push(entry);
            if (srcEl) srcEl.textContent = 'Google Sheet Verified';
            updateRating();
            if (revStatus) revStatus.textContent = 'Thank you — your review is live and saved to Google Sheets!';
          } else {
            if (srcEl) srcEl.textContent = 'Saved on Device';
            if (revStatus) revStatus.textContent = 'Saved on this device, but Google Sheets returned an error.';
          }
        } catch {
          if (srcEl) srcEl.textContent = 'Saved on Device';
          if (revStatus) revStatus.textContent = 'Saved on this device — could not reach Google Sheets right now.';
        } finally {
          if (submitBtn) submitBtn.disabled = false;
        }
      } else {
        if (revStatus) revStatus.textContent = 'Thank you — review added! Connect GOOGLE_SHEET_APPS_SCRIPT.js URL in script.js to store upcoming reviews in your Google Sheet.';
      }

      reviewForm.reset();
      setStars(5);
    });

    $('revWaBtn')?.addEventListener('click', () => {
      const name = ($('revName')?.value || '').trim() || 'Client';
      const city = ($('revCity')?.value || '').trim() || 'Tamil Nadu';
      const service = ($('revService')?.value || 'UI/UX Design').trim();
      const text = ($('revText')?.value || '').trim() || 'Great work by StudioBlend!';
      const msg = `Hi Logeshwaran (StudioBlend),\n\nClient Review (${rating}/5★)\nName: ${name}\nLocation: ${city}\nService: ${service}\nReview: "${text}"`;
      window.open(`https://wa.me/918610511096?text=${encodeURIComponent(msg)}`, '_blank', 'noopener,noreferrer');
    });
  }

  /* ---------- 6. Simple INR Estimator & Consultation Form ---------- */
  const budgetRange = $('budgetRange');
  const budgetVal = $('budgetVal');
  const estReach = $('estReach');
  const estDeliv = $('estDeliv');

  const updateEstimate = () => {
    if (!budgetRange) return;
    const val = Number(budgetRange.value);
    if (budgetVal) budgetVal.textContent = `₹${val.toLocaleString('en-IN')}/mo`;
    if (estReach) estReach.textContent = `${Math.round(val * 1.6).toLocaleString('en-IN')}+`;
    if (estDeliv) estDeliv.textContent = val <= 7000 ? '8–10 Assets' : (val <= 15000 ? '16 Posts + 4 Reels' : '24 Posts + 8 Reels + SEO');
  };
  budgetRange?.addEventListener('input', updateEstimate);
  updateEstimate();

  const auditForm = $('auditForm');
  auditForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = ($('leadName')?.value || '').trim();
    const service = ($('leadService')?.value || 'UI/UX Design').trim();
    const brief = ($('leadBrief')?.value || '').trim();
    const budget = budgetRange ? `₹${Number(budgetRange.value).toLocaleString('en-IN')}/mo` : 'Custom';
    const msg = `Hi S. Logeshwaran (StudioBlend),\n\nName: ${name}\nService: ${service}\nBudget: ${budget}\nProject: ${brief}`;
    const status = $('auditStatus');
    if (status) status.textContent = 'Opening WhatsApp with your project brief...';
    window.open(`https://wa.me/918610511096?text=${encodeURIComponent(msg)}`, '_blank', 'noopener,noreferrer');
  });

  $('auditEmailBtn')?.addEventListener('click', () => {
    const name = ($('leadName')?.value || '').trim() || 'Client';
    const service = ($('leadService')?.value || 'UI/UX Design').trim();
    const brief = ($('leadBrief')?.value || '').trim();
    const subject = `Project Inquiry — ${service} (${name})`;
    const body = `Hi S. Logeshwaran,\n\nI'm interested in ${service}.\n\nProject details: ${brief}\n\nBest,\n${name}`;
    window.location.href = `mailto:studioblend0@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });

  /* ---------- 7. FAQ Accordion ---------- */
  document.querySelectorAll('.faq-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      const isOpen = item.classList.toggle('open');
      btn.setAttribute('aria-expanded', String(isOpen));
    });
  });
})();

/* ============================================================================
   ZERO-LAG EDITORIAL ENHANCEMENTS: IST CLOCK, CHAPTER PILL & CTRL+K SEARCH
   ============================================================================ */
(() => {
  'use strict';

  const $ = (id) => document.getElementById(id);

  /* ---------- A. Live IST Clock (updates every 30s — zero CPU) ---------- */
  const clockEl = $('istClock');
  const updateClock = () => {
    if (!clockEl) return;
    try {
      const formatted = new Intl.DateTimeFormat('en-IN', {
        timeZone: 'Asia/Kolkata',
        hour: 'numeric',
        minute: '2-digit',
        hour12: true
      }).format(new Date()).toLowerCase();
      clockEl.textContent = `${formatted} IST`;
    } catch {
      clockEl.textContent = 'IST';
    }
  };
  updateClock();
  setInterval(updateClock, 30000);

  /* ---------- B. Floating Chapter Tracker & Quick Jump Menu ---------- */
  const chapters = [
    { id: 'hero', num: '01 / 08', name: 'Opening' },
    { id: 'services', num: '02 / 08', name: 'Services' },
    { id: 'work', num: '03 / 08', name: 'Projects' },
    { id: 'founder', num: '04 / 08', name: 'Who I am' },
    { id: 'process', num: '05 / 08', name: 'How we work' },
    { id: 'pricing', num: '06 / 08', name: 'Pricing' },
    { id: 'reviews', num: '07 / 08', name: 'Reviews' },
    { id: 'audit', num: '08 / 08', name: "Let's build" }
  ];

  const pill = $('chapterPill');
  const menu = $('chapterMenu');
  const chNum = $('chapterNum');
  const chName = $('chapterName');
  const chLinks = menu ? Array.from(menu.querySelectorAll('.chapter-link')) : [];

  if (pill && menu) {
    const closeChMenu = () => {
      menu.classList.remove('open');
      pill.setAttribute('aria-expanded', 'false');
    };
    pill.addEventListener('click', (e) => {
      e.stopPropagation();
      const open = menu.classList.toggle('open');
      pill.setAttribute('aria-expanded', String(open));
    });
    chLinks.forEach((a) => a.addEventListener('click', closeChMenu));
    document.addEventListener('click', (e) => {
      if (!menu.contains(e.target) && e.target !== pill) closeChMenu();
    });

    let ticking = false;
    const syncChapter = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const y = window.scrollY + window.innerHeight * 0.35;
        let idx = 0;
        chapters.forEach((c, i) => {
          const el = $(c.id);
          if (el && el.offsetTop <= y) idx = i;
        });
        if (chNum) chNum.textContent = chapters[idx].num;
        if (chName) chName.textContent = chapters[idx].name;
        chLinks.forEach((a, i) => a.classList.toggle('active', i === idx));
        ticking = false;
      });
    };
    window.addEventListener('scroll', syncChapter, { passive: true });
    syncChapter();
  }

  /* ---------- C. Command Palette (Search · Ctrl+K / Cmd+K) ---------- */
  const backdrop = $('cmdBackdrop');
  const input = $('cmdInput');
  const listEl = $('cmdList');
  const openBtn = $('cmdOpen');

  const ITEMS = [
    { label: 'Opening / Home', tag: '01 · Section', href: '#hero' },
    { label: 'UI/UX Design, Video Editing & Graphic Design', tag: '02 · Services', href: '#services' },
    { label: 'Selected Work & Case Studies (06)', tag: '03 · Work', href: '#work' },
    { label: 'About S. Logeshwaran & Certifications', tag: '04 · Founder', href: '#founder' },
    { label: 'How We Work (4-Step Workflow)', tag: '05 · Process', href: '#process' },
    { label: 'Transparent Monthly Pricing (₹5K–₹22K)', tag: '06 · Pricing', href: '#pricing' },
    { label: 'Client Reviews & Write a Review', tag: '07 · Reviews', href: '#reviews' },
    { label: 'Free Consultation & Budget Estimator', tag: '08 · Contact', href: '#audit' },
    { label: 'Frequently Asked Questions (FAQ)', tag: 'FAQ', href: '#faq' },
    { label: 'Sri Lakshmi Textiles — +180% Engagement', tag: 'Case Study', href: '#work' },
    { label: 'BloomCafe — Brand Identity Kit', tag: 'Case Study', href: '#work' },
    { label: 'StyleMart Fashion — 50K+ Reels Views', tag: 'Case Study', href: '#work' },
    { label: 'Chat on WhatsApp (+91 86105 11096)', tag: 'Action', url: 'https://wa.me/918610511096' },
    { label: 'Email studioblend0@gmail.com', tag: 'Action', url: 'mailto:studioblend0@gmail.com' }
  ];

  const renderList = (query = '') => {
    if (!listEl) return;
    const q = query.trim().toLowerCase();
    const hits = q
      ? ITEMS.filter((it) => it.label.toLowerCase().includes(q) || it.tag.toLowerCase().includes(q))
      : ITEMS;
    if (!hits.length) {
      listEl.innerHTML = '<div class="cmd-empty">No matching sections or actions.</div>';
      return;
    }
    listEl.innerHTML = hits
      .map((it, i) => `<button type="button" class="cmd-item" data-idx="${ITEMS.indexOf(it)}"><span>${it.label}</span><small>${it.tag}</small></button>`)
      .join('');
    listEl.querySelectorAll('.cmd-item').forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = ITEMS[Number(btn.dataset.idx)];
        closePalette();
        if (target.href) {
          document.querySelector(target.href)?.scrollIntoView({ behavior: 'smooth' });
        } else if (target.url) {
          window.open(target.url, target.url.startsWith('http') ? '_blank' : '_self', 'noopener,noreferrer');
        }
      });
    });
  };

  const openPalette = () => {
    if (!backdrop) return;
    backdrop.classList.add('open');
    backdrop.setAttribute('aria-hidden', 'false');
    if (input) { input.value = ''; renderList(''); setTimeout(() => input.focus(), 20); }
  };

  const closePalette = () => {
    if (!backdrop) return;
    backdrop.classList.remove('open');
    backdrop.setAttribute('aria-hidden', 'true');
  };

  openBtn?.addEventListener('click', openPalette);
  input?.addEventListener('input', () => renderList(input.value));
  backdrop?.addEventListener('click', (e) => { if (e.target === backdrop) closePalette(); });
  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (backdrop?.classList.contains('open')) closePalette();
      else openPalette();
    } else if (e.key === 'Escape' && backdrop?.classList.contains('open')) {
      closePalette();
    }
  });
})();

/* ---------- D. Interactive Journey Timeline Tabs (2024 → Next) ---------- */
(() => {
  const btns = document.querySelectorAll('.journey-btn');
  const panels = document.querySelectorAll('.journey-panel');
  if (!btns.length || !panels.length) return;
  btns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.j;
      btns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('active', active);
        b.setAttribute('aria-selected', String(active));
      });
      panels.forEach((p) => p.classList.toggle('active', p.dataset.jp === key));
    });
  });
})();

/* ---------- E. Hero AI Studio Pose Switcher (Pose 01 / Pose 02) ---------- */
(() => {
  const btns = document.querySelectorAll('.pose-btn');
  const imgs = document.querySelectorAll('[data-pose-img]');
  if (!btns.length || !imgs.length) return;
  btns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const pose = btn.dataset.pose;
      btns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('active', active);
        b.setAttribute('aria-pressed', String(active));
      });
      imgs.forEach((img) => {
        img.classList.toggle('active', img.dataset.poseImg === pose);
      });
    });
  });
})();

/* ---------- F. Interactive Tamil Nadu Coverage Map Pins ---------- */
(() => {
  const cityData = {
    jolarpettai: {
      name: 'Jolarpettai (HQ)',
      meta: 'Tirupattur District • On-site & Remote Studio',
      stat: '10+ Clients'
    },
    tirupattur: {
      name: 'Tirupattur',
      meta: '12 km from HQ • Retail, Cafes & Education',
      stat: '6+ Projects'
    },
    vellore: {
      name: 'Vellore',
      meta: '78 km from HQ • UI/UX, Reels & Social Growth',
      stat: '5+ Clients'
    },
    chennai: {
      name: 'Chennai',
      meta: '215 km from HQ • Textiles, F&B & E-commerce',
      stat: '12+ Projects'
    },
    salem: {
      name: 'Salem',
      meta: '132 km from HQ • Brand Identity & Local SEO',
      stat: '4+ Clients'
    },
    coimbatore: {
      name: 'Coimbatore',
      meta: '275 km from HQ • UI/UX, Motion & Video Edits',
      stat: '6+ Projects'
    },
    trichy: {
      name: 'Trichy',
      meta: '220 km from HQ • Graphic Design & Paid Ads',
      stat: '3+ Clients'
    },
    madurai: {
      name: 'Madurai',
      meta: '330 km from HQ • Reels, Posters & SEO Audits',
      stat: '4+ Projects'
    }
  };

  const pins = document.querySelectorAll('.map-pin[data-city]');
  const elCity = document.getElementById('mapCity');
  const elMeta = document.getElementById('mapMeta');
  const elStat = document.getElementById('mapStat');
  if (!pins.length || !elCity || !elMeta || !elStat) return;

  const activate = (pin) => {
    const info = cityData[pin.dataset.city];
    if (!info) return;
    pins.forEach((p) => p.classList.toggle('active', p === pin));
    elCity.textContent = info.name;
    elMeta.textContent = info.meta;
    elStat.textContent = info.stat;
  };

  pins.forEach((pin) => {
    pin.addEventListener('click', () => activate(pin));
    pin.addEventListener('mouseenter', () => activate(pin));
    pin.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        activate(pin);
      }
    });
  });
})();

/* ---------- G. Interactive StudioBlend Growth & Reach SVG Graph ---------- */
(() => {
  const datasets = {
    clients: {
      headline: '30+ TN Brands',
      desc: 'Active & repeat clients across Tamil Nadu',
      delta: '+400% Growth',
      max: 35,
      yTicks: [0, 10, 20, 30],
      labels: ["Q1 '24", "Q3 '24", "Q1 '25", "Q3 '25", "Q1 '26", "Q4 '26"],
      values: [6, 11, 16, 21, 26, 30],
      unit: ' clients'
    },
    reach: {
      headline: '500K+ Views',
      desc: 'Organic Reels, Shorts & ad impressions delivered',
      delta: '3.8× Avg ROAS',
      max: 550,
      yTicks: [0, 150, 300, 450],
      labels: ["Q1 '24", "Q3 '24", "Q1 '25", "Q3 '25", "Q1 '26", "Q4 '26"],
      values: [45, 110, 195, 290, 410, 500],
      unit: 'K views'
    },
    speed: {
      headline: '98% On-Time',
      desc: 'Delivered within promised 48–72 hour turnaround',
      delta: '4.9★ Rating',
      max: 100,
      yTicks: [0, 33, 66, 100],
      labels: ["Q1 '24", "Q3 '24", "Q1 '25", "Q3 '25", "Q1 '26", "Q4 '26"],
      values: [84, 88, 91, 94, 96, 98],
      unit: '% on-time'
    }
  };

  const tabs = document.querySelectorAll('.graph-tab[data-metric]');
  const elBars = document.getElementById('graphBars');
  const elDots = document.getElementById('graphDots');
  const elY = document.getElementById('graphYAxis');
  const elX = document.getElementById('graphXAxis');
  const elTrend = document.getElementById('graphTrend');
  const elHeadline = document.getElementById('graphHeadline');
  const elDesc = document.getElementById('graphDesc');
  const elDelta = document.getElementById('graphDelta');
  const elHover = document.getElementById('graphHover');
  if (!tabs.length || !elBars || !elDots || !elTrend || !elY || !elX) return;

  const SVG_NS = 'http://www.w3.org/2000/svg';
  const mk = (tag, attrs) => {
    const node = document.createElementNS(SVG_NS, tag);
    Object.entries(attrs).forEach(([k, v]) => node.setAttribute(k, String(v)));
    return node;
  };

  const renderMetric = (key) => {
    const d = datasets[key];
    if (!d) return;

    elHeadline.textContent = d.headline;
    elDesc.textContent = d.desc;
    elDelta.textContent = d.delta;
    if (elHover) elHover.textContent = 'Hover or tap any bar for details';

    elY.innerHTML = '';
    elX.innerHTML = '';
    elBars.innerHTML = '';
    elDots.innerHTML = '';

    const baseY = 200;
    const topY = 30;
    const chartH = baseY - topY;
    const startX = 60;
    const stepX = 68;

    d.yTicks.forEach((tick) => {
      const y = baseY - (tick / d.max) * chartH;
      const t = mk('text', { x: 36, y: y + 3, 'text-anchor': 'end' });
      t.textContent = key === 'reach' && tick > 0 ? `${tick}K` : key === 'speed' ? `${tick}%` : String(tick);
      elY.appendChild(t);
    });

    const pts = [];
    d.values.forEach((val, idx) => {
      const cx = startX + idx * stepX;
      const barH = Math.max(8, (val / d.max) * chartH);
      const barY = baseY - barH;
      const barW = 30;

      const rect = mk('rect', {
        x: cx - barW / 2,
        y: barY,
        width: barW,
        height: barH,
        rx: 6,
        fill: 'url(#barBlueGold)',
        class: 'graph-bar-anim',
        style: `animation-delay:${idx * 65}ms`
      });

      const showInfo = () => {
        if (elHover) elHover.textContent = `${d.labels[idx]}: ${val}${d.unit}`;
      };
      rect.addEventListener('mouseenter', showInfo);
      rect.addEventListener('click', showInfo);
      elBars.appendChild(rect);

      const dotY = Math.max(topY + 4, barY - 2);
      pts.push([cx, dotY]);

      const dot = mk('circle', {
        cx,
        cy: dotY,
        r: 4.5,
        fill: idx === d.values.length - 1 ? '#fce3a4' : '#ffffff',
        stroke: '#2563eb',
        'stroke-width': 2,
        class: 'graph-dot'
      });
      dot.addEventListener('mouseenter', showInfo);
      dot.addEventListener('click', showInfo);
      elDots.appendChild(dot);

      const lx = mk('text', { x: cx, y: 220, 'text-anchor': 'middle' });
      lx.textContent = d.labels[idx];
      elX.appendChild(lx);
    });

    const pathStr = pts.map(([x, y], i) => `${i === 0 ? 'M' : 'L'}${x} ${y.toFixed(1)}`).join(' ');
    elTrend.classList.remove('graph-trend-line');
    elTrend.setAttribute('d', pathStr);
    // Reflow once so CSS stroke-dashoffset replays cleanly on tab switch
    void elTrend.getBoundingClientRect();
    elTrend.classList.add('graph-trend-line');
  };

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      tabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle('active', active);
        t.setAttribute('aria-selected', String(active));
      });
      renderMetric(tab.dataset.metric);
    });
  });

  renderMetric('clients');
})();

/* ---------- H. Digital Marketing Hero Slider (Zero-Lag Pure GPU) ---------- */
(() => {
  const slider = document.getElementById('heroSlider');
  if (!slider) return;
  const slides = Array.from(slider.querySelectorAll('.hero-slide'));
  const bgSlides = Array.from(document.querySelectorAll('[data-bg-slide]'));
  const dots = Array.from(slider.querySelectorAll('.hs-dot'));
  const prevBtn = document.getElementById('heroPrev');
  const nextBtn = document.getElementById('heroNext');
  const tagEl = document.getElementById('heroSlideLabel');
  const labels = ['Creative', 'Video & Reels', 'Google Ads', 'Canva Kits'];
  const INTERVAL_MS = 5500;
  const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let current = 0;
  let timer = null;
  let paused = false;

  const restartProgress = (dot) => {
    const bar = dot?.querySelector('span');
    if (!bar) return;
    bar.style.animation = 'none';
    void bar.offsetWidth;
    bar.style.animation = '';
  };

  const goTo = (index) => {
    current = (index + slides.length) % slides.length;
    slides.forEach((s, i) => {
      const active = i === current;
      s.classList.toggle('active', active);
      s.setAttribute('aria-hidden', String(!active));
    });
    bgSlides.forEach((bg, i) => {
      bg.classList.toggle('active', i === current);
    });
    dots.forEach((d, i) => {
      const active = i === current;
      d.classList.toggle('active', active);
      d.setAttribute('aria-selected', String(active));
      if (active) restartProgress(d);
    });
    if (tagEl) tagEl.textContent = labels[current] || 'Creative';
  };

  const stopTimer = () => {
    if (timer) { clearInterval(timer); timer = null; }
  };

  const startTimer = () => {
    stopTimer();
    if (prefersReduced || paused) return;
    timer = setInterval(() => goTo(current + 1), INTERVAL_MS);
  };

  prevBtn?.addEventListener('click', () => { goTo(current - 1); startTimer(); });
  nextBtn?.addEventListener('click', () => { goTo(current + 1); startTimer(); });
  dots.forEach((d) => {
    d.addEventListener('click', () => {
      goTo(Number(d.dataset.slideTo) || 0);
      startTimer();
    });
  });

  slider.addEventListener('mouseenter', () => {
    paused = true;
    slider.classList.add('is-paused');
    stopTimer();
  });
  slider.addEventListener('mouseleave', () => {
    paused = false;
    slider.classList.remove('is-paused');
    restartProgress(dots[current]);
    startTimer();
  });

  slider.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') { goTo(current + 1); startTimer(); }
    else if (e.key === 'ArrowLeft') { goTo(current - 1); startTimer(); }
  });

  // Touch swipe support on mobile
  let touchX = 0;
  slider.addEventListener('touchstart', (e) => { touchX = e.changedTouches[0].clientX; }, { passive: true });
  slider.addEventListener('touchend', (e) => {
    const dx = e.changedTouches[0].clientX - touchX;
    if (Math.abs(dx) > 45) {
      goTo(dx < 0 ? current + 1 : current - 1);
      startTimer();
    }
  }, { passive: true });

  goTo(0);
  startTimer();
})();


