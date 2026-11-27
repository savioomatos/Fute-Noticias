/*
 * Tabelas de classificação interativas. Namespace: FN.tables
 *
 *  - Ordem OFICIAL = ordem dos dados (posição oficial sempre exibida; ordenação do usuário é apenas visual e sinalizada).
 *  - Alterna total / mandante / visitante quando existirem dados em FN.data.standingsHomeAway.
 *  - Busca por clube, ordenação por pontos, vitórias, gols, saldo e aproveitamento; restaurar ordem oficial.
 */
window.FN = window.FN || {};

FN.tables = (function () {
  const u = FN.u, html = u.html, raw = u.raw, db = FN.db, D = FN.data;

  const SORTS = [
    { key: 'pts', label: 'Pontos', get: r => r.pts },
    { key: 'w', label: 'Vitórias', get: r => r.w },
    { key: 'gf', label: 'Gols', get: r => r.gf },
    { key: 'gd', label: 'Saldo', get: r => r.gd },
    { key: 'ppct', label: 'Aproveitamento', get: r => r.ppct }
  ];
  const HEADER_SORT = { pts: 'pts', w: 'w', gf: 'gf', gd: 'gd', ppct: 'ppct' };

  function zoneOf(season, pos) {
    const z = (season && season.zones || []).find(z => pos >= z.from && pos <= z.to);
    return z ? z.key : '';
  }

  function formDots(f) {
    if (!f) return html`<span class="muted" data-tip="Sequência dos últimos cinco jogos não cadastrada na base atual." tabindex="0">—</span>`;
    return html`<span class="form-dots" aria-label="Últimos cinco jogos: ${f.split('').join(', ')}">${f.split('').map(ch => html`<span class="fd fd-${ch === 'V' ? 'w' : ch === 'E' ? 'd' : 'l'}">${ch}</span>`)}</span>`;
  }

  function rowsFor(comp, sid, view) {
    const base = db.standings(comp, sid) || [];
    if (view === 'total') return base;
    const ha = D.standingsHomeAway[comp] && D.standingsHomeAway[comp][sid] && D.standingsHomeAway[comp][sid][view];
    return ha || null;
  }

  function zoneLegend(season) {
    const used = []; (season.zones || []).forEach(z => { if (used.indexOf(z.key) < 0) used.push(z.key); });
    const tone = { green: 'zi-green', 'green-soft': 'zi-green-soft', blue: 'zi-blue', teal: 'zi-teal', orange: 'zi-orange', red: 'zi-red' };
    return html`<div class="zone-legend" aria-label="Legenda das zonas">${used.map(k => { const z = D.zoneTypes[k]; return html`<span><i class="${tone[z.tone]}"></i>${z.label}</span>`; })}<span><i class="zi-yellow"></i>Líder / campeão</span><span><span class="fd fd-w">V</span> vitória <span class="fd fd-d">E</span> empate <span class="fd fd-l">D</span> derrota</span></div>`;
  }

  /**
   * Monta a tabela dentro de `root`.
   * opts: compId, seasonId, onState(state) → notificado ao mudar filtros (para persistir/URL)
   * Retorna { setSeason(id), getState() }.
   */
  function mountStandings(root, opts) {
    const state = Object.assign({ comp: opts.compId, season: opts.seasonId, view: 'total', sort: null, dir: 'desc', q: '' }, opts.state || {});
    let table;

    function build() {
      const season = db.season(state.comp, state.season);
      const hasHA = !!(D.standingsHomeAway[state.comp] && D.standingsHomeAway[state.comp][state.season]);
      if (!season || !db.standings(state.comp, state.season)) {
        root.innerHTML = FN.ui.empty({ icon: 'info', title: 'Ainda não existem classificações disponíveis para esta temporada.', text: 'A base atual não possui a tabela desta competição/temporada. Escolha outra temporada ou explore outros campeonatos.', actions: raw('<a class="btn btn-primary" href="#/campeonatos">Explorar campeonatos</a>') }).s;
        return;
      }
      let rows = rowsFor(state.comp, state.season, state.view) || [];
      const official = rows.slice();
      if (state.q) rows = rows.filter(r => FN.filters.matchText([db.entityName(r.club)], state.q));
      let list = rows;
      if (state.sort) { const s = SORTS.find(x => x.key === state.sort); list = u.sortBy(rows, s.get, state.dir); }
      const leaderPos = 1;
      const partial = season.coverage !== 'completa';

      const head = [
        ['pos', 'Pos', null, 'Posição oficial na tabela'], ['club', 'Clube', null], ['pts', 'Pts', 'pts', 'Pontos'], ['p', 'J', null, 'Jogos'], ['w', 'V', 'w', 'Vitórias'], ['d', 'E', null, 'Empates'], ['l', 'D', null, 'Derrotas'],
        ['gf', 'GP', 'gf', 'Gols marcados (pró)'], ['ga', 'GC', null, 'Gols sofridos (contra)'], ['gd', 'SG', 'gd', 'Saldo de gols'], ['form', 'Últ. 5', null, 'Últimos cinco jogos'], ['ppct', 'Aprov.', 'ppct', 'Aproveitamento: pontos conquistados ÷ pontos disputados']
      ];
      const sortInfo = state.sort ? SORTS.find(x => x.key === state.sort) : null;

      root.innerHTML = html`
        <div class="filters" style="margin-bottom:var(--s-3)">
          <div class="field wide"><label for="st-q-${state.comp}">Pesquisar clube</label><input id="st-q-${state.comp}" class="input" type="search" data-st="q" placeholder="Ex.: Flamengo, Real Madrid…" value="${state.q}" autocomplete="off"></div>
          <div class="field"><span class="label">Visualização</span><div class="chips" role="group" aria-label="Visualização da tabela">
            <button type="button" class="chip" data-st="view" data-view="total" aria-pressed="${String(state.view === 'total')}">Completa</button>
            <button type="button" class="chip" data-st="view" data-view="home" aria-pressed="${String(state.view === 'home')}" ${hasHA ? '' : html`disabled aria-disabled="true" data-tip="Sem dados de mandante/visitante na base atual"`}>Em casa</button>
            <button type="button" class="chip" data-st="view" data-view="away" aria-pressed="${String(state.view === 'away')}" ${hasHA ? '' : html`disabled aria-disabled="true" data-tip="Sem dados de mandante/visitante na base atual"`}>Fora</button></div></div>
        </div>
        <div class="row-wrap" style="margin-bottom:var(--s-3)"><span class="label small muted" style="font-weight:700">Ordenar por:</span>
          ${SORTS.map(s => html`<button type="button" class="chip" data-st="sort" data-key="${s.key}" aria-pressed="${String(state.sort === s.key)}">${s.label}${state.sort === s.key ? (state.dir === 'desc' ? ' ↓' : ' ↑') : ''}</button>`)}
          <button type="button" class="btn btn-sm btn-ghost" data-st="reset" ${state.sort ? '' : 'disabled'}>${FN.art.icon('refresh', { size: 14 })} Restaurar classificação oficial</button></div>
        ${state.sort ? html`<div class="notice notice-info custom-sort-note" role="status">${FN.art.icon('info')}<div><strong>Ordenação personalizada: ${sortInfo.label.toLowerCase()} (${state.dir === 'desc' ? 'maior para menor' : 'menor para maior'}).</strong> Esta não é a classificação oficial do campeonato — a coluna “Pos” continua mostrando a posição oficial.</div></div>` : ''}
        ${partial ? html`<div class="notice notice-warn custom-sort-note" role="note">${FN.art.icon('alert')}<div><strong>Cobertura parcial.</strong> ${season.notes}</div></div>` : ''}
        <div class="table-wrap"><table class="table standings" aria-label="Classificação ${db.comp(state.comp).short} ${season.label}">
          <caption class="sr-only">Classificação ${db.comp(state.comp).name}, temporada ${season.label}${state.sort ? ', ordenada de forma personalizada' : ', ordem oficial'}</caption>
          <thead><tr>${head.map(h => {
            const sk = h[2]; const on = sk && state.sort === sk;
            const th = html`<th scope="col" class="${h[0] === 'club' ? 'l' : ''}" ${on ? html`aria-sort="${state.dir === 'desc' ? 'descending' : 'ascending'}"` : ''}>${sk ? html`<button type="button" class="sort-btn" data-st="sort" data-key="${sk}" ${h[3] ? html`aria-label="Ordenar por ${h[3]}"` : ''}>${h[1]}</button>` : (h[3] ? html`<span data-tip="${h[3]}" tabindex="0">${h[1]}</span>` : h[1])}</th>`;
            return th;
          })}</tr></thead>
          <tbody>${list.length ? list.map(r => {
            const z = zoneOf(season, r.pos);
            const club = db.club(r.club);
            const f = D.standingsForm[state.comp] && D.standingsForm[state.comp][state.season] && D.standingsForm[state.comp][state.season][r.club];
            return html`<tr class="${z ? 'z-' + z : ''}${r.pos === leaderPos ? ' is-leader' : ''}">
              <td class="pos-cell">${r.pos === leaderPos && season.status === 'final' ? html`<span class="pos-leader" data-tip="Campeão da temporada" tabindex="0">${r.pos}</span>` : r.pos}</td>
              <td class="l"><span class="club-cell">${club ? FN.art.crest(club, 26) : ''}<a href="#/clube/${r.club}">${db.entityName(r.club)}</a></span></td>
              <td class="pts num">${u.fmtInt(r.pts)}</td><td class="num">${u.fmtInt(r.p)}</td><td class="num">${u.fmtInt(r.w)}</td><td class="num">${u.fmtInt(r.d)}</td><td class="num">${u.fmtInt(r.l)}</td>
              <td class="num">${u.fmtInt(r.gf)}</td><td class="num">${u.fmtInt(r.ga)}</td><td class="num">${u.fmtSigned(r.gd)}</td>
              <td>${formDots(f)}</td>
              <td class="num">${r.ppct != null ? html`${u.fmtNum(r.ppct, 1)}%<span class="pct-bar" aria-hidden="true"><i style="width:${Math.min(100, r.ppct)}%"></i></span>` : '—'}</td></tr>`;
          }) : html`<tr><td colspan="12" class="muted" style="padding:var(--s-6)">Nenhum clube encontrado para “${state.q}”. <button type="button" class="link-btn" data-st="clearq">Limpar pesquisa</button></td></tr>`}</tbody>
        </table></div>
        ${zoneLegend(season)}`.s;
      table = root.querySelector('table');
    }

    function notify() { if (opts.onState) opts.onState(Object.assign({}, state)); }
    root.addEventListener('click', ev => {
      const b = ev.target.closest('[data-st]'); if (!b || b.disabled) return;
      const a = b.dataset.st;
      if (a === 'view') { state.view = b.dataset.view; build(); }
      else if (a === 'sort') {
        const k = b.dataset.key;
        if (state.sort === k) state.dir = state.dir === 'desc' ? 'asc' : 'desc'; else { state.sort = k; state.dir = 'desc'; }
        build(); const again = root.querySelector('[data-st="sort"][data-key="' + k + '"]'); if (again) again.focus();
      } else if (a === 'reset') { state.sort = null; state.dir = 'desc'; build(); }
      else if (a === 'clearq') { state.q = ''; build(); const i = root.querySelector('[data-st="q"]'); if (i) i.focus(); }
      notify();
    });
    root.addEventListener('input', u.debounce(ev => {
      const i = ev.target.closest('[data-st="q"]'); if (!i) return;
      state.q = i.value; const pos = i.selectionStart; build();
      const n = root.querySelector('[data-st="q"]'); n.focus(); try { n.setSelectionRange(pos, pos); } catch (e) { /* noop */ }
      notify();
    }, 160));

    build();
    return { setSeason(id) { state.season = id; state.sort = null; state.q = ''; state.view = 'total'; build(); notify(); }, getState: () => Object.assign({}, state) };
  }

  /** Mini-classificação (top N) para a Home. */
  function mini(compId, seasonId, n) {
    const rows = (db.standings(compId, seasonId) || []).slice(0, n || 5);
    const season = db.season(compId, seasonId);
    if (!rows.length) return FN.ui.empty({ icon: 'info', title: 'Ainda não existem classificações disponíveis para esta competição.' });
    return html`<div class="table-wrap"><table class="table standings mini" aria-label="Cinco primeiros colocados ${db.comp(compId).short} ${seasonId}"><thead><tr><th scope="col">Pos</th><th scope="col" class="l">Clube</th><th scope="col">J</th><th scope="col">Pts</th><th scope="col">SG</th></tr></thead><tbody>${rows.map(r => html`<tr class="z-${zoneOf(season, r.pos)}"><td class="pos-cell">${r.pos}</td><td class="l"><span class="club-cell">${FN.art.crest(db.club(r.club), 24)}<a href="#/clube/${r.club}">${db.entityName(r.club)}</a></span></td><td class="num">${u.fmtInt(r.p)}</td><td class="pts num">${u.fmtInt(r.pts)}</td><td class="num">${u.fmtSigned(r.gd)}</td></tr>`)}</tbody></table></div>`;
  }

  return { mountStandings, mini, zoneOf, formDots };
})();
