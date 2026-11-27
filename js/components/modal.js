/*
 * Modal acessível: role="dialog", aria-modal, foco preso, Esc/clique fora fecham, foco devolvido ao elemento de origem.
 * Namespace: FN.modal
 */
window.FN = window.FN || {};

FN.modal = (function () {
  let current = null;
  const FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

  /** open({ title, html (Raw|string), size: 'lg', onClose }) */
  function open(opts) {
    close();
    const opener = document.activeElement;
    const back = document.createElement('div');
    back.className = 'modal-backdrop';
    const titleId = 'modal-title-' + Math.random().toString(36).slice(2, 7);
    back.innerHTML = '<div class="modal' + (opts.size === 'lg' ? ' modal-lg' : '') + '" role="dialog" aria-modal="true" aria-labelledby="' + titleId + '" tabindex="-1">' +
      '<div class="modal-head"><h2 id="' + titleId + '">' + FN.u.esc(opts.title || '') + '</h2><button type="button" class="icon-btn" data-modal-close aria-label="Fechar">' + FN.art.icon('x').s + '</button></div>' +
      '<div class="modal-body">' + (opts.html && opts.html.s != null ? opts.html.s : (opts.html || '')) + '</div></div>';
    document.body.appendChild(back);
    document.body.classList.add('no-scroll');
    const dlg = back.firstChild;

    function onKey(ev) {
      if (ev.key === 'Escape') { ev.stopPropagation(); close(); return; }
      if (ev.key === 'Tab') {
        const f = Array.from(dlg.querySelectorAll(FOCUSABLE)).filter(el => el.offsetParent !== null);
        if (!f.length) { ev.preventDefault(); dlg.focus(); return; }
        const first = f[0], last = f[f.length - 1];
        if (ev.shiftKey && (document.activeElement === first || document.activeElement === dlg)) { ev.preventDefault(); last.focus(); }
        else if (!ev.shiftKey && document.activeElement === last) { ev.preventDefault(); first.focus(); }
      }
    }
    back.addEventListener('mousedown', ev => { if (ev.target === back) close(); });
    back.addEventListener('click', ev => { if (ev.target.closest('[data-modal-close]')) close(); });
    document.addEventListener('keydown', onKey, true);
    current = { back, onKey, opener, onClose: opts.onClose };
    const closeBtn = dlg.querySelector('[data-modal-close]');
    (opts.focusClose === false ? dlg : closeBtn).focus();
    return dlg;
  }

  function close() {
    if (!current) return;
    const c = current; current = null;
    document.removeEventListener('keydown', c.onKey, true);
    c.back.remove();
    document.body.classList.remove('no-scroll');
    if (c.opener && document.contains(c.opener)) { try { c.opener.focus(); } catch (e) { /* noop */ } }
    if (c.onClose) c.onClose();
  }

  return { open, close, isOpen: () => !!current, element: () => current && current.back.firstChild };
})();
