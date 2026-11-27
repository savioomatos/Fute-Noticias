/* Toasts de confirmação (região aria-live). Namespace: FN.toast */
window.FN = window.FN || {};

FN.toast = (function () {
  function host() {
    let h = document.getElementById('toast-host');
    if (!h) {
      h = document.createElement('div'); h.id = 'toast-host'; h.className = 'toast-host';
      h.setAttribute('role', 'status'); h.setAttribute('aria-live', 'polite');
      document.body.appendChild(h);
    }
    return h;
  }

  /** show('Mensagem', { type: 'ok'|'warn', ms: 3200, action: { label, fn } }) */
  function show(message, opts) {
    opts = opts || {};
    const el = document.createElement('div');
    el.className = 'toast' + (opts.type === 'warn' ? ' t-warn' : '');
    el.insertAdjacentHTML('afterbegin', FN.art.icon(opts.type === 'warn' ? 'alert' : 'check').s);
    const span = document.createElement('span'); span.textContent = message; el.appendChild(span);
    if (opts.action) {
      const b = document.createElement('button'); b.type = 'button'; b.className = 'toast-action'; b.textContent = opts.action.label;
      b.addEventListener('click', () => { opts.action.fn(); dismiss(); });
      el.appendChild(b);
    }
    host().appendChild(el);
    let timer = setTimeout(dismiss, opts.ms || 3200);
    function dismiss() { clearTimeout(timer); el.classList.add('is-out'); setTimeout(() => el.remove(), 260); }
    el.addEventListener('mouseenter', () => clearTimeout(timer));
    el.addEventListener('mouseleave', () => { timer = setTimeout(dismiss, 1500); });
    // limita a 3 toasts simultâneos
    const all = host().querySelectorAll('.toast');
    if (all.length > 3) all[0].remove();
    return dismiss;
  }

  return { show };
})();
