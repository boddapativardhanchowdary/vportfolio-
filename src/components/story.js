import {
  STORY_CHAPTERS,
  SKILL_GROUPS,
  CERTIFICATIONS,
  PROFILE,
} from '../data.js';

function digitColumn(initialDigit, delaySec) {
  const digits = Array.from({ length: 10 }, (_, d) => `<span>${d}</span>`).join('');
  return `
    <span class="dg" aria-hidden="true">
      <span class="dg__c" style="--d:${initialDigit}; --dl:${delaySec}s">${digits}</span>
    </span>
  `;
}

export function renderStorySection() {
  const first = STORY_CHAPTERS[0];
  const initialDigits = first.year.padStart(4, '0').split('');

  return `
    <section class="story" id="about" aria-label="My story, experience, skills, and certifications" style="--p: 0;">
      <div class="story__amb" aria-hidden="true">
        <div class="story__amb-inner">
          <div class="story__blob story__blob--1"></div>
          <div class="story__blob story__blob--2"></div>
        </div>
      </div>

      <div class="story__grid">
        <div class="story__left">
          <div class="story__clock">
            <canvas class="story__dial-cv" id="story-dial-cv" aria-hidden="true"></canvas>
            <div class="story__clock-content">
              <div class="eyebrow">My story</div>
              <h2 class="story__h">Let's go back in time.</h2>
              <div class="story__yr" id="story-yr" aria-label="${first.year}">
                ${initialDigits.map((d, i) => digitColumn(d, i * 0.045)).join('')}
              </div>
              <div class="story__range" id="story-range">${first.range}</div>
              <div class="story__prog">
                <span class="story__rw" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
                    <circle cx="12" cy="12" r="9"/>
                    <path d="M12 7v5l3 2"/>
                  </svg>
                </span>
                <span id="story-idx">${first.index}</span>
                <span class="story__bar" aria-hidden="true">
                  <span class="story__bar-fill" id="story-fill" style="width:${first.progress * 100}%"></span>
                </span>
              </div>
            </div>
          </div>
        </div>

        <div class="story__axis" aria-hidden="true">
          <div class="story__tail"></div>
          <div class="story__dot is-now" id="story-dot"></div>
        </div>

        <div class="story__chapters">
          ${STORY_CHAPTERS.map(
            (ch, i) => `
              <article class="chapter ${i === 0 ? 'active' : ''}" data-chapter="${i}">
                <div class="chapter__date">
                  ${ch.current ? '<span class="chapter__live" aria-hidden="true"></span>' : ''}
                  <span>${ch.range}</span>
                </div>
                <h3 class="chapter__role">${ch.role}</h3>
                <div class="chapter__org">${ch.org}</div>
                <ul class="chapter__bullets">
                  ${ch.bullets.map((b) => `<li>${b}</li>`).join('')}
                </ul>
              </article>
            `
          ).join('')}
        </div>
      </div>

      <div class="ledger" id="toolkit">
        <div class="ledger__grid">
          <div>
            <div class="eyebrow">Technical skills</div>
            <h3 class="ledger__title">Core stack &amp; AI tools</h3>
            <div class="skill-rows">
              ${SKILL_GROUPS.map(
                (g) => `
                  <div class="skill-row">
                    <span class="skill-row__cat">${g.category}</span>
                    <span class="skill-row__vals">${g.items.join(', ')}</span>
                  </div>
                `
              ).join('')}
            </div>
            <div class="ledger__links">
              <button type="button" class="btn-ghost" data-nav="/projects">View projects →</button>
              <button type="button" class="btn-ghost" data-nav="/resume">Printable CV →</button>
              <a class="btn-ghost" href="${PROFILE.githubPortfolio}" target="_blank" rel="noopener noreferrer">GitHub portfolio ↗</a>
            </div>
          </div>

          <div>
            <div class="eyebrow">Credentials</div>
            <h3 class="ledger__title">${CERTIFICATIONS.length} certifications earned</h3>
            <div class="cert-rows">
              ${CERTIFICATIONS.map(
                (c) => `
                  <div class="cert-row">
                    <div>
                      <div class="cert-row__title">${c.title}</div>
                      <div class="cert-row__issuer">${c.issuer}</div>
                    </div>
                    <span class="cert-row__tag">${c.year}</span>
                  </div>
                `
              ).join('')}
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}

export function initStorySection(container, { onNavigate }) {
  const section = container.querySelector('#about');
  if (!section) return () => {};

  const yrWrap = section.querySelector('#story-yr');
  const digitCols = Array.from(section.querySelectorAll('.dg__c'));
  const rangeEl = section.querySelector('#story-range');
  const idxEl = section.querySelector('#story-idx');
  const fillEl = section.querySelector('#story-fill');
  const dotEl = section.querySelector('#story-dot');
  const dialCv = section.querySelector('#story-dial-cv');
  const articles = Array.from(section.querySelectorAll('.chapter'));
  const chaptersWrap = section.querySelector('.story__chapters');

  const ctx = dialCv ? dialCv.getContext('2d') : null;
  let activeIdx = 0;
  let scrollProgress = 0;

  function drawDial(p) {
    if (!dialCv || !ctx) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = dialCv.getBoundingClientRect();
    const size = Math.max(200, Math.round(rect.width));
    if (dialCv.width !== Math.round(size * dpr)) {
      dialCv.width = Math.round(size * dpr);
      dialCv.height = Math.round(size * dpr);
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, size, size);

    const dark = document.documentElement.getAttribute('data-mode') === 'dark';
    const stroke = dark ? 'rgba(232,228,224,0.12)' : 'rgba(26,24,24,0.1)';
    const handColor = dark ? 'rgba(232,228,224,0.22)' : 'rgba(26,24,24,0.18)';

    const cx = size / 2;
    const cy = size / 2;
    const rOuter = size * 0.44;

    ctx.strokeStyle = stroke;
    ctx.lineWidth = 1;

    // Outer dashed ring
    ctx.save();
    ctx.setLineDash([3, 6]);
    ctx.beginPath();
    ctx.arc(cx, cy, rOuter * 1.07, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();

    // Concentric rings
    [1, 0.78, 0.54, 0.28].forEach((m, idx) => {
      ctx.save();
      if (idx === 2) ctx.setLineDash([2, 5]);
      ctx.beginPath();
      ctx.arc(cx, cy, rOuter * m, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    });

    // 60 tick marks rotating very subtly counter-clockwise with scroll progress
    const rotOffset = -p * Math.PI * 0.5;
    for (let i = 0; i < 60; i++) {
      const a = rotOffset + (i / 60) * Math.PI * 2;
      const major = i % 5 === 0;
      const r1 = rOuter * (major ? 0.9 : 0.95);
      const r2 = rOuter;
      ctx.beginPath();
      ctx.lineWidth = major ? 1.5 : 0.75;
      ctx.moveTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
      ctx.lineTo(cx + Math.cos(a) * r2, cy + Math.sin(a) * r2);
      ctx.stroke();
    }

    // Rewinding hour & minute hands linked continuously to scroll progress
    const minAngle = -Math.PI / 2 - p * Math.PI * 4;
    const hrAngle = -Math.PI / 2 - p * Math.PI * 1.25;

    ctx.strokeStyle = handColor;
    ctx.lineCap = 'round';

    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx + Math.cos(minAngle) * rOuter * 0.66, cy + Math.sin(minAngle) * rOuter * 0.66);
    ctx.stroke();

    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx + Math.cos(hrAngle) * rOuter * 0.44, cy + Math.sin(hrAngle) * rOuter * 0.44);
    ctx.stroke();

    ctx.fillStyle = handColor;
    ctx.beginPath();
    ctx.arc(cx, cy, 3.2, 0, Math.PI * 2);
    ctx.fill();
  }

  function setYearDigits(yearStr) {
    const chars = yearStr.padStart(4, '0').split('');
    chars.forEach((ch, idx) => {
      if (digitCols[idx]) {
        digitCols[idx].style.setProperty('--d', ch);
      }
    });
    yrWrap?.setAttribute('aria-label', yearStr);
  }

  function setChapter(i) {
    if (i === activeIdx && articles[i]?.classList.contains('active')) return;
    activeIdx = i;
    const ch = STORY_CHAPTERS[i];
    if (!ch) return;

    setYearDigits(ch.year);
    rangeEl.textContent = ch.range;
    idxEl.textContent = ch.index;
    fillEl.style.width = `${ch.progress * 100}%`;
    dotEl.classList.toggle('is-now', Boolean(ch.current));
    section.style.setProperty('--c1', ch.c1);
    section.style.setProperty('--c2', ch.c2);
    articles.forEach((el, k) => el.classList.toggle('active', k === i));
  }

  function onScroll() {
    // Compute continuous scroll progress across the chapters region
    if (chaptersWrap) {
      const r = chaptersWrap.getBoundingClientRect();
      const total = Math.max(1, r.height - window.innerHeight * 0.35);
      const passed = window.innerHeight * 0.48 - r.top;
      scrollProgress = Math.max(0, Math.min(1, passed / total));
      section.style.setProperty('--p', scrollProgress.toFixed(4));
      drawDial(scrollProgress);
    }

    if (window.innerWidth <= 960) return;
    const pivot = window.innerHeight * 0.48;
    let best = 0;
    let bestDist = Infinity;
    articles.forEach((el, i) => {
      const r = el.getBoundingClientRect();
      const mid = r.top + r.height * 0.35;
      const dist = Math.abs(mid - pivot);
      if (dist < bestDist) {
        bestDist = dist;
        best = i;
      }
    });
    setChapter(best);
  }

  const mo = new MutationObserver(() => drawDial(scrollProgress));
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-mode'] });

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', () => drawDial(scrollProgress));
  drawDial(0);
  setChapter(0);
  onScroll();

  section.querySelectorAll('[data-nav]').forEach((btn) => {
    btn.addEventListener('click', () => onNavigate(btn.dataset.nav));
  });

  return () => {
    window.removeEventListener('scroll', onScroll);
    mo.disconnect();
  };
}
