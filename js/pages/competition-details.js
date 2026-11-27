/* Página de um campeonato (abas dinâmicas). Namespace: FN.pages.competition */
window.FN = window.FN || {};
FN.pages = FN.pages || {};

FN.pages.competition = (function () {
  const u = FN.u, html = u.html, raw = u.raw, db = FN.db, D = FN.data, icon = (n, o) => FN.art.icon(n, o);

  const TABS = [
    { id: 'visao-geral', label: 'Visão geral' }, { id: 'classificacao', label: 'Classificação' }, { id: 'jogos', label: 'Jogos' }, { id: 'artilharia', label: 'Artilharia' },
    { id: 'clubes', label: 'Clubes' }, { id: 'estatisticas', label: 'Estatísticas' }, { id: 'historico', label: 'Histórico de campeões' }, { id: 'noticias', label: 'Notícias' }
  ];

  function render(ctx) {
    const c = db.comp(ctx.params.id);
    if (!c || !c.listed) {
      ctx.title('Campeonato não encontrado');
      ctx.root.innerHTML = html`<div class="container page">${FN.ui.empty({ icon: 'search', title: 'Este campeonato não foi encontrado.', text: 'Verifique o endereço ou explore os campeonatos disponíveis.', actions: raw('<a class="btn btn-primary" href="#/campeonatos">Explorar campeonatos</a> <a class="btn btn-ghost" href="#/inicio">Voltar ao início</a>') })}</div>`.s;
      return;
    }
    if (c.id === 'world-cup') { FN.router.go('#/copa-do-mundo'); return; }
    ctx.title(c.name);
    FN.storage.set('lastComp', c.id);

    const seasons = db.seasonsOf(c.id);
    let sid = ctx.query.temporada && db.season(c.id, ctx.query.temporada) ? ctx.query.temporada : db.defaultSeason(c.id);
    let tab = TABS.some(t => t.id === ctx.query.aba) ? ctx.query.aba : 'visao-geral';
    const ctry = c.country ? db.country(c.country) : null;
    const clubs = c.entity === 'club';
    let standingsCtl = null;

    ctx.root.innerHTML = html`<div class="container page">
      <nav class="breadcrumb" aria-label="Você está em"><a href="#/inicio">Início</a><span aria-hidden="true">/</span><a href="#/campeonatos">Campeonatos</a><span aria-hidden="true">/</span><span>${c.short}</span></nav>
      <header class="comp-head card card-pad" style="--cc:${FN.cards.compColor(c.id)}">
        <span class="comp-mark big" aria-hidden="true">${FN.cards.compCode(c.id)}</span>
        <div class="min0">
          <h1 class="h-plain comp-title">${c.name}</h1>
          <div class="row-wrap muted">${ctry ? html`${FN.art.flag(c.country, { h: 16 })}<span>${ctry.name}</span>` : html`${icon('globe', { size: 16 })}<span>${c.region}</span>`}<span aria-hidden="true">·</span><span>${c.kind || ''}</span>${c.founded ? html`<span aria-hidden="true">·</span><span>desde ${c.founded}</span>` : ''} ${FN.ui.kind(c.dataKind, c.verifiedAt)}</div>
          <p class="comp-desc">${c.description}</p>
        </div>
        <div class="comp-tools">
          ${seasons.length ? html`<div class="field"><label for="comp-season">Temporada</label><select id="comp-season" class="select">${seasons.map(s => html`<option value="${s.id}" ${s.id === sid ? 'selected' : ''}>${s.label}${s.coverage !== 'completa' ? ' (parcial)' : ''}</option>`)}</select></div>` : ''}
          ${FN.ui.favBtn('comps', c.id, { large: true, name: c.short })}
        </div>
      </header>
      <div id="comp-tabs" style="margin-top:var(--s-5)">${FN.ui.tabs(TABS, tab, 'Seções do campeonato')}<div id="comp-panel" role="tabpanel" aria-labelledby="tab-${tab}" class="tab-panel"></div></div>
    </div>`.s;

    const tabsRoot = ctx.root.querySelector('#comp-tabs'), panel = ctx.root.querySelector('#comp-panel');

    function setQuery() { ctx.setQuery({ aba: tab === 'visao-geral' ? '' : tab, temporada: seasons.length && sid !== db.defaultSeason(c.id) ? sid : '' }); }

    function draw() {
      standingsCtl = null;
      panel.setAttribute('aria-labelledby', 'tab-' + tab);
      panel.classList.remove('tab-panel'); void panel.offsetWidth; panel.classList.add('tab-panel');
      const fn = { 'visao-geral': overview, classificacao, jogos, artilharia, clubes: clubsTab, estatisticas, historico, noticias }[tab];
      panel.innerHTML = '<h2 class="sr-only">' + TABS.find(t => t.id === tab).label + '</h2>' + fn().s;
      if (tab === 'classificacao' && db.standings(c.id, sid)) {
        const saved = FN.storage.get('standings:' + c.id, {});
        standingsCtl = FN.tables.mountStandings(panel.querySelector('#std-root'), { compId: c.id, seasonId: sid, state: { view: 'total', sort: saved.sort || null, dir: saved.dir || 'desc' }, onState: st => FN.storage.set('standings:' + c.id, { sort: st.sort, dir: st.dir }) });
      }
      FN.ui.observe(panel);
    }

    /* ---- Abas ---- */
    function seasonInfo() {
      const s = db.season(c.id, sid);
      return s ? html`<div class="row-wrap small muted" style="margin-bottom:var(--s-4)">${FN.cards.sourceLine(s.dataKind, s.verifiedAt, s.sources)}</div>` : '';
    }
    function noSeason(textExtra) {
      return FN.ui.empty({ icon: 'info', title: 'Ainda não existem estatísticas disponíveis para esta temporada.', text: textExtra || 'A base atual não possui dados desta competição/temporada. Explore outros campeonatos ou volte ao início.', actions: raw('<a class="btn btn-primary" href="#/campeonatos">Explorar campeonatos</a> <a class="btn btn-ghost" href="#/inicio">Voltar ao início</a>') });
    }
    const rowsOf = () => db.standings(c.id, sid);

    function overview() {
      const rows = rowsOf(); const s = db.season(c.id, sid);
      const rank = db.ranking({ groups: [c.group], entity: clubs ? 'club' : 'team' }).slice(0, 3);
      const last = db.titles.filter(t => (c.includes || [c.id]).indexOf(t.comp) >= 0).sort((a, b) => b.year - a.year)[0];
      const games = rows ? u.sum(rows, r => r.p) / 2 : null;
      const goalsKnown = rows && rows.every(r => r.gf != null);
      const goals = goalsKnown ? u.sum(rows, r => r.gf) : null;
      return html`<div class="split">
        <div class="stack">
          <div class="card card-pad"><div class="card-title">Sobre a competição</div>
            <dl class="dl-grid">
              <div><dt>Nome oficial</dt><dd>${c.name}</dd></div><div><dt>País / região</dt><dd>${ctry ? ctry.name : c.region}</dd></div>
              <div><dt>${clubs ? 'Clubes na liga' : 'Participantes'}</dt><dd>${c.clubCount || 'Variável'}</dd></div><div><dt>Fundação</dt><dd>${c.founded || '—'}</dd></div>
              <div class="wide" style="grid-column:1/-1"><dt>Formato</dt><dd>${c.format || 'Não disponível na base atual.'}</dd></div>
              <div><dt>Último campeão cadastrado</dt><dd>${last ? html`${FN.cards.entity(last.who, { size: 20 })} <span class="muted">(${last.season})</span>` : '—'}</dd></div>
              <div><dt>Maior campeão</dt><dd>${rank[0] ? html`${FN.cards.entity(rank[0].id, { size: 20 })} <span class="muted">(${rank[0].total})</span>` : '—'}</dd></div>
            </dl>
            <div style="margin-top:var(--s-4)">${FN.cards.sourceLine(c.dataKind, c.verifiedAt, c.sources)}</div></div>
          ${rows ? html`<div class="card card-pad"><div class="between row" style="flex-wrap:wrap"><div class="card-title" style="margin:0">Top 5 — temporada ${sid}</div><button type="button" class="link-btn" data-go-tab="classificacao">Tabela completa ${icon('arrow-r', { size: 14 })}</button></div><div style="margin-top:var(--s-3)">${FN.tables.mini(c.id, sid, 5)}</div></div>` : ''}
        </div>
        <div class="stack">
          ${rows ? html`<div class="grid grid-2">${FN.cards.statTile(games || 0, 'Jogos disputados (temporada)')}${goals != null ? FN.cards.statTile(goals, 'Gols marcados') : FN.cards.statTile('—', 'Gols (indisponível)')}</div>${goals != null ? html`<div class="card stat-tile"><span class="st-num num">${u.fmtNum(goals / games, 2)}</span><span class="st-label">Gols por jogo</span></div>` : ''}` : ''}
          ${s && s.coverage !== 'completa' ? html`<div class="notice notice-warn">${icon('alert')}<div><strong>Cobertura parcial.</strong> ${s.notes}</div></div>` : ''}
          <div class="card card-pad"><div class="card-title">Notícias relacionadas</div>${(() => { const n = D.news.filter(x => x.comps.indexOf(c.id) >= 0).sort((a, b) => (a.date < b.date ? 1 : -1)).slice(0, 3); return n.length ? html`<div class="list-plain">${n.map(x => html`<a class="list-item" href="#/noticia/${x.id}"><span class="min0"><strong class="truncate" style="display:block">${x.title}</strong><span class="small muted">${u.fmtDate(x.date)}</span></span>${icon('chev-r', { size: 16 })}</a>`)}</div>` : html`<p class="muted small">Nenhuma notícia relacionada na base.</p>`; })()}</div>
        </div></div>`;
    }

    function classificacao() {
      if (!rowsOf()) return html`${noSeason(clubs ? null : 'Esta competição é disputada em mata-mata ou formato de torneio e não possui uma tabela única de classificação. Veja o histórico de campeões.')}`;
      return html`${seasonInfo()}<div id="std-root"></div>`;
    }

    function jogos() {
      const list = db.allMatches().filter(m => m.comp === c.id || (c.includes || []).indexOf(m.comp) >= 0).sort((a, b) => (a.date < b.date ? 1 : -1));
      if (!list.length) return FN.ui.empty({ icon: 'calendar', title: 'Ainda não existem partidas cadastradas para esta competição.', text: 'A central de jogos exibe as partidas disponíveis da base (reais ou demonstrativas).', actions: raw('<a class="btn btn-primary" href="#/jogos">Abrir central de jogos</a>') });
      const hasDemo = list.some(m => m.demo);
      return html`${hasDemo ? FN.ui.demoNotice() : ''}<div class="mlist" style="margin-top:var(--s-4)">${Object.entries(u.groupBy(list, m => m.date)).map(([d, ms]) => html`<h3 class="mday">${u.fmtDate(d, 'long')}</h3>${ms.map(m => FN.cards.matchRow(m))}`)}</div>`;
    }

    function artilharia() {
      const ps = D.players.filter(p => p.comp === c.id && (!seasons.length || p.season === sid)).sort((a, b) => b.goals - a.goals);
      if (!ps.length) return FN.ui.empty({ icon: 'bolt', title: 'Ainda não existem dados de artilharia para esta temporada.', text: 'A base cadastra apenas artilharias conferidas. Veja a área de jogadores para as demais competições.', actions: raw('<a class="btn btn-primary" href="#/artilharia">Ver artilharia e jogadores</a>') });
      return html`${seasonInfo()}<div class="table-wrap"><table class="table"><caption class="sr-only">Artilharia ${c.short} ${sid}</caption><thead><tr><th scope="col">#</th><th scope="col" class="l">Jogador</th><th scope="col" class="l">Clube</th><th scope="col">Gols</th><th scope="col">Assist.</th></tr></thead><tbody>${ps.map((p, i) => html`<tr><td class="num">${i + 1}</td><td class="l"><span class="ent">${FN.art.avatar(26)}<span class="ent-name">${p.name}</span></span><div class="small muted">${p.nationality}</div></td><td class="l">${FN.cards.entity(p.team, { size: 20 })}</td><td class="pts num">${p.goals}</td><td class="num">${u.fmtInt(p.assists)}</td></tr>`)}</tbody></table></div><p class="small muted mt-4">Cobertura parcial: apenas jogadores com gols conferidos/compilados. <a href="#/artilharia">Abrir página de jogadores</a></p>`;
    }

    function clubsTab() {
      let list;
      if (clubs && c.category === 'national-league') list = (db.standings(c.id, sid) || []).map(r => db.club(r.club)).filter(Boolean);
      else if (clubs) { const ids = u.uniq(db.titles.filter(t => (c.includes || [c.id]).indexOf(t.comp) >= 0).map(t => t.who)); list = ids.map(db.club).filter(Boolean); }
      else { const ids = u.uniq(db.titles.filter(t => t.comp === c.id).map(t => t.who)); return html`<p class="muted mb-4">Seleções campeãs cadastradas nesta competição.</p><div class="grid grid-4">${ids.map(id => { const t = db.team(id); return html`<div class="card card-pad row">${FN.art.flag(t.country, { h: 22 })}<strong>${t.name}</strong><span class="ml-auto muted num">${db.count(id, c.id)}</span></div>`; })}</div>`; }
      if (!list.length) return noSeason();
      const label = c.category === 'national-league' ? 'Clubes da temporada ' + sid : 'Clubes campeões cadastrados';
      return html`${seasonInfo()}<div class="results-bar"><span><strong>${list.length}</strong> clubes · ${label}</span></div><div class="grid grid-auto stagger">${list.map((cl, i) => html`<div style="--i:${i % 12}">${FN.cards.clubCard(cl)}</div>`)}</div>`;
    }

    function estatisticas() {
      const rows = rowsOf();
      if (!rows) return noSeason();
      const ok = rows.filter(r => r.gf != null && r.ga != null);
      if (!ok.length) return noSeason('Esta temporada não possui colunas de gols cadastradas.');
      const colorOf = id => { const cl = db.club(id); return cl.colors[0] === '#FFFFFF' || cl.colors[0] === '#000000' ? cl.colors[1] : cl.colors[0]; };
      const item = (r, v) => ({ value: v, label: db.entityName(r.club), color: colorOf(r.club), labelHtml: html`${FN.art.crest(db.club(r.club), 20)}<span>${db.entityName(r.club)}</span>` });
      const attack = u.sortBy(ok, r => r.gf, 'desc').slice(0, 8), defense = u.sortBy(ok, r => r.ga, 'asc').slice(0, 8), wins = u.sortBy(rows.filter(r => r.w != null), r => r.w, 'desc').slice(0, 8), ppct = u.sortBy(rows, r => r.ppct, 'desc').slice(0, 8);
      const tw = u.sum(rows.filter(r => r.w != null), r => r.w), td = u.sum(rows.filter(r => r.d != null), r => r.d);
      const tl = u.sum(rows.filter(r => r.l != null), r => r.l);
      const partial = ok.length < rows.length;
      return html`${seasonInfo()}${partial ? html`<div class="notice notice-warn mb-4">${icon('alert')}<div>Gols disponíveis para ${ok.length} de ${rows.length} clubes; os rankings de ataque e defesa consideram apenas esses clubes.</div></div>` : ''}
        <div class="grid grid-2">
          <div class="card chart-card"><h3>Melhores ataques</h3><p class="chart-sub">Gols marcados na temporada ${sid}</p>${FN.charts.hbar(attack.map(r => item(r, r.gf)), { max: attack[0].gf })}</div>
          <div class="card chart-card"><h3>Melhores defesas</h3><p class="chart-sub">Menos gols sofridos</p>${FN.charts.hbar(defense.map(r => item(r, r.ga)), { max: Math.max.apply(null, defense.map(r => r.ga)) })}</div>
          <div class="card chart-card"><h3>Mais vitórias</h3><p class="chart-sub">Vitórias na temporada</p>${FN.charts.hbar(wins.map(r => item(r, r.w)), { max: wins[0].w })}</div>
          <div class="card chart-card"><h3>Melhor aproveitamento</h3><p class="chart-sub">Pontos conquistados ÷ pontos disputados</p>${FN.charts.hbar(ppct.map(r => Object.assign(item(r, r.ppct), { display: u.fmtNum(r.ppct, 1) + '%' })), { max: 100 })}</div>
        </div>
        ${tw + td + tl ? html`<div class="card chart-card mt-5"><h3>Distribuição dos resultados</h3><p class="chart-sub">Soma de vitórias, empates e derrotas de todos os clubes${partial ? ' com campanha disponível' : ''}</p>${FN.charts.donut([{ label: 'Vitórias', value: tw, color: 'var(--green)' }, { label: 'Empates', value: td, color: 'var(--yellow)' }, { label: 'Derrotas', value: tl, color: 'var(--red)' }], { title: 'Resultados', centerLabel: 'resultados' })}</div>` : ''}`;
    }

    function historico() {
      const ids = c.includes || [c.id];
      let recs = db.titles.filter(t => ids.indexOf(t.comp) >= 0).sort((a, b) => b.year - a.year || (a.comp < b.comp ? -1 : 1));
      if (!recs.length) return FN.ui.empty({ icon: 'trophy', title: 'Ainda não existem campeões cadastrados para esta competição.' });
      const rank = db.ranking({ groups: [c.group], entity: clubs ? 'club' : 'team' }).slice(0, 10);
      const g = D.rankGroups[c.group];
      const lists = D.championLists.filter(l => ids.indexOf(l.comp) >= 0 || (c.id === 'world-cup' && l.comp === 'world-cup'));
      return html`<div class="notice notice-info mb-4">${icon('info')}<div><strong>Critério de contagem:</strong> ${g ? g.criteria : ''}</div></div>
        <div class="split"><div>
          <div class="field" style="max-width:340px;margin-bottom:var(--s-3)"><label for="hist-q">Filtrar por ${clubs ? 'clube' : 'seleção'}</label><input id="hist-q" class="input" type="search" placeholder="Digite o nome…" autocomplete="off"></div>
          <div class="table-wrap" style="max-height:640px"><table class="table" id="hist-table"><caption class="sr-only">Histórico de campeões de ${c.short}</caption><thead><tr><th scope="col" class="l">Temporada</th>${ids.length > 1 ? html`<th scope="col" class="l">Competição</th>` : ''}<th scope="col" class="l">Campeão</th><th scope="col" class="l">Observação</th></tr></thead>
          <tbody>${recs.map(t => html`<tr data-n="${u.norm(db.entityName(t.who))}"><td class="l num">${t.season}</td>${ids.length > 1 ? html`<td class="l">${db.comp(t.comp).short}</td>` : ''}<td class="l">${FN.cards.entity(t.who, { size: 22 })}</td><td class="l small muted" style="white-space:normal;min-width:180px">${t.note || ''}</td></tr>`)}</tbody></table></div>
          <p class="small muted mt-4">${recs.length} registros · ${FN.cards.sourceLine(lists[0] ? lists[0].dataKind : 'static', null, c.sources)}</p>
        </div>
        <div class="card chart-card"><h3>Maiores campeões</h3><p class="chart-sub">Ranking calculado a partir dos registros acima</p>${FN.charts.hbar(rank.map(r => { const e = db.entity(r.id); return { value: r.total, label: e.name, color: e.colors ? (e.colors[0] === '#FFFFFF' || e.colors[0] === '#000000' ? e.colors[1] : e.colors[0]) : 'var(--yellow)', labelHtml: html`${FN.cards.entity(r.id, { size: 20, link: false })}` }; }), { max: rank[0].total })}</div></div>`;
    }

    function noticias() {
      const n = D.news.filter(x => x.comps.indexOf(c.id) >= 0).sort((a, b) => (a.date < b.date ? 1 : -1));
      if (!n.length) return FN.ui.empty({ icon: 'list', title: 'Ainda não existem notícias relacionadas a esta competição.', actions: raw('<a class="btn btn-primary" href="#/noticias">Ver todas as notícias</a>') });
      return html`<div class="grid grid-3">${n.map(x => FN.cards.newsCard(x))}</div>`;
    }

    /* ---- Eventos ---- */
    FN.ui.bindTabs(tabsRoot, id => { tab = id; FN.ui.setActiveTab(tabsRoot, id); setQuery(); draw(); });
    ctx.root.addEventListener('click', ev => { const b = ev.target.closest('[data-go-tab]'); if (b) { tab = b.dataset.goTab; FN.ui.setActiveTab(tabsRoot, tab); setQuery(); draw(); window.scrollTo({ top: tabsRoot.offsetTop - 120 }); } });
    const sel = ctx.root.querySelector('#comp-season');
    if (sel) sel.addEventListener('change', () => { sid = sel.value; setQuery(); draw(); });
    panel.addEventListener('input', ev => {
      if (ev.target.id !== 'hist-q') return;
      const q = u.norm(ev.target.value);
      panel.querySelectorAll('#hist-table tbody tr').forEach(tr => { tr.hidden = q && tr.dataset.n.indexOf(q) < 0; });
    });
    draw();
  }

  return { render };
})();
