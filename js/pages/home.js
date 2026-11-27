/* Página inicial. Namespace: FN.pages.home */
window.FN = window.FN || {};
FN.pages = FN.pages || {};

FN.pages.home = (function () {
  const u = FN.u, html = u.html, raw = u.raw, db = FN.db, D = FN.data, icon = (n, o) => FN.art.icon(n, o);

  const HERO_IDS = ['espanha-campea-copa-2026', 'psg-champions-2025-26', 'final-libertadores-2026', 'flamengo-campeao-brasileiro-2025', 'corinthians-copa-do-brasil-2025'];

  function tickerMatches() {
    const all = db.allMatches();
    const real = all.filter(m => !m.demo && m.comp !== 'world-cup' || (m.id.indexOf('wc2026') === 0));
    const doneReal = real.filter(m => m.status === 'FT').sort((a, b) => (a.date < b.date ? 1 : -1)).slice(0, 4);
    const upReal = real.filter(m => m.status === 'NS');
    const demo = all.filter(m => m.demo);
    return doneReal.concat(upReal, demo);
  }

  function tickerHtml() {
    const list = tickerMatches();
    return html`<section class="ticker" aria-label="Barra de partidas">
      <div class="container">
        <div class="ticker-inner">
          <button type="button" class="ticker-nav" data-track="prev" aria-label="Partidas anteriores">${icon('chev-l')}</button>
          <div class="ticker-track" role="list" tabindex="0" aria-label="Partidas — role horizontalmente">${list.map(m => html`<div role="listitem">${FN.cards.matchChip(m)}</div>`)}</div>
          <button type="button" class="ticker-nav" data-track="next" aria-label="Próximas partidas">${icon('chev-r')}</button>
        </div>
        <div class="ticker-meta"><span>Resultados reais recentes e finais confirmadas; partidas com a etiqueta <span class="tag tag-demo">Demo</span> são fictícias e demonstram os estados (sem dados ao vivo).</span><a class="link-btn" href="#/jogos">Central de jogos ${icon('arrow-r', { size: 14 })}</a></div>
      </div>
    </section>`;
  }

  function heroHtml() {
    const items = HERO_IDS.map(id => D.news.find(n => n.id === id)).filter(Boolean);
    return html`<section class="hero" aria-roledescription="carrossel" aria-label="Notícias em destaque">
      <div class="hero-viewport">${items.map((n, i) => {
        const cat = D.newsCategories.find(c => c.id === n.category); const comp = n.comps[0] ? db.comp(n.comps[0]) : null;
        return html`<div class="hero-slide${i === 0 ? ' is-active' : ''}" role="group" aria-roledescription="slide" aria-label="${(i + 1) + ' de ' + items.length}" aria-hidden="${String(i !== 0)}">
          ${FN.ui.img(FN.art.newsArt(n.art, 1280, 720), '', { w: 1280, h: 720, eager: i === 0 })}
          <div class="container"><div class="hero-body">
            <div class="hero-meta"><span class="tag">${cat ? cat.label : 'Notícia'}</span>${comp ? html`<span>${comp.name}</span>` : ''}<time datetime="${n.date}">${u.fmtDate(n.date, 'long')}</time></div>
            <h2 class="hero-title">${n.title}</h2>
            <p>${db.interpolate(n.subtitle)}</p>
            <div class="row-wrap hero-actions"><a class="btn btn-primary btn-lg" href="#/noticia/${n.id}">Ler notícia completa ${icon('arrow-r', { size: 16 })}</a></div>
          </div></div>
        </div>`;
      })}</div>
      <div class="hero-controls"><div class="container">
        <button type="button" class="icon-btn" data-hero-prev aria-label="Notícia anterior">${icon('chev-l')}</button>
        <button type="button" class="icon-btn" data-hero-next aria-label="Próxima notícia">${icon('chev-r')}</button>
        <div class="dots" role="tablist" aria-label="Escolher notícia">${items.map((n, i) => html`<button type="button" class="dot" role="tab" data-hero-dot="${i}" aria-selected="${String(i === 0)}" aria-label="Ir para a notícia ${i + 1}"></button>`)}</div>
        <button type="button" class="icon-btn" data-hero-toggle aria-pressed="false" aria-label="Pausar reprodução automática">${icon('pause')}</button>
        <span class="hero-count" data-hero-count>1 / ${items.length}</span>
      </div></div>
    </section>`;
  }

  /* ---------- Campeonatos ---------- */
  function leaguesSection() {
    const leagues = db.featuredLeagues();
    return html`<section class="section container" aria-labelledby="h-leagues">
      <div class="section-head"><div><span class="eyebrow">Ligas nacionais</span><h2 id="h-leagues">Principais campeonatos</h2><p>As seis ligas com cobertura completa de títulos e temporadas documentadas.</p></div><a class="btn btn-ghost" href="#/campeonatos">Todos os campeonatos ${icon('arrow-r', { size: 14 })}</a></div>
      <div class="grid grid-3 stagger">${leagues.map((c, i) => html`<div style="--i:${i}">${FN.cards.compCard(c)}</div>`)}</div>
    </section>`;
  }

  /* ---------- Notícias ---------- */
  function newsSection() {
    const comps = db.listedCompetitions();
    return html`<section class="section container" aria-labelledby="h-news">
      <div class="section-head"><div><span class="eyebrow">Redação</span><h2 id="h-news">Últimas notícias</h2><p>Resumos com link para a fonte original e textos editoriais sobre história e estatísticas.</p></div><a class="btn btn-ghost" href="#/noticias">Central de notícias ${icon('arrow-r', { size: 14 })}</a></div>
      <div class="filters" id="home-news-filters">
        <div class="field"><label for="hn-comp">Campeonato</label><select id="hn-comp" class="select" data-hn="comp"><option value="">Todos</option>${comps.map(c => html`<option value="${c.id}">${c.short}</option>`)}</select></div>
        <div class="field"><label for="hn-cat">Categoria</label><select id="hn-cat" class="select" data-hn="cat"><option value="">Todas</option>${D.newsCategories.map(c => html`<option value="${c.id}">${c.label}</option>`)}</select></div>
        <div class="field" style="align-self:end"><button type="button" class="btn btn-ghost" data-hn="clear">Limpar filtros</button></div>
      </div>
      <div id="home-news-grid" aria-live="polite"></div>
    </section>`;
  }
  function renderNews(root) {
    const comp = root.querySelector('[data-hn="comp"]').value, cat = root.querySelector('[data-hn="cat"]').value;
    let list = D.news.slice().sort((a, b) => (a.date < b.date ? 1 : -1));
    if (comp) list = list.filter(n => n.comps.indexOf(comp) >= 0);
    if (cat) list = list.filter(n => n.category === cat);
    const el = root.querySelector('#home-news-grid');
    el.innerHTML = list.length
      ? html`<div class="grid grid-3 stagger">${list.slice(0, 6).map((n, i) => html`<div style="--i:${i}">${FN.cards.newsCard(n)}</div>`)}</div>${list.length > 6 ? html`<div class="load-more"><a class="btn" href="#/noticias${comp ? '?campeonato=' + comp : ''}">Ver mais ${list.length - 6} notícias</a></div>` : ''}`.s
      : FN.ui.empty({ icon: 'search', title: 'Nenhuma notícia encontrada com os filtros selecionados.', text: 'Tente outro campeonato ou categoria.', actions: raw('<button type="button" class="btn btn-primary" data-hn="clear">Limpar filtros</button>') }).s;
  }

  /* ---------- Classificação rápida ---------- */
  function quickTable(compId) {
    const sid = db.defaultSeason(compId);
    const c = db.comp(compId); const s = db.season(compId, sid);
    return html`<div class="between row" style="margin-bottom:var(--s-3);flex-wrap:wrap"><span class="muted small">${c.name} · temporada <strong>${sid}</strong> ${s && s.status === 'final' ? '(final)' : ''} ${s ? FN.ui.kind(s.dataKind, s.verifiedAt) : ''}</span><a class="btn btn-primary btn-sm" href="#/campeonato/${compId}?aba=classificacao">Ver tabela completa ${icon('arrow-r', { size: 14 })}</a></div>${FN.tables.mini(compId, sid, 5)}`;
  }
  function tableSection() {
    const leagues = db.featuredLeagues();
    return html`<section class="section container" aria-labelledby="h-table">
      <div class="section-head"><div><span class="eyebrow">Tabelas</span><h2 id="h-table">Classificação rápida</h2><p>Os cinco primeiros colocados da temporada mais recente documentada de cada liga.</p></div></div>
      ${FN.ui.tabs(leagues.map(c => ({ id: c.id, label: c.short })), leagues[0].id, 'Ligas')}
      <div id="home-table" role="tabpanel" class="tab-panel">${quickTable(leagues[0].id)}</div>
    </section>`;
  }

  /* ---------- Maiores campeões ---------- */
  const SEGMENTS = [
    { id: 'nacionais', label: 'Títulos nacionais', opts: { category: ['national-league', 'national-cup'] }, note: 'Soma campeonatos nacionais (as seis ligas, com Taça Brasil/Robertão no critério CBF) e a Copa do Brasil. As demais copas nacionais ainda não estão na base.' },
    { id: 'internacionais', label: 'Títulos internacionais', opts: { category: ['continental', 'world'] }, note: 'Soma Libertadores, Champions League, Europa League, Sul-Americana e Mundial de Clubes (Intercontinental + FIFA).' },
    { id: 'competicao', label: 'Competição específica', opts: null, note: '' }
  ];
  const SPECIFIC = ['brasileirao', 'premier-league', 'laliga', 'bundesliga', 'serie-a', 'ligue-1', 'libertadores', 'champions-league', 'mundial-clubes'];
  function championsBlock(seg, group) {
    const o = Object.assign({ entity: 'club' }, seg.opts || { groups: [group] });
    const rows = db.ranking(o).slice(0, 8);
    const g = group && D.rankGroups[group];
    const note = seg.id === 'competicao' ? (g ? g.criteria : '') : seg.note;
    const max = rows.length ? rows[0].total : 1;
    return html`${seg.id === 'competicao' ? html`<div class="field" style="max-width:340px;margin-bottom:var(--s-4)"><label for="hc-comp">Competição</label><select id="hc-comp" class="select" data-hc="comp">${SPECIFIC.map(id => html`<option value="${id}" ${id === group ? 'selected' : ''}>${D.rankGroups[id].label}</option>`)}</select></div>` : ''}
      ${rows.length ? FN.charts.hbar(rows.map(r => { const c = db.club(r.id); const cat = db.breakdownByCategory(r); return { value: r.total, label: c.name, color: c.colors[0] === '#FFFFFF' || c.colors[0] === '#000000' ? c.colors[1] : c.colors[0], labelHtml: html`${FN.art.crest(c, 24)}<span><a href="#/clube/${c.id}">${c.name}</a><small class="muted" style="display:block;font-size:11px;line-height:1.2">${FN.art.flag(c.country, { h: 10 })} ${db.country(c.country).name} · ${Object.keys(cat).map(k => cat[k] + ' ' + db.CAT_LABEL_PL[k]).join(', ')}</small></span>` }; }), { max }) : FN.ui.empty({ icon: 'trophy', title: 'Ainda não existem títulos cadastrados para este recorte.' })}
      <p class="small muted" style="margin-top:var(--s-4)"><strong>Como foi calculado:</strong> ${note} <a href="#/ranking">Ver ranking completo e filtros</a>.</p>`;
  }
  function championsSection() {
    return html`<section class="section container" aria-labelledby="h-champs">
      <div class="section-head"><div><span class="eyebrow">Hall da fama</span><h2 id="h-champs">Maiores campeões</h2><p>Comparação por recorte claramente definido — troque entre títulos nacionais, internacionais ou uma competição.</p></div></div>
      <div class="card card-pad"><div class="chips" role="group" aria-label="Recorte do ranking" style="margin-bottom:var(--s-4)">${SEGMENTS.map((s, i) => html`<button type="button" class="chip" data-hc="seg" data-seg="${s.id}" aria-pressed="${String(i === 0)}">${s.label}</button>`)}</div>
      <div id="home-champs">${championsBlock(SEGMENTS[0])}</div></div>
    </section>`;
  }

  /* ---------- Destaque Copa do Mundo ---------- */
  function wcSection() {
    const rows = db.ranking({ groups: ['world-cup'], entity: 'team' });
    const eds = D.worldCup.editions; const last = eds[eds.length - 1];
    const champ = db.team(last.champion);
    const facts = D.worldCup.facts;
    return html`<section class="wc-banner" aria-labelledby="h-wc">
      <div class="container">
        <div class="wc-grid">
          <div class="wc-copy">
            <span class="eyebrow">Competição especial</span>
            <h2 id="h-wc">Copa do Mundo <span class="gold">FIFA</span></h2>
            <p>De 1930 a 2026: ${eds.length} edições, ${rows.length} campeões e muitas histórias — da final que não existiu, em 1950, à primeira Copa com 48 seleções. A mais recente: <strong>${last.year}</strong>, vencida pela <strong>${champ.name}</strong> ${FN.art.flag(champ.country, { h: 14 })}.</p>
            <ul class="wc-facts">${[facts[0], facts[3], facts[5]].map(f => html`<li>${f}</li>`)}</ul>
            <div class="row-wrap"><a class="btn btn-primary btn-lg" href="#/copa-do-mundo">Explorar a Copa do Mundo ${icon('arrow-r', { size: 16 })}</a><a class="btn btn-ghost btn-lg" href="#/copa-do-mundo/${last.year}">Edição ${last.year}</a></div>
          </div>
          <div class="wc-champs card card-pad">
            <div class="card-title">Maiores campeões (títulos)</div>
            ${FN.charts.hbar(rows.slice(0, 6).map(r => { const t = db.team(r.id); return { value: r.total, label: t.name, color: 'var(--yellow)', labelHtml: html`${FN.art.flag(t.country, { h: 16 })}<span>${t.name}</span>`, display: r.total + (r.total === 1 ? ' título' : ' títulos') }; }), { max: rows[0].total })}
            <p class="small muted" style="margin-top:var(--s-3)">Anos: ${rows.slice(0, 3).map(r => db.team(r.id).name + ' (' + r.years.join(', ') + ')').join(' · ')}</p>
          </div>
        </div>
      </div>
    </section>`;
  }

  function numbersSection() {
    const st = db.validate().stats;
    return html`<section class="section container" aria-labelledby="h-nums">
      <div class="section-head"><div><span class="eyebrow">Base de dados</span><h2 id="h-nums">O portal em números</h2><p>Tudo é calculado a partir de registros estruturados — nada de totais escritos à mão.</p></div></div>
      <div class="grid grid-4">${FN.cards.statTile(st.clubs, 'Clubes cadastrados')}${FN.cards.statTile(st.competitions, 'Competições')}${FN.cards.statTile(st.titles, 'Conquistas registradas')}${FN.cards.statTile(st.worldCupEditions, 'Edições da Copa do Mundo')}</div>
    </section>`;
  }

  function render(ctx) {
    ctx.title('Início');
    const root = ctx.root;
    root.innerHTML = html`<h1 class="sr-only">FutNotícias — portal de notícias e estatísticas de futebol</h1>${tickerHtml()}${heroHtml()}${leaguesSection()}${newsSection()}${tableSection()}${championsSection()}${wcSection()}${numbersSection()}`.s;

    FN.carousel.bindTrack(root.querySelector('.ticker'));
    const hero = FN.carousel.mountHero(root.querySelector('.hero'));
    ctx.onCleanup(() => hero.destroy());
    renderNews(root);

    let seg = SEGMENTS[0], group = 'brasileirao';
    root.addEventListener('change', ev => {
      const t = ev.target;
      if (t.matches('[data-hn]')) renderNews(root);
      else if (t.matches('[data-hc="comp"]')) { group = t.value; root.querySelector('#home-champs').innerHTML = championsBlock(seg, group).s; FN.ui.observe(root.querySelector('#home-champs')); }
    });
    root.addEventListener('click', ev => {
      const clear = ev.target.closest('[data-hn="clear"]');
      if (clear) { root.querySelector('[data-hn="comp"]').value = ''; root.querySelector('[data-hn="cat"]').value = ''; renderNews(root); return; }
      const sg = ev.target.closest('[data-hc="seg"]');
      if (sg) {
        seg = SEGMENTS.find(s => s.id === sg.dataset.seg);
        root.querySelectorAll('[data-hc="seg"]').forEach(b => b.setAttribute('aria-pressed', String(b === sg)));
        root.querySelector('#home-champs').innerHTML = championsBlock(seg, group).s; FN.ui.observe(root.querySelector('#home-champs'));
      }
    });
    const tableTabs = root.querySelector('#h-table').closest('section');
    FN.ui.bindTabs(tableTabs, id => { FN.ui.setActiveTab(tableTabs, id); tableTabs.querySelector('#home-table').innerHTML = quickTable(id).s; });
    FN.ui.observe(root);
  }

  return { render };
})();
