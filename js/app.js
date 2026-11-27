/*
 * Inicialização do portal: tema, cabeçalho/rodapé, rotas, ações globais (favoritos, compartilhar, modais) e utilidades de página.
 * Todos os scripts são clássicos (sem módulos) e compartilham o namespace global único FN.
 */
(function () {
  const u = FN.u;

  FN.theme.init();

  /* ---------- Validação de integridade (aviso em console, sem interromper) ---------- */
  const check = FN.db.validate();
  if (!check.ok) console.warn('[FutNotícias] Inconsistências na base de dados:', check.errors);

  /* ---------- Componentes globais ---------- */
  FN.header.mount(document.getElementById('site-header'), document.getElementById('mobile-menu'));
  FN.footer.mount(document.getElementById('site-footer'));
  FN.charts.bindTooltips();

  /* ---------- Rotas ---------- */
  const R = FN.router, P = FN.pages;
  R.add('/inicio', P.home.render, 'inicio');
  R.add('/noticias', P.news.render, 'noticias');
  R.add('/noticia/:id', P.article.render, 'noticias');
  R.add('/campeonatos', P.competitions.render, 'campeonatos');
  R.add('/campeonato/:id', P.competition.render, 'campeonatos');
  R.add('/clubes', P.clubs.render, 'clubes');
  R.add('/clube/:id', P.club.render, 'clubes');
  R.add('/jogos', P.matches.render, 'jogos');
  R.add('/estatisticas', P.statistics.render, 'estatisticas');
  R.add('/artilharia', P.players.render, 'artilharia');
  R.add('/copa-do-mundo', P.worldCup.renderMain, 'copa');
  R.add('/copa-do-mundo/:year', P.worldCup.renderEdition, 'copa');
  R.add('/ranking', P.rankings.render, 'ranking');
  R.add('/comparar', P.compare.render, 'comparar');
  R.add('/favoritos', P.favorites.render, 'favoritos');
  R.add('/quiz', P.quiz.render, 'quiz');
  R.add('/fontes', P.about.render, 'fontes');
  R.setNotFound(P.notFound.render);

  /* ---------- Ações globais por delegação de eventos ---------- */
  function favLabel(type, id) {
    if (type === 'clubs') return FN.db.entityName(id);
    if (type === 'teams') return FN.db.entityName(id);
    if (type === 'comps') { const c = FN.db.comp(id); return c ? c.short : id; }
    const n = FN.db.idx.news.get(id); return n ? 'Notícia' : id;
  }
  const FAV_WORD = { clubs: 'clube', teams: 'seleção', comps: 'campeonato', news: 'notícia' };

  document.addEventListener('click', ev => {
    const el = ev.target.closest('[data-action]');
    if (!el) return;
    const a = el.dataset.action;
    if (a === 'fav') {
      ev.preventDefault();
      const type = el.dataset.type, id = el.dataset.id;
      const added = FN.storage.favs.toggle(type, id);
      el.classList.remove('is-pop'); void el.offsetWidth; if (added) el.classList.add('is-pop');
      FN.toast.show((added ? 'Adicionado aos favoritos: ' : 'Removido dos favoritos: ') + favLabel(type, id), { action: { label: 'Desfazer', fn: () => FN.storage.favs.toggle(type, id) } });
    } else if (a === 'theme') {
      FN.theme.toggle();
    } else if (a === 'open-match') {
      ev.preventDefault(); P.matches.openMatch(el.dataset.id);
    } else if (a === 'trophy') {
      P.club.openTrophy(el.dataset.club, el.dataset.comp);
    } else if (a === 'share') {
      ev.preventDefault(); FN.ui.share(el.dataset.title || document.title, FN.ui.absUrl(el.dataset.url || location.hash));
    }
  });
  document.addEventListener('fn:favs', () => FN.ui.syncFavButtons(document));
  document.addEventListener('fn:route', () => { if (FN.modal.isOpen()) FN.modal.close(); setTimeout(() => FN.ui.syncFavButtons(document), 0); });

  /* ---------- Imagens indisponíveis: placeholder consistente ---------- */
  const PLACEHOLDER = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450"><rect width="800" height="450" fill="#182235"/><g fill="none" stroke="#22C55E" stroke-opacity=".5" stroke-width="6"><polygon points="400,150 470,200 445,285 355,285 330,200"/><path d="M270 320h70l25-45 40 85 30-60 25 20h70"/></g><text x="400" y="400" text-anchor="middle" font-family="sans-serif" font-size="26" fill="#94A3B8">Imagem indisponível</text></svg>');
  document.addEventListener('error', ev => {
    const t = ev.target;
    if (t && t.tagName === 'IMG' && !t.dataset.fb) { t.dataset.fb = '1'; t.src = PLACEHOLDER; t.classList.add('img-fallback'); }
  }, true);

  /* ---------- Voltar ao topo ---------- */
  const toTop = document.getElementById('to-top');
  let ticking = false;
  window.addEventListener('scroll', () => {
    if (ticking) return; ticking = true;
    requestAnimationFrame(() => { toTop.classList.toggle('is-visible', window.scrollY > 700); ticking = false; });
  }, { passive: true });
  toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: FN.ui.reduceMotion() ? 'auto' : 'smooth' }));

  /* ---------- Atalho "/" foca a pesquisa ---------- */
  document.addEventListener('keydown', ev => {
    if (ev.key !== '/' || ev.ctrlKey || ev.metaKey || ev.altKey) return;
    const tag = (document.activeElement && document.activeElement.tagName) || '';
    if (/INPUT|TEXTAREA|SELECT/.test(tag) || (document.activeElement && document.activeElement.isContentEditable)) return;
    ev.preventDefault();
    if (window.innerWidth > 1100) document.getElementById('global-search').focus(); else FN.header.openMenu();
  });

  /* ---------- Iniciar ---------- */
  R.start(document.getElementById('main'));
})();
