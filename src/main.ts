import './style.css';
import { budgetOptions, deliverables, faqs, packages, work } from './data';

const $ = <T extends Element>(selector: string): T => {
  const el = document.querySelector<T>(selector);
  if (!el) throw new Error(`Missing element: ${selector}`);
  return el;
};

const money = (value: number): string =>
  new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(value);

/* ---------- Timecode ticker ---------- */
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const timecodeEls = document.querySelectorAll<HTMLElement>('[data-timecode]');
const startedAt = performance.now();

function formatTimecode(elapsedMs: number): string {
  const totalFrames = Math.floor((elapsedMs / 1000) * 24);
  const frames = totalFrames % 24;
  const totalSeconds = Math.floor(totalFrames / 24);
  const seconds = totalSeconds % 60;
  const minutes = Math.floor(totalSeconds / 60) % 60;
  const hours = Math.floor(totalSeconds / 3600);
  const pad = (n: number): string => String(n).padStart(2, '0');
  return `${pad(hours)}:${pad(minutes)}:${pad(seconds)}:${pad(frames)}`;
}

if (!reducedMotion.matches && timecodeEls.length > 0) {
  window.setInterval(() => {
    const tc = formatTimecode(performance.now() - startedAt);
    timecodeEls.forEach((el) => {
      el.textContent = tc;
    });
  }, 1000 / 24);
}

/* ---------- Showreel play / pause ---------- */
const reel = $<HTMLElement>('#reel');
const reelToggle = $<HTMLButtonElement>('#reel-toggle');
const reelIcon = $<HTMLElement>('.reel-toggle-icon');
const reelLabel = $<HTMLElement>('.reel-toggle-label');

function setReelPaused(paused: boolean): void {
  reel.classList.toggle('is-paused', paused);
  reelToggle.setAttribute('aria-pressed', String(paused));
  reelIcon.textContent = paused ? '▶' : '❚❚';
  reelLabel.textContent = paused ? 'Play reel' : 'Pause reel';
}

reelToggle.addEventListener('click', () => {
  setReelPaused(!reel.classList.contains('is-paused'));
});

if (reducedMotion.matches) setReelPaused(true);

/* ---------- Marquee (duplicated once for a seamless loop) ---------- */
const marqueeTrack = $<HTMLElement>('#marquee-track');
const marqueeSet = (hidden: boolean): string =>
  deliverables
    .map(
      (item) =>
        `<span class="marquee-item"${hidden ? ' aria-hidden="true"' : ''}>${item}</span>`,
    )
    .join('');
marqueeTrack.innerHTML = marqueeSet(false) + marqueeSet(true);

/* ---------- Selected work ---------- */
const workList = $<HTMLElement>('#work-list');
workList.innerHTML = work
  .map(
    (item) => `
    <article class="work-row">
      <div class="work-frame" data-tone="${item.tone}" aria-hidden="true">
        <span>${item.runtime}</span>
      </div>
      <div class="work-main">
        <h3>${item.client}</h3>
        <p class="work-sector">${item.sector} · ${item.year}</p>
        <p class="work-film">${item.film}</p>
      </div>
      <dl class="work-meta">
        <div><dt>Runtime</dt><dd>${item.runtime}</dd></div>
        <div><dt>Delivered in</dt><dd>${item.format}</dd></div>
        <div><dt>What happened</dt><dd class="work-result">${item.result}</dd></div>
      </dl>
    </article>`,
  )
  .join('');

/* ---------- Packages + cutdown toggle ---------- */
const packageList = $<HTMLElement>('#package-list');
const packagesFoot = $<HTMLElement>('#packages-foot');
const cutdownSwitch = $<HTMLButtonElement>('#cutdown-switch');
let withCutdowns = false;

function renderPackages(): void {
  packageList.innerHTML = packages
    .map((tier) => {
      const total = tier.basePrice + (withCutdowns ? tier.cutdownAddOn : 0);
      const breakdown = withCutdowns
        ? `${money(tier.basePrice)} film + ${money(tier.cutdownAddOn)} cutdown pack`
        : 'Hero film only — add cutdowns above';
      return `
      <article class="package${tier.featured ? ' featured' : ''}">
        ${tier.featured ? '<span class="package-tag">Most booked</span>' : ''}
        <h3>${tier.name}</h3>
        <p class="package-slate">${tier.slate}</p>
        <p class="package-price">${money(total)} <small>/ project</small></p>
        <p class="package-breakdown">${breakdown}</p>
        <p class="package-meta"><span>${tier.runtime}</span><span>${tier.delivery}</span></p>
        <ul>${tier.includes.map((line) => `<li>${line}</li>`).join('')}</ul>
        <a class="btn ${tier.featured ? 'btn-primary' : 'btn-ghost'}" href="#brief" data-package="${tier.name}">
          Brief us on ${tier.name}
        </a>
      </article>`;
    })
    .join('');

  packagesFoot.textContent = withCutdowns
    ? 'Totals include the cutdown pack: 9:16, 1:1 and 15-second edits, captioned.'
    : 'Totals are for the hero film. Turn on the cutdown pack to see all-in pricing.';
}

cutdownSwitch.addEventListener('click', () => {
  withCutdowns = !withCutdowns;
  cutdownSwitch.setAttribute('aria-checked', String(withCutdowns));
  renderPackages();
});
renderPackages();

/* Package CTA pre-fills the brief notes */
packageList.addEventListener('click', (event) => {
  const target = (event.target as HTMLElement).closest<HTMLElement>('[data-package]');
  if (!target) return;
  const notes = $<HTMLTextAreaElement>('#field-notes');
  const name = target.dataset.package ?? '';
  if (!notes.value.trim()) {
    notes.value = `We are interested in the ${name} package${withCutdowns ? ' with the cutdown pack' : ''}. `;
  }
});

/* ---------- FAQ accordion ---------- */
const faqList = $<HTMLElement>('#faq-list');
faqList.innerHTML = faqs
  .map(
    (faq, index) => `
    <div class="faq-item">
      <h3>
        <button
          class="faq-button"
          type="button"
          id="faq-button-${index}"
          aria-expanded="false"
          aria-controls="faq-panel-${index}"
        >
          <span>${faq.question}</span>
          <span class="faq-icon" aria-hidden="true">+</span>
        </button>
      </h3>
      <div class="faq-panel" id="faq-panel-${index}" role="region" aria-labelledby="faq-button-${index}" hidden>
        <p>${faq.answer}</p>
      </div>
    </div>`,
  )
  .join('');

faqList.addEventListener('click', (event) => {
  const button = (event.target as HTMLElement).closest<HTMLButtonElement>('.faq-button');
  if (!button) return;
  const panelId = button.getAttribute('aria-controls');
  if (!panelId) return;
  const panel = document.getElementById(panelId);
  if (!panel) return;
  const opening = button.getAttribute('aria-expanded') !== 'true';

  faqList.querySelectorAll<HTMLButtonElement>('.faq-button').forEach((other) => {
    other.setAttribute('aria-expanded', 'false');
    const icon = other.querySelector('.faq-icon');
    if (icon) icon.textContent = '+';
    const otherPanel = document.getElementById(other.getAttribute('aria-controls') ?? '');
    if (otherPanel) otherPanel.hidden = true;
  });

  if (opening) {
    button.setAttribute('aria-expanded', 'true');
    const icon = button.querySelector('.faq-icon');
    if (icon) icon.textContent = '−';
    panel.hidden = false;
  }
});

/* ---------- Brief form ---------- */
const budgetSelect = $<HTMLSelectElement>('#field-budget');
budgetSelect.innerHTML =
  '<option value="">Choose a range…</option>' +
  budgetOptions.map((option) => `<option value="${option}">${option}</option>`).join('');

const form = $<HTMLFormElement>('#brief-form');
const successBox = $<HTMLElement>('#form-success');

interface FieldRule {
  inputId: string;
  errorId: string;
  validate: (value: string) => string | null;
}

const rules: FieldRule[] = [
  {
    inputId: 'field-name',
    errorId: 'error-name',
    validate: (v) => (v.trim().length >= 2 ? null : 'Please tell us your name.'),
  },
  {
    inputId: 'field-company',
    errorId: 'error-company',
    validate: (v) =>
      v.trim().length >= 2 ? null : 'Which company or product is launching?',
  },
  {
    inputId: 'field-date',
    errorId: 'error-date',
    validate: (v) => {
      if (!v) return 'Pick your launch date — even a rough one helps.';
      const chosen = new Date(`${v}T00:00:00`);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      return chosen >= today ? null : 'That date is in the past — pick the real launch day.';
    },
  },
  {
    inputId: 'field-budget',
    errorId: 'error-budget',
    validate: (v) => (v ? null : 'Choose a budget range so we quote the right package.'),
  },
];

function showError(rule: FieldRule, message: string | null): void {
  const input = document.getElementById(rule.inputId);
  const error = document.getElementById(rule.errorId);
  if (!input || !error) return;
  if (message) {
    input.setAttribute('aria-invalid', 'true');
    error.textContent = message;
    error.hidden = false;
  } else {
    input.removeAttribute('aria-invalid');
    error.textContent = '';
    error.hidden = true;
  }
}

rules.forEach((rule) => {
  const input = document.getElementById(rule.inputId) as
    | HTMLInputElement
    | HTMLSelectElement
    | null;
  input?.addEventListener('input', () => showError(rule, null));
  input?.addEventListener('change', () => showError(rule, null));
});

form.addEventListener('submit', (event) => {
  event.preventDefault();
  successBox.hidden = true;

  let firstInvalid: HTMLElement | null = null;
  const values: Record<string, string> = {};

  for (const rule of rules) {
    const input = document.getElementById(rule.inputId) as
      | HTMLInputElement
      | HTMLSelectElement
      | null;
    const value = input?.value ?? '';
    values[rule.inputId] = value;
    const message = rule.validate(value);
    showError(rule, message);
    if (message && !firstInvalid && input) firstInvalid = input;
  }

  if (firstInvalid) {
    firstInvalid.focus();
    return;
  }

  const name = (values['field-name'] ?? '').trim().split(' ')[0] ?? 'there';
  const company = (values['field-company'] ?? '').trim();
  const launch = new Date(`${values['field-date']}T00:00:00`).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  successBox.innerHTML = `<strong>Brief received, ${name}.</strong> We have ${company} down for a ${launch} launch and will reply within one working day with fit, timing and a fixed price. (Demo only — nothing was actually sent.)`;
  successBox.hidden = false;
  successBox.focus();
  form.reset();
});

/* ---------- Footer year ---------- */
$<HTMLElement>('#year').textContent = String(new Date().getFullYear());
