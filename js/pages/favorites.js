/* Meu Futebol — favoritos e preferências. Namespace: FN.pages.favorites */
window.FN = window.FN || {};
FN.pages = FN.pages || {};

FN.pages.favorites = (function () {
  const u = FN.u, html = u.html, raw = u.raw, db = FN.db, D = FN.data, icon = (n, o) => FN.art.icon(n, o);

  function render(ctx) {
    ctx.title('Meu Futebol');
    ctx.root.innerHTML = html`<div class="container page">
      <div class="page-head"><div><nav class="breadcrumb" aria-label="Você está em"><a href="#/inicio">Início</a><span aria-hidden="true">/</span><span>Meu Futebol</span></nav><h1>Meu Futebol</h1><p>Seus clubes, seleções, campeonatos e notícias favoritos. Tudo fica salvo no seu navegador (LocalStorage) — sem login e sem enviar dados a nenhum servidor.</p></div><div class="row-wrap"><button type="button" class="btn btn-ghost" data-f="clear-all">${icon('trash', { size: 15 })} Remover todos os favoritos</button></div></div>
      <div id="fav-out"></div>
      <section class="section" aria-labelledby="h-prefs"><div class="section-head"><h2 id="h-prefs">Preferências salvas</h2></div><div class="card card-pad" id="fav-prefs"></div></section>
    </div>`.s;
    const out = ctx.root.querySelector('#fav-out'), prefs = ctx.root.querySelector('#fav-prefs');

    function section(id, title, items, emptyMsg, emptyAction, render) {
      return html`<section class="section" aria-labelledby="h-${id}"><div class="section-head"><h2 id="h-${id}">${title} <span class="muted num" style="font-size:.7em">(${items.length})</span></h2></div>${items.length ? html`<div class="grid grid-auto stagger">${items.map((x, i) => html`<div style="--i:${i}">${render(x)}</div>`)}</div>` : FN.ui.empty({ icon: 'star', title: emptyMsg, text: 'Use a estrela nos cartões e páginas para adicionar.', actions: emptyAction })}</section>`;
    }
    function draw() {
      const F = FN.storage.favs;
      const clubs = F.list('clubs').map(db.club).filter(Boolean), teams = F.list('teams').map(db.team).filter(Boolean), comps = F.list('comps').map(db.comp).filter(Boolean), news = F.list('news').map(id => db.idx.news.get(id)).filter(Boolean);
      const ids = new Set(clubs.map(c => c.id).concat(teams.map(t => t.id)));
      const matches = db.allMatches().filter(m => ids.has(m.home) || ids.has(m.away)).sort((a, b) => (a.date < b.date ? 1 : -1)).slice(0, 12);
      out.innerHTML = html`
        ${section('clubs', 'Clubes favoritos', clubs, 'Você ainda não adicionou nenhum clube aos favoritos.', raw('<a class="btn btn-primary" href="#/clubes">Explorar clubes</a>'), c => FN.cards.clubCard(c))}
        ${section('teams', 'Seleções favoritas', teams, 'Você ainda não adicionou nenhuma seleção aos favoritos.', raw('<a class="btn btn-primary" href="#/copa-do-mundo">Ver seleções da Copa do Mundo</a>'), t => html`<div class="card card-pad row">${FN.art.flag(t.country, { h: 28 })}<div class="min0"><strong>${t.name}</strong><div class="small muted">${t.confederation} · ${db.count(t.id, 'world-cup')} ${u.plural(db.count(t.id, 'world-cup'), 'Copa', 'Copas')}</div></div><span class="ml-auto">${FN.ui.favBtn('teams', t.id, { name: t.name })}</span></div>`)}
        ${section('comps', 'Campeonatos favoritos', comps, 'Você ainda não adicionou nenhum campeonato aos favoritos.', raw('<a class="btn btn-primary" href="#/campeonatos">Explorar campeonatos</a>'), c => FN.cards.compCard(c))}
        ${section('news', 'Notícias salvas', news, 'Você ainda não salvou nenhuma notícia.', raw('<a class="btn btn-primary" href="#/noticias">Ver notícias</a>'), n => FN.cards.newsCard(n))}
        <section class="section" aria-labelledby="h-fm"><div class="section-head"><h2 id="h-fm">Partidas dos seus favoritos</h2></div>${matches.length ? html`${matches.some(m => m.demo) ? FN.ui.demoNotice() : ''}<div class="mlist mt-4">${matches.map(m => FN.cards.matchRow(m))}</div>` : FN.ui.empty({ icon: 'calendar', title: ids.size ? 'Nenhuma partida cadastrada para os seus favoritos.' : 'Você ainda não adicionou clubes ou seleções para ver partidas relacionadas.', text: 'As partidas aparecem aqui quando existirem na base (reais ou demonstrativas).', actions: raw('<a class="btn btn-primary" href="#/jogos">Abrir central de jogos</a>') })}</section>`.s;
      const last = FN.storage.get('lastComp', null), p = FN.storage.get('prefs', {}) || {};
      prefs.innerHTML = html`<dl class="dl-grid"><div><dt>Tema</dt><dd>${FN.theme.current() === 'dark' ? 'Escuro' : 'Claro'} <button type="button" class="link-btn" data-action="theme">Alternar</button></dd></div>
        <div><dt>Último campeonato visitado</dt><dd>${last && db.comp(last) ? html`<a href="#/campeonato/${last}">${db.comp(last).name}</a>` : 'Nenhum ainda'}</dd></div>
        <div><dt>Carrossel da Home</dt><dd>${p.heroAuto == null ? 'Padrão (automático, exceto com movimento reduzido)' : p.heroAuto ? 'Reprodução automática ligada' : 'Reprodução automática pausada'}</dd></div>
        <div><dt>Armazenamento</dt><dd>${FN.storage.available ? 'LocalStorage ativo' : 'LocalStorage indisponível — preferências valem só nesta sessão'}</dd></div></dl>
        <p class="small muted mt-4">Somente preferências e IDs de favoritos são guardados. Nenhuma informação pessoal ou sensível.</p>`.s;
      FN.ui.observe(out);
    }
    const onFav = () => draw();
    document.addEventListener('fn:favs', onFav); ctx.onCleanup(() => document.removeEventListener('fn:favs', onFav));
    ctx.root.addEventListener('click', ev => {
      if (!ev.target.closest('[data-f="clear-all"]')) return;
      if (!FN.storage.favs.count()) { FN.toast.show('Você não tem favoritos para remover.', { type: 'warn' }); return; }
      FN.modal.open({ title: 'Remover todos os favoritos?', html: html`<p>Esta ação remove todos os clubes, seleções, campeonatos e notícias favoritos deste navegador.</p><div class="row-wrap mt-5"><button type="button" class="btn btn-primary" data-confirm>Sim, remover tudo</button><button type="button" class="btn btn-ghost" data-modal-close>Cancelar</button></div>` });
      FN.modal.element().querySelector('[data-confirm]').addEventListener('click', () => { FN.storage.remove('favs'); FN.modal.close(); document.dispatchEvent(new CustomEvent('fn:favs', { detail: { type: 'all', added: false } })); FN.toast.show('Favoritos removidos.'); });
    });
    draw();
  }
  return { render };
})();
