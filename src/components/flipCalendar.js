import { FLIP_ROLES } from '../data.js';

/**
 * 3D Mechanical Spiral Flip-Calendar role widget.
 * Uses a real top-hinged leaf (front + rear + dynamic shadow overlays) animated
 * via requestAnimationFrame, plus dynamic card width resizing per role label.
 */
export function renderFlipCalendar() {
  const rings = Array.from({ length: 12 }, () => '<span class="cal__ring"></span>').join('');
  return `
    <div class="cal-wrap">
      <div class="cal rv" id="role-calendar" role="button" tabindex="0" aria-label="Role flip calendar — click to flip" style="--cal-w: clamp(19rem, 32vw, 30rem); --d: 420ms;">
        <div class="cal__stand"></div>
        <div class="cal__stack"></div>
        <div class="cal__rings" aria-hidden="true">${rings}</div>

        <div class="cal__face cal__face--next" aria-hidden="true">
          <span class="cal__label" data-under-label>${FLIP_ROLES[1].label}</span>
          <span class="cal__count" data-under-count>${FLIP_ROLES[1].index}</span>
          <div class="cal__under-shade" data-under-shade></div>
        </div>

        <div class="cal__leaf" data-leaf>
          <div class="cal__face cal__leaf-front">
            <span class="cal__label" data-cur-label>${FLIP_ROLES[0].label}</span>
            <span class="cal__count" data-cur-count>${FLIP_ROLES[0].index}</span>
            <div class="cal__leaf-shade" data-leaf-shade></div>
          </div>
          <div class="cal__leaf-rear" aria-hidden="true"></div>
        </div>
      </div>
    </div>
  `;
}

export function initFlipCalendar(container) {
  const cal = container.querySelector('#role-calendar');
  if (!cal) return () => {};

  const leaf = cal.querySelector('[data-leaf]');
  const leafShade = cal.querySelector('[data-leaf-shade]');
  const underShade = cal.querySelector('[data-under-shade]');
  const curLabel = cal.querySelector('[data-cur-label]');
  const curCount = cal.querySelector('[data-cur-count]');
  const underLabel = cal.querySelector('[data-under-label]');
  const underCount = cal.querySelector('[data-under-count]');

  // Subtle natural width per role label for authentic card feel
  const WIDTHS = [
    'clamp(19.5rem, 31vw, 29.5rem)', // Java Developer
    'clamp(19.2rem, 30.5vw, 29rem)', // Full Stack Dev
    'clamp(20.5rem, 33vw, 31.5rem)', // Spring Boot Dev
    'clamp(21rem, 34vw, 32.5rem)',   // Frontend Builder
    'clamp(20.5rem, 33vw, 31.5rem)', // AI-Assisted Dev
  ];

  let idx = 0;
  let flipping = false;
  let timer = 0;
  let rafId = 0;

  function applyWidth(i) {
    cal.style.setProperty('--cal-w', WIDTHS[i] || WIDTHS[0]);
  }
  applyWidth(0);

  function easeInOutCubic(t) {
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  }

  function flip() {
    if (flipping || !document.body.contains(cal)) return;
    flipping = true;
    const nextIdx = (idx + 1) % FLIP_ROLES.length;

    underLabel.textContent = FLIP_ROLES[nextIdx].label;
    underCount.textContent = FLIP_ROLES[nextIdx].index;
    applyWidth(nextIdx);
    cal.classList.add('flipping');

    const start = performance.now();
    const duration = 680;

    function frame(now) {
      const raw = Math.min(1, (now - start) / duration);
      const t = easeInOutCubic(raw);
      const deg = -180 * t;

      leaf.style.transform = `rotateX(${deg.toFixed(2)}deg)`;
      // Softly fade the rear leaf once past 108deg so it never distracts behind "I am a"
      leaf.style.opacity = t > 0.6 ? Math.max(0, 1 - (t - 0.6) / 0.36).toFixed(3) : '1';
      // Leaf face darkens as it lifts up past light; underneath shadow fades away as leaf clears
      const lShade = Math.sin(Math.min(Math.PI, t * Math.PI)) * 0.55;
      const uShade = Math.max(0, (1 - t * 1.15) * 0.55);
      leafShade.style.opacity = lShade.toFixed(3);
      underShade.style.opacity = uShade.toFixed(3);

      if (raw < 1) {
        rafId = requestAnimationFrame(frame);
      } else {
        idx = nextIdx;
        curLabel.textContent = FLIP_ROLES[idx].label;
        curCount.textContent = FLIP_ROLES[idx].index;
        const upcoming = (idx + 1) % FLIP_ROLES.length;
        underLabel.textContent = FLIP_ROLES[upcoming].label;
        underCount.textContent = FLIP_ROLES[upcoming].index;
        leaf.style.transform = 'rotateX(0deg)';
        leaf.style.opacity = '1';
        leafShade.style.opacity = '0';
        underShade.style.opacity = '0';
        cal.classList.remove('flipping');
        flipping = false;
      }
    }

    rafId = requestAnimationFrame(frame);
  }

  function schedule() {
    clearInterval(timer);
    timer = window.setInterval(() => {
      if (!document.hidden) flip();
    }, 2900);
  }

  const onClick = () => {
    flip();
    schedule();
  };
  const onKey = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      flip();
      schedule();
    }
  };

  cal.addEventListener('click', onClick);
  cal.addEventListener('keydown', onKey);
  schedule();

  return () => {
    clearInterval(timer);
    cancelAnimationFrame(rafId);
    cal.removeEventListener('click', onClick);
    cal.removeEventListener('keydown', onKey);
  };
}
