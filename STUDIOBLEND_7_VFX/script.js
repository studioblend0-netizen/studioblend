/* ==========================================================
   STUDIOBLEND 7 — Interactive 3D Engine & Motion Graphics
   Progressive enhancement: works seamlessly with or without CDNs
   ========================================================== */

(() => {
  'use strict';

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isTouch = window.matchMedia('(hover: none), (pointer: coarse)').matches;

  /* ---------- Safe Lucide Icons Init ---------- */
  if (window.lucide && typeof window.lucide.createIcons === 'function') {
    window.lucide.createIcons();
  }

  /* ---------- Footer Year ---------- */
  const yearEl = document.getElementById('yearNow');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- Preloader ---------- */
  const preloader = document.getElementById('preloader');
  const preloaderBar = document.getElementById('preloaderBar');
  const preloaderCount = document.getElementById('preloaderCount');

  let loadPct = 0;
  const runPreloader = () => {
    const finish = () => {
      if (preloader) preloader.classList.add('done');
      startHeroEntrance();
    };
    if (prefersReduced || !preloader) {
      finish();
      return;
    }
    const tick = setInterval(() => {
      loadPct = Math.min(100, loadPct + Math.floor(Math.random() * 18) + 12);
      if (preloaderBar) preloaderBar.style.width = loadPct + '%';
      if (preloaderCount) preloaderCount.textContent = loadPct + '%';
      if (loadPct >= 100) {
        clearInterval(tick);
        setTimeout(finish, 240);
      }
    }, 55);
    // Safety guarantee: never trap visitor
    setTimeout(() => {
      clearInterval(tick);
      finish();
    }, 1800);
  };

  /* ---------- Lenis Smooth Scroll ---------- */
  let lenis = null;
  if (!prefersReduced && typeof window.Lenis === 'function') {
    try {
      lenis = new window.Lenis({
        duration: 1.1,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
      });
      const raf = (time) => {
        lenis.raf(time);
        requestAnimationFrame(raf);
      };
      requestAnimationFrame(raf);
    } catch (e) {
      lenis = null;
    }
  }

  /* ---------- Navbar Scroll State & Progress Bar ---------- */
  const navbar = document.querySelector('.navbar');
  const scrollProgress = document.getElementById('scrollProgress');
  const sections = document.querySelectorAll('main section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  const onScroll = () => {
    const y = window.scrollY;
    const docH = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docH > 0 ? Math.min(100, (y / docH) * 100) : 0;
    if (scrollProgress) scrollProgress.style.width = pct + '%';
    if (navbar) navbar.classList.toggle('scrolled', y > 40);

    // Active nav indicator
    let current = '';
    sections.forEach((sec) => {
      if (y >= sec.offsetTop - 220) current = sec.id;
    });
    navLinks.forEach((link) => {
      link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
    });
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Mobile Menu Drawer ---------- */
  const menuToggle = document.getElementById('menuToggle');
  const mobileDrawer = document.getElementById('mobileDrawer');
  if (menuToggle && mobileDrawer) {
    const closeDrawer = () => {
      menuToggle.classList.remove('open');
      mobileDrawer.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
      mobileDrawer.setAttribute('aria-hidden', 'true');
    };
    menuToggle.addEventListener('click', () => {
      const open = menuToggle.classList.toggle('open');
      mobileDrawer.classList.toggle('open', open);
      menuToggle.setAttribute('aria-expanded', String(open));
      mobileDrawer.setAttribute('aria-hidden', String(!open));
    });
    mobileDrawer.querySelectorAll('a').forEach((a) => a.addEventListener('click', closeDrawer));
  }

  /* ---------- Custom Magnetic Cursor ---------- */
  const cursorDot = document.querySelector('.cursor-dot');
  const cursorRing = document.querySelector('.cursor-ring');
  const cursorLabel = document.querySelector('.cursor-label');

  if (!isTouch && cursorDot && cursorRing) {
    let mx = window.innerWidth / 2;
    let my = window.innerHeight / 2;
    let rx = mx;
    let ry = my;
    let visible = false;

    window.addEventListener('mousemove', (e) => {
      mx = e.clientX;
      my = e.clientY;
      cursorDot.style.left = mx + 'px';
      cursorDot.style.top = my + 'px';
      if (!visible) {
        visible = true;
        cursorDot.style.opacity = '1';
        cursorRing.style.opacity = '1';
      }
    }, { passive: true });

    const loopCursor = () => {
      rx += (mx - rx) * 0.16;
      ry += (my - ry) * 0.16;
      cursorRing.style.left = rx + 'px';
      cursorRing.style.top = ry + 'px';
      requestAnimationFrame(loopCursor);
    };
    requestAnimationFrame(loopCursor);

    document.querySelectorAll('[data-cursor], a, button').forEach((el) => {
      el.addEventListener('mouseenter', () => {
        const label = el.getAttribute('data-cursor') || '';
        cursorRing.classList.add('active');
        if (cursorLabel) cursorLabel.textContent = label;
      });
      el.addEventListener('mouseleave', () => {
        cursorRing.classList.remove('active');
        if (cursorLabel) cursorLabel.textContent = '';
      });
    });
  }

  /* ---------- Magnetic Buttons ---------- */
  if (!isTouch && !prefersReduced) {
    document.querySelectorAll('.magnetic').forEach((btn) => {
      btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        btn.style.transform = `translate3d(${x * 0.2}px, ${y * 0.22}px, 0)`;
      });
      btn.addEventListener('mouseleave', () => {
        btn.style.transform = '';
      });
    });
  }

  /* ---------- 3D Hover Tilt & Cursor Spotlight ---------- */
  if (!isTouch && !prefersReduced) {
    document.querySelectorAll('.spotlight-card').forEach((card) => {
      card.addEventListener('mousemove', (e) => {
        const r = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${e.clientX - r.left}px`);
        card.style.setProperty('--my', `${e.clientY - r.top}px`);
      });
    });

    document.querySelectorAll('[data-tilt]').forEach((el) => {
      el.addEventListener('mousemove', (e) => {
        const r = el.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        const maxTilt = el.classList.contains('founder-3d-stage') ? 9 : 6;
        el.style.transform = `perspective(1000px) rotateY(${px * maxTilt}deg) rotateX(${-py * maxTilt}deg) translateZ(6px)`;
      });
      el.addEventListener('mouseleave', () => {
        el.style.transition = 'transform 0.55s cubic-bezier(0.22, 1, 0.36, 1)';
        el.style.transform = 'perspective(1000px) rotateY(0deg) rotateX(0deg) translateZ(0)';
        setTimeout(() => { el.style.transition = ''; }, 550);
      });
    });
  }

  /* ---------- Hero Entrance Animation ---------- */
  function startHeroEntrance() {
    if (prefersReduced) return;
    if (window.gsap) {
      window.gsap.from('.hero-title .line-inner', {
        yPercent: 110,
        opacity: 0,
        duration: 0.95,
        stagger: 0.12,
        ease: 'power4.out',
        clearProps: 'transform,opacity',
      });
      window.gsap.from('.reveal-hero', {
        y: 26,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
        delay: 0.15,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });
    }
  }

  /* ---------- Scroll Reveal Observer ---------- */
  const revealEls = document.querySelectorAll('.reveal, .command-shell, .process-grid');
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.14 });
  revealEls.forEach((el) => io.observe(el));

  /* ---------- Rolling KPI Counters ---------- */
  const counters = document.querySelectorAll('.counter');
  const animateCounter = (el) => {
    const target = parseFloat(el.dataset.target || '0');
    const decimals = parseInt(el.dataset.decimals || '0', 10);
    const prefix = el.dataset.prefix || '';
    const suffix = el.dataset.suffix || '';
    const duration = 1600;
    const start = performance.now();

    const step = (now) => {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      const val = target * eased;
      el.textContent = prefix + val.toFixed(decimals) + suffix;
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };

  const counterIO = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        counterIO.unobserve(entry.target);
      }
    });
  }, { threshold: 0.4 });
  counters.forEach((c) => counterIO.observe(c));

  /* ---------- SEO & GEO Command Tabs ---------- */
  const cmdTabs = document.querySelectorAll('.cmd-tab');
  const cmdPanels = document.querySelectorAll('.cmd-panel');
  cmdTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const targetId = `tab-${tab.dataset.tab}`;
      cmdTabs.forEach((t) => {
        t.classList.toggle('active', t === tab);
        t.setAttribute('aria-selected', String(t === tab));
      });
      cmdPanels.forEach((p) => p.classList.toggle('active', p.id === targetId));
    });
  });

  /* ---------- Case Studies Filter & Modal ---------- */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const workCards = document.querySelectorAll('.work-card');
  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const f = btn.dataset.filter;
      filterBtns.forEach((b) => b.classList.toggle('active', b === btn));
      workCards.forEach((card) => {
        const cats = card.dataset.category || '';
        const show = f === 'all' || cats.includes(f);
        card.classList.toggle('hidden', !show);
      });
    });
  });

  const projectData = {
    lakshmi: {
      tag: 'SOCIAL MEDIA • T. NAGAR, CHENNAI',
      title: 'Sri Lakshmi Textiles — Instagram Growth',
      summary: 'Revamped the entire Instagram presence with consistent graphic design, Reels strategy, and a tailored monthly content calendar.',
      kpis: [
        { val: '+180%', label: 'Engagement Lift' },
        { val: '60 Days', label: 'Campaign Window' },
        { val: '3 Wks', label: 'Early Traction' },
      ],
      challenge: 'Inconsistent posting schedule and flat engagement on textile showcase posts in a competitive T. Nagar retail market.',
      execution: 'Built a cohesive brand look, scripted trend-aligned Tamil/English Reels, and deployed a structured content calendar with peak-hour posting.',
    },
    bloomcafe: {
      tag: 'GRAPHIC DESIGN • ANNA NAGAR, CHENNAI',
      title: 'BloomCafe — Complete Brand Identity Kit',
      summary: 'Designed a memorable logo, social media kit, print menu cards, and cohesive brand guidelines delivered quickly.',
      kpis: [
        { val: '48–72h', label: 'Fast Turnaround' },
        { val: '100%', label: 'Brand Consistency' },
        { val: '5★', label: 'Client Review' },
      ],
      challenge: 'New cafe launching in Anna Nagar needed premium, scroll-stopping visual identity across both in-store menus and Instagram.',
      execution: 'Crafted custom logo lockups, color/font guidelines, print-ready menus, and reusable social templates.',
    },
    stylemart: {
      tag: 'VIDEO EDITING • CHENNAI',
      title: 'StyleMart Fashion — Product Reel Series',
      summary: 'Scripted and edited a 6-part Reels series featuring motion graphics, crisp transitions, and high-retention pacing.',
      kpis: [
        { val: '50K+', label: 'Organic Views' },
        { val: '6 Reels', label: 'Launch Series' },
        { val: 'Top', label: 'Share Velocity' },
      ],
      challenge: 'Product videos lacked hook retention in the first 3 seconds and struggled to reach new fashion buyers organically.',
      execution: 'Scripted punchy hooks, added dynamic subtitles, colour grading, beat-synced transitions, and kinetic text overlays.',
    },
    realestate: {
      tag: 'SEO • CHENNAI REAL ESTATE',
      title: 'Google Rankings — Page 1 Results',
      summary: 'Ranked 8 high-intent commercial real estate keywords on Google Page 1 within 3 months.',
      kpis: [
        { val: '8', label: 'Page 1 Keywords' },
        { val: '3 Mos', label: 'Time to Rank' },
        { val: 'GEO', label: 'AI Search Ready' },
      ],
      challenge: 'High dependence on paid portals with low direct organic property inquiries.',
      execution: 'Performed keyword research, on-page & technical SEO fixes, local schema markup, and optimized landing copy.',
    },
    ecomads: {
      tag: 'PAID ADS • E-COMMERCE',
      title: 'Meta Ads Growth Campaign',
      summary: 'Achieved 3.8x ROAS on ₹20,000 ad spend in just 30 days through targeted Meta funnel campaigns.',
      kpis: [
        { val: '3.8x', label: 'Blended ROAS' },
        { val: '₹20K', label: 'Ad Spend' },
        { val: '30 Days', label: 'Sprint Window' },
      ],
      challenge: 'Needed profitable customer acquisition on a lean startup test budget without wasting spend on broad ads.',
      execution: 'Structured creative-led prospecting + retargeting ad sets, rapid hook testing, and transparent conversion tracking.',
    },
    fbemail: {
      tag: 'EMAIL MARKETING • F&B STARTUP',
      title: '5-Step Email Welcome Sequence',
      summary: 'Automated welcome email sequence achieving a 42% open rate and turning first-time visitors into repeat buyers.',
      kpis: [
        { val: '42%', label: 'Open Rate' },
        { val: '5 Steps', label: 'Automation Flow' },
        { val: '24/7', label: 'Lead Nurture' },
      ],
      challenge: 'Leads were signing up once and never hearing back, leaving repeat F&B orders on the table.',
      execution: 'Designed mobile-first email templates with persuasive brand storytelling and timed follow-up offers.',
    },
  };

  const modal = document.getElementById('projectModal');
  const modalClose = document.getElementById('modalClose');
  const openModal = (key) => {
    const data = projectData[key];
    if (!data || !modal) return;
    document.getElementById('modalTag').textContent = data.tag;
    document.getElementById('modalTitle').textContent = data.title;
    document.getElementById('modalSummary').textContent = data.summary;
    document.getElementById('modalChallenge').textContent = data.challenge;
    document.getElementById('modalExecution').textContent = data.execution;
    const kpiWrap = document.getElementById('modalKpis');
    kpiWrap.innerHTML = data.kpis
      .map((k) => `<div class="modal-kpi-box"><strong>${k.val}</strong><span>${k.label}</span></div>`)
      .join('');
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
  };
  const closeModal = () => {
    if (!modal) return;
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
  };

  workCards.forEach((card) => {
    card.addEventListener('click', () => openModal(card.dataset.project));
  });
  if (modalClose) modalClose.addEventListener('click', closeModal);
  if (modal) modal.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });
  document.getElementById('modalCta')?.addEventListener('click', closeModal);
  window.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeModal(); });

  /* ---------- Interactive ROI / SEO Growth Estimator ---------- */
  const budgetRange = document.getElementById('budgetRange');
  const budgetValue = document.getElementById('budgetValue');
  const estTraffic = document.getElementById('estTraffic');
  const estRevenue = document.getElementById('estRevenue');
  const goalPills = document.querySelectorAll('.goal-pill');
  let activeMult = 3.2;

  const updateEstimate = () => {
    if (!budgetRange) return;
    const budget = parseInt(budgetRange.value, 10);
    if (budgetValue) budgetValue.textContent = '₹' + budget.toLocaleString('en-IN');
    const liftPct = Math.round(90 + (budget / 50000) * 140 + activeMult * 18);
    const pipeline = Math.round(budget * activeMult);
    if (estTraffic) estTraffic.textContent = `+${liftPct}%`;
    if (estRevenue) estRevenue.textContent = '₹' + pipeline.toLocaleString('en-IN') + '/mo';
  };

  goalPills.forEach((pill) => {
    pill.addEventListener('click', () => {
      goalPills.forEach((p) => p.classList.remove('active'));
      pill.classList.add('active');
      activeMult = parseFloat(pill.dataset.mult || '3.2');
      updateEstimate();
    });
  });
  budgetRange?.addEventListener('input', updateEstimate);
  updateEstimate();

  /* ---------- Audit Form Submission ---------- */
  const auditForm = document.getElementById('auditForm');
  const formStatus = document.getElementById('formStatus');
  auditForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('nameInput')?.value.trim();
    const phone = document.getElementById('phoneInput')?.value.trim() || 'Not provided';
    const email = document.getElementById('emailInput')?.value.trim();
    const url = document.getElementById('urlInput')?.value.trim();
    if (!name || !email || !url || !email.includes('@')) {
      if (formStatus) {
        formStatus.style.color = '#F87171';
        formStatus.textContent = 'Please enter your name, a valid email, and your project/website details.';
      }
      return;
    }
    const activeGoalBtn = document.querySelector('.goal-pill.active');
    const goalLabel = activeGoalBtn?.textContent.trim() || 'AI SEO / GEO';
    const budgetText = budgetValue?.textContent || '₹12,000';
    const msg = `Hi Logeshwaran, I requested a free StudioBlend consultation.%0AName: ${encodeURIComponent(name)}%0APhone: ${encodeURIComponent(phone)}%0AEmail: ${encodeURIComponent(email)}%0AProject/URL: ${encodeURIComponent(url)}%0AGoal: ${encodeURIComponent(goalLabel)}%0ABudget: ${encodeURIComponent(budgetText)}/mo`;
    const waUrl = `https://wa.me/918610511096?text=${msg}`;
    const mailUrl = `mailto:studioblend0@gmail.com?subject=${encodeURIComponent('Free StudioBlend Consultation — ' + name)}&body=${msg}`;

    if (formStatus) {
      formStatus.style.color = '#C6FF3D';
      formStatus.innerHTML = `Ready for S. Logeshwaran! Send instantly via <a href="${waUrl}" target="_blank" rel="noopener">WhatsApp</a> or <a href="${mailUrl}">Email</a>.`;
    }
    auditForm.reset();
  });

  /* ---------- FAQ Accordion ---------- */
  document.querySelectorAll('.faq-item').forEach((item) => {
    const trigger = item.querySelector('.faq-trigger');
    trigger?.addEventListener('click', () => {
      const wasOpen = item.classList.contains('active');
      document.querySelectorAll('.faq-item').forEach((other) => {
        other.classList.remove('active');
        other.querySelector('.faq-trigger')?.setAttribute('aria-expanded', 'false');
      });
      if (!wasOpen) {
        item.classList.add('active');
        trigger.setAttribute('aria-expanded', 'true');
      }
    });
  });

  /* ---------- Back to Top ---------- */
  document.getElementById('backToTop')?.addEventListener('click', () => {
    if (lenis) lenis.scrollTo(0);
    else window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ---------- Hero 3D WebGL Scene (Three.js + Graceful 2D Canvas Fallback) ---------- */
  const canvas = document.getElementById('hero-3d');
  const initFallback2D = () => {
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    let w = 0, h = 0;
    const resize = () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const pts = Array.from({ length: 85 }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.45,
      vy: (Math.random() - 0.5) * 0.45,
      r: Math.random() * 2.2 + 0.6,
      c: Math.random() > 0.5 ? 'rgba(124,58,237,0.75)' : 'rgba(6,182,212,0.7)',
    }));

    let angle = 0;
    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      angle += 0.004;

      // Subtle glowing 3D orbital rings
      ctx.save();
      ctx.translate(w * 0.68, h * 0.48);
      for (let i = 0; i < 2; i++) {
        ctx.save();
        ctx.rotate(angle * (i === 0 ? 1 : -0.7) + i);
        ctx.beginPath();
        ctx.ellipse(0, 0, 220 + i * 70, 95 + i * 25, 0.3, 0, Math.PI * 2);
        ctx.strokeStyle = i === 0 ? 'rgba(124,58,237,0.28)' : 'rgba(6,182,212,0.22)';
        ctx.lineWidth = 1.4;
        ctx.stroke();
        ctx.restore();
      }
      ctx.restore();

      pts.forEach((p, i) => {
        p.x = (p.x + p.vx + w) % w;
        p.y = (p.y + p.vy + h) % h;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.c;
        ctx.fill();

        for (let j = i + 1; j < pts.length; j++) {
          const q = pts[j];
          const d = Math.hypot(p.x - q.x, p.y - q.y);
          if (d < 120) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(124,58,237,${(1 - d / 120) * 0.14})`;
            ctx.stroke();
          }
        }
      });
      if (!prefersReduced) requestAnimationFrame(draw);
    };
    draw();
  };

  const initThreeHero = () => {
    if (!canvas || !window.THREE) {
      initFallback2D();
      return;
    }
    try {
      const THREE = window.THREE;
      const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'high-performance' });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.8));
      renderer.setSize(window.innerWidth, window.innerHeight);

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(48, window.innerWidth / window.innerHeight, 0.1, 100);
      camera.position.set(0, 0, 9.2);

      // Lighting
      scene.add(new THREE.AmbientLight(0xffffff, 0.35));
      const violetLight = new THREE.PointLight(0x7c3aed, 4.2, 30);
      violetLight.position.set(-5, 3, 5);
      scene.add(violetLight);

      const cyanLight = new THREE.PointLight(0x06b6d4, 4.0, 30);
      cyanLight.position.set(6, -2, 5);
      scene.add(cyanLight);

      const limeLight = new THREE.PointLight(0xc6ff3d, 2.2, 24);
      limeLight.position.set(1, 5, 3);
      scene.add(limeLight);

      // Main 3D Sculpture Group
      const group = new THREE.Group();
      group.position.set(window.innerWidth > 1024 ? 2.6 : 0, 0, -1.2);
      scene.add(group);

      // Iridescent metallic/wireframe TorusKnot
      const knotGeo = new THREE.TorusKnotGeometry(1.9, 0.48, 128, 18);
      const knotMat = new THREE.MeshStandardMaterial({
        color: 0x1e1b4b,
        metalness: 0.85,
        roughness: 0.18,
        emissive: 0x3b0764,
        emissiveIntensity: 0.38,
      });
      const knot = new THREE.Mesh(knotGeo, knotMat);
      group.add(knot);

      // Wireframe Energy Shell
      const wireMat = new THREE.MeshBasicMaterial({
        color: 0x22d3ee,
        wireframe: true,
        transparent: true,
        opacity: 0.16,
      });
      const wireKnot = new THREE.Mesh(knotGeo, wireMat);
      wireKnot.scale.setScalar(1.03);
      group.add(wireKnot);

      // Orbiting Data Rings
      const ringGeo1 = new THREE.TorusGeometry(3.25, 0.018, 16, 120);
      const ringMat1 = new THREE.MeshBasicMaterial({ color: 0x7c3aed, transparent: true, opacity: 0.55 });
      const ring1 = new THREE.Mesh(ringGeo1, ringMat1);
      ring1.rotation.x = Math.PI / 2.6;
      group.add(ring1);

      const ringGeo2 = new THREE.TorusGeometry(3.7, 0.014, 16, 120);
      const ringMat2 = new THREE.MeshBasicMaterial({ color: 0xc6ff3d, transparent: true, opacity: 0.4 });
      const ring2 = new THREE.Mesh(ringGeo2, ringMat2);
      ring2.rotation.set(Math.PI / 3.4, Math.PI / 5, 0);
      group.add(ring2);

      // Floating Crystalline Shards
      const shardGeo = new THREE.OctahedronGeometry(0.26, 0);
      const shards = [];
      for (let i = 0; i < 8; i++) {
        const m = new THREE.Mesh(
          shardGeo,
          new THREE.MeshStandardMaterial({
            color: i % 2 === 0 ? 0x06b6d4 : 0xc6ff3d,
            metalness: 0.7,
            roughness: 0.2,
            emissive: i % 2 === 0 ? 0x083344 : 0x365314,
            emissiveIntensity: 0.45,
          })
        );
        const a = (i / 8) * Math.PI * 2;
        m.userData = { angle: a, radius: 3.1 + (i % 3) * 0.45, speed: 0.3 + i * 0.04, yOff: (i % 2 === 0 ? 1 : -1) * 0.9 };
        group.add(m);
        shards.push(m);
      }

      // 3D Particle Starfield
      const count = 420;
      const positions = new Float32Array(count * 3);
      for (let i = 0; i < count; i++) {
        positions[i * 3] = (Math.random() - 0.5) * 24;
        positions[i * 3 + 1] = (Math.random() - 0.5) * 14;
        positions[i * 3 + 2] = (Math.random() - 0.5) * 14 - 2;
      }
      const pGeo = new THREE.BufferGeometry();
      pGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      const pMat = new THREE.PointsMaterial({ color: 0xa78bfa, size: 0.045, transparent: true, opacity: 0.65 });
      const particles = new THREE.Points(pGeo, pMat);
      scene.add(particles);

      // Mouse & Scroll parallax
      let tx = 0, ty = 0;
      window.addEventListener('mousemove', (e) => {
        tx = (e.clientX / window.innerWidth - 0.5) * 2;
        ty = (e.clientY / window.innerHeight - 0.5) * 2;
      }, { passive: true });

      window.addEventListener('resize', () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
        group.position.x = window.innerWidth > 1024 ? 2.6 : 0;
      });

      const clock = new THREE.Clock();
      const animate = () => {
        const t = clock.getElapsedTime();
        const scrollRatio = Math.min(1, window.scrollY / window.innerHeight);

        knot.rotation.x = t * 0.16;
        knot.rotation.y = t * 0.24;
        wireKnot.rotation.copy(knot.rotation);

        ring1.rotation.z = t * 0.22;
        ring2.rotation.z = -t * 0.18;

        shards.forEach((s) => {
          const d = s.userData;
          const a = d.angle + t * d.speed;
          s.position.set(Math.cos(a) * d.radius, Math.sin(a * 1.4) * d.yOff, Math.sin(a) * d.radius * 0.6);
          s.rotation.x += 0.015;
          s.rotation.y += 0.02;
        });

        group.rotation.y += (tx * 0.35 - group.rotation.y) * 0.04;
        group.rotation.x += (ty * 0.22 - group.rotation.x) * 0.04;
        group.position.y = -scrollRatio * 1.8;

        particles.rotation.y = t * 0.025 + tx * 0.05;
        particles.rotation.x = ty * 0.03;

        renderer.render(scene, camera);
        if (!prefersReduced) requestAnimationFrame(animate);
      };
      animate();
    } catch (err) {
      initFallback2D();
    }
  };

  /* ---------- Start ---------- */
  initThreeHero();
  runPreloader();
})();
