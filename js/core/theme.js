/*
 * Tema claro/escuro. Padrão inicial: escuro. Depois, respeita a preferência salva no LocalStorage.
 */
window.FN = window.FN || {};

FN.theme = (function () {
  const root = document.documentElement;

  function current() { return root.getAttribute('data-theme') === 'light' ? 'light' : 'dark'; }

  function apply(theme, animate) {
    if (animate && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      root.classList.add('theme-anim');
      setTimeout(() => root.classList.remove('theme-anim'), 350);
    }
    root.setAttribute('data-theme', theme);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', theme === 'light' ? '#F1F5F9' : '#0B1120');
    document.dispatchEvent(new CustomEvent('fn:theme', { detail: { theme } }));
  }

  function init() {
    const saved = FN.storage.get('theme', null);
    apply(saved === 'light' ? 'light' : 'dark', false);
  }

  function toggle() {
    const next = current() === 'dark' ? 'light' : 'dark';
    FN.storage.set('theme', next);
    apply(next, true);
    return next;
  }

  return { init, toggle, current, apply };
})();
