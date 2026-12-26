import Lenis from 'lenis';
import './styles/tokens.css';
import './styles/base.css';
import './styles/home.css';
import './styles/overlays.css';

import { PROFILE, DOORS, NAV_ITEMS } from './data.js';
import { initPullCord } from './components/pullCord.js';
import { renderFlipCalendar, initFlipCalendar } from './components/flipCalendar.js';
import { renderDoorsSection, initDoorsSection } from './components/doors.js';
import { renderStorySection, initStorySection } from './components/story.js';
import { initAbilityCard } from './components/abilityCard.js';
import { initContactModal } from './components/contactModal.js';
import { renderSubpage } from './components/subpages.js';

const ARROW_RIGHT = `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 8h10M9 4l4 4-4 4"/></svg>`;
const MENU_ICON = `<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M3 6h14M3 10h14M3 14h14"/></svg>`;
const UP_ICON = `<svg class="totop__arrow" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M8 13V3M4 7l4-4 4 4"/></svg>`;

const app = document.getElementById('app');

let lenis = null;
let cleanupView = [];

// Toast helper
const toastEl = document.createElement('div');
toastEl.className = 'toast';
toastEl.setAttribute('role', 'status');
toastEl.setAttribute('aria-live', 'polite');
document.body.appendChild(toastEl);
let toastTimer = 0;
function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toastEl.classList.remove('show'), 2600);
}

// Theme management with View Transitions API whole-page GPU crossfade
function getMode() {
  return document.documentElement.getAttribute('data-mode') === 'dark' ? 'dark' : 'light';
}
function applyMode(next) {
  if (next === 'dark') {
    document.documentElement.setAttribute('data-mode', 'dark');
  } else {
    document.documentElement.removeAttribute('data-mode');
  }
  try {
    localStorage.setItem('vardhan-mode', next);
  } catch (e) {}
  pullCord?.updateMode(next);
  showToast(next === 'dark' ? 'Dark mode enabled' : 'Light mode enabled');
}
function toggleMode() {
  const next = getMode() === 'dark' ? 'light' : 'dark';
  if (typeof document.startViewTransition === 'function') {
    document.startViewTransition(() => applyMode(next));
  } else {
    applyMode(next);
  }
}

// Live IST clock formatting ("2:05am · 26 December, 2026")
function formatClock() {
  const now = new Date();
  const timeFmt = new Intl.DateTimeFormat('en-US', {
    timeZone: PROFILE.timezone,
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  });
  const timeRaw = timeFmt.format(now).replace(/\s+/g, '').toLowerCase();
  const day = new Intl.DateTimeFormat('en-GB', {
    timeZone: PROFILE.timezone,
    day: 'numeric',
  }).format(now);
  const month = new Intl.DateTimeFormat('en-GB', {
    timeZone: PROFILE.timezone,
    month: 'long',
  }).format(now);
  const year = new Intl.DateTimeFormat('en-GB', {
    timeZone: PROFILE.timezone,
    year: 'numeric',
  }).format(now);
  return { time: timeRaw, date: `${day} ${month}, ${year}` };
}

function updateClocks() {
  const { time, date } = formatClock();
  document.querySelectorAll('[data-clock-time]').forEach((el) => {
    el.textContent = time;
  });
  document.querySelectorAll('[data-clock-date]').forEach((el) => {
    el.textContent = date;
  });
}

// Initialize global overlays & pull-cord physics
const abilityModal = initAbilityCard({ onToast: showToast });
const contactModal = initContactModal({ onToast: showToast });
let pullCord = null;
pullCord = initPullCord({ onToggle: toggleMode, getMode });

// Full-screen dark Menu Drawer with staggered link rises
const drawer = document.createElement('div');
drawer.className = 'drawer';
drawer.id = 'menu-drawer';
drawer.setAttribute('role', 'dialog');
drawer.setAttribute('aria-modal', 'true');
drawer.setAttribute('aria-label', 'Navigation menu');
drawer.innerHTML = `
  <div class="drawer__top">
    <span class="drawer__brand">✦ ${PROFILE.firstName}</span>
    <button type="button" class="drawer__close" id="drawer-close">✕ Close</button>
  </div>
  <nav class="drawer__links">
    ${NAV_ITEMS.map(
      (item, i) => `
        <button type="button" class="drawer__link" data-drawer-route="${item.route}" style="--d:${80 + i * 45}ms">
          <span class="num">${item.num}</span>
          <span>${item.label}</span>
        </button>
      `
    ).join('')}
  </nav>
  <div class="drawer__foot">
    <span>LOCAL TIME — <span data-clock-time></span> ${PROFILE.timezoneLabel}</span>
    <button type="button" class="drawer__hire" id="drawer-hire">HIRE ME →</button>
  </div>
`;
document.body.appendChild(drawer);

function openDrawer() {
  drawer.classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeDrawer() {
  drawer.classList.remove('open');
  document.body.style.overflow = '';
}
drawer.querySelector('#drawer-close').addEventListener('click', closeDrawer);
drawer.querySelector('#drawer-hire').addEventListener('click', () => {
  closeDrawer();
  contactModal.open();
});
drawer.querySelectorAll('[data-drawer-route]').forEach((btn) => {
  btn.addEventListener('click', () => {
    closeDrawer();
    navigate(btn.dataset.drawerRoute);
  });
});

// Floating back-to-top button with circular SVG scroll-progress ring & tooltip
const toTop = document.createElement('button');
toTop.type = 'button';
toTop.className = 'totop';
toTop.setAttribute('aria-label', 'Back to top');
toTop.innerHTML = `
  <svg class="totop__ring" viewBox="0 0 54 54" aria-hidden="true">
    <circle class="totop__track" cx="27" cy="27" r="25" />
    <circle class="totop__fill" cx="27" cy="27" r="25" />
  </svg>
  <span class="totop__tip" aria-hidden="true">Back to top</span>
  ${UP_ICON}
`;
document.body.appendChild(toTop);
toTop.addEventListener('click', () => {
  if (lenis) lenis.scrollTo(0, { duration: 1.0 });
  else window.scrollTo({ top: 0, behavior: 'smooth' });
});

function updateScrollProgressRing() {
  const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
  const p = Math.max(0, Math.min(1, window.scrollY / max));
  toTop.style.setProperty('--p', p.toFixed(4));
}

// Live Hero Portrait Canvas Liquid/Brush Color Reveal
function initPortraitBrushReveal(root) {
  const fig = root.querySelector('#fig');
  const cv = root.querySelector('#figCanvas');
  const baseImg = root.querySelector('#figBase');
  if (!fig || !cv || !baseImg) return () => {};

  const ctx = cv.getContext('2d');
  const maskCv = document.createElement('canvas');
  const maskCtx = maskCv.getContext('2d');

  const colorImg = new Image();
  colorImg.src = '/portrait-cutout-color.png';
  let imgReady = false;
  colorImg.onload = () => {
    imgReady = true;
  };

  let W = 0, H = 0;
  let spots = [];
  let rafId = 0;
  let lastX = 0, lastY = 0, hasLast = false;

  function resize() {
    const r = fig.getBoundingClientRect();
    W = Math.max(100, Math.round(r.width));
    H = Math.max(100, Math.round(r.height));
    cv.width = W;
    cv.height = H;
    maskCv.width = W;
    maskCv.height = H;
  }

  function addSpot(x, y) {
    spots.push({ x, y, r: 58 + Math.random() * 18, life: 1.0 });
    if (spots.length > 65) spots.shift();
  }

  function drawFrame() {
    ctx.clearRect(0, 0, W, H);
    if (imgReady && spots.length > 0) {
      // 1. Paint soft organic liquid trail onto offscreen mask
      maskCtx.clearRect(0, 0, W, H);
      for (let i = spots.length - 1; i >= 0; i--) {
        const s = spots[i];
        s.life -= 0.019;
        s.r += 0.35;
        if (s.life <= 0) {
          spots.splice(i, 1);
          continue;
        }
        const g = maskCtx.createRadialGradient(s.x, s.y, 0, s.x, s.y, s.r);
        g.addColorStop(0, `rgba(0,0,0,${Math.min(1, s.life * 1.15)})`);
        g.addColorStop(0.55, `rgba(0,0,0,${s.life * 0.65})`);
        g.addColorStop(1, 'rgba(0,0,0,0)');
        maskCtx.fillStyle = g;
        maskCtx.beginPath();
        maskCtx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        maskCtx.fill();
      }

      // 2. Match exact object-fit: contain; object-position: bottom center draw rect
      const nw = colorImg.naturalWidth || 1;
      const nh = colorImg.naturalHeight || 1;
      const scale = Math.min(W / nw, H / nh);
      const dw = nw * scale;
      const dh = nh * scale;
      const dx = (W - dw) / 2;
      const dy = H - dh;

      // 3. Draw mask then composite full-color portrait strictly inside liquid trail
      ctx.globalCompositeOperation = 'source-over';
      ctx.drawImage(maskCv, 0, 0);
      ctx.globalCompositeOperation = 'source-in';
      ctx.drawImage(colorImg, dx, dy, dw, dh);
      ctx.globalCompositeOperation = 'source-over';
    }

    if (spots.length > 0) {
      rafId = requestAnimationFrame(drawFrame);
    } else {
      rafId = 0;
    }
  }

  function kick() {
    if (!rafId) rafId = requestAnimationFrame(drawFrame);
  }

  function onMove(e) {
    const r = fig.getBoundingClientRect();
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;
    if (hasLast) {
      const dist = Math.hypot(x - lastX, y - lastY);
      const steps = Math.min(6, Math.max(1, Math.floor(dist / 16)));
      for (let k = 1; k <= steps; k++) {
        addSpot(lastX + ((x - lastX) * k) / steps, lastY + ((y - lastY) * k) / steps);
      }
    } else {
      addSpot(x, y);
    }
    lastX = x;
    lastY = y;
    hasLast = true;
    kick();
  }

  function onLeave() {
    hasLast = false;
  }

  fig.addEventListener('pointermove', onMove);
  fig.addEventListener('pointerleave', onLeave);
  window.addEventListener('resize', resize);
  resize();

  return () => {
    cancelAnimationFrame(rafId);
    fig.removeEventListener('pointermove', onMove);
    fig.removeEventListener('pointerleave', onLeave);
    window.removeEventListener('resize', resize);
  };
}

// Shared Dark Rounded Footer
function renderFooter() {
  const { time } = formatClock();
  return `
    <div class="sfw" id="contact-footer">
      <footer class="sf on-dark">
        <div class="sf__status">
          <span class="sf__pulse" aria-hidden="true"></span>
          <span>${PROFILE.availability}</span>
        </div>
        <h2 class="sf__h">
          Need something built?
          <span>Let's make it happen.</span>
        </h2>
        <p class="sf__pitch">
          I'm open to Java Full Stack roles, internships, and collaborative web projects. Tell me what you're building and I'll reply promptly.
        </p>
        <div class="sf__ctas">
          <button type="button" class="btn-primary" data-open-contact>
            <span>Hire me</span>
            <span class="btn-primary__badge">${ARROW_RIGHT}</span>
          </button>
          <button type="button" class="btn-ghost" data-goto="/projects">See my work</button>
        </div>

        <div class="sf__cols">
          <div>
            <div class="sf__col-label">WORK</div>
            <div class="sf__work-grid">
              ${DOORS.map(
                (d) => `<button type="button" class="sf__link" data-goto="${d.route}">${d.navLabel}</button>`
              ).join('')}
              <button type="button" class="sf__link" data-goto="/resume">Resume &amp; Links</button>
            </div>
          </div>
          <div>
            <div class="sf__col-label">NAVIGATE</div>
            <div class="sf__list">
              <button type="button" class="sf__link" data-goto="/">Home</button>
              <button type="button" class="sf__link" data-goto="/#about">My story</button>
              <button type="button" class="sf__link" data-open-contact>Contact</button>
            </div>
          </div>
          <div>
            <div class="sf__col-label">STATUS</div>
            <div class="sf__list">
              <div class="sf__info">Open to opportunities</div>
              <div class="sf__info">${PROFILE.location}</div>
              <div class="sf__info">Local time <span data-clock-time>${time}</span> ${PROFILE.timezoneLabel}</div>
            </div>
          </div>
        </div>

        <div class="sf__bottom">
          <span>© 2026 ${PROFILE.fullName}. Built with Java Full Stack spirit.</span>
          <button type="button" data-goto="/legal">Privacy &amp; credits</button>
          <button type="button" class="sf__top" data-scroll-top>Back to top ↑</button>
        </div>
      </footer>
    </div>
  `;
}

function renderHome() {
  const { time, date } = formatClock();
  return `
    <header class="hdr rv" id="site-hdr" style="--from: translateY(-14px); --d: 140ms;">
      <nav class="hdr__nav" aria-label="Primary navigation">
        <button type="button" class="hdr__link active" data-goto="/">Home</button>
        ${DOORS.map(
          (d) => `<button type="button" class="hdr__link" data-goto="${d.route}">${d.navLabel}</button>`
        ).join('')}
        <button type="button" class="hdr__link" data-goto="/#about">My story</button>
        <button type="button" class="hdr__link" data-open-contact>Contact</button>
      </nav>
      <button type="button" class="menu-btn" data-open-menu aria-label="Open menu">
        ${MENU_ICON}
        <span>Menu</span>
      </button>
      <div class="hdr__right">
        <div class="chip" aria-label="Local time in Narasaraopeta, India">
          <span>Local time</span>
          <strong data-clock-time>${time}</strong>
          <span class="dot-sep hdr__clock-sep">·</span>
          <span class="hdr__clock-date" data-clock-date>${date}</span>
        </div>
      </div>
    </header>

    <main>
      <section class="hero" id="home">
        <div class="hero__inner">
          <div class="hero__copy">
            <div class="eyebrow rv" style="--from: translateY(10px); --d: 200ms;">${PROFILE.eyebrow}</div>
            <h1 class="hero__h1">
              <span class="line"><span style="--d: 240ms;">Hi, I'm ${PROFILE.firstName}.</span></span>
              <span class="line soft"><span style="--d: 340ms;">I am a</span></span>
            </h1>
            ${renderFlipCalendar()}
            <div class="hero__ctas rv" style="--from: translateY(10px); --d: 680ms;">
              <button type="button" class="btn-primary" data-open-contact>
                <span>Hire me</span>
                <span class="btn-primary__badge">${ARROW_RIGHT}</span>
              </button>
              <button type="button" class="btn-ghost" data-scroll-works>See my work</button>
            </div>
          </div>

          <div class="fig" id="fig">
            <div class="fig__wm" aria-hidden="true">VB</div>
            <img
              class="fig__img"
              id="figBase"
              src="/portrait-cutout-bw.png"
              alt="Studio portrait of ${PROFILE.fullName}"
              decoding="async"
            />
            <canvas class="fig__canvas" id="figCanvas" aria-hidden="true"></canvas>
            <button type="button" class="fig__card" id="open-ability-card">
              My ability card
            </button>
          </div>
        </div>

        <div class="hero__bar rv" style="--from: none; --d: 820ms;">
          <span>${PROFILE.availability}</span>
          <span class="hero__bar-mid">${PROFILE.availabilityMeta}</span>
          <button type="button" class="hero__scroll" data-scroll-works>
            <span>SCROLL TO EXPLORE</span>
            <span class="scroll-nudge" aria-hidden="true">↓</span>
          </button>
        </div>
      </section>

      ${renderDoorsSection()}
      ${renderStorySection()}
    </main>

    ${renderFooter()}
  `;
}

function wireCommonHandlers(root) {
  root.querySelectorAll('[data-open-contact]').forEach((el) => {
    el.addEventListener('click', () => contactModal.open());
  });
  root.querySelectorAll('[data-open-menu]').forEach((el) => {
    el.addEventListener('click', openDrawer);
  });
  root.querySelectorAll('[data-goto]').forEach((el) => {
    el.addEventListener('click', () => navigate(el.dataset.goto));
  });
  root.querySelectorAll('[data-scroll-top]').forEach((el) => {
    el.addEventListener('click', () => {
      if (lenis) lenis.scrollTo(0, { duration: 1.0 });
      else window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  });
  root.querySelectorAll('[data-scroll-works]').forEach((el) => {
    el.addEventListener('click', () => {
      const target = document.getElementById('works');
      if (target) {
        if (lenis) lenis.scrollTo(target, { duration: 1.0 });
        else target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });
}

function initSubpageReveals(root) {
  const targets = Array.from(root.querySelectorAll('.sub__card, .arch__node, .showcase, .cv-sheet'));
  targets.forEach((el, i) => {
    el.classList.add('sub__reveal');
    el.style.setProperty('--sd', `${Math.min(i * 65, 360)}ms`);
  });
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );
  targets.forEach((el) => io.observe(el));
  return () => io.disconnect();
}

function clearCleanups() {
  cleanupView.forEach((fn) => {
    try { fn(); } catch (e) {}
  });
  cleanupView = [];
}

function mount(rawPath, push = true) {
  clearCleanups();

  const [pathPart, hashPart] = rawPath.split('#');
  const route = pathPart === '' || pathPart === '/home' ? '/' : pathPart;

  if (push) {
    const targetUrl = route === '/' && hashPart ? `/#${hashPart}` : route;
    if (window.location.pathname + window.location.hash !== targetUrl) {
      window.history.pushState({}, '', targetUrl);
    }
  }

  if (route === '/') {
    document.body.classList.remove('is-subpage');
    app.innerHTML = renderHome();
    wireCommonHandlers(app);
    cleanupView.push(initFlipCalendar(app));
    cleanupView.push(initPortraitBrushReveal(app));
    cleanupView.push(
      initDoorsSection(app, {
        onNavigate: navigate,
        onPortalStart: (away) => pullCord.setAway(away),
      })
    );
    cleanupView.push(initStorySection(app, { onNavigate: navigate }));

    app.querySelector('#open-ability-card')?.addEventListener('click', () => abilityModal.open());

    const hdr = app.querySelector('#site-hdr');
    const homeLink = hdr.querySelector('[data-goto="/"]');
    const storyLink = hdr.querySelector('[data-goto="/#about"]');
    const aboutSec = app.querySelector('#about');
    let lastY = window.scrollY;
    const onScrollHdr = () => {
      const y = window.scrollY;
      hdr.classList.toggle('stuck', y > 40);
      hdr.classList.toggle('away', y > 520 && y > lastY + 8);
      toTop.classList.toggle('show', y > 520);
      if (aboutSec && homeLink && storyLink) {
        const inStory = aboutSec.getBoundingClientRect().top <= window.innerHeight * 0.45;
        homeLink.classList.toggle('active', !inStory);
        storyLink.classList.toggle('active', inStory);
      }
      updateScrollProgressRing();
      lastY = y;
    };
    window.addEventListener('scroll', onScrollHdr, { passive: true });
    cleanupView.push(() => window.removeEventListener('scroll', onScrollHdr));
    onScrollHdr();

    if (hashPart) {
      requestAnimationFrame(() => {
        const el = document.getElementById(hashPart);
        if (el) {
          if (lenis) lenis.scrollTo(el, { duration: 0.9 });
          else el.scrollIntoView({ behavior: 'smooth' });
        }
      });
    } else {
      window.scrollTo(0, 0);
      lenis?.scrollTo(0, { immediate: true });
    }
  } else {
    document.body.classList.add('is-subpage');
    app.innerHTML = renderSubpage(route, renderFooter());
    wireCommonHandlers(app);
    cleanupView.push(initSubpageReveals(app));

    app.querySelector('[data-sub-back]')?.addEventListener('click', () => {
      navigate(route === '/legal' ? '/' : '/#works');
    });
    app.querySelector('#cv-print')?.addEventListener('click', () => window.print());

    const onScrollSub = () => {
      toTop.classList.toggle('show', window.scrollY > 420);
      updateScrollProgressRing();
    };
    window.addEventListener('scroll', onScrollSub, { passive: true });
    cleanupView.push(() => window.removeEventListener('scroll', onScrollSub));
    onScrollSub();

    window.scrollTo(0, 0);
    lenis?.scrollTo(0, { immediate: true });
  }

  updateClocks();
}

function navigate(target) {
  if (target === '#contact') {
    contactModal.open();
    return;
  }
  if (target === '/#about' || target === '/#works') {
    const [, hash] = target.split('#');
    if (window.location.pathname === '/' || window.location.pathname === '/home') {
      const el = document.getElementById(hash);
      if (el) {
        if (lenis) lenis.scrollTo(el, { duration: 1.0 });
        else el.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
  }
  mount(target, true);
}

function initLenis() {
  try {
    lenis = new Lenis({
      duration: 1.05,
      smoothWheel: true,
      touchMultiplier: 1.2,
    });
    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);
  } catch (e) {}
}

// 6 Stacked 3D Preloader Pills → Alternating Horizontal Fly-Off → Curtain Wipe → body.ready
function runPreloader() {
  const pills = [
    { label: PROFILE.fullName, bg: '#2C2626', dir: -1 },
    { label: 'Java & Backend', bg: '#1F3048', dir: 1 },
    { label: 'Featured Projects', bg: '#4A3343', dir: -1 },
    { label: 'Frontend & Databases', bg: '#6E7E68', dir: 1 },
    { label: 'AI Tools & Certs', bg: '#9A4D2A', dir: -1 },
    { label: 'Resume & Contact', bg: '#344146', dir: 1 },
  ];

  const loader = document.createElement('div');
  loader.className = 'loader';
  loader.setAttribute('aria-hidden', 'true');
  loader.innerHTML = `
    <div class="ld__bg"></div>
    <div class="ld__stack">
      ${pills
        .map(
          (p, i) =>
            `<div class="ld__pill" style="--k:${i}; --dir:${p.dir}; --pill-bg:${p.bg};">${p.label}</div>`
        )
        .join('')}
    </div>
    <div class="ld__hud">
      <div class="ld__bar"><i id="ld-bar-fill"></i></div>
      <div class="ld__hud-row">
        <span>LOADING PORTFOLIO</span>
        <span class="ld__pct" id="ld-pct">000</span>
      </div>
    </div>
  `;
  document.body.appendChild(loader);

  const pillEls = Array.from(loader.querySelectorAll('.ld__pill'));
  const pctEl = loader.querySelector('#ld-pct');
  const barEl = loader.querySelector('#ld-bar-fill');

  // Cascade pills down into the stack
  pillEls.forEach((el, i) => {
    window.setTimeout(() => el.classList.add('on'), 60 + i * 75);
  });

  let p = 0;
  const iv = window.setInterval(() => {
    p = Math.min(100, p + Math.floor(Math.random() * 14) + 10);
    if (pctEl) pctEl.textContent = String(p).padStart(3, '0');
    if (barEl) barEl.style.setProperty('--p', (p / 100).toFixed(3));
    if (p >= 100) {
      clearInterval(iv);
      window.setTimeout(() => {
        loader.classList.add('out');
        document.body.classList.add('ready');
        window.setTimeout(() => loader.remove(), 1100);
      }, 220);
    }
  }, 70);
}

window.addEventListener('popstate', () => {
  mount(window.location.pathname + window.location.hash, false);
});

window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && drawer.classList.contains('open')) closeDrawer();
});

// Boot
initLenis();
mount(window.location.pathname + window.location.hash, false);
runPreloader();
updateClocks();
window.setInterval(updateClocks, 15000);
