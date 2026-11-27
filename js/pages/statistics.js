/* Estatísticas e gráficos dinâmicos. Namespace: FN.pages.statistics */
window.FN = window.FN || {};
FN.pages = FN.pages || {};

FN.pages.statistics = (function () {
  const u = FN.u, html = u.html, raw = u.raw, db = FN.db, D = FN.data, icon = (n, o) => FN.art.icon(n, o);

  const TOPICS = [
    { id: 'artilheiros', label: 'Artilheiros e assistentes', kind: 'season' }, { id: 'ataques', label: 'Ataques e defesas', kind: 'season' },
    { id: 'vitorias', label: 'Vitórias e aproveitamento', kind: 'season' }, { id: 'desempenho', label: 'Desempenho por temporada', kind: 'season' },
    { id: 'paises', label: 'Campeões por país', kind: 'history' }, { id: 'decadas', label: 'Títulos por década', kind: 'history' }, { id: 'evolucao', label: 'Evolução histórica', kind: 'history' }
  ];
  const SCOPES = [
    { id: 'nacionais', label: 'Campeonatos nacionais (todas as ligas)', opts: { category: ['national-league'] } },
    { id: 'internacionais', label: 'Competições internacionais de clubes', opts: { category: ['continental', 'world'] } }
  ].concat(['brasileirao', 'premier-league', 'laliga', 'bundesliga', 'serie-a', 'ligue-1', 'champions-league', 'libertadores', 'mundial-clubes'].map(g => ({ id: g, label: D.rankGroups[g].label, opts: { groups: [g] } })));

  const colorOf = id => { const c = db.club(id); if (!c) return 'var(--green)'; return c.colors[0] === '#FFFFFF' || c.colors[0] === '#000000' ? c.colors[1] : c.colors[0]; };

  function render(ctx) {
    ctx.title('Estatísticas');
    const q = ctx.query;
    const leagues = db.featuredLeagues();
    const f = { topic: TOPICS.some(t => t.id === q.grafico) ? q.grafico : 'artilheiros', comp: q.campeonato || 'brasileirao', season: q.temporada || '', scope: q.recorte || 'nacionais', from: q.de || '', to: q.ate || '', club: q.clube || '' };
    if (!f.season || !db.season(f.comp, f.season)) f.season = db.defaultSeason(f.comp);

    ctx.root.innerHTML = html`<div class="container page">
      <div class="page-head"><div><nav class="breadcrumb" aria-label="Você está em"><a href="#/inicio">Início</a><span aria-hidden="true">/</span><span>Estatísticas</span></nav><h1>Estatísticas e gráficos</h1><p>Todos os gráficos são desenhados em HTML, CSS e SVG a partir dos dados cadastrados e se atualizam quando você muda os filtros. Passe o mouse (ou use o teclado) para ver os valores.</p></div></div>
      ${FN.ui.tabs(TOPICS, f.topic, 'Tipos de gráfico')}
      <form class="filters" id="sf" aria-label="Filtros do gráfico"></form>
      <div id="s-out" role="tabpanel" class="tab-panel" aria-live="polite"></div>
    </div>`.s;

    const form = ctx.root.querySelector('#sf'), out = ctx.root.querySelector('#s-out');
    form.addEventListener('submit', e => e.preventDefault());

    function drawFilters() {
      const t = TOPICS.find(x => x.id === f.topic);
      form.innerHTML = t.kind === 'season'
        ? html`<div class="field"><label for="sf-comp">Campeonato</label><select id="sf-comp" class="select" name="comp">${leagues.map(c => html`<option value="${c.id}" ${f.comp === c.id ? 'selected' : ''}>${c.short}</option>`)}</select></div>
               <div class="field"><label for="sf-season">Temporada</label><select id="sf-season" class="select" name="season">${db.seasonsOf(f.comp).map(s => html`<option value="${s.id}" ${f.season === s.id ? 'selected' : ''}>${s.label}${s.coverage !== 'completa' ? ' (parcial)' : ''}</option>`)}</select></div>
               ${f.topic === 'desempenho' ? html`<div class="field"><label for="sf-club">Clube</label><select id="sf-club" class="select" name="club">${db.leagueClubs(f.comp).sort((a, b) => a.name.localeCompare(b.name, 'pt-BR')).map(c => html`<option value="${c.id}" ${f.club === c.id ? 'selected' : ''}>${c.name}</option>`)}</select></div>` : ''}`.s
        : html`<div class="field wide"><label for="sf-scope">Recorte</label><select id="sf-scope" class="select" name="scope">${SCOPES.map(s => html`<option value="${s.id}" ${f.scope === s.id ? 'selected' : ''}>${s.label}</option>`)}</select></div>
               <div class="field"><label for="sf-from">Ano inicial</label><input id="sf-from" class="input" type="number" name="from" min="1850" max="2026" value="${f.from}" placeholder="1888"></div>
               <div class="field"><label for="sf-to">Ano final</label><input id="sf-to" class="input" type="number" name="to" min="1850" max="2026" value="${f.to}" placeholder="2026"></div>
               <div class="field"><button type="button" class="btn btn-ghost" data-s="clear">Limpar período</button></div>`.s;
    }

    const scopeOpts = () => Object.assign({ entity: 'club', from: f.from ? +f.from : undefined, to: f.to ? +f.to : undefined }, SCOPES.find(s => s.id === f.scope).opts);
    const scopeNote = () => { const s = SCOPES.find(x => x.id === f.scope); const g = s.opts.groups ? D.rankGroups[s.opts.groups[0]] : null; return html`<p class="small muted mt-4"><strong>Recorte:</strong> ${s.label}${f.from || f.to ? ' · período ' + (f.from || 'início') + '–' + (f.to || 'hoje') : ''}. ${g ? g.criteria : f.scope === 'nacionais' ? 'Soma o campeonato nacional das seis ligas (Brasileirão com critério CBF).' : 'Soma Libertadores, Champions League, Europa League, Sul-Americana e Mundial de Clubes.'}</p>`; };

    function seasonHeader(extra) {
      const s = db.season(f.comp, f.season); const c = db.comp(f.comp);
      return html`<div class="row-wrap small muted mb-4"><strong>${c.short} · ${f.season}</strong> ${s ? FN.ui.kind(s.dataKind, s.verifiedAt) : ''}${s && s.coverage !== 'completa' ? html`<span class="tag tag-demo">Cobertura parcial</span>` : ''}${extra || ''}</div>`;
    }
    const noData = (t) => FN.ui.empty({ icon: 'chart', title: t || 'Ainda não existem estatísticas disponíveis para esta temporada.', text: 'A base atual não possui dados suficientes para este gráfico. Escolha outra temporada ou campeonato.', actions: raw('<a class="btn btn-primary" href="#/campeonatos">Explorar campeonatos</a>') });
    const ent = (r, v, extra) => Object.assign({ value: v, label: db.entityName(r.club), color: colorOf(r.club), labelHtml: html`${FN.art.crest(db.club(r.club), 20)}<span>${db.entityName(r.club)}</span>` }, extra || {});

    const views = {
      artilheiros() {
        const ps = D.players.filter(p => p.comp === f.comp && p.season === f.season).sort((a, b) => b.goals - a.goals);
        if (!ps.length) return noData('Ainda não existem dados de artilharia para esta temporada.');
        const as = ps.filter(p => p.assists != null).sort((a, b) => b.assists - a.assists);
        return html`${seasonHeader()}<div class="grid grid-2"><div class="card chart-card"><h3>Maiores artilheiros</h3><p class="chart-sub">Gols (apenas jogadores cadastrados)</p>${FN.charts.hbar(ps.map(p => ({ value: p.goals, label: p.name, color: colorOf(p.team), labelHtml: html`${FN.art.avatar(20)}<span>${p.name}<small class="muted" style="display:block;font-size:11px;line-height:1.1">${db.entityName(p.team)}</small></span>` })), { max: ps[0].goals })}</div>
          <div class="card chart-card"><h3>Maiores assistentes</h3><p class="chart-sub">Assistências conhecidas</p>${as.length ? FN.charts.hbar(as.map(p => ({ value: p.assists, label: p.name, color: 'var(--blue)', labelHtml: html`${FN.art.avatar(20)}<span>${p.name}</span>` })), { max: as[0].assists }) : html`<p class="muted">Assistências não estão disponíveis na base atual para esta temporada.</p>`}</div></div><p class="small muted mt-4">Cobertura parcial: somente artilheiros conferidos. <a href="#/artilharia?campeonato=${f.comp}&temporada=${f.season}">Abrir página de jogadores</a></p>`;
      },
      ataques() {
        const rows = db.standings(f.comp, f.season) || []; const ok = rows.filter(r => r.gf != null && r.ga != null);
        if (!ok.length) return noData();
        const a = u.sortBy(ok, r => r.gf, 'desc').slice(0, 10), d = u.sortBy(ok, r => r.ga, 'asc').slice(0, 10), gc = u.sortBy(ok, r => r.gf, 'desc').slice(0, 12);
        return html`${seasonHeader(ok.length < rows.length ? html`<span>Gols disponíveis para ${ok.length} de ${rows.length} clubes.</span>` : '')}
          <div class="grid grid-2"><div class="card chart-card"><h3>Melhores ataques</h3><p class="chart-sub">Gols marcados</p>${FN.charts.hbar(a.map(r => ent(r, r.gf)), { max: a[0].gf })}</div>
          <div class="card chart-card"><h3>Melhores defesas</h3><p class="chart-sub">Gols sofridos (menos é melhor)</p>${FN.charts.hbar(d.map(r => ent(r, r.ga)), { max: Math.max.apply(null, d.map(r => r.ga)) })}</div></div>
          <div class="card chart-card mt-5"><h3>Clubes com mais gols</h3><p class="chart-sub">Gráfico de barras verticais — gols marcados</p>${FN.charts.vbar(gc.map(r => ({ label: db.club(r.club).short, value: r.gf, tt: db.entityName(r.club) + ': ' + r.gf + ' gols' })))}</div>`;
      },
      vitorias() {
        const rows = db.standings(f.comp, f.season) || [];
        if (!rows.length) return noData();
        const w = u.sortBy(rows.filter(r => r.w != null), r => r.w, 'desc').slice(0, 10), p = u.sortBy(rows.filter(r => r.ppct != null), r => r.ppct, 'desc').slice(0, 10);
        return html`${seasonHeader()}<div class="grid grid-2"><div class="card chart-card"><h3>Clubes com mais vitórias</h3>${FN.charts.hbar(w.map(r => ent(r, r.w)), { max: w[0].w })}</div>
          <div class="card chart-card"><h3>Melhor aproveitamento</h3><p class="chart-sub">Pontos ganhos ÷ pontos disputados</p>${FN.charts.hbar(p.map(r => ent(r, r.ppct, { display: u.fmtNum(r.ppct, 1) + '%' })), { max: 100 })}<div class="mt-4">${p.slice(0, 3).map(r => html`<div class="small" style="margin-top:8px"><strong>${db.entityName(r.club)}</strong> — ${u.fmtNum(r.ppct, 1)}%${FN.charts.progress(r.ppct, colorOf(r.club), 'Aproveitamento de ' + db.entityName(r.club))}</div>`)}</div></div></div>`;
      },
      desempenho() {
        const seasons = db.seasonsOf(f.comp); if (!f.club) f.club = (db.standings(f.comp, f.season) || [])[0] ? db.standings(f.comp, f.season)[0].club : '';
        const rows = seasons.map(s => ({ s, r: db.clubSeasonRow(f.club, f.comp, s.id) })).filter(x => x.r).sort((a, b) => (a.s.id < b.s.id ? -1 : 1));
        if (!rows.length) return noData('Este clube não possui temporadas documentadas neste campeonato.');
        const cl = db.club(f.club);
        const gpg = seasons.map(s => { const st = db.standings(f.comp, s.id) || []; const ok = st.length && st.every(r => r.gf != null); return ok ? { s, v: u.sum(st, r => r.gf) / (u.sum(st, r => r.p) / 2) } : null; }).filter(Boolean);
        return html`<div class="grid grid-2"><div class="card chart-card"><h3>${cl.name}: pontos por temporada</h3><p class="chart-sub">${db.comp(f.comp).short} — pontos e posição final</p>${FN.charts.vbar(rows.map(x => ({ label: x.s.label + ' · ' + x.r.pos + 'º', value: x.r.pts, tt: x.s.label + ': ' + x.r.pos + 'º, ' + x.r.pts + ' pts' })))}</div>
          <div class="card chart-card"><h3>Aproveitamento por temporada</h3><p class="chart-sub">Indicadores de progresso</p><div class="stack">${rows.map(x => html`<div><div class="between row small"><span>${x.s.label} (${x.r.pos}º)</span><strong class="num">${u.fmtNum(x.r.ppct, 1)}%</strong></div>${FN.charts.progress(x.r.ppct, colorOf(f.club), 'Aproveitamento ' + x.s.label)}</div>`)}</div></div></div>
          ${gpg.length ? html`<div class="card chart-card mt-5"><h3>Gols por jogo na liga</h3><p class="chart-sub">Média da competição, nas temporadas com gols cadastrados</p>${FN.charts.hbar(gpg.map(x => ({ label: x.s.label, value: x.v, display: u.fmtNum(x.v, 2), color: 'var(--blue)' })), { max: Math.max.apply(null, gpg.map(x => x.v)) * 1.1 })}</div>` : ''}
          <p class="small muted mt-4">Apenas as temporadas documentadas na base são exibidas (veja a nota de cobertura de cada temporada).</p>`;
      },
      paises() {
        const list = db.championsByCountry(scopeOpts());
        if (!list.length) return html`${FN.ui.empty({ icon: 'trophy', title: 'Ainda não existem títulos cadastrados para este recorte.', actions: raw('<button type="button" class="btn btn-primary" data-s="clear">Limpar período</button>') })}`;
        const items = list.map((x, i) => ({ label: db.country(x.country).name, value: x.total, color: FN.charts.PALETTE[i % 10] }));
        return html`<div class="grid grid-2"><div class="card chart-card"><h3>Campeões por país</h3><p class="chart-sub">Total de títulos dos clubes de cada país no recorte</p>${FN.charts.hbar(list.map((x, i) => ({ value: x.total, label: db.country(x.country).name, labelHtml: html`${FN.art.flag(x.country, { h: 14 })}<span>${db.country(x.country).name}</span>`, color: FN.charts.PALETTE[i % 10] })), { max: list[0].total })}</div>
          <div class="card chart-card"><h3>Participação por país</h3><p class="chart-sub">Gráfico circular</p>${FN.charts.donut(items.slice(0, 8), { title: 'Títulos por país', centerLabel: 'títulos' })}</div></div>${scopeNote()}`;
      },
      decadas() {
        const o = scopeOpts();
        const dd = {};
        db.titles.forEach(t => {
          if (t.entity !== 'club') return; const c = db.comp(t.comp);
          if (o.groups && o.groups.indexOf(c.group) < 0) return;
          if (o.category && o.category.indexOf(c.category) < 0) return;
          if ((f.from && t.year < +f.from) || (f.to && t.year > +f.to)) return;
          const k = Math.floor(t.year / 10) * 10; dd[k] = (dd[k] || 0) + 1;
        });
        const useRows = Object.keys(dd).map(k => ({ decade: +k, total: dd[k] })).sort((a, b) => a.decade - b.decade);
        if (!useRows.length) return FN.ui.empty({ icon: 'trophy', title: 'Ainda não existem títulos cadastrados para este recorte.', actions: raw('<button type="button" class="btn btn-primary" data-s="clear">Limpar período</button>') });
        const topEach = useRows.map(d => { const r = db.ranking(Object.assign(scopeOpts(), { from: Math.max(d.decade, f.from ? +f.from : 0), to: Math.min(d.decade + 9, f.to ? +f.to : 9999) }))[0]; return r ? db.entityName(r.id) + ' (' + r.total + ')' : '—'; });
        return html`<div class="card chart-card"><h3>Títulos por década</h3><p class="chart-sub">Quantidade de conquistas cadastradas em cada década</p>${FN.charts.vbar(useRows.map((d, i) => ({ label: d.decade + 's', value: d.total, tt: d.decade + 's: ' + d.total + ' títulos · mais títulos: ' + topEach[i] })))}</div>${scopeNote()}`;
      },
      evolucao() {
        const o = scopeOpts(); const rank = db.ranking(Object.assign({}, o, { from: undefined, to: undefined })).slice(0, 5);
        if (!rank.length) return FN.ui.empty({ icon: 'trophy', title: 'Ainda não existem títulos cadastrados para este recorte.' });
        const years = []; db.titles.forEach(t => { const c = db.comp(t.comp); if ((!o.groups || o.groups.indexOf(c.group) >= 0) && (!o.category || o.category.indexOf(c.category) >= 0) && t.entity === 'club') years.push(t.year); });
        const from = f.from ? +f.from : Math.min.apply(null, years), to = f.to ? +f.to : Math.max.apply(null, years);
        const series = rank.map((r, i) => {
          let n = 0; const byYear = {}; db.titlesOf(r.id).forEach(t => { const c = db.comp(t.comp); if ((!o.groups || o.groups.indexOf(c.group) >= 0) && (!o.category || o.category.indexOf(c.category) >= 0)) byYear[t.year] = (byYear[t.year] || 0) + 1; });
          const pts = []; for (let y = from; y <= to; y++) { n += byYear[y] || 0; pts.push({ x: y, y: n }); }
          return { name: db.entityName(r.id), color: FN.charts.PALETTE[i], points: pts };
        });
        return html`<div class="card chart-card"><h3>Evolução histórica de conquistas</h3><p class="chart-sub">Títulos acumulados dos cinco maiores campeões do recorte (${from}–${to})</p>${FN.charts.line(series, { xTicks: 7 })}</div>${scopeNote()}`;
      }
    };

    function draw() {
      FN.ui.setActiveTab(ctx.root, f.topic);
      drawFilters();
      out.classList.remove('tab-panel'); void out.offsetWidth; out.classList.add('tab-panel');
      out.setAttribute('aria-labelledby', 'tab-' + f.topic);
      out.innerHTML = '<h2 class="sr-only">' + TOPICS.find(x => x.id === f.topic).label + '</h2>' + views[f.topic]().s;
      FN.ui.observe(out);
    }
    function setQ() { ctx.setQuery({ grafico: f.topic === 'artilheiros' ? '' : f.topic, campeonato: f.comp, temporada: f.season, recorte: f.scope, de: f.from, ate: f.to, clube: f.club }); }
    FN.ui.bindTabs(ctx.root, id => { f.topic = id; setQ(); draw(); });
    form.addEventListener('change', () => {
      const t = TOPICS.find(x => x.id === f.topic);
      if (t.kind === 'season') { const nc = form.comp.value; if (nc !== f.comp) { f.comp = nc; f.season = db.defaultSeason(nc); f.club = ''; } else f.season = form.season.value; if (form.club) f.club = form.club.value; }
      else { f.scope = form.scope.value; f.from = form.from.value; f.to = form.to.value; }
      setQ(); draw();
    });
    form.addEventListener('input', u.debounce(ev => { if (ev.target.name === 'from' || ev.target.name === 'to') { f.from = form.from.value; f.to = form.to.value; setQ(); const pos = ev.target.name; draw(); const el = form[pos]; if (el) { el.focus(); } } }, 400));
    ctx.root.addEventListener('click', ev => { if (ev.target.closest('[data-s="clear"]')) { f.from = ''; f.to = ''; setQ(); draw(); } });
    draw();
  }
  return { render };
})();
