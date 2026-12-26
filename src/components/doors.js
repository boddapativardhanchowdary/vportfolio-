import { DOORS, SECRET_DOOR } from '../data.js';

const CHECK_SVG = `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3.5 8.5l3 3 6-6.5"/></svg>`;

function doorMarkup(d, index, extraClass = '') {
  return `
    <div
      class="unit ${extraClass}"
      role="link"
      tabindex="0"
      data-door="${d.id}"
      data-route="${d.route}"
      aria-label="Enter ${d.title}"
      style="--i:${index}; --door-color:${d.color}; --door-dark:${d.colorDark}; --door-hi:${d.colorHi}; --pool-rgb:${d.poolRgb};"
    >
      <div class="unit__halo" aria-hidden="true"></div>
      <div class="pool" aria-hidden="true"></div>
      <div class="casing">
        <div class="jamb">
          <div class="jamb__glow" aria-hidden="true"></div>
          <div class="leaf">
            <div class="plate">
              <div>${d.plateLine1}</div>
              <div>${d.plateLine2}</div>
            </div>
            <div class="handle" aria-hidden="true"></div>
            <div class="keyhole" aria-hidden="true"></div>
          </div>
        </div>
      </div>
      <span class="unit__cta">Click to enter</span>
    </div>
  `;
}

export function renderDoorsSection() {
  return `
    <section class="doors pre" id="works" aria-label="Portfolio disciplines">
      <div class="doors__tex" aria-hidden="true"></div>
      <div class="doors__head">
        <h2 class="doors__h">Magic happens behind the doors</h2>
        <div class="doors__sub">
          <span>Choose a door to step inside my work</span>
          <button type="button" class="doors__secret-btn" id="toggle-secret-door" aria-expanded="false">
            One more door →
          </button>
        </div>
      </div>

      <div class="doors__stage">
        <div class="doors__info" id="doors-info" aria-live="polite">
          <h3 id="doors-info-title"></h3>
          <div class="doors__info-sub" id="doors-info-sub"></div>
          <ul class="doors__checklist" id="doors-info-list"></ul>
        </div>

        <div class="doors__viewport">
          <div class="doors__row" id="doors-row">
            ${DOORS.map((d, i) => doorMarkup(d, i)).join('')}
            ${doorMarkup(SECRET_DOOR, 4, 'unit--secret')}
          </div>
        </div>
      </div>

      <div class="doors__baseboard" aria-hidden="true"></div>
      <div class="doors__floor" aria-hidden="true"></div>
    </section>
  `;
}

export function initDoorsSection(container, { onNavigate, onPortalStart }) {
  const section = container.querySelector('#works');
  if (!section) return () => {};

  const info = section.querySelector('#doors-info');
  const titleEl = section.querySelector('#doors-info-title');
  const subEl = section.querySelector('#doors-info-sub');
  const listEl = section.querySelector('#doors-info-list');
  const secretBtn = section.querySelector('#toggle-secret-door');
  const units = Array.from(section.querySelectorAll('.unit'));
  const row = section.querySelector('#doors-row');

  const doorMap = new Map([...DOORS, SECRET_DOOR].map((d) => [d.id, d]));

  // Live floating cursor pill ("Click to enter") spring-following mouse pointer
  const cursorPill = document.createElement('div');
  cursorPill.className = 'door-cursor';
  cursorPill.textContent = 'Click to enter';
  cursorPill.setAttribute('aria-hidden', 'true');
  document.body.appendChild(cursorPill);

  let cx = 0, cy = 0, tx = 0, ty = 0;
  let cursorActive = false;
  let rafCursor = 0;

  function tickCursor() {
    cx += (tx - cx) * 0.22;
    cy += (ty - cy) * 0.22;
    cursorPill.style.transform = `translate(${cx.toFixed(1)}px, ${cy.toFixed(1)}px) translate(-50%, -50%)`;
    if (cursorActive) rafCursor = requestAnimationFrame(tickCursor);
  }

  function moveCursor(e) {
    tx = e.clientX;
    ty = e.clientY;
    if (!cursorActive) {
      cx = tx;
      cy = ty;
      cursorActive = true;
      cursorPill.classList.add('on');
      rafCursor = requestAnimationFrame(tickCursor);
    }
  }

  function hideCursor() {
    cursorActive = false;
    cursorPill.classList.remove('on');
    cancelAnimationFrame(rafCursor);
  }

  // Headline paint wipe + staggered door rise on scroll
  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          section.classList.remove('pre');
          section.classList.add('in');
          io.disconnect();
        }
      }
    },
    { threshold: 0.16 }
  );
  io.observe(section);

  let activeUnit = null;
  let entering = false;

  function focusDoor(unit) {
    if (entering || window.innerWidth <= 960) return;
    const d = doorMap.get(unit.dataset.door);
    if (!d) return;

    activeUnit = unit;
    section.classList.add('focus');
    units.forEach((u) => u.classList.toggle('active', u === unit));

    titleEl.textContent = d.title;
    subEl.textContent = d.subtitle;
    listEl.innerHTML = d.items
      .map((item) => `<li><span class="doors__check">${CHECK_SVG}</span><span>${item}</span></li>`)
      .join('');

    info.classList.toggle('doors__info--left', d.side === 'left');
    info.classList.toggle('doors__info--right', d.side === 'right');
    // Restart checklist stagger cleanly when switching doors
    info.classList.remove('show');
    void info.offsetWidth;
    info.classList.add('show');
  }

  function clearFocus() {
    if (entering) return;
    activeUnit = null;
    section.classList.remove('focus');
    units.forEach((u) => u.classList.remove('active'));
    info.classList.remove('show');
    hideCursor();
  }

  function enterDoor(unit) {
    if (entering) return;
    entering = true;
    hideCursor();
    info.classList.remove('show');
    const route = unit.dataset.route;

    // 1. Lever press down
    unit.classList.add('press');
    onPortalStart?.(true);

    // 2. Swing wide & expand portal veil from door center
    const rect = unit.getBoundingClientRect();
    const cxPct = ((rect.left + rect.width / 2) / window.innerWidth) * 100;
    const cyPct = ((rect.top + rect.height / 2) / window.innerHeight) * 100;

    const veil = document.createElement('div');
    veil.className = 'portal-veil';
    veil.style.clipPath = `inset(${Math.max(0, cyPct - 4)}% ${Math.max(0, 100 - cxPct - 4)}% ${Math.max(0, 100 - cyPct - 4)}% ${Math.max(0, cxPct - 4)}% round 40% 40% 0 0)`;
    document.body.appendChild(veil);

    setTimeout(() => {
      section.classList.add('through');
      unit.classList.add('opening');
      requestAnimationFrame(() => {
        veil.classList.add('open');
        veil.style.clipPath = 'inset(0% 0% 0% 0% round 0)';
      });
    }, 170);

    setTimeout(() => {
      onNavigate(route);
      setTimeout(() => {
        veil.style.opacity = '0';
        setTimeout(() => veil.remove(), 320);
        onPortalStart?.(false);
        entering = false;
      }, 120);
    }, 760);
  }

  row.addEventListener('pointerleave', clearFocus);

  units.forEach((unit) => {
    unit.addEventListener('pointerenter', (e) => {
      focusDoor(unit);
      if (window.matchMedia('(hover: hover) and (pointer: fine)').matches && window.innerWidth > 960) {
        moveCursor(e);
      }
    });
    unit.addEventListener('pointermove', (e) => {
      if (window.matchMedia('(hover: hover) and (pointer: fine)').matches && window.innerWidth > 960 && !entering) {
        moveCursor(e);
      }
    });
    unit.addEventListener('pointerleave', hideCursor);
    unit.addEventListener('focus', () => focusDoor(unit));
    unit.addEventListener('blur', () => {
      if (activeUnit === unit) clearFocus();
    });
    unit.addEventListener('click', () => enterDoor(unit));
    unit.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        enterDoor(unit);
      }
    });
  });

  if (secretBtn) {
    secretBtn.addEventListener('click', () => {
      const open = section.classList.toggle('reveal');
      secretBtn.setAttribute('aria-expanded', String(open));
      secretBtn.textContent = open ? '← Back to four doors' : 'One more door →';
      clearFocus();
    });
  }

  return () => {
    io.disconnect();
    hideCursor();
    cursorPill.remove();
  };
}
