/* ==========================================================================
   JITHIN K — IMMERSIVE 3D MOBILE WORLD INTERACTION ENGINE
   ========================================================================== */

(() => {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  /* ------------------------------------------------------------------------
     1. NATIVE SMOOTH ANCHOR SCROLL & VELOCITY TRACKER
     ------------------------------------------------------------------------ */
  let scrollVelocity = 0;
  let lastScrollY = window.scrollY || window.pageYOffset || 0;

  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      if (!targetId || targetId === '#') return;
      const targetEl = document.querySelector(targetId);
      if (!targetEl) return;
      e.preventDefault();
      closeMobileDrawer();
      targetEl.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'start' });
    });
  });

  /* ------------------------------------------------------------------------
     3. 3D PERSPECTIVE SPATIAL WARP TUNNEL CANVAS (#093E78 + #C8FF1A)
     ------------------------------------------------------------------------ */
  const canvas = document.getElementById('atmosphere-canvas');
  if (canvas && !prefersReducedMotion) {
    const ctx = canvas.getContext('2d');
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const mouse = { x: 0, y: 0 };
    const isSmallScreen = width < 768;
    const starCount = Math.min(isSmallScreen ? 42 : 110, Math.floor((width * height) / (isSmallScreen ? 18000 : 14000)));
    const depth = 1100;

    const stars = Array.from({ length: starCount }, (_, i) => ({
      x: (Math.random() - 0.5) * width * 1.8,
      y: (Math.random() - 0.5) * height * 1.8,
      z: Math.random() * depth + 1,
      isLime: i % 5 === 0,
    }));

    window.addEventListener('resize', () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    });

    window.addEventListener('mousemove', (e) => {
      mouse.x = (e.clientX / width - 0.5) * 90;
      mouse.y = (e.clientY / height - 0.5) * 70;
    }, { passive: true });

    function drawWarpTunnel() {
      ctx.clearRect(0, 0, width, height);

      const cx = width * 0.5 - mouse.x * 0.6;
      const cy = height * 0.5 - mouse.y * 0.6;
      const warpSpeed = 1.6 + Math.min(28, Math.abs(scrollVelocity) * 0.55);

      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        s.z -= warpSpeed;

        if (s.z <= 1) {
          s.x = (Math.random() - 0.5) * width * 1.8;
          s.y = (Math.random() - 0.5) * height * 1.8;
          s.z = depth;
        }

        const scale = 320 / s.z;
        const px = cx + s.x * scale;
        const py = cy + s.y * scale;

        if (px < -20 || px > width + 20 || py < -20 || py > height + 20) continue;

        const prevScale = 320 / (s.z + warpSpeed * 2.8);
        const ppx = cx + s.x * prevScale;
        const ppy = cy + s.y * prevScale;

        const alpha = Math.min(0.85, (1 - s.z / depth) * 0.9);
        const radius = Math.max(0.7, (1 - s.z / depth) * (s.isLime ? 2.4 : 2.1));

        // Motion streak when scrolling fast
        if (warpSpeed > 3.2) {
          ctx.beginPath();
          ctx.moveTo(ppx, ppy);
          ctx.lineTo(px, py);
          ctx.strokeStyle = s.isLime
            ? `rgba(200, 255, 26, ${alpha * 0.55})`
            : `rgba(24, 114, 216, ${alpha * 0.5})`;
          ctx.lineWidth = radius * 0.85;
          ctx.stroke();
        }

        ctx.beginPath();
        ctx.arc(px, py, radius, 0, Math.PI * 2);
        ctx.fillStyle = s.isLime
          ? `rgba(200, 255, 26, ${alpha})`
          : `rgba(24, 114, 216, ${alpha})`;
        ctx.fill();
      }

      scrollVelocity *= 0.88;
      requestAnimationFrame(drawWarpTunnel);
    }

    drawWarpTunnel();
  }

  /* ------------------------------------------------------------------------
     4. CUSTOM MAGNETIC CURSOR, SPOTLIGHT CARDS & HERO 3D PARALLAX
     ------------------------------------------------------------------------ */
  const cursorDot = document.getElementById('cursor-dot');
  const cursorRing = document.getElementById('cursor-ring');
  const heroParallax = document.getElementById('hero-parallax');
  const holoChips = document.querySelectorAll('.holo-chip');

  if (isFinePointer && !prefersReducedMotion) {
    if (cursorDot && cursorRing) {
      let cx = window.innerWidth / 2;
      let cy = window.innerHeight / 2;
      let rx = cx;
      let ry = cy;

      window.addEventListener('mousemove', (e) => {
        cx = e.clientX;
        cy = e.clientY;
        cursorDot.style.opacity = '1';
        cursorRing.style.opacity = '1';
        cursorDot.style.left = cx + 'px';
        cursorDot.style.top = cy + 'px';
      }, { passive: true });

      function lerpCursor() {
        rx += (cx - rx) * 0.16;
        ry += (cy - ry) * 0.16;
        cursorRing.style.left = rx + 'px';
        cursorRing.style.top = ry + 'px';
        requestAnimationFrame(lerpCursor);
      }
      lerpCursor();

      document.querySelectorAll('a, button, .spotlight-card, .phone-3d').forEach((el) => {
        el.addEventListener('mouseenter', () => cursorRing.classList.add('is-hover'));
        el.addEventListener('mouseleave', () => cursorRing.classList.remove('is-hover'));
      });
    }

    // Cursor-tracking spotlight on cards
    document.querySelectorAll('.spotlight-card').forEach((card) => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
        card.style.setProperty('--my', `${e.clientY - rect.top}px`);
      }, { passive: true });
    });

    // Magnetic buttons
    document.querySelectorAll('.magnetic').forEach((btn) => {
      const strength = parseFloat(btn.dataset.strength || '0.2');
      btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        const x = (e.clientX - rect.left - rect.width / 2) * strength;
        const y = (e.clientY - rect.top - rect.height / 2) * strength;
        btn.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      });
      btn.addEventListener('mouseleave', () => {
        btn.style.transform = 'translate3d(0, 0, 0)';
      });
    });

    // 3D mouse depth on Hero stage & floating holo chips
    if (heroParallax) {
      window.addEventListener('mousemove', (e) => {
        const nx = (e.clientX / window.innerWidth - 0.5) * 2;
        const ny = (e.clientY / window.innerHeight - 0.5) * 2;
        holoChips.forEach((chip) => {
          const d = parseFloat(chip.dataset.depth || '16');
          chip.style.marginLeft = `${nx * d * 0.45}px`;
          chip.style.marginTop = `${ny * d * 0.35}px`;
        });
      }, { passive: true });
    }
  }

  /* ------------------------------------------------------------------------
     5. NAVBAR & MOBILE DRAWER
     ------------------------------------------------------------------------ */
  const navbar = document.getElementById('navbar');
  const progressBar = document.getElementById('scroll-progress-bar');
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileDrawer = document.getElementById('mobile-drawer');

  function closeMobileDrawer() {
    if (!mobileDrawer || !mobileMenuBtn) return;
    mobileDrawer.classList.remove('is-open');
    mobileMenuBtn.classList.remove('is-open');
    mobileDrawer.setAttribute('aria-hidden', 'true');
    mobileMenuBtn.setAttribute('aria-expanded', 'false');
    const openModalEl = document.getElementById('project-modal');
    if (!openModalEl || !openModalEl.classList.contains('is-open')) {
      document.body.style.overflow = '';
    }
  }

  if (mobileMenuBtn && mobileDrawer) {
    mobileMenuBtn.addEventListener('click', () => {
      const open = mobileDrawer.classList.toggle('is-open');
      mobileMenuBtn.classList.toggle('is-open', open);
      mobileDrawer.setAttribute('aria-hidden', String(!open));
      mobileMenuBtn.setAttribute('aria-expanded', String(open));
      document.body.style.overflow = open ? 'hidden' : '';
    });

    mobileDrawer.addEventListener('click', (e) => {
      if (e.target === mobileDrawer) {
        closeMobileDrawer();
      }
    });
  }

  /* ------------------------------------------------------------------------
     6. CHAPTER I — 3D "DIVE INSIDE THE MOBILE" SCROLL CHOREOGRAPHY
     ------------------------------------------------------------------------ */
  const portalStage = document.getElementById('portal');
  const portalPhone = document.getElementById('portal-phone');
  const portalCallouts = document.querySelectorAll('.portal-callout');
  const portalOsPill = document.getElementById('portal-os-pill');
  const portalOsTitle = document.getElementById('portal-os-title');
  const portalToastText = document.getElementById('portal-toast-text');
  const portalRouteDot = document.getElementById('portal-route-dot');
  const portalRoutePulse = document.getElementById('portal-route-pulse');

  const portalStates = [
    {
      pill: 'OFFLINE ENGINE · READY',
      title: 'Zero-Signal Sales Sync',
      toast: 'Offline invoice saved · Auto-syncing',
      x: 42,
      y: 86,
    },
    {
      pill: 'LIVE GPS · WAKE LOCK ON',
      title: 'Real-Time Fleet Tracking',
      toast: 'Route #14 live · Crash recovery active',
      x: 112,
      y: 46,
    },
    {
      pill: 'THERMAL PRINT · 60 FPS',
      title: 'Instant Pocket Billing',
      toast: 'Receipt printed · Stock updated live',
      x: 192,
      y: 30,
    },
  ];

  function applyPortalState(idx) {
    const state = portalStates[idx];
    if (!state) return;
    if (portalOsPill) portalOsPill.textContent = state.pill;
    if (portalOsTitle) portalOsTitle.textContent = state.title;
    if (portalToastText) portalToastText.textContent = state.toast;
    if (portalRouteDot) {
      portalRouteDot.setAttribute('cx', state.x);
      portalRouteDot.setAttribute('cy', state.y);
    }
    if (portalRoutePulse) {
      portalRoutePulse.setAttribute('cx', state.x);
      portalRoutePulse.setAttribute('cy', state.y);
    }
  }

  // On mobile/tablet where sticky scroll portal is stacked, keep the 3D phone screen alive
  let mobilePortalIdx = 0;
  if (portalPhone && !prefersReducedMotion) {
    portalPhone.addEventListener('click', () => {
      if (window.innerWidth <= 1024) {
        mobilePortalIdx = (mobilePortalIdx + 1) % portalStates.length;
        applyPortalState(mobilePortalIdx);
      }
    });

    window.setInterval(() => {
      if (window.innerWidth <= 1024) {
        mobilePortalIdx = (mobilePortalIdx + 1) % portalStates.length;
        applyPortalState(mobilePortalIdx);
      }
    }, 3600);
  }

  /* ------------------------------------------------------------------------
     7. CHAPTER II — STICKY 3D INTERACTIVE APP SIMULATOR
     ------------------------------------------------------------------------ */
  const storyCards = document.querySelectorAll('.story-card');
  const simScreens = document.querySelectorAll('.sim-screen');
  const simDockBtns = document.querySelectorAll('.sim-dock__btn');
  const simAppBadge = document.getElementById('sim-app-badge');
  const showcasePhone = document.getElementById('showcase-phone');

  const simBadges = {
    est: 'EST LIVE',
    ema: 'EMA ROUTES',
    callsouq: 'CALLSOUQ 3X',
    chcrm: 'CH-CRM AI',
    ychat: 'YCHAT CALL',
  };

  let activeSim = 'est';

  function switchSimApp(appKey, triggerTilt = true) {
    if (!appKey || appKey === activeSim) return;
    activeSim = appKey;

    simScreens.forEach((sc) => sc.classList.toggle('is-active', sc.dataset.sim === appKey));
    simDockBtns.forEach((btn) => btn.classList.toggle('is-active', btn.dataset.simTarget === appKey));
    storyCards.forEach((card) => card.classList.toggle('is-active', card.dataset.app === appKey));

    if (simAppBadge && simBadges[appKey]) {
      simAppBadge.textContent = simBadges[appKey];
    }

    if (showcasePhone && triggerTilt && !prefersReducedMotion && window.innerWidth > 1024) {
      showcasePhone.style.transform = 'rotateY(-12deg) rotateX(4deg) scale(1.02)';
      window.setTimeout(() => {
        showcasePhone.style.transform = 'rotateY(-4deg) rotateX(2deg) scale(1)';
      }, 280);
    }
  }

  simDockBtns.forEach((btn) => {
    btn.addEventListener('click', () => switchSimApp(btn.dataset.simTarget, true));
  });

  // Brand Strip product pills jump straight to that specific project card & activate it on the 3D phone
  document.querySelectorAll('[data-jump-app]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const appKey = btn.dataset.jumpApp;
      switchSimApp(appKey, true);
      const targetCard = document.querySelector(`.story-card[data-app="${appKey}"]`);
      const targetEl = targetCard || document.getElementById('systems');
      if (targetEl) {
        targetEl.scrollIntoView({
          behavior: prefersReducedMotion ? 'auto' : 'smooth',
          block: window.innerWidth <= 768 ? 'start' : 'center',
        });
      }
    });
  });

  storyCards.forEach((card) => {
    card.addEventListener('mouseenter', () => switchSimApp(card.dataset.app, true));
  });

  // Scroll-sync active story card to the 3D phone simulator
  if ('IntersectionObserver' in window) {
    const storyObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            switchSimApp(entry.target.dataset.app, true);
          }
        });
      },
      { rootMargin: '-38% 0px -38% 0px', threshold: 0.1 }
    );
    storyCards.forEach((card) => storyObserver.observe(card));
  }

  /* ------------------------------------------------------------------------
     8. UNIFIED SCROLL ENGINE (PROGRESS, 3D PORTAL PHONE, TIMELINE SPINE)
     ------------------------------------------------------------------------ */
  const timelineSection = document.getElementById('timeline');
  const timelineFill = document.getElementById('timeline-fill');
  const timelineItems = document.querySelectorAll('.timeline__item');

  function updateOnScroll() {
    const scrollY = window.scrollY || window.pageYOffset || 0;
    scrollVelocity = scrollY - lastScrollY;
    lastScrollY = scrollY;

    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const globalProgress = docHeight > 0 ? Math.min(1, Math.max(0, scrollY / docHeight)) : 0;

    if (progressBar) {
      progressBar.style.width = `${globalProgress * 100}%`;
    }

    if (navbar) {
      navbar.classList.toggle('is-scrolled', scrollY > 40);
    }

    // Chapter I: 3D Phone Portal Zoom & Rotate on Scroll
    if (portalStage && portalPhone) {
      if (window.innerWidth > 1024) {
        const rect = portalStage.getBoundingClientRect();
        const scrollable = Math.max(1, portalStage.offsetHeight - window.innerHeight);
        const p = Math.min(1, Math.max(0, -rect.top / scrollable));

        if (!prefersReducedMotion) {
          const rotY = -18 + p * 36; // rotates smoothly from -18deg -> +18deg
          const rotX = 12 - p * 14;  // tilts upright as you dive in
          const scale = 0.92 + Math.sin(p * Math.PI) * 0.16;
          portalPhone.style.transform = `rotateY(${rotY.toFixed(2)}deg) rotateX(${rotX.toFixed(2)}deg) scale(${scale.toFixed(3)})`;
        }

        const phaseIdx = Math.min(2, Math.floor(p * 3));
        applyPortalState(phaseIdx);

        portalCallouts.forEach((card) => {
          const step = parseInt(card.dataset.step || '0', 10);
          card.classList.toggle('is-active', p > step * 0.25 + 0.05);
        });
      } else {
        portalPhone.style.transform = '';
      }
    }

    // Chapter III: Glowing Timeline Spine
    if (timelineSection && timelineFill) {
      const rect = timelineSection.getBoundingClientRect();
      const triggerOffset = window.innerHeight * 0.62;
      const progress = Math.min(1, Math.max(0, (triggerOffset - rect.top) / rect.height));
      timelineFill.style.height = `${progress * 100}%`;

      timelineItems.forEach((item) => {
        item.classList.toggle('is-lit', item.getBoundingClientRect().top < triggerOffset);
      });
    }
  }

  window.addEventListener('scroll', updateOnScroll, { passive: true });
  window.addEventListener('resize', updateOnScroll, { passive: true });
  updateOnScroll();

  /* ------------------------------------------------------------------------
     9. HERO STAGGER REVEAL & METRIC COUNT-UP
     ------------------------------------------------------------------------ */
  if (!prefersReducedMotion && typeof gsap !== 'undefined') {
    gsap.from('.reveal-hero', {
      y: 24,
      opacity: 0,
      duration: 0.85,
      stagger: 0.08,
      ease: 'power3.out',
      clearProps: 'transform',
    });
  }

  if (!prefersReducedMotion) {
    document.querySelectorAll('.hero-stat__num[data-count]').forEach((el) => {
      const target = parseInt(el.dataset.count, 10);
      const suffix = el.dataset.suffix || '';
      const duration = 1400;
      const start = performance.now();

      function tick(now) {
        const t = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - t, 3);
        el.textContent = Math.floor(eased * target).toLocaleString() + suffix;
        if (t < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    });
  }

  /* ------------------------------------------------------------------------
     10. SKILLS FILTERING
     ------------------------------------------------------------------------ */
  const filterBtns = document.querySelectorAll('.filter-pill');
  const skillTiles = document.querySelectorAll('.skill-tile');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const cat = btn.dataset.filter;
      filterBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });

      skillTiles.forEach((tile) => {
        const match = cat === 'all' || tile.dataset.cat === cat;
        tile.classList.toggle('is-dimmed', !match);
      });
    });
  });

  /* ------------------------------------------------------------------------
     11. TECHNICAL ARCHITECTURE MODAL
     ------------------------------------------------------------------------ */
  const projectData = {
    est: {
      eyebrow: 'Project 01 · Live Fleet Tracking & Offline-First Distribution',
      title: 'EST — Elanadu Sales Tracking',
      summary:
        'A mission-critical 85+ screen Flutter field sales, live fleet tracking, stock, and delivery application engineered with MVVM + Repository architecture and a custom Android Kotlin native tracking plugin.',
      challenge:
        'Aggressive Android OEM battery killers terminate background GPS services mid-route, while field reps also face patchy connectivity during live cash/credit sales, van-to-van stock transfers, odometer trips, and thermal billing.',
      solution:
        'Built a custom Kotlin MethodChannel plugin (TrackingNative) featuring LiveTrackingWakeLockManager for movement wake locks, TrackingRecoveryMarker to auto-resume active trips after OS kills, LiveTrackingAlarmManager, aggressive OEM battery-settings routing, fake-GPS detection, offline SQLite (25+ tables) with WorkManager bidirectional sync, and Bluetooth ESC/POS thermal printing.',
      stack: ['Flutter 3.8', 'Kotlin MethodChannel', 'Live Tracking Wake Locks', 'Trip Crash Recovery', 'OEM Battery Bypass', 'SQLite (25+ Tables)', 'WorkManager', 'Bluetooth Thermal Print'],
    },
    ema: {
      eyebrow: 'Project 02 · Feature-Driven Enterprise Marketing',
      title: 'EMA — Elanadu Marketing App',
      summary:
        'An enterprise Flutter marketing and field operations platform built for Elanadu Milk Pvt Ltd using Feature-Driven Architecture (Core · Features · Shared) and BLoC/Cubit across 8 isolated modules.',
      challenge:
        'Marketing executives needed a single, fast, modular app to manage daily route planning, weekly schedules, attendance check-ins, customer onboarding, QR verification, sales bookings, and stock audits without coupling features together.',
      solution:
        'Structured 8 cleanly isolated feature modules (Auth, Home, Attendance, Customer, Sales, Stock, Delivery, Reports) backed by flutter_bloc/Cubit, Service Locator DI, SQLite local caching, Dio interceptors, flutter_map with fake-location detection, QR scanning, and Firebase Messaging & Analytics.',
      stack: ['Flutter', 'BLoC / Cubit', 'Feature-Driven Architecture', 'SQLite', 'Dio', 'Flutter Map', 'QR Scanner', 'Firebase Analytics & FCM'],
    },
    callsouq: {
      eyebrow: 'Project 03 · 3-App Digital E-Commerce Platform',
      title: 'Callsouq — Supplier, Retailer & Customer Apps',
      summary:
        'A three-app Flutter digital commerce ecosystem built with Clean Architecture to help local shop owners, homemakers, and individual sellers compete in the online economy.',
      challenge:
        'Coordinating real-time inventory, pricing trends, OTP verification, location-based delivery, and multi-cart checkout across three distinct user roles — while maintaining smooth performance on low-end Android devices.',
      solution:
        'Implemented Clean Architecture with Cubit state management, REST API CRUD pipelines, product image/video uploads, expiry alerts, live notifications, guest checkout, promo codes, and lightweight rendering for budget Android hardware.',
      stack: ['Flutter', 'Clean Architecture', 'Cubit', 'REST APIs', 'OTP Auth', 'Location Services', 'Multi-Cart'],
    },
    chcrm: {
      eyebrow: 'Project 04 · Enterprise CRM Automation',
      title: 'CH-CRM — Sales & Lead Automation Platform',
      summary:
        'An enterprise Customer Relationship Management platform built to streamline high-volume lead pipelines, automate agent assignment, and accelerate client follow-ups.',
      challenge:
        'Sales teams operating at high lead volume lose conversions when leads wait for manual assignment or when client follow-ups, call notes, and meeting schedules live in disconnected tools.',
      solution:
        'Built rule-based automated lead assignment to available agents, integrated calendar scheduling, added audio-note & file-attachment follow-up tools, and crafted real-time dashboards for conversion rates and agent performance.',
      stack: ['Flutter', 'Dart', 'Lead Automation', 'Calendar Scheduling', 'Audio Notes', 'Real-Time Dashboards'],
    },
    ychat: {
      eyebrow: 'Project 05 · Real-Time Communication',
      title: 'YChat — Messaging, Status & Audio/Video Calling',
      summary:
        'A modern real-time communication app built with Flutter, Firebase, and ZegoCloud SDK delivering secure messaging, ephemeral 24-hour statuses, and live audio/video calls.',
      challenge:
        'Delivering low-latency messaging, reliable incoming call signaling with timeout handling, and automated 24-hour media expiration without bloating client storage.',
      solution:
        'Combined Firebase Auth (Email + Google Sign-In), Firestore instant messaging, FCM push notifications, Firebase Storage + Cloud Functions for automatic 24-hour status deletion, and ZegoCloud SDK with a custom glass-style call UI.',
      stack: ['Flutter', 'Firebase Auth', 'Firestore', 'FCM', 'Cloud Functions', 'Firebase Storage', 'ZegoCloud SDK'],
    },
  };

  const modal = document.getElementById('project-modal');
  const modalBackdrop = document.getElementById('modal-backdrop');
  const modalClose = document.getElementById('modal-close');
  const modalEyebrow = document.getElementById('modal-eyebrow');
  const modalTitle = document.getElementById('modal-title');
  const modalSummary = document.getElementById('modal-summary');
  const modalChallenge = document.getElementById('modal-challenge');
  const modalSolution = document.getElementById('modal-solution');
  const modalStack = document.getElementById('modal-stack');

  function openModal(key) {
    const data = projectData[key];
    if (!data || !modal) return;
    modalEyebrow.textContent = data.eyebrow;
    modalTitle.textContent = data.title;
    modalSummary.textContent = data.summary;
    modalChallenge.textContent = data.challenge;
    modalSolution.textContent = data.solution;
    modalStack.innerHTML = data.stack.map((t) => `<span class="modal__tag">${t}</span>`).join('');
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    if (!modal) return;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  document.querySelectorAll('.inspect-btn').forEach((btn) => {
    btn.addEventListener('click', () => openModal(btn.dataset.project));
  });

  if (modalClose) modalClose.addEventListener('click', closeModal);
  if (modalBackdrop) modalBackdrop.addEventListener('click', closeModal);
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeModal();
      closeMobileDrawer();
    }
  });

  /* ------------------------------------------------------------------------
     12. SMART AUTO-DRAFT EMAIL NAVIGATION
     ------------------------------------------------------------------------ */
  const emailDraftBtn = document.getElementById('email-draft-btn');
  if (emailDraftBtn) {
    const emailTo = 'jithinkjclt@gmail.com';
    const subject = "Let's build something together — saw your portfolio";
    const body =
      'Hey Jithin,\n\n' +
      'Just explored your portfolio — loved seeing the real-world scale behind EST, EMA, and Callsouq.\n\n' +
      "I'd love to talk about:\n" +
      '→ [Hiring / Building an App / Collaboration]\n\n' +
      "When's a good time for a quick chat?\n\n" +
      'Cheers,\n' +
      '[Your Name]';

    const isMobileDevice = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);

    emailDraftBtn.addEventListener('click', (e) => {
      if (!isMobileDevice) {
        e.preventDefault();
        const gmailUrl =
          'https://mail.google.com/mail/?view=cm&fs=1' +
          `&to=${encodeURIComponent(emailTo)}` +
          `&su=${encodeURIComponent(subject)}` +
          `&body=${encodeURIComponent(body)}`;
        window.open(gmailUrl, '_blank', 'noopener,noreferrer');
      }
    });
  }
})();
