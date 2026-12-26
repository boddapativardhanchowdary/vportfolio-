import { PROFILE, CERTIFICATIONS, EDUCATION } from '../data.js';

/**
 * Interactive 3D Holographic Foil Collector Ability Card modal.
 * Uses Vardhan's vibrant original studio yellow-backdrop portrait on the front
 * and flips to show his compact skills, education, certifications, and contact.
 */
export function initAbilityCard({ onToast }) {
  const modal = document.createElement('div');
  modal.className = 'holo';
  modal.id = 'ability-modal';
  modal.setAttribute('role', 'dialog');
  modal.setAttribute('aria-modal', 'true');
  modal.setAttribute('aria-label', `${PROFILE.fullName} ability card`);
  modal.innerHTML = `
    <canvas class="holo__embers" id="holo-embers" aria-hidden="true"></canvas>
    <div class="holo__top">
      <span class="holo__meta">${PROFILE.cardId} · Interactive Ability Card</span>
      <button type="button" class="holo__close" id="holo-close" aria-label="Close ability card">
        Close ✕
      </button>
    </div>

    <div class="holo__stage">
      <div class="hcard" id="hcard" role="button" tabindex="0" aria-label="Click to flip ability card">
        <div class="hcard__inner">
          <!-- FRONT -->
          <div class="hcard__face hcard__front">
            <div class="hcard__foil" aria-hidden="true"></div>
            <div class="hcard__head">
              <span>JAVA FULL STACK · CSE '26</span>
              <span>${PROFILE.cardId}</span>
            </div>
            <div class="hcard__pic-wrap">
              <img class="hcard__pic" src="/portrait-card.jpg" alt="${PROFILE.fullName}" />
            </div>
            <div class="hcard__body">
              <div class="hcard__name">${PROFILE.fullName}</div>
              <div class="hcard__role">${PROFILE.subtitle}</div>
              <p class="hcard__caption">${PROFILE.cardCaption}</p>
              <div class="hcard__stats">
                <div class="hcard__stat">
                  <b>2</b>
                  <span>Internships</span>
                </div>
                <div class="hcard__stat">
                  <b>2</b>
                  <span>Team Projects</span>
                </div>
                <div class="hcard__stat">
                  <b>${CERTIFICATIONS.length}</b>
                  <span>Certifications</span>
                </div>
              </div>
            </div>
          </div>

          <!-- BACK -->
          <div class="hcard__face hcard__back">
            <div class="hcard__foil" aria-hidden="true"></div>
            <div class="hcard__back-h">PROFILE DOSSIER · ${PROFILE.location.toUpperCase()}</div>
            <div class="hcard__back-block">
              <h4>Core Stack</h4>
              <div class="hcard__tags">
                ${[
                  'Java',
                  'Spring Boot',
                  'Spring MVC',
                  'REST APIs',
                  'Core Java',
                  'HTML / CSS',
                  'JavaScript',
                  'MySQL',
                  'JDBC',
                  'Python Flask',
                  'Cursor',
                  'Claude',
                  'Antigravity',
                ]
                  .map((s) => `<span class="hcard__tag">${s}</span>`)
                  .join('')}
              </div>
            </div>
            <div class="hcard__back-block">
              <h4>Education</h4>
              <p><strong>${EDUCATION[0].degree}</strong><br/>${EDUCATION[0].school} · ${EDUCATION[0].period}</p>
            </div>
            <div class="hcard__back-block">
              <h4>Highlights</h4>
              <ul>
                <li>Magneq Software — Java Full Stack Intern</li>
                <li>Infosys Springboard — Java Full Stack Intern</li>
                <li>Cloud 101 &amp; OpenAI AI Foundations Certified</li>
                <li>Cursor, Claude &amp; Google Antigravity workflow</li>
              </ul>
            </div>
            <div class="hcard__back-foot">
              <span>${PROFILE.phone}</span>
              <span>TAP TO FLIP</span>
            </div>
          </div>
        </div>
      </div>

      <div class="holo__controls">
        <button type="button" class="holo__pill" id="holo-flip">Flip card ↻</button>
        <button type="button" class="holo__pill" id="holo-copy">Copy email</button>
      </div>
    </div>
  `;
  document.body.appendChild(modal);

  const card = modal.querySelector('#hcard');
  const closeBtn = modal.querySelector('#holo-close');
  const flipBtn = modal.querySelector('#holo-flip');
  const copyBtn = modal.querySelector('#holo-copy');
  const emberCv = modal.querySelector('#holo-embers');
  const eCtx = emberCv.getContext('2d');
  let emberRaf = 0;
  let embers = [];

  function initEmbers() {
    const w = window.innerWidth;
    const h = window.innerHeight;
    emberCv.width = w;
    emberCv.height = h;
    embers = Array.from({ length: 42 }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: 0.9 + Math.random() * 2.1,
      vy: 0.25 + Math.random() * 0.55,
      vx: (Math.random() - 0.5) * 0.28,
      a: 0.16 + Math.random() * 0.45,
      phase: Math.random() * Math.PI * 2,
    }));
  }

  function drawEmbers() {
    if (!modal.classList.contains('open')) return;
    const w = emberCv.width;
    const h = emberCv.height;
    eCtx.clearRect(0, 0, w, h);
    for (const p of embers) {
      p.y -= p.vy;
      p.phase += 0.02;
      p.x += p.vx + Math.sin(p.phase) * 0.18;
      if (p.y < -10) {
        p.y = h + 10;
        p.x = Math.random() * w;
      }
      const g = eCtx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 3.2);
      g.addColorStop(0, `rgba(242, 206, 128, ${p.a})`);
      g.addColorStop(0.5, `rgba(224, 152, 74, ${p.a * 0.45})`);
      g.addColorStop(1, 'rgba(224, 152, 74, 0)');
      eCtx.fillStyle = g;
      eCtx.beginPath();
      eCtx.arc(p.x, p.y, p.r * 3.2, 0, Math.PI * 2);
      eCtx.fill();
    }
    emberRaf = requestAnimationFrame(drawEmbers);
  }

  function open() {
    card.classList.remove('flipped');
    card.style.transform = '';
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
    initEmbers();
    cancelAnimationFrame(emberRaf);
    emberRaf = requestAnimationFrame(drawEmbers);
  }

  function close() {
    modal.classList.remove('open');
    document.body.style.overflow = '';
    cancelAnimationFrame(emberRaf);
  }

  function toggleFlip() {
    card.classList.toggle('flipped');
  }

  closeBtn.addEventListener('click', close);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) close();
  });
  flipBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    toggleFlip();
  });
  card.addEventListener('click', toggleFlip);
  card.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      toggleFlip();
    }
  });
  copyBtn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      onToast(`Copied ${PROFILE.email}`);
    } catch {
      onToast(PROFILE.email);
    }
  });

  // Pointer-tracked 3D tilt + holographic foil shimmer
  modal.addEventListener('pointermove', (e) => {
    if (!modal.classList.contains('open')) return;
    const rect = card.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const nx = Math.max(-1, Math.min(1, (e.clientX - cx) / (rect.width * 0.8)));
    const ny = Math.max(-1, Math.min(1, (e.clientY - cy) / (rect.height * 0.8)));
    const ry = nx * 15;
    const rx = -ny * 13;
    card.style.transform = `rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;

    const mx = 50 + nx * 42;
    const my = 50 + ny * 42;
    const deg = 110 + nx * 65 + ny * 30;
    card.style.setProperty('--mx', `${mx.toFixed(1)}%`);
    card.style.setProperty('--my', `${my.toFixed(1)}%`);
    card.style.setProperty('--foil-deg', `${deg.toFixed(0)}deg`);
    card.style.setProperty('--foil-op', '0.56');
  });

  modal.addEventListener('pointerleave', () => {
    card.style.transform = '';
    card.style.setProperty('--foil-op', '0.36');
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('open')) close();
  });

  return { open, close };
}
