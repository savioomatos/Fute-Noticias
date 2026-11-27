/*
 * Cabeçalho (logotipo, menu principal, pesquisa global, favoritos, tema, menu mobile) e barra rápida de ligas.
 * Namespace: FN.header
 */
window.FN = window.FN || {};

FN.header = (function () {
  const u = FN.u, html = u.html, raw = u.raw, icon = (n, o) => FN.art.icon(n, o), D = FN.data;

  const NAV = [
    { key: 'inicio', label: 'Início', href: '#/inicio' }, { key: 'noticias', label: 'Notícias', href: '#/noticias' },
    { key: 'campeonatos', label: 'Campeonatos', href: '#/campeonatos' }, { key: 'clubes', label: 'Clubes', href: '#/clubes' },
    { key: 'jogos', label: 'Jogos', href: '#/jogos' }, { key: 'estatisticas', label: 'Estatísticas', href: '#/estatisticas' },
    { key: 'copa', label: 'Copa do Mundo', href: '#/copa-do-mundo' }, { key: 'ranking', label: 'Ranking de títulos', href: '#/ranking' },
    { key: 'comparar', label: 'Comparar clubes', href: '#/comparar' }
  ];
  const MORE = [
    { key: 'artilharia', label: 'Artilharia e jogadores', href: '#/artilharia', ic: 'bolt' }, { key: 'quiz', label: 'Quiz de futebol', href: '#/quiz', ic: 'trophy' },
    { key: 'favoritos', label: 'Meu Futebol (favoritos)', href: '#/favoritos', ic: 'star' }, { key: 'fontes', label: 'Fontes e critérios dos dados', href: '#/fontes', ic: 'info' }
  ];

  function themeIcon() { return FN.theme.current() === 'dark' ? icon('sun') : icon('moon'); }
  function leaguesHtml() {
    return html`${db().featuredLeagues().map(c => html`<a class="league-chip" href="#/campeonato/${c.id}" data-league="${c.id}">${FN.art.flag(c.country, { h: 14 })}${c.short}</a>`)}<a class="league-chip" href="#/campeonatos?tipo=internacionais" data-league="intl">${icon('globe', { size: 14 })}Internacionais</a>`;
  }
  const db = () => FN.db;

  function mount(headerEl, menuEl) {
    headerEl.innerHTML = html`
      <div class="container header-top">
        <a class="brand" href="#/inicio" aria-label="FutNotícias — página inicial">${FN.art.logo()}</a>
        <nav class="main-nav" aria-label="Menu principal">
          ${NAV.map(n => html`<a class="nav-link" href="${n.href}" data-nav="${n.key}">${n.label}</a>`)}
          <div class="nav-dropdown">
            <button type="button" class="nav-link" id="more-btn" aria-haspopup="true" aria-expanded="false" aria-controls="more-menu" data-nav="mais">Mais ${icon('chev-d', { size: 14 })}</button>
            <div class="dropdown-menu" id="more-menu" role="menu" aria-labelledby="more-btn">${MORE.map(m => html`<a class="dropdown-item" role="menuitem" href="${m.href}" data-nav="${m.key}">${icon(m.ic, { size: 16 })}${m.label}</a>`)}</div>
          </div>
        </nav>
        <div class="header-actions">
          <a class="icon-btn" href="#/favoritos" data-nav-fav aria-label="Meu Futebol: favoritos" data-tip="Meu Futebol">${icon('star')}<span class="badge-count" data-fav-count hidden>0</span></a>
          <button type="button" class="icon-btn" data-action="theme" aria-label="Alternar entre modo claro e escuro" data-tip="Alternar tema"><span data-theme-icon>${themeIcon()}</span></button>
          <button type="button" class="icon-btn menu-toggle" id="menu-toggle" aria-label="Abrir menu" aria-expanded="false" aria-controls="mobile-menu">${icon('menu')}</button>
        </div>
      </div>
      <div class="leagues-bar">
        <div class="container leagues-row">
          <span class="leagues-label">Ligas</span>
          <nav class="leagues-scroll" aria-label="Acesso rápido às ligas">${leaguesHtml()}</nav>
          <div class="search" role="search">${icon('search', { size: 18 })}<input type="search" class="search-input" id="global-search" placeholder="Buscar clubes, seleções, jogadores…" aria-label="Pesquisa global" autocomplete="off" spellcheck="false"><div class="search-panel" hidden></div></div>
        </div>
      </div>`.s;

    menuEl.innerHTML = html`
      <div class="mm-backdrop" data-mm-close></div>
      <div class="mm-panel" role="dialog" aria-modal="true" aria-label="Menu de navegação">
        <div class="mm-head">${FN.art.logo()}<button type="button" class="icon-btn" data-mm-close aria-label="Fechar menu">${icon('x')}</button></div>
        <div class="search mm-search" style="width:100%" role="search">${icon('search', { size: 18 })}<input type="search" class="search-input" id="mobile-search" placeholder="Buscar…" aria-label="Pesquisa global" autocomplete="off"><div class="search-panel" hidden style="min-width:0;position:static;margin-top:8px;box-shadow:none"></div></div>
        <nav class="mm-list" aria-label="Menu principal">${NAV.map(n => html`<a class="mm-link" href="${n.href}" data-nav="${n.key}">${n.label}${icon('chev-r', { size: 16 })}</a>`)}</nav>
        <div class="mm-title">Mais</div>
        <nav class="mm-list" aria-label="Mais seções">${MORE.map(n => html`<a class="mm-link" href="${n.href}" data-nav="${n.key}">${n.label}${icon('chev-r', { size: 16 })}</a>`)}</nav>
        <div class="mm-title">Ligas</div>
        <nav class="mm-list" aria-label="Ligas">${db().featuredLeagues().map(c => html`<a class="mm-link" href="#/campeonato/${c.id}" data-league="${c.id}"><span class="ent">${FN.art.flag(c.country, { h: 14 })}${c.short}</span>${icon('chev-r', { size: 16 })}</a>`)}</nav>
      </div>`.s;

    const go = url => { FN.router.go(url); };
    FN.search.mount(headerEl.querySelector('#global-search'), headerEl.querySelector('.search-panel'), go);
    FN.search.mount(menuEl.querySelector('#mobile-search'), menuEl.querySelector('.search-panel'), url => { closeMenu(); go(url); });

    /* Dropdown "Mais" */
    const moreBtn = headerEl.querySelector('#more-btn'), moreMenu = headerEl.querySelector('#more-menu');
    function setMore(open) {
      moreMenu.classList.toggle('is-open', open); moreBtn.setAttribute('aria-expanded', String(open));
      if (open) { const f = moreMenu.querySelector('a'); if (f) f.focus(); }
    }
    moreBtn.addEventListener('click', () => setMore(!moreMenu.classList.contains('is-open')));
    moreMenu.addEventListener('keydown', ev => {
      const items = Array.from(moreMenu.querySelectorAll('a')); const i = items.indexOf(document.activeElement);
      if (ev.key === 'ArrowDown') { ev.preventDefault(); items[(i + 1) % items.length].focus(); }
      else if (ev.key === 'ArrowUp') { ev.preventDefault(); items[(i - 1 + items.length) % items.length].focus(); }
      else if (ev.key === 'Escape') { setMore(false); moreBtn.focus(); }
      else if (ev.key === 'Tab') setMore(false);
    });
    document.addEventListener('click', ev => { if (!ev.target.closest('.nav-dropdown')) setMore(false); });
    document.addEventListener('fn:route', () => setMore(false));

    /* Menu mobile */
    const toggleBtn = headerEl.querySelector('#menu-toggle');
    function openMenu() { menuEl.classList.add('is-open'); toggleBtn.setAttribute('aria-expanded', 'true'); document.body.classList.add('no-scroll'); setTimeout(() => menuEl.querySelector('.mm-head .icon-btn').focus(), 20); }
    function closeMenu() { if (!menuEl.classList.contains('is-open')) return; menuEl.classList.remove('is-open'); toggleBtn.setAttribute('aria-expanded', 'false'); document.body.classList.remove('no-scroll'); toggleBtn.focus(); }
    toggleBtn.addEventListener('click', () => (menuEl.classList.contains('is-open') ? closeMenu() : openMenu()));
    menuEl.addEventListener('click', ev => { if (ev.target.closest('[data-mm-close]') || ev.target.closest('a.mm-link')) { menuEl.classList.remove('is-open'); toggleBtn.setAttribute('aria-expanded', 'false'); document.body.classList.remove('no-scroll'); } });
    document.addEventListener('keydown', ev => { if (ev.key === 'Escape' && menuEl.classList.contains('is-open')) closeMenu(); });
    window.addEventListener('resize', u.debounce(() => { if (window.innerWidth > 1100 && menuEl.classList.contains('is-open')) closeMenu(); }, 150));
    FN.header.openMenu = openMenu;

    /* Estados ativos */
    function setActive(navKey, path) {
      document.querySelectorAll('[data-nav]').forEach(a => {
        const on = a.dataset.nav === navKey || (a.dataset.nav === 'mais' && ['artilharia', 'quiz', 'fontes', 'favoritos'].indexOf(navKey) >= 0);
        if (a.tagName === 'A' || a.id === 'more-btn') { if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); }
      });
      document.querySelectorAll('[data-league]').forEach(a => {
        const id = a.dataset.league; const on = (id !== 'intl' && path === '/campeonato/' + id);
        if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
      });
      const fav = headerEl.querySelector('[data-nav-fav]'); if (fav) { if (navKey === 'favoritos') fav.setAttribute('aria-current', 'page'); else fav.removeAttribute('aria-current'); }
    }
    document.addEventListener('fn:route', ev => setActive(ev.detail.navKey, ev.detail.path));

    /* Contador de favoritos e tema */
    function favCount() { const n = FN.storage.favs.count(); const b = headerEl.querySelector('[data-fav-count]'); b.textContent = n; b.hidden = n === 0; }
    document.addEventListener('fn:favs', favCount); favCount();
    document.addEventListener('fn:theme', () => { headerEl.querySelector('[data-theme-icon]').innerHTML = themeIcon().s; });
  }

  return { mount, NAV, MORE };
})();
