import { PROFILE } from '../data.js';

const REASON_OPTIONS = [
  'Full-time Java / Software Engineer role',
  'Internship or graduate opportunity',
  'Full-stack web application project',
  'Backend API & MySQL build',
  'AI-assisted workflow collaboration',
  'I have a question about this portfolio',
];

const STACK_OPTIONS = [
  'Java',
  'Spring Boot',
  'Spring MVC',
  'REST APIs',
  'MySQL / JDBC',
  'HTML / CSS / JS',
  'Python Flask',
  'Cursor / Claude / Antigravity',
];

const TIMELINE_OPTIONS = ['Immediately', 'Within 1 month', '2–3 months', 'Flexible'];

/**
 * 5-Step Guided Contact / Hire Me Modal styled after therishithakor.com.
 * Generates a pre-filled mailto draft and provides one-click email & phone copy.
 */
export function initContactModal({ onToast }) {
  const modal = document.createElement('div');
  modal.className = 'modal';
  modal.id = 'contact-modal';
  modal.setAttribute('role', 'dialog');
  modal.setAttribute('aria-modal', 'true');
  modal.setAttribute('aria-label', 'Contact Vardhan Boddapati');
  document.body.appendChild(modal);

  let step = 1;
  let error = '';
  const state = {
    reason: '',
    timeline: 'Immediately',
    details: '',
    stacks: ['Java', 'Spring Boot'],
    name: '',
    email: '',
    org: '',
  };

  function close() {
    modal.classList.add('closing');
    setTimeout(() => {
      modal.classList.remove('open', 'closing');
      document.body.style.overflow = '';
    }, 240);
  }

  function open() {
    step = 1;
    error = '';
    render();
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function buildMailto() {
    const subject = encodeURIComponent(
      `[Portfolio Inquiry] ${state.reason || 'Opportunity'} — ${state.name || 'Visitor'}`
    );
    const body = encodeURIComponent(
      [
        `Hi Vardhan,`,
        ``,
        `Reason: ${state.reason || 'General inquiry'}`,
        `Timeline: ${state.timeline}`,
        `Stack focus: ${state.stacks.join(', ') || 'Open'}`,
        state.org ? `Company / Team: ${state.org}` : null,
        ``,
        `Message:`,
        state.details || '(No extra notes provided)',
        ``,
        `From: ${state.name || 'Visitor'} (${state.email || 'no email'})`,
      ]
        .filter((x) => x !== null)
        .join('\n')
    );
    return `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  }

  function renderBody() {
    if (step === 1) {
      return `
        <div class="modal__q">What are you reaching out about?</div>
        <div class="modal__opts">
          ${REASON_OPTIONS.map(
            (opt) => `
              <button type="button" class="modal__opt ${state.reason === opt ? 'sel' : ''}" data-reason="${opt}">
                <span class="modal__radio" aria-hidden="true"></span>
                <span>${opt}</span>
              </button>
            `
          ).join('')}
        </div>
      `;
    }
    if (step === 2) {
      return `
        <div class="modal__q">When are you looking to start?</div>
        <div class="modal__chips">
          ${TIMELINE_OPTIONS.map(
            (t) => `
              <button type="button" class="modal__chip ${state.timeline === t ? 'sel' : ''}" data-time="${t}">${t}</button>
            `
          ).join('')}
        </div>
        <div class="modal__field">
          <label for="m-details">Brief note (optional)</label>
          <textarea class="modal__textarea" id="m-details" placeholder="Share role details, project scope, or any question...">${state.details}</textarea>
        </div>
      `;
    }
    if (step === 3) {
      return `
        <div class="modal__q">Which skills or tools are most relevant?</div>
        <div class="modal__chips">
          ${STACK_OPTIONS.map(
            (s) => `
              <button type="button" class="modal__chip ${state.stacks.includes(s) ? 'sel' : ''}" data-stack="${s}">${s}</button>
            `
          ).join('')}
        </div>
        <p class="modal__sub" style="margin-top:0.9rem;">Select as many as apply — you can also leave the defaults.</p>
      `;
    }
    if (step === 4) {
      return `
        <div class="modal__q">How should Vardhan reply to you?</div>
        <div class="modal__field">
          <label for="m-name">Your name *</label>
          <input class="modal__input" id="m-name" type="text" placeholder="e.g. Priya Sharma" value="${state.name}" />
        </div>
        <div class="modal__field">
          <label for="m-email">Your email *</label>
          <input class="modal__input" id="m-email" type="email" placeholder="you@company.com" value="${state.email}" />
        </div>
        <div class="modal__field">
          <label for="m-org">Company / Organization (optional)</label>
          <input class="modal__input" id="m-org" type="text" placeholder="Company or team name" value="${state.org}" />
        </div>
      `;
    }
    return `
      <div class="modal__q">Ready to send your note</div>
      <div class="modal__summary">
        <div><strong>Topic:</strong> ${state.reason}</div>
        <div><strong>Timeline:</strong> ${state.timeline}</div>
        <div><strong>Stack:</strong> ${state.stacks.join(', ') || 'General'}</div>
        <div><strong>From:</strong> ${state.name} · ${state.email}${state.org ? ` (${state.org})` : ''}</div>
        ${state.details ? `<div><strong>Note:</strong> ${state.details}</div>` : ''}
      </div>
      <div class="modal__direct">
        <a class="btn-primary on-dark" style="background:#E8E4E0;color:#1A1818;" href="${buildMailto()}">
          <span>Open Email Draft</span>
          <span class="btn-primary__badge" style="background:#1A1818;color:#E8E4E0;">↗</span>
        </a>
        <button type="button" class="holo__pill" id="m-copy-email">Copy email</button>
        <button type="button" class="holo__pill" id="m-copy-phone">Copy phone</button>
      </div>
    `;
  }

  function syncInputs() {
    const d = modal.querySelector('#m-details');
    if (d) state.details = d.value;
    const n = modal.querySelector('#m-name');
    if (n) state.name = n.value;
    const em = modal.querySelector('#m-email');
    if (em) state.email = em.value;
    const org = modal.querySelector('#m-org');
    if (org) state.org = org.value;
  }

  function render() {
    const pct = (step / 5) * 100;
    modal.innerHTML = `
      <div class="modal__card">
        <button type="button" class="modal__x" id="m-close" aria-label="Close contact dialog">✕</button>
        <div class="modal__eyebrow">Contact</div>
        <h2 class="modal__h">Let's build something together.</h2>
        <p class="modal__sub">Five quick steps — opens a ready-to-send email to Vardhan.</p>
        <div class="modal__progress">
          <span>${step} of 5</span>
          <div class="modal__track"><div class="modal__fill" style="width:${pct}%"></div></div>
        </div>
        ${renderBody()}
        ${error ? `<div class="modal__err" role="alert">${error}</div>` : ''}
        <div class="modal__foot">
          <span class="modal__note">${PROFILE.email}</span>
          <div class="modal__btns">
            ${step > 1 ? `<button type="button" class="modal__back" id="m-back">← Back</button>` : ''}
            ${
              step < 5
                ? `<button type="button" class="btn-primary" style="background:#E8E4E0;color:#1A1818;" id="m-next">
                    <span>Next</span>
                    <span class="btn-primary__badge" style="background:#1A1818;color:#E8E4E0;">↗</span>
                   </button>`
                : `<button type="button" class="holo__pill" id="m-done">Done</button>`
            }
          </div>
        </div>
      </div>
    `;

    modal.querySelector('#m-close').addEventListener('click', close);
    modal.querySelector('#m-back')?.addEventListener('click', () => {
      syncInputs();
      error = '';
      step = Math.max(1, step - 1);
      render();
    });
    modal.querySelector('#m-next')?.addEventListener('click', () => {
      syncInputs();
      if (step === 1 && !state.reason) {
        error = 'Please choose an option to continue.';
        render();
        return;
      }
      if (step === 4) {
        if (!state.name.trim()) {
          error = 'Please enter your name.';
          render();
          return;
        }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(state.email.trim())) {
          error = 'Please enter a valid email address.';
          render();
          return;
        }
      }
      error = '';
      step = Math.min(5, step + 1);
      render();
    });
    modal.querySelector('#m-done')?.addEventListener('click', () => {
      close();
      onToast('Ready whenever you want to reach out!');
    });

    modal.querySelectorAll('[data-reason]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.reason = btn.dataset.reason;
        error = '';
        render();
      });
    });
    modal.querySelectorAll('[data-time]').forEach((btn) => {
      btn.addEventListener('click', () => {
        syncInputs();
        state.timeline = btn.dataset.time;
        render();
      });
    });
    modal.querySelectorAll('[data-stack]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const s = btn.dataset.stack;
        if (state.stacks.includes(s)) {
          state.stacks = state.stacks.filter((x) => x !== s);
        } else {
          state.stacks.push(s);
        }
        render();
      });
    });

    modal.querySelector('#m-copy-email')?.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(PROFILE.email);
        onToast(`Copied ${PROFILE.email}`);
      } catch {
        onToast(PROFILE.email);
      }
    });
    modal.querySelector('#m-copy-phone')?.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(PROFILE.phone);
        onToast(`Copied ${PROFILE.phone}`);
      } catch {
        onToast(PROFILE.phone);
      }
    });
  }

  modal.addEventListener('click', (e) => {
    if (e.target === modal) close();
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('open')) close();
  });

  return { open, close };
}
