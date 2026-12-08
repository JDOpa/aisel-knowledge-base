// Simulador local: sin red, persistencia ni datos personales.
(() => {
  'use strict';
  const fmt = new Intl.NumberFormat('es-ES', {minimumFractionDigits: 2, maximumFractionDigits: 2});
  function update(box) {
    const total = box.querySelector('[data-total]');
    const errors = box.querySelector('[data-errors]');
    const out = box.querySelector('[data-result]');
    if (!total || !errors || !out) return;
    const n = total.valueAsNumber, e = errors.valueAsNumber;
    errors.max = Number.isSafeInteger(n) && n > 0 ? String(n) : '0';
    if (!Number.isSafeInteger(n) || !Number.isSafeInteger(e) || n < 1 || n > 1000000 || e < 0 || e > n) {
      out.textContent = 'Introduce números enteros válidos: 0 ≤ errores ≤ publicaciones, con publicaciones entre 1 y 1.000.000.';
      return;
    }
    out.textContent = fmt.format(100 * e / n) + ' %';
  }
  document.addEventListener('input', event => {
    const box = event.target.closest?.('[data-aisel-simulator]');
    if (box) update(box);
  });
  function init() { document.querySelectorAll('[data-aisel-simulator]').forEach(update); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, {once: true}); else init();
  if (typeof document$ !== 'undefined') document$.subscribe(init);
})();
