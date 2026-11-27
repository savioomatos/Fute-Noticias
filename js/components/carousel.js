/*
 * Carrossel de destaques (hero). Setas, indicadores, teclado, autoplay opcional com botão de pausa.
 * Respeita prefers-reduced-motion (autoplay desligado por padrão) e pausa ao focar/passar o mouse.
 * Namespace: FN.carousel
 */
window.FN = window.FN || {};

FN.carousel = (function () {
  const MS = 7000;

  /** mountHero(root, { count }) → { destroy } . root contém .hero-slide, [data-hero-dot], [data-hero-prev/next/toggle]. */
  function mountHero(root, opts) {
    const slides = Array.from(root.querySelectorAll('.hero-slide'));
    const dots = Array.from(root.querySelectorAll('[data-hero-dot]'));
    const toggle = root.querySelector('[data-hero-toggle]');
    const count = root.querySelector('[data-hero-count]');
    const reduce = FN.ui.reduceMotion();
    const saved = FN.storage.get('prefs', {}) || {};
    let auto = saved.heroAuto != null ? !!saved.heroAuto : !reduce;
    if (reduce) auto = false;
    let idx = 0, timer = null, hoverPause = false;
    root.style.setProperty('--hero-ms', MS + 'ms');

    function paint() {
      slides.forEach((s, i) => { const on = i === idx; s.classList.toggle('is-active', on); s.setAttribute('aria-hidden', on ? 'false' : 'true'); s.querySelectorAll('a,button').forEach(el => { el.tabIndex = on ? 0 : -1; }); });
      dots.forEach((d, i) => { d.setAttribute('aria-selected', String(i === idx)); });
      if (count) count.textContent = (idx + 1) + ' / ' + slides.length;
      root.classList.toggle('is-static', !auto);
      root.classList.toggle('is-paused', hoverPause);
      if (toggle) {
        toggle.setAttribute('aria-pressed', String(auto));
        toggle.setAttribute('aria-label', auto ? 'Pausar reprodução automática' : 'Iniciar reprodução automática');
        toggle.innerHTML = FN.art.icon(auto ? 'pause' : 'play').s;
      }
    }
    function restartDot() { const d = dots[idx]; if (d) { d.classList.remove('restart'); void d.offsetWidth; d.setAttribute('aria-selected', 'false'); void d.offsetWidth; d.setAttribute('aria-selected', 'true'); } }
    function go(n, user) {
      idx = (n + slides.length) % slides.length; paint(); restartDot(); schedule();
      if (user && auto) { /* mantém autoplay, reinicia contagem */ }
    }
    function schedule() {
      clearTimeout(timer);
      if (auto && !hoverPause && !document.hidden) timer = setTimeout(() => go(idx + 1), MS);
    }
    function setAuto(v) {
      auto = v; const p = FN.storage.get('prefs', {}) || {}; p.heroAuto = v; FN.storage.set('prefs', p);
      paint(); restartDot(); schedule();
    }

    const onClick = ev => {
      if (ev.target.closest('[data-hero-prev]')) go(idx - 1, true);
      else if (ev.target.closest('[data-hero-next]')) go(idx + 1, true);
      else if (ev.target.closest('[data-hero-toggle]')) setAuto(!auto);
      else { const d = ev.target.closest('[data-hero-dot]'); if (d) go(+d.dataset.heroDot, true); }
    };
    const onKey = ev => {
      if (ev.key === 'ArrowRight') { go(idx + 1, true); } else if (ev.key === 'ArrowLeft') { go(idx - 1, true); }
    };
    const enter = () => { hoverPause = true; paint(); clearTimeout(timer); };
    const leave = () => { hoverPause = false; paint(); schedule(); };
    const vis = () => { if (document.hidden) clearTimeout(timer); else schedule(); };
    root.addEventListener('click', onClick);
    root.addEventListener('keydown', onKey);
    root.addEventListener('mouseenter', enter); root.addEventListener('mouseleave', leave);
    root.addEventListener('focusin', enter); root.addEventListener('focusout', leave);
    document.addEventListener('visibilitychange', vis);
    // gestos de toque
    let sx = null;
    root.addEventListener('touchstart', e => { sx = e.touches[0].clientX; }, { passive: true });
    root.addEventListener('touchend', e => { if (sx == null) return; const dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 50) go(idx + (dx < 0 ? 1 : -1), true); sx = null; });
    paint(); schedule();

    return { destroy() { clearTimeout(timer); document.removeEventListener('visibilitychange', vis); }, go };
  }

  /** Faixa horizontal com botões anterior/próximo. */
  function bindTrack(wrap) {
    const track = wrap.querySelector('.ticker-track'); if (!track) return;
    wrap.addEventListener('click', ev => {
      const b = ev.target.closest('[data-track]'); if (!b) return;
      track.scrollBy({ left: (b.dataset.track === 'next' ? 1 : -1) * Math.max(240, track.clientWidth * 0.8), behavior: FN.ui.reduceMotion() ? 'auto' : 'smooth' });
    });
  }

  return { mountHero, bindTrack };
})();
