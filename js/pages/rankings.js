/* Ranking de títulos (calculado a partir dos registros de conquistas). Namespace: FN.pages.rankings */
window.FN = window.FN || {};
FN.pages = FN.pages || {};

FN.pages.rankings = (function () {
  const u = FN.u, html = u.html, raw = u.raw, db = FN.db, D = FN.data, icon = (n, o) => FN.art.icon(n, o);
  const PAGE = 25;

  const CATS = [
    { id: 'all', label: 'Total de títulos contabilizados na base' }, { id: 'national-league', label: 'Campeonatos nacionais', cats: ['national-league'] },
    { id: 'national-cup', label: 'Copas nacionais', cats: ['national-cup'] }, { id: 'international', label: 'Competições internacionais (continentais + mundiais)', cats: ['continental', 'world'] },
    { id: 'continental', label: 'Competições continentais', cats: ['continental'] }, { id: 'world', label: 'Mundiais', cats: ['world'] }, { id: 'state', label: 'Competições estaduais', cats: ['state'] }
  ];
  const PERIODS = [['', 'Todo o período'], ['2000-', 'Século XXI (2000 em diante)'], ['1990-', 'Desde 1990'], ['1970-', 'Desde 1970'], ['1950-1999', 'Segunda metade do século XX'], ['2010-2019', 'Década de 2010'], ['2000-2009', 'Década de 2000'], ['1990-1999', 'Década de 1990'], ['1980-1989', 'Década de 1980']];
  const EXAMPLES = [
    { label: 'Maiores campeões do Brasileirão', set: { entity: 'club', group: 'brasileirao' } }, { label: 'Premier League / 1ª divisão inglesa', set: { entity: 'club', group: 'premier-league' } },
    { label: 'LaLiga', set: { entity: 'club', group: 'laliga' } }, { label: 'Bundesliga', set: { entity: 'club', group: 'bundesliga' } }, { label: 'Serie A', set: { entity: 'club', group: 'serie-a' } }, { label: 'Ligue 1', set: { entity: 'club', group: 'ligue-1' } },
    { label: 'Libertadores', set: { entity: 'club', group: 'libertadores' } }, { label: 'Champions League', set: { entity: 'club', group: 'champions-league' } },
    { label: 'Brasileiros com mais títulos internacionais', set: { entity: 'club', cat: 'international', country: 'br' } }, { label: 'Espanhóis com mais títulos nacionais', set: { entity: 'club', cat: 'national-league', country: 'es' } },
    { label: 'Mais títulos desde 2000', set: { entity: 'club', per: '2000-' } }, { label: 'Seleções: Copa do Mundo', set: { entity: 'team', group: 'world-cup' } }
  ];

  function render(ctx) {
    ctx.title('Ranking de títulos');
    const q = ctx.query;
    const f = { entity: q.tipo === 'selecoes' ? 'team' : 'club', cat: q.categoria || 'all', group: q.competicao || '', country: q.pais || '', cont: q.continente || '', club: q.clube || '', per: q.periodo || '', from: q.de || '', to: q.ate || '' };
    let page = 1;

    const groupsFor = e => Object.keys(D.rankGroups).filter(g => D.competitions.some(c => c.group === g && c.entity === e));
    const countries = () => u.uniq(D.clubs.filter(c => db.titles.some(t => t.who === c.id)).map(c => c.country)).map(db.country).filter(Boolean).sort((a, b) => a.name.localeCompare(b.name, 'pt-BR'));

    ctx.root.innerHTML = html`<div class="container page">
      <div class="page-head"><div><nav class="breadcrumb" aria-label="Você está em"><a href="#/inicio">Início</a><span aria-hidden="true">/</span><span>Ranking de títulos</span></nav><h1>Ranking de títulos</h1><p>Rankings calculados a partir de cada conquista cadastrada, com critério explicado e sem contar a mesma conquista duas vezes. O recorte e o detalhamento ficam sempre visíveis.</p></div></div>
      <div class="chips" style="margin-bottom:var(--s-4)" role="group" aria-label="Exemplos de pesquisa">${EXAMPLES.map((e, i) => html`<button type="button" class="chip" data-r="example" data-i="${i}">${e.label}</button>`)}</div>
      <form class="filters" id="rf" aria-label="Filtros do ranking">
        <div class="field"><span class="label">Ranking de</span><div class="chips" role="group" aria-label="Tipo de entidade"><button type="button" class="chip" data-r="entity" data-v="club" aria-pressed="${String(f.entity === 'club')}">Clubes</button><button type="button" class="chip" data-r="entity" data-v="team" aria-pressed="${String(f.entity === 'team')}">Seleções</button></div></div>
        <div class="field"><label for="rf-cat">Categoria</label><select id="rf-cat" class="select" name="cat">${CATS.map(c => html`<option value="${c.id}" ${f.cat === c.id ? 'selected' : ''}>${c.label}</option>`)}</select></div>
        <div class="field"><label for="rf-group">Campeonato / competição</label><select id="rf-group" class="select" name="group"></select></div>
        <div class="field"><label for="rf-country">País</label><select id="rf-country" class="select" name="country"><option value="">Todos</option>${countries().map(c => html`<option value="${c.id}" ${f.country === c.id ? 'selected' : ''}>${c.name}</option>`)}</select></div>
        <div class="field"><label for="rf-cont">Continente</label><select id="rf-cont" class="select" name="cont"><option value="">Todos</option>${['América do Sul', 'Europa'].map(c => html`<option ${f.cont === c ? 'selected' : ''}>${c}</option>`)}</select></div>
        <div class="field"><label for="rf-club">Clube / seleção</label><input id="rf-club" class="input" type="search" name="club" value="${f.club}" placeholder="Nome…" autocomplete="off"></div>
        <div class="field"><label for="rf-per">Período</label><select id="rf-per" class="select" name="per">${PERIODS.map(p => html`<option value="${p[0]}" ${f.per === p[0] ? 'selected' : ''}>${p[1]}</option>`)}</select></div>
        <div class="field"><label for="rf-from">Ano inicial</label><input id="rf-from" class="input" type="number" name="from" min="1850" max="2026" value="${f.from}" placeholder="Ex.: 1990"></div>
        <div class="field"><label for="rf-to">Ano final</label><input id="rf-to" class="input" type="number" name="to" min="1850" max="2026" value="${f.to}" placeholder="Ex.: 2025"></div>
        <div class="field"><button type="button" class="btn btn-ghost" data-r="clear">${icon('refresh', { size: 14 })} Limpar filtros</button></div>
      </form>
      <div id="r-method"></div><div id="r-out"></div>
    </div>`.s;

    const form = ctx.root.querySelector('#rf'), out = ctx.root.querySelector('#r-out'), method = ctx.root.querySelector('#r-method');
    form.addEventListener('submit', e => e.preventDefault());

    function groupOptions() {
      const g = groupsFor(f.entity);
      if (f.group && g.indexOf(f.group) < 0) f.group = '';
      form.group.innerHTML = '<option value="">Todas as competições</option>' + g.map(id => '<option value="' + id + '"' + (f.group === id ? ' selected' : '') + '>' + u.esc(D.rankGroups[id].label) + '</option>').join('');
      form.cat.disabled = f.entity === 'team'; form.country.disabled = false;
    }
    function opts() {
      let from = f.from ? +f.from : undefined, to = f.to ? +f.to : undefined;
      if (f.per) { const [a, b] = f.per.split('-'); from = from || (a ? +a : undefined); to = to || (b ? +b : undefined); }
      const cat = CATS.find(c => c.id === f.cat);
      return { entity: f.entity, category: f.entity === 'team' ? 'all' : (cat && cat.cats ? cat.cats : 'all'), group: f.group || undefined, country: f.country || undefined, continent: f.cont || undefined, query: f.club || undefined, from, to };
    }
    function describe(o, rows) {
      const comps = {}; rows.forEach(r => Object.keys(r.breakdown).forEach(c => { comps[c] = (comps[c] || 0) + r.breakdown[c]; }));
      const groupsUsed = u.uniq(Object.keys(comps).map(c => db.groupOf(c)));
      const cat = CATS.find(c => c.id === f.cat);
      return html`<div class="card card-pad mb-5"><div class="card-title">Como este ranking foi calculado</div>
        <p><strong>Recorte:</strong> ${f.entity === 'team' ? 'seleções' : 'clubes'} · ${cat && f.entity === 'club' ? cat.label : 'Copa do Mundo, Copa América e Eurocopa'}${f.group ? ' · ' + D.rankGroups[f.group].label : ''}${f.country ? ' · país: ' + db.country(f.country).name : ''}${f.cont ? ' · continente: ' + f.cont : ''}${o.from || o.to ? ' · período: ' + (o.from || 'início') + '–' + (o.to || 'hoje') : ''}${f.club ? ' · nome contém “' + f.club + '”' : ''}.</p>
        <p class="small muted mt-4">Cada conquista é um registro único (competição + ano + campeão) e é contada uma só vez. Competições contabilizadas neste recorte: ${Object.keys(comps).length ? Object.keys(comps).sort((a, b) => comps[b] - comps[a]).map(c => db.comp(c).short + ' (' + comps[c] + ')').join(', ') : 'nenhuma'}.</p>
        ${groupsUsed.length ? html`<details class="mt-4"><summary class="link-btn" style="cursor:pointer">Critérios de contagem das competições incluídas</summary><ul class="sources-list mt-4">${groupsUsed.map(g => html`<li><strong>${D.rankGroups[g].label}:</strong> ${D.rankGroups[g].criteria}</li>`)}</ul></details>` : ''}
        <p class="small muted mt-4"><strong>Limites da base:</strong> títulos estaduais/regionais e copas nacionais europeias (FA Cup, Copa del Rey, DFB-Pokal, Coppa Italia, Coupe de France) e supercopas ainda não estão cadastrados; por isso “total” significa total <em>contabilizado na base</em>. ${FN.ui.kind('static')}</p></div>`;
    }
    function podium(rows) {
      const top = rows.slice(0, 3); if (top.length < 1) return '';
      const order = top.length === 3 ? [top[1], top[0], top[2]] : top; const place = top.length === 3 ? [2, 1, 3] : top.map((x, i) => i + 1);
      return html`<div class="podium rank-podium" role="list" aria-label="Pódio">${order.map((r, i) => { const e = db.entity(r.id); return html`<div class="pod pod-${place[i]}" role="listitem"><div class="pod-card">${e.colors ? FN.art.crest(e, place[i] === 1 ? 72 : 56) : FN.art.flag(e.country, { h: place[i] === 1 ? 40 : 32 })}<strong class="pod-name">${e.name}</strong><span class="small muted">${FN.art.flag(e.country, { h: 11 })} ${db.country(e.country).name}</span><span class="pod-goals num">${r.total}<small> ${u.plural(r.total, 'título', 'títulos')}</small></span></div><div class="pod-step"><span>${r.pos}º</span></div></div>`; })}</div>`;
    }
    function row(r, max) {
      const e = db.entity(r.id); const cat = db.breakdownByCategory(r);
      const comps = Object.keys(r.breakdown).sort((a, b) => r.breakdown[b] - r.breakdown[a]);
      return html`<li class="rank-row"><div class="rr-main"><span class="rr-pos num">${r.pos}º</span><span class="rr-ent">${e.colors ? FN.art.crest(e, 32) : FN.art.flag(e.country, { h: 22 })}<span class="min0"><a href="${e.colors ? '#/clube/' + e.id : '#/copa-do-mundo?selecao=' + e.id}"><strong>${e.name}</strong></a><span class="small muted" style="display:block">${FN.art.flag(e.country, { h: 10 })} ${db.country(e.country).name}</span></span></span>
        <span class="rr-bar reveal-bars" aria-hidden="true"><span class="hb-track"><span class="hb-fill" style="--w:${(r.total / max * 100).toFixed(1)}%;--bc:${e.colors ? (e.colors[0] === '#FFFFFF' || e.colors[0] === '#000000' ? e.colors[1] : e.colors[0]) : 'var(--yellow)'}"></span></span></span>
        <span class="rr-total num">${r.total}</span></div>
        <details class="rr-detail"><summary>Detalhamento das ${r.total} ${u.plural(r.total, 'conquista', 'conquistas')}</summary><div class="rr-detail-body">${comps.map(c => { const recs = db.titlesOf(r.id).filter(t => t.comp === c).filter(t => (!opts().from || t.year >= opts().from) && (!opts().to || t.year <= opts().to)); return html`<div><strong>${db.comp(c).name}</strong> <span class="tag tag-green">${db.CAT_LABEL[db.categoryOf(c)] || ''}</span> <span class="titles-count">${r.breakdown[c]}</span>${FN.cards.yearChips(recs)}</div>`; })}${f.entity === 'club' ? html`<div class="small muted">Por categoria: ${Object.keys(cat).map(k => cat[k] + ' ' + db.CAT_LABEL_PL[k]).join(' · ')}</div>` : ''}</div></details></li>`;
    }
    function draw() {
      const o = opts();
      let rows = f.cat === 'state' && f.entity === 'club' ? [] : db.ranking(o);
      method.innerHTML = describe(o, rows).s;
      if (f.cat === 'state' && f.entity === 'club') { out.innerHTML = FN.ui.empty({ icon: 'info', title: 'Esta informação não está disponível na base atual.', text: 'Os campeonatos estaduais e regionais (Paulista, Carioca, Mineiro, Gaúcho etc.) ainda não foram cadastrados. Consulte o README para ver como adicioná-los.', actions: raw('<button type="button" class="btn btn-primary" data-r="clear">Limpar filtros</button>') }).s; return; }
      if (!rows.length) { out.innerHTML = FN.ui.empty({ icon: 'search', title: 'Nenhum clube encontrado com os filtros selecionados.', text: 'Não há conquistas cadastradas para esse recorte. Amplie o período ou remova algum filtro.', actions: raw('<button type="button" class="btn btn-primary" data-r="clear">Limpar filtros</button>') }).s; return; }
      const sl = FN.filters.slice(rows, page, PAGE);
      out.innerHTML = html`<div class="results-bar"><span><strong>${rows.length}</strong> ${u.plural(rows.length, f.entity === 'team' ? 'seleção' : 'clube', f.entity === 'team' ? 'seleções' : 'clubes')} com títulos · ${u.sum(rows, r => r.total)} conquistas contabilizadas</span></div>
        ${podium(rows)}<ol class="rank-list" style="margin-top:var(--s-5)">${sl.items.map(r => row(r, rows[0].total))}</ol>
        ${sl.hasMore ? html`<div class="load-more"><button type="button" class="btn" data-r="more">Carregar mais (${sl.total - sl.shown})</button></div>` : ''}`.s;
      FN.ui.observe(out);
    }
    function sync() {
      Object.assign(f, { cat: form.cat.value, group: form.group.value, country: form.country.value, cont: form.cont.value, club: form.club.value, per: form.per.value, from: form.from.value, to: form.to.value });
      ctx.setQuery({ tipo: f.entity === 'team' ? 'selecoes' : '', categoria: f.cat === 'all' ? '' : f.cat, competicao: f.group, pais: f.country, continente: f.cont, clube: f.club, periodo: f.per, de: f.from, ate: f.to });
      page = 1; draw();
    }
    form.addEventListener('input', u.debounce(ev => { if (['club', 'from', 'to'].indexOf(ev.target.name) >= 0) sync(); }, 200));
    form.addEventListener('change', sync);
    function setEntity(e) { f.entity = e; ctx.root.querySelectorAll('[data-r="entity"]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.v === e))); groupOptions(); }
    ctx.root.addEventListener('click', ev => {
      const b = ev.target.closest('[data-r]'); if (!b) return;
      const a = b.dataset.r;
      if (a === 'entity') { setEntity(b.dataset.v); sync(); }
      else if (a === 'clear') { Object.assign(f, { cat: 'all', group: '', country: '', cont: '', club: '', per: '', from: '', to: '' }); form.cat.value = 'all'; form.country.value = ''; form.cont.value = ''; form.club.value = ''; form.per.value = ''; form.from.value = ''; form.to.value = ''; groupOptions(); form.group.value = ''; sync(); }
      else if (a === 'more') { page++; draw(); }
      else if (a === 'example') {
        const s = EXAMPLES[+b.dataset.i].set;
        Object.assign(f, { cat: s.cat || 'all', group: s.group || '', country: s.country || '', cont: '', club: '', per: s.per || '', from: '', to: '' });
        setEntity(s.entity); form.cat.value = f.cat; form.country.value = f.country; form.cont.value = ''; form.club.value = ''; form.per.value = f.per; form.from.value = ''; form.to.value = ''; form.group.value = f.group; sync();
      }
    });
    groupOptions(); draw();
  }
  return { render };
})();
