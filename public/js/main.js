/**
 * PAK DEBATE FORUM — Main JavaScript
 * Source of truth: #35 §141–152, #42 §22
 * ────────────────────────────────────────────────────────────
 * Scroll reveals · Number-only inputs · Start-up
 * Smooth anchors, page fades and hover motion are done in CSS.
 */

'use strict';

/* ═══ SCROLL REVEAL ══════════════════════════════════════════ */
/* #35 §142: Intersection-triggered reveal                     */

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.05,
    rootMargin: '0px 0px 120px 0px',
  }
);

function initReveals(container = document) {
  const allReveal = [
    ...container.querySelectorAll('[data-reveal]'),
    ...container.querySelectorAll('[data-reveal-stagger]'),
    ...container.querySelectorAll('.reveal-line'),
  ];

  allReveal.forEach(el => {
    /* Immediately reveal elements already in the viewport at load time */
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight + 100 && rect.bottom > -100) {
      el.classList.add('is-visible');
    } else {
      revealObserver.observe(el);
    }
  });
}
window.initReveals = initReveals;


/* ═══ FORM INPUT SANITIZATION & NUMERIC ENFORCEMENT ══════════ */

function initNumericInputs() {
  document.querySelectorAll('input[type="tel"], input[inputmode="tel"], input#phone').forEach(input => {
    input.addEventListener('input', (e) => {
      e.target.value = e.target.value.replace(/[^0-9+\s\-()]/g, '');
    });
  });

  document.querySelectorAll('input[type="number"], input[inputmode="numeric"], input#age').forEach(input => {
    input.addEventListener('input', (e) => {
      e.target.value = e.target.value.replace(/[^0-9]/g, '');
    });
  });
}
window.initNumericInputs = initNumericInputs;


/* ═══ INIT ════════════════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {
  if (window.I18N) window.I18N.init();
  initReveals();
  initNumericInputs();
});


