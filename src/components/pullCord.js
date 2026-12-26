/**
 * Hanging braided pull-cord physics theme switcher (canvas + Verlet rope).
 * Pull the walnut wood teardrop knob down past the threshold (or click/press Enter)
 * to toggle Light / Dark mode with realistic recoil inertia.
 */
export function initPullCord({ onToggle, getMode }) {
  const wrap = document.createElement('div');
  wrap.className = 'cord';
  wrap.innerHTML = `
    <canvas class="cord__canvas" aria-hidden="true"></canvas>
    <button
      type="button"
      class="cord__hit"
      role="switch"
      aria-label="Dark mode (pull the cord)"
      aria-checked="${getMode() === 'dark'}"
      title="Pull the cord to toggle dark mode"
    ></button>
  `;
  const hint = document.createElement('div');
  hint.className = 'cord__hint';
  hint.textContent = 'Pull for dark';
  document.body.appendChild(wrap);
  document.body.appendChild(hint);

  const canvas = wrap.querySelector('.cord__canvas');
  const ctx = canvas.getContext('2d');
  const hit = wrap.querySelector('.cord__hit');

  let dpr = Math.min(window.devicePixelRatio || 1, 2);
  let W = 240;
  let H = 440;
  let segCount = 14;
  let restLen = 14.2;

  let nodes = [];
  let anchorX = 212;
  let anchorY = -6;
  let dragging = false;
  let dragStartY = 0;
  let pulledFired = false;
  let pointerX = 0;
  let pointerY = 0;
  let lastScrollY = window.scrollY;
  let scrollImpulse = 0;
  let hasPulledEver = false;

  try {
    hasPulledEver = localStorage.getItem('vardhan-cord-pulled') === '1';
  } catch (e) {}

  function size() {
    const rect = wrap.getBoundingClientRect();
    W = Math.max(120, rect.width);
    H = Math.max(240, rect.height);
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const mobile = window.innerWidth <= 640;
    anchorX = W - (mobile ? 22 : 28);
    restLen = mobile ? 10.6 : 14.6;

    if (!nodes.length) {
      nodes = Array.from({ length: segCount }, (_, i) => ({
        x: anchorX,
        y: anchorY + i * restLen,
        px: anchorX,
        py: anchorY + i * restLen,
      }));
      // Tiny initial gentle sway
      nodes[segCount - 1].px -= 3.2;
    } else {
      nodes[0].x = anchorX;
      nodes[0].px = anchorX;
    }
  }

  function updateHint(explicitMode) {
    const dark = explicitMode ? explicitMode === 'dark' : getMode() === 'dark';
    hit.setAttribute('aria-checked', String(dark));
    hint.textContent = dark ? 'Pull for light' : 'Pull for dark';
  }

  function triggerToggle() {
    pulledFired = true;
    hasPulledEver = true;
    try {
      localStorage.setItem('vardhan-cord-pulled', '1');
    } catch (e) {}
    hint.classList.remove('show');
    onToggle();
  }

  // Show gentle hint once on desktop after preloader finishes
  setTimeout(() => {
    if (!hasPulledEver && window.innerWidth > 640) {
      updateHint();
      hint.classList.add('show');
      setTimeout(() => hint.classList.remove('show'), 4200);
    }
  }, 2400);

  let downTime = 0;
  hit.addEventListener('pointerdown', (e) => {
    dragging = true;
    pulledFired = false;
    downTime = performance.now();
    const r = wrap.getBoundingClientRect();
    pointerX = e.clientX - r.left;
    pointerY = e.clientY - r.top;
    dragStartY = pointerY;
    hit.setPointerCapture(e.pointerId);
    hint.classList.remove('show');
  });

  window.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    const r = wrap.getBoundingClientRect();
    pointerX = Math.max(anchorX - 110, Math.min(W - 8, e.clientX - r.left));
    pointerY = Math.max(anchorY + 90, Math.min(H - 42, e.clientY - r.top));
    if (!pulledFired && pointerY - dragStartY > 40) {
      triggerToggle();
    }
  });

  window.addEventListener('pointerup', (e) => {
    if (!dragging) return;
    dragging = false;
    const elapsed = performance.now() - downTime;
    if (!pulledFired && elapsed < 260) {
      // Quick click also toggles with realistic tug impulse
      nodes[segCount - 1].y += 28;
      nodes[segCount - 1].py -= 4;
      triggerToggle();
    }
    try {
      hit.releasePointerCapture(e.pointerId);
    } catch (err) {}
  });

  // Keyboard support
  hit.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      nodes[segCount - 1].y += 26;
      triggerToggle();
    }
  });

  // Subtle horizontal sway on scroll & ambient breeze
  window.addEventListener('scroll', () => {
    const sy = window.scrollY;
    const dy = sy - lastScrollY;
    lastScrollY = sy;
    scrollImpulse = Math.max(-14, Math.min(14, scrollImpulse + dy * 0.045));
  }, { passive: true });

  window.addEventListener('resize', size);
  size();
  updateHint();

  let t = 0;
  let rafId = 0;

  function step() {
    t += 0.016;
    const gravity = 0.62;
    const damping = 0.968;
    const breeze = Math.sin(t * 1.15) * 0.04 + scrollImpulse * 0.08;
    scrollImpulse *= 0.85;

    for (let i = 1; i < segCount; i++) {
      const n = nodes[i];
      const vx = (n.x - n.px) * damping;
      const vy = (n.y - n.py) * damping;
      n.px = n.x;
      n.py = n.y;
      n.x += vx + breeze * (i / segCount);
      n.y += vy + gravity;
    }

    if (dragging) {
      const end = nodes[segCount - 1];
      end.x = end.x * 0.25 + pointerX * 0.75;
      end.y = end.y * 0.25 + pointerY * 0.75;
    }

    // Constraint relaxation & right-edge clamp so walnut knob never clips outside viewport
    const stretchAllowed = dragging ? restLen * 1.32 : restLen;
    for (let iter = 0; iter < 6; iter++) {
      nodes[0].x = anchorX;
      nodes[0].y = anchorY;
      for (let i = 0; i < segCount - 1; i++) {
        const a = nodes[i];
        const b = nodes[i + 1];
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const dist = Math.hypot(dx, dy) || 0.001;
        const diff = (dist - stretchAllowed) / dist;
        if (i === 0) {
          b.x -= dx * diff;
          b.y -= dy * diff;
        } else if (dragging && i + 1 === segCount - 1) {
          a.x += dx * diff * 0.65;
          a.y += dy * diff * 0.65;
        } else {
          a.x += dx * diff * 0.5;
          a.y += dy * diff * 0.5;
          b.x -= dx * diff * 0.5;
          b.y -= dy * diff * 0.5;
        }
        b.x = Math.min(W - 14, Math.max(14, b.x));
      }
    }

    // Draw rope + shadow + walnut teardrop knob
    ctx.clearRect(0, 0, W, H);
    const dark = getMode() === 'dark';

    // Soft cast shadow
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(nodes[0].x + 5, nodes[0].y + 2);
    for (let i = 1; i < segCount; i++) {
      ctx.lineTo(nodes[i].x + 5, nodes[i].y + 2);
    }
    ctx.strokeStyle = dark ? 'rgba(0,0,0,0.45)' : 'rgba(26,24,24,0.14)';
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';
    ctx.stroke();
    ctx.restore();

    // Braided cord core
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(nodes[0].x, nodes[0].y);
    for (let i = 1; i < segCount; i++) {
      ctx.lineTo(nodes[i].x, nodes[i].y);
    }
    ctx.strokeStyle = dark ? '#BEB4A6' : '#8A7B69';
    ctx.lineWidth = 3.2;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.stroke();

    // Diagonal braid highlights
    ctx.setLineDash([2.5, 3.5]);
    ctx.strokeStyle = dark ? '#F2ECE4' : '#E7DEC8';
    ctx.lineWidth = 1.6;
    ctx.stroke();
    ctx.restore();

    // Turned walnut wood teardrop knob at rope end
    const end = nodes[segCount - 1];
    const prev = nodes[segCount - 2];
    const angle = Math.atan2(end.y - prev.y, end.x - prev.x) - Math.PI / 2;

    ctx.save();
    ctx.translate(end.x, end.y);
    ctx.rotate(angle);

    // Metallic brass collar ring
    ctx.fillStyle = '#C9A866';
    ctx.beginPath();
    ctx.roundRect(-3.6, -2.5, 7.2, 5.2, 2);
    ctx.fill();

    // Knob drop shadow
    ctx.shadowColor = dark ? 'rgba(0,0,0,0.65)' : 'rgba(0,0,0,0.28)';
    ctx.shadowBlur = 10;
    ctx.shadowOffsetX = 3;
    ctx.shadowOffsetY = 6;

    // Teardrop silhouette
    const grad = ctx.createRadialGradient(-3.5, 16, 2, 1, 22, 16);
    grad.addColorStop(0, '#9B653E');
    grad.addColorStop(0.45, '#643B1F');
    grad.addColorStop(0.85, '#351D0E');
    grad.addColorStop(1, '#241309');

    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.moveTo(0, 2);
    ctx.bezierCurveTo(3.5, 8, 9.8, 17, 9.2, 25.5);
    ctx.bezierCurveTo(8.7, 31.8, 4.8, 35.8, 0, 35.8);
    ctx.bezierCurveTo(-4.8, 35.8, -8.7, 31.8, -9.2, 25.5);
    ctx.bezierCurveTo(-9.8, 17, -3.5, 8, 0, 2);
    ctx.closePath();
    ctx.fill();

    // Subtle specular highlight along walnut curve
    ctx.shadowColor = 'transparent';
    ctx.fillStyle = 'rgba(255, 228, 198, 0.24)';
    ctx.beginPath();
    ctx.ellipse(-3.2, 20.5, 2.1, 7.5, -0.18, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();

    // Position accessible hitbox directly on knob
    hit.style.left = `${end.x}px`;
    hit.style.top = `${end.y + 18}px`;

    rafId = requestAnimationFrame(step);
  }

  rafId = requestAnimationFrame(step);

  return {
    updateMode: updateHint,
    setAway: (away) => wrap.classList.toggle('away', Boolean(away)),
    destroy: () => cancelAnimationFrame(rafId),
  };
}
