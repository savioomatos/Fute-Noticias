/* Central de notícias e página de leitura. Namespace: FN.pages.news / FN.pages.article */
window.FN = window.FN || {};
FN.pages = FN.pages || {};

FN.pages.news = (function () {
  const u = FN.u, html = u.html, raw = u.raw, db = FN.db, D = FN.data, icon = (n, o) => FN.art.icon(n, o);
  const PAGE = 9;

  function applyFilters(f) {
    const saved = FN.storage.favs.list('news');
    let list = D.news.filter(n => FN.filters.matchText([n.title, n.subtitle, n.summary, n.body.join(' '), (n.clubs || []).map(db.entityName).join(' ')], f.q));
    if (f.cat) list = list.filter(n => n.category === f.cat);
    if (f.comp) list = list.filter(n => n.comps.indexOf(f.comp) >= 0);
    if (f.club) list = list.filter(n => n.clubs.indexOf(f.club) >= 0);
    if (f.from) list = list.filter(n => n.date >= f.from);
    if (f.to) list = list.filter(n => n.date <= f.to);
    if (f.saved) list = list.filter(n => saved.indexOf(n.id) >= 0);
    list.sort((a, b) => (f.ord === 'asc' ? (a.date > b.date ? 1 : -1) : (a.date < b.date ? 1 : -1)));
    return list;
  }

  function render(ctx) {
    ctx.title('Notícias');
    const clubsInNews = u.uniq([].concat.apply([], D.news.map(n => n.clubs))).map(db.club).filter(Boolean).sort((a, b) => a.name.localeCompare(b.name, 'pt-BR'));
    const q = ctx.query;
    const f = { q: q.q || '', cat: q.cat || '', comp: q.campeonato || q.comp || '', club: q.clube || '', from: q.de || '', to: q.ate || '', ord: q.ord || 'desc', saved: q.salvas === '1' };
    let page = 1;

    ctx.root.innerHTML = html`<div class="container page">
      <div class="page-head"><div><nav class="breadcrumb" aria-label="Você está em"><a href="#/inicio">Início</a><span aria-hidden="true">/</span><span>Notícias</span></nav><h1>Central de notícias</h1><p>Resumos com link para a fonte original e textos editoriais sobre história, curiosidades e estatísticas verificáveis. O portal não publica rumores.</p></div></div>
      <form class="filters" id="nf" role="search" aria-label="Filtros de notícias">
        <div class="field wide"><label for="nf-q">Palavra-chave</label><input id="nf-q" class="input" type="search" name="q" value="${f.q}" placeholder="Ex.: Copa, Palmeiras, Champions…" autocomplete="off"></div>
        <div class="field"><label for="nf-cat">Categoria</label><select id="nf-cat" class="select" name="cat"><option value="">Todas</option>${D.newsCategories.map(c => html`<option value="${c.id}" ${f.cat === c.id ? 'selected' : ''}>${c.label}</option>`)}</select></div>
        <div class="field"><label for="nf-comp">Campeonato</label><select id="nf-comp" class="select" name="comp"><option value="">Todos</option>${db.listedCompetitions().map(c => html`<option value="${c.id}" ${f.comp === c.id ? 'selected' : ''}>${c.short}</option>`)}</select></div>
        <div class="field"><label for="nf-club">Clube</label><select id="nf-club" class="select" name="club"><option value="">Todos</option>${clubsInNews.map(c => html`<option value="${c.id}" ${f.club === c.id ? 'selected' : ''}>${c.name}</option>`)}</select></div>
        <div class="field"><label for="nf-from">De</label><input id="nf-from" class="input" type="date" name="from" value="${f.from}"></div>
        <div class="field"><label for="nf-to">Até</label><input id="nf-to" class="input" type="date" name="to" value="${f.to}"></div>
        <div class="field"><label for="nf-ord">Ordenar por publicação</label><select id="nf-ord" class="select" name="ord"><option value="desc" ${f.ord === 'desc' ? 'selected' : ''}>Mais recentes</option><option value="asc" ${f.ord === 'asc' ? 'selected' : ''}>Mais antigas</option></select></div>
        <div class="field"><label class="check" style="min-height:40px"><input type="checkbox" name="saved" ${f.saved ? 'checked' : ''}> Somente salvas</label></div>
        <div class="field"><button type="button" class="btn btn-ghost" data-nf="clear">Limpar filtros</button></div>
      </form>
      <div class="results-bar" id="nf-count" aria-live="polite"></div>
      <h2 class="sr-only">Resultados</h2><div id="nf-grid"></div><div id="nf-more" class="load-more"></div>
    </div>`.s;

    const form = ctx.root.querySelector('#nf'); form.addEventListener('submit', e => e.preventDefault()); const grid = ctx.root.querySelector('#nf-grid'), count = ctx.root.querySelector('#nf-count'), more = ctx.root.querySelector('#nf-more');

    function draw() {
      const list = applyFilters(f);
      const sl = FN.filters.slice(list, page, PAGE);
      count.innerHTML = html`<span><strong>${list.length}</strong> ${u.plural(list.length, 'notícia encontrada', 'notícias encontradas')}</span><span>Ordenadas por data de publicação (${f.ord === 'asc' ? 'mais antigas' : 'mais recentes'}).</span>`.s;
      grid.innerHTML = sl.items.length ? html`<div class="grid grid-3 stagger">${sl.items.map((n, i) => html`<div style="--i:${i % PAGE}">${FN.cards.newsCard(n)}</div>`)}</div>`.s
        : FN.ui.empty({ icon: 'search', title: 'Nenhuma notícia encontrada com os filtros selecionados.', text: 'Remova alguns filtros ou pesquise por outra palavra-chave.', actions: raw('<button type="button" class="btn btn-primary" data-nf="clear">Limpar filtros</button> <a class="btn btn-ghost" href="#/inicio">Voltar ao início</a>') }).s;
      more.innerHTML = sl.hasMore ? '<button type="button" class="btn" data-nf="more">Carregar mais notícias</button>' : '';
    }
    function sync() {
      f.q = form.q.value; f.cat = form.cat.value; f.comp = form.comp.value; f.club = form.club.value; f.from = form.from.value; f.to = form.to.value; f.ord = form.ord.value; f.saved = form.saved.checked;
      ctx.setQuery({ q: f.q, cat: f.cat, campeonato: f.comp, clube: f.club, de: f.from, ate: f.to, ord: f.ord === 'desc' ? '' : f.ord, salvas: f.saved ? '1' : '' });
      page = 1; draw();
    }
    form.addEventListener('input', u.debounce(sync, 180));
    form.addEventListener('change', sync);
    ctx.root.addEventListener('click', ev => {
      const b = ev.target.closest('[data-nf]'); if (!b) return;
      if (b.dataset.nf === 'clear') { form.reset(); ['q', 'cat', 'comp', 'club', 'from', 'to'].forEach(k => { form[k].value = ''; }); form.ord.value = 'desc'; form.saved.checked = false; sync(); }
      else if (b.dataset.nf === 'more') { page++; draw(); }
    });
    document.addEventListener('fn:favs', onFav); ctx.onCleanup(() => document.removeEventListener('fn:favs', onFav));
    function onFav() { if (f.saved) draw(); }
    draw();
  }

  return { render };
})();

FN.pages.article = (function () {
  const u = FN.u, html = u.html, raw = u.raw, db = FN.db, D = FN.data, icon = (n, o) => FN.art.icon(n, o);

  function render(ctx) {
    const n = db.idx.news.get(ctx.params.id);
    if (!n) {
      ctx.title('Notícia não encontrada');
      ctx.root.innerHTML = html`<div class="container page">${FN.ui.empty({ icon: 'search', title: 'Esta notícia não foi encontrada.', text: 'O link pode estar incorreto ou a notícia não faz parte da base atual.', actions: raw('<a class="btn btn-primary" href="#/noticias">Ver todas as notícias</a> <a class="btn btn-ghost" href="#/inicio">Voltar ao início</a>') })}</div>`.s;
      return;
    }
    ctx.title(n.title);
    const cat = D.newsCategories.find(c => c.id === n.category);
    const related = db.relatedNews(n, 3);
    const clubs = n.clubs.map(db.club).filter(Boolean), comps = n.comps.map(db.comp).filter(Boolean);
    ctx.root.innerHTML = html`<article class="container page article" style="max-width:900px">
      <nav class="breadcrumb" aria-label="Você está em"><a href="#/inicio">Início</a><span aria-hidden="true">/</span><a href="#/noticias">Notícias</a><span aria-hidden="true">/</span><span>${cat ? cat.label : ''}</span></nav>
      <header class="article-head">
        <div class="row-wrap" style="margin-bottom:var(--s-3)"><a class="tag tag-green" href="#/noticias?cat=${n.category}">${cat ? cat.label : ''}</a>${n.kind === 'editorial' ? html`<span class="tag">Editorial</span>` : html`<span class="tag tag-info">Resumo com fonte externa</span>`} ${FN.ui.kind(n.dataKind, n.dataKind === 'verified' ? D.TODAY_BUILD : null)}</div>
        <h1 class="h-plain article-title">${n.title}</h1>
        <p class="article-sub">${db.interpolate(n.subtitle)}</p>
        <div class="row-wrap muted small"><time datetime="${n.date}">${u.fmtDate(n.date, 'long')}</time><span aria-hidden="true">·</span><span>${n.kind === 'noticia' && n.source ? 'Fonte: ' + n.source.name : 'Por ' + n.author}</span>
          <span class="ml-auto row-wrap">${FN.ui.favBtn('news', n.id, { large: true, name: 'Notícia' })}<button type="button" class="btn btn-sm" data-action="share" data-title="${n.title}" data-url="#/noticia/${n.id}">${icon('share', { size: 16 })} Compartilhar</button></span></div>
      </header>
      <figure class="article-figure">${FN.ui.img(FN.art.newsArt(n.art, 1200, 675), 'Ilustração editorial gerada pelo portal para: ' + n.title, { w: 1200, h: 675, eager: true })}<figcaption class="small muted">Ilustração vetorial gerada pelo FutNotícias (não é fotografia).</figcaption></figure>
      <div class="article-body">${n.body.map(p => html`<p>${db.interpolate(p)}</p>`)}</div>
      ${n.kind === 'noticia' && n.source ? html`<div class="notice notice-info mt-5">${icon('info')}<div>Este é um resumo original do portal. Para a cobertura completa, acesse a fonte: <a href="${n.source.url}" target="_blank" rel="noopener noreferrer">${n.source.name} ${icon('external', { size: 13 })}</a>.</div></div>` : ''}
      ${clubs.length || comps.length ? html`<div class="row-wrap mt-5"><span class="label muted small" style="font-weight:700">Relacionado:</span>${comps.map(c => html`<a class="chip" href="${c.id === 'world-cup' ? '#/copa-do-mundo' : '#/campeonato/' + c.id}">${c.short}</a>`)}${clubs.map(c => html`<a class="chip" href="#/clube/${c.id}">${FN.art.crest(c, 16)} ${c.name}</a>`)}</div>` : ''}
      ${n.refs && n.refs.length ? html`<section class="mt-5" aria-labelledby="h-refs"><h2 class="h-plain" id="h-refs" style="font-size:var(--fs-lg)">Referências</h2><ul class="sources-list mt-4">${n.refs.map(r => html`<li>${r.url ? html`<a href="${r.url}" target="_blank" rel="noopener noreferrer">${r.name}</a>` : r.name}</li>`)}</ul></section>` : ''}
      ${related.length ? html`<section class="mt-5" aria-labelledby="h-rel" style="margin-top:var(--s-7)"><div class="section-head"><h2 id="h-rel">Notícias relacionadas</h2></div><div class="grid grid-3">${related.map(r => FN.cards.newsCard(r))}</div></section>` : ''}
    </article>`.s;
    FN.ui.observe(ctx.root);
  }
  return { render };
})();
