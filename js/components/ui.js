/*
 * Helpers de interface reutilizáveis: abas, estados vazios, revelar ao rolar, contadores, favoritos, badges de origem.
 * Namespace: FN.ui
 */
window.FN = window.FN || {};

FN.ui = (function () {
  const u = FN.u, html = u.html, raw = u.raw, icon = (n, o) => FN.art.icon(n, o);
  const reduceMotion = () => window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Abas (tablist) ---------- */
  function tabs(list, active, name) {
    return html`<div class="tabs" role="tablist" aria-label="${name || 'Seções'}">${list.map(t => html`<button type="button" class="tab" role="tab" id="tab-${t.id}" data-tab="${t.id}" aria-selected="${String(t.id === active)}" tabindex="${t.id === active ? 0 : -1}">${t.label}</button>`)}</div>`;
  }
  /** Liga clique + setas/Home/End; chama onSelect(id). */
  function bindTabs(root, onSelect) {
    const list = root.querySelector('[role="tablist"]'); if (!list) return;
    function activate(btn) { onSelect(btn.dataset.tab); }
    list.addEventListener('click', ev => { const b = ev.target.closest('[role="tab"]'); if (b) activate(b); });
    list.addEventListener('keydown', ev => {
      const tabsEls = Array.from(list.querySelectorAll('[role="tab"]')); const i = tabsEls.indexOf(document.activeElement);
      if (i < 0) return;
      let n = null;
      if (ev.key === 'ArrowRight') n = (i + 1) % tabsEls.length; else if (ev.key === 'ArrowLeft') n = (i - 1 + tabsEls.length) % tabsEls.length;
      else if (ev.key === 'Home') n = 0; else if (ev.key === 'End') n = tabsEls.length - 1;
      if (n != null) { ev.preventDefault(); tabsEls[n].focus(); activate(tabsEls[n]); }
    });
  }
  /** Atualiza o estado visual das abas sem recriá-las (mantém o foco). */
  function setActiveTab(root, id) {
    root.querySelectorAll('[role="tab"]').forEach(b => { const on = b.dataset.tab === id; b.setAttribute('aria-selected', on); b.tabIndex = on ? 0 : -1; });
  }

  /* ---------- Estado vazio ---------- */
  function empty(o) {
    return html`<div class="empty" role="status">${icon(o.icon || 'info', { size: 36 })}<h3>${o.title}</h3>${o.text ? html`<p>${o.text}</p>` : ''}${o.actions ? html`<div class="row-wrap">${o.actions}</div>` : ''}</div>`;
  }

  /* ---------- Origem dos dados ---------- */
  function kind(dk, verifiedAt) {
    const k = FN.data.dataKinds[dk] || FN.data.dataKinds.static;
    const tip = k.help + (dk === 'verified' && verifiedAt ? ' Última verificação: ' + u.fmtDate(verifiedAt) + '.' : '');
    return html`<span class="kind kind-${dk}" tabindex="0" data-tip="${tip}">${k.short}</span>`;
  }
  function demoNotice(text) {
    return html`<div class="notice notice-demo" role="note">${icon('alert')}<div><strong>Dados demonstrativos.</strong> ${text || 'As partidas marcadas como “Demo” são fictícias e existem apenas para demonstrar as funcionalidades do portal. Não representam fatos reais.'}</div></div>`;
  }

  /* ---------- Favoritos ---------- */
  function favBtn(type, id, opts) {
    opts = opts || {};
    const on = FN.storage.favs.has(type, id);
    const label = (opts.name ? opts.name + ': ' : '') + (on ? 'remover dos favoritos' : 'adicionar aos favoritos');
    return html`<button type="button" class="fav-btn${opts.large ? ' fav-lg' : ''}" data-action="fav" data-type="${type}" data-id="${id}" data-name="${opts.name || ''}" aria-pressed="${String(on)}" aria-label="${label}" data-tip="${on ? 'Remover dos favoritos' : 'Favoritar'}">${icon('star', { size: 18 })}${opts.large ? html`<span class="fav-text">${on ? 'Favoritado' : 'Favoritar'}</span>` : ''}</button>`;
  }
  function syncFavButtons(root) {
    (root || document).querySelectorAll('.fav-btn[data-type]').forEach(b => {
      const on = FN.storage.favs.has(b.dataset.type, b.dataset.id);
      b.setAttribute('aria-pressed', on);
      const name = b.dataset.name ? b.dataset.name + ': ' : '';
      b.setAttribute('aria-label', name + (on ? 'remover dos favoritos' : 'adicionar aos favoritos'));
      b.setAttribute('data-tip', on ? 'Remover dos favoritos' : 'Favoritar');
      const t = b.querySelector('.fav-text'); if (t) t.textContent = on ? 'Favoritado' : 'Favoritar';
    });
  }

  /* ---------- Revelar ao rolar + contadores (Intersection Observer) ---------- */
  let io = null;
  function getIO() {
    if (io || !('IntersectionObserver' in window)) return io;
    io = new IntersectionObserver(entries => {
      entries.forEach(en => {
        if (!en.isIntersecting) return;
        const el = en.target; el.classList.add('is-visible'); io.unobserve(el);
        el.querySelectorAll && el.querySelectorAll('[data-count]').forEach(countUp);
        if (el.hasAttribute('data-count')) countUp(el);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -5% 0px' });
    return io;
  }
  function observe(root) {
    const scope = root || document;
    const els = scope.querySelectorAll('.reveal, .reveal-bars, [data-count]');
    const obs = getIO();
    els.forEach(el => {
      if (!obs) { el.classList.add('is-visible'); if (el.hasAttribute('data-count')) countUp(el); return; }
      if (!el.classList.contains('is-visible')) obs.observe(el);
    });
  }
  function countUp(el) {
    if (el.dataset.counted) return; el.dataset.counted = '1';
    const target = parseFloat(el.dataset.count); if (!isFinite(target)) return;
    const dec = parseInt(el.dataset.dec || '0', 10);
    const fmt = v => dec ? u.fmtNum(v, dec) : u.fmtInt(Math.round(v));
    if (reduceMotion() || target === 0) { el.textContent = fmt(target); return; }
    const dur = 900, t0 = performance.now();
    (function step(t) {
      const p = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - p, 3);
      el.textContent = fmt(target * e);
      if (p < 1) requestAnimationFrame(step); else el.textContent = fmt(target);
    })(t0);
  }

  /* ---------- Compartilhar ---------- */
  function share(title, url) {
    const full = url || location.href;
    if (navigator.share && /Mobi|Android/i.test(navigator.userAgent)) {
      navigator.share({ title, url: full }).catch(() => { /* cancelado */ });
      return;
    }
    copy(full).then(ok => FN.toast.show(ok ? 'Link copiado para a área de transferência.' : 'Não foi possível copiar. Copie o endereço na barra do navegador.', { type: ok ? 'ok' : 'warn' }));
  }
  function copy(text) {
    if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(text).then(() => true, () => fallbackCopy(text));
    return Promise.resolve(fallbackCopy(text));
  }
  function fallbackCopy(text) {
    try {
      const ta = document.createElement('textarea'); ta.value = text; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select(); const ok = document.execCommand('copy'); ta.remove(); return ok;
    } catch (e) { return false; }
  }
  function absUrl(hash) { return location.href.split('#')[0] + hash; }

  /** Imagem com dimensões reservadas, carregamento preguiçoso e fallback tratado em app.js. */
  function img(src, alt, o) {
    o = o || {};
    return html`<img src="${src}" alt="${alt}" width="${o.w || 800}" height="${o.h || 450}" loading="${o.eager ? 'eager' : 'lazy'}" decoding="async">`;
  }

  return { tabs, bindTabs, setActiveTab, empty, kind, demoNotice, favBtn, syncFavButtons, observe, countUp, share, copy, absUrl, img, reduceMotion };
})();
