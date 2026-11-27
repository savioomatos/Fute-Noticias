/* Duelo de Gigantes — comparador de clubes. Namespace: FN.pages.compare */
window.FN = window.FN || {};
FN.pages = FN.pages || {};

FN.pages.compare = (function () {
  const u = FN.u, html = u.html, raw = u.raw, db = FN.db, D = FN.data, icon = (n, o) => FN.art.icon(n, o);

  const EXAMPLES = [['real-madrid', 'barcelona'], ['flamengo', 'corinthians'], ['palmeiras', 'sao-paulo'], ['liverpool', 'manchester-united'], ['bayern-munchen', 'borussia-dortmund'], ['milan', 'juventus'], ['psg', 'marseille'], ['santos', 'real-madrid']];

  function titleStats(id) {
    const out = { nat: 0, intl: 0, cont: 0, world: 0 };
    db.titles.forEach(t => {
      if (t.who !== id) return; const cat = db.categoryOf(t.comp);
      if (cat === 'national-league' || cat === 'national-cup') out.nat++; else out.intl++;
      if (cat === 'continental') out.cont++; if (cat === 'world') out.world++;
    });
    return out;
  }
  function seasonRow(id, season) {
    const c = db.club(id);
    if (season === 'auto') { const l = db.clubLatestSeason(id); return l ? { row: l.row, comp: l.comp, season: l.season } : null; }
    const comps = Object.keys(D.standings);
    for (const cid of comps) { const r = db.clubSeasonRow(id, cid, season); if (r) return { row: r, comp: cid, season }; }
    return null;
  }
  function recent(id) {
    return db.allMatches().filter(m => !m.demo && m.status === 'FT' && (m.home === id || m.away === id)).sort((a, b) => (a.date < b.date ? 1 : -1)).slice(0, 3);
  }

  function render(ctx) {
    ctx.title('Duelo de Gigantes');
    const q = ctx.query;
    const st = { a: db.club(q.a) ? q.a : 'real-madrid', b: db.club(q.b) ? q.b : 'barcelona', s: q.s || 'auto' };
    if (st.a === st.b) st.b = st.a === 'barcelona' ? 'real-madrid' : 'barcelona';
    const allSeasons = u.uniq([].concat.apply([], Object.keys(D.standings).map(c => Object.keys(D.standings[c])))).sort().reverse();
    if (st.s !== 'auto' && allSeasons.indexOf(st.s) < 0) st.s = 'auto';

    const groups = db.featuredLeagues().map(l => ({ label: l.short, clubs: D.clubs.filter(c => c.league === l.id) }));
    const others = D.clubs.filter(c => !c.league);
    const opt = (c, sel, dis) => '<option value="' + c.id + '"' + (sel ? ' selected' : '') + (dis ? ' disabled' : '') + '>' + u.esc(c.name) + '</option>';
    const options = (sel, other) => groups.map(g => '<optgroup label="' + u.esc(g.label) + '">' + g.clubs.sort((x, y) => x.name.localeCompare(y.name, 'pt-BR')).map(c => opt(c, c.id === sel, c.id === other)).join('') + '</optgroup>').join('') + '<optgroup label="Históricos e outras ligas">' + others.sort((x, y) => x.name.localeCompare(y.name, 'pt-BR')).map(c => opt(c, c.id === sel, c.id === other)).join('') + '</optgroup>';

    ctx.root.innerHTML = html`<div class="container page">
      <div class="page-head"><div><nav class="breadcrumb" aria-label="Você está em"><a href="#/inicio">Início</a><span aria-hidden="true">/</span><span>Comparar clubes</span></nav><h1>Duelo de Gigantes</h1><p>Compare dois clubes — mesmo de países e campeonatos diferentes — lado a lado. Os destaques indicam apenas o maior valor objetivo de cada linha; não apontam qual clube é “melhor”.</p></div></div>
      <div class="chips mb-4" role="group" aria-label="Comparações sugeridas">${EXAMPLES.map((e, i) => html`<button type="button" class="chip" data-cmp="example" data-i="${i}">${db.club(e[0]).name} x ${db.club(e[1]).name}</button>`)}</div>
      <div class="card card-pad duel-pick">
        <div class="field"><label for="cmp-a">Clube A</label><select id="cmp-a" class="select"></select></div>
        <button type="button" class="btn duel-swap" data-cmp="swap" aria-label="Inverter os lados" data-tip="Inverter lados">${icon('swap')}</button>
        <div class="field"><label for="cmp-b">Clube B</label><select id="cmp-b" class="select"></select></div>
        <div class="field"><label for="cmp-s">Temporada comparada</label><select id="cmp-s" class="select"><option value="auto">Última temporada documentada de cada clube</option>${allSeasons.map(s => html`<option value="${s}" ${st.s === s ? 'selected' : ''}>Temporada ${s}</option>`)}</select></div>
        <button type="button" class="btn btn-primary" data-cmp="share">${icon('link', { size: 16 })} Copiar link da comparação</button>
      </div>
      <div id="cmp-out" class="mt-5"></div>
    </div>`.s;

    const selA = ctx.root.querySelector('#cmp-a'), selB = ctx.root.querySelector('#cmp-b'), selS = ctx.root.querySelector('#cmp-s'), out = ctx.root.querySelector('#cmp-out');

    function fillSelects() { selA.innerHTML = options(st.a, st.b); selB.innerHTML = options(st.b, st.a); }
    function draw() {
      const A = db.club(st.a), B = db.club(st.b), ta = titleStats(A.id), tb = titleStats(B.id), sa = seasonRow(A.id, st.s), sb = seasonRow(B.id, st.s);
      const ca = A.colors[0] === '#FFFFFF' || A.colors[0] === '#000000' ? A.colors[1] : A.colors[0], cb0 = B.colors[0] === '#FFFFFF' || B.colors[0] === '#000000' ? B.colors[1] : B.colors[0];
      const cb = cb0 === ca ? 'var(--blue)' : cb0;
      const o = { colorA: ca, colorB: cb };
      const R = (label, a, b, extra) => FN.charts.compareRow(label, a, b, Object.assign({}, o, extra));
      const sLabel = x => x ? db.comp(x.comp).short + ' ' + x.season : 'sem temporada documentada';
      const rowA = sa && sa.row, rowB = sb && sb.row;
      const rc = (id) => { const r = recent(id); return r.length ? html`<ul class="recent">${r.map(m => html`<li><button type="button" class="link-btn" data-action="open-match" data-id="${m.id}">${u.fmtDate(m.date, 'dm')} ${db.resolveRef(m.home).name} ${FN.cards.scoreText(m)} ${db.resolveRef(m.away).name}</button></li>`)}</ul>` : html`<span class="muted small">Sem partidas reais recentes cadastradas</span>`; };
      out.innerHTML = html`
        <div class="duel-head">
          <div class="duel-side" style="--c:${ca}">${FN.art.crest(A, 88)}<h2 class="h-plain">${A.name}</h2><span class="muted small">${FN.art.flag(A.country, { h: 12 })} ${db.country(A.country).name}</span><a class="link-btn" href="#/clube/${A.id}">Ver clube</a></div>
          <div class="duel-vs" aria-hidden="true">VS</div>
          <div class="duel-side" style="--c:${cb}">${FN.art.crest(B, 88)}<h2 class="h-plain">${B.name}</h2><span class="muted small">${FN.art.flag(B.country, { h: 12 })} ${db.country(B.country).name}</span><a class="link-btn" href="#/clube/${B.id}">Ver clube</a></div>
        </div>
        <div class="card card-pad">
          <div class="card-title">Identidade</div>
          ${R('Ano de fundação', A.founded, B.founded, { noLead: true, fmt: v => String(v) })}
          ${R('Capacidade do estádio (aprox.)', A.capacity, B.capacity, { fmt: v => u.fmtInt(v) })}
          <div class="cmp-row"><div class="cmp-side"><span class="cmp-val num" style="font-size:var(--fs-md)">${A.stadium || 'Não disponível'}</span></div><span class="cmp-label">Estádio</span><div class="cmp-side right"><span class="cmp-val num" style="font-size:var(--fs-md)">${B.stadium || 'Não disponível'}</span></div></div>
        </div>
        <div class="card card-pad mt-4"><div class="card-title">Títulos (conforme a base)</div>
          ${R('Títulos nacionais', ta.nat, tb.nat)}${R('Títulos internacionais', ta.intl, tb.intl)}${R('Títulos continentais', ta.cont, tb.cont)}${R('Títulos mundiais', ta.world, tb.world)}
          <div class="cmp-row"><div class="cmp-side"><span class="cmp-val is-na">${A.country === 'br' ? 'Não disponível' : 'Não se aplica'}</span></div><span class="cmp-label">Títulos estaduais</span><div class="cmp-side right"><span class="cmp-val is-na">${B.country === 'br' ? 'Não disponível' : 'Não se aplica'}</span></div></div>
          <p class="small muted mt-4">Totais calculados a partir dos registros de conquistas cadastrados; estaduais e copas nacionais europeias não fazem parte da base.</p></div>
        <div class="card card-pad mt-4"><div class="card-title">Temporada</div>
          <div class="between row small muted" style="margin-bottom:var(--s-3)"><span>${sLabel(sa)}</span><span>${sLabel(sb)}</span></div>
          ${R('Jogos na temporada', rowA ? rowA.p : null, rowB ? rowB.p : null)}${R('Vitórias', rowA ? rowA.w : null, rowB ? rowB.w : null)}${R('Gols marcados', rowA ? rowA.gf : null, rowB ? rowB.gf : null)}
          ${R('Aproveitamento', rowA ? rowA.ppct : null, rowB ? rowB.ppct : null, { fmt: v => u.fmtNum(v, 1) + '%' })}${R('Pontos', rowA ? rowA.pts : null, rowB ? rowB.pts : null)}
          <div class="cmp-row"><div class="cmp-side"><span class="cmp-val num">${rowA ? rowA.pos + 'º lugar' : 'Não disponível'}</span></div><span class="cmp-label">Posição final</span><div class="cmp-side right"><span class="cmp-val num">${rowB ? rowB.pos + 'º lugar' : 'Não disponível'}</span></div></div>
          <div class="cmp-row"><div class="cmp-side">${rc(A.id)}</div><span class="cmp-label">Desempenho recente (resultados reais)</span><div class="cmp-side right">${rc(B.id)}</div></div>
          <p class="small muted mt-4">As temporadas são comparadas tal como documentadas; clubes de ligas diferentes têm calendários distintos. ${(sa && sa.row.gf == null) || (sb && sb.row.gf == null) ? 'Alguns campos estão “Não disponível” porque a base não possui esse dado.' : ''}</p></div>`.s;
      FN.ui.observe(out);
    }
    function sync() { ctx.setQuery({ a: st.a, b: st.b, s: st.s === 'auto' ? '' : st.s }); fillSelects(); draw(); }
    selA.addEventListener('change', () => { if (selA.value === st.b) { FN.toast.show('Escolha clubes diferentes para comparar.', { type: 'warn' }); fillSelects(); return; } st.a = selA.value; sync(); });
    selB.addEventListener('change', () => { if (selB.value === st.a) { FN.toast.show('Escolha clubes diferentes para comparar.', { type: 'warn' }); fillSelects(); return; } st.b = selB.value; sync(); });
    selS.addEventListener('change', () => { st.s = selS.value; sync(); });
    ctx.root.addEventListener('click', ev => {
      const b = ev.target.closest('[data-cmp]'); if (!b) return;
      if (b.dataset.cmp === 'swap') { const t = st.a; st.a = st.b; st.b = t; sync(); }
      else if (b.dataset.cmp === 'example') { const e = EXAMPLES[+b.dataset.i]; st.a = e[0]; st.b = e[1]; sync(); }
      else if (b.dataset.cmp === 'share') { FN.ui.share('Duelo de Gigantes: ' + db.club(st.a).name + ' x ' + db.club(st.b).name, location.href); }
    });
    fillSelects(); draw();
  }
  return { render };
})();
