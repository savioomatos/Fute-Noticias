/*
 * Camada de dados: índices por identificador, cálculos (rankings, aproveitamento, médias) e validação.
 * Não toca no DOM (pode ser executada em Node para testes). Namespace: FN.db
 */
window.FN = window.FN || {};

FN.db = (function () {
  const D = FN.data, u = FN.u;
  const idx = { clubs: new Map(), teams: new Map(), comps: new Map(), countries: new Map(), news: new Map(), seasons: new Map() };
  D.clubs.forEach(c => idx.clubs.set(c.id, c));
  D.nationalTeams.forEach(t => idx.teams.set(t.id, t));
  D.competitions.forEach(c => idx.comps.set(c.id, c));
  D.countries.forEach(c => idx.countries.set(c.id, c));
  D.news.forEach(n => idx.news.set(n.id, n));
  D.seasons.forEach(s => idx.seasons.set(s.comp + '/' + s.id, s));

  const country = id => idx.countries.get(id) || null;
  const club = id => idx.clubs.get(id) || null;
  const team = id => idx.teams.get(id) || null;
  const comp = id => idx.comps.get(id) || null;
  const entity = id => idx.clubs.get(id) || idx.teams.get(id) || null;

  /** Resolve referência de partida ou campanha: id string, {id}, ou {name}. Retorna objeto com name/kind. */
  function resolveRef(ref) {
    if (!ref) return { name: '—', unknown: true };
    if (typeof ref === 'string') return entity(ref) || { id: ref, name: ref, unknown: true };
    if (ref.id) return entity(ref.id) || { id: ref.id, name: ref.name || ref.id, unknown: true };
    return { name: ref.name || '—', unknown: true };
  }

  function entityName(id) { const e = entity(id); return e ? e.name : (id || '—'); }
  function continentOf(e) {
    if (!e) return null;
    const c = country(e.country); return c ? c.continent : null;
  }

  /* ---------------- Competições ---------------- */
  const seasonsOf = compId => D.seasons.filter(s => s.comp === compId);
  const season = (compId, sid) => idx.seasons.get(compId + '/' + sid) || null;
  function defaultSeason(compId) { return D.defaultSeason[compId] || (seasonsOf(compId)[0] || {}).id || null; }
  function standings(compId, sid) { return (D.standings[compId] && D.standings[compId][sid]) || null; }
  function clubsOfSeason(compId, sid) { const s = standings(compId, sid); return s ? s.map(r => r.club) : []; }
  function leagueClubs(compId) {
    const set = new Set();
    seasonsOf(compId).forEach(s => clubsOfSeason(compId, s.id).forEach(c => set.add(c)));
    return Array.from(set).map(club).filter(Boolean);
  }
  function listedCompetitions() { return D.competitions.filter(c => c.listed); }
  function featuredLeagues() { return D.competitions.filter(c => c.featured && c.category === 'national-league'); }

  /* ---------------- Títulos ---------------- */
  const titles = D.titles;
  const titlesByWho = u.groupBy(titles, t => t.who);
  const titlesByComp = u.groupBy(titles, t => t.comp);
  const titlesOf = id => titlesByWho[id] || [];

  function groupOf(compId) { const c = comp(compId); return c ? c.group : compId; }
  function categoryOf(compId) { const c = comp(compId); return c ? c.category : 'national-league'; }

  /** Quantidade de títulos de uma entidade em um grupo de ranking/competição (opcionalmente por período). */
  function count(id, groupOrComp, from, to) {
    return titlesOf(id).filter(t => (t.comp === groupOrComp || groupOf(t.comp) === groupOrComp) && (!from || t.year >= from) && (!to || t.year <= to)).length;
  }

  /** Títulos de uma entidade agrupados por competição: [{comp, count, years:[…], category}] */
  function titlesByCompetition(id) {
    const m = u.groupBy(titlesOf(id), t => t.comp);
    return Object.keys(m).map(cid => ({
      comp: comp(cid), compId: cid, count: m[cid].length, category: categoryOf(cid), group: groupOf(cid),
      items: m[cid].slice().sort((a, b) => a.year - b.year)
    })).sort((a, b) => b.count - a.count);
  }

  /**
   * Ranking calculado a partir dos registros de títulos.
   * Opções: entity ('club'|'team'), category (lista de categorias ou 'all'), group (id de grupo) ou groups[],
   *         country, continent, query, from, to
   * Retorna [{ id, entity, total, pos, breakdown:{ compId:count }, byGroup:{...} }]
   */
  function ranking(opts) {
    opts = opts || {};
    const want = opts.entity || 'club';
    const cats = (!opts.category || opts.category === 'all') ? null : (Array.isArray(opts.category) ? opts.category : [opts.category]);
    const groups = opts.groups || (opts.group ? [opts.group] : null);
    const q = opts.query ? u.norm(opts.query) : '';
    const acc = {};
    titles.forEach(t => {
      if (t.entity !== want) return;
      const c = comp(t.comp); if (!c) return;
      if (cats && cats.indexOf(c.category) < 0) return;
      if (groups && groups.indexOf(c.group) < 0 && groups.indexOf(c.id) < 0) return;
      if (opts.from && t.year < opts.from) return;
      if (opts.to && t.year > opts.to) return;
      const e = entity(t.who); if (!e) return;
      if (opts.country && e.country !== opts.country) return;
      if (opts.continent && continentOf(e) !== opts.continent) return;
      if (q && u.norm(e.name).indexOf(q) < 0) return;
      const a = acc[t.who] || (acc[t.who] = { id: t.who, entity: want, total: 0, breakdown: {}, byGroup: {}, years: [] });
      a.total++; a.breakdown[t.comp] = (a.breakdown[t.comp] || 0) + 1;
      a.byGroup[c.group] = (a.byGroup[c.group] || 0) + 1; a.years.push(t.year);
    });
    const list = Object.keys(acc).map(k => acc[k]).sort((a, b) => b.total - a.total || a.years[0] - b.years[0] || entityName(a.id).localeCompare(entityName(b.id), 'pt-BR'));
    let pos = 0, last = null;
    list.forEach((r, i) => { if (r.total !== last) { pos = i + 1; last = r.total; } r.pos = pos; });
    return list;
  }

  /** Títulos por década para um conjunto de competições/grupos. Retorna [{decade, total, byEntity:{id:n}}] */
  function titlesByDecade(opts) {
    const groups = opts.groups || null; const cats = opts.category && opts.category !== 'all' ? [opts.category] : null;
    const out = {};
    titles.forEach(t => {
      if (t.entity !== (opts.entity || 'club')) return;
      const c = comp(t.comp); if (!c) return;
      if (groups && groups.indexOf(c.group) < 0) return;
      if (cats && cats.indexOf(c.category) < 0) return;
      const d = Math.floor(t.year / 10) * 10;
      const o = out[d] || (out[d] = { decade: d, total: 0, byEntity: {} });
      o.total++; o.byEntity[t.who] = (o.byEntity[t.who] || 0) + 1;
    });
    return Object.keys(out).map(k => out[k]).sort((a, b) => a.decade - b.decade);
  }

  /** Campeões por país: [{country, total}] dentro das opções do ranking. */
  function championsByCountry(opts) {
    const r = ranking(Object.assign({}, opts));
    const m = {};
    r.forEach(x => { const e = entity(x.id); const k = e ? e.country : '?'; m[k] = (m[k] || 0) + x.total; });
    return Object.keys(m).map(k => ({ country: k, total: m[k] })).sort((a, b) => b.total - a.total);
  }

  /** Evolução acumulada de títulos para uma lista de entidades em um grupo: série por ano. */
  function cumulative(ids, groups, from, to) {
    const years = [];
    for (let y = from; y <= to; y++) years.push(y);
    return ids.map(id => {
      let n = 0; const pts = [];
      const byYear = {};
      titlesOf(id).forEach(t => { if (!groups || groups.indexOf(groupOf(t.comp)) >= 0) byYear[t.year] = (byYear[t.year] || 0) + 1; });
      years.forEach(y => { n += byYear[y] || 0; pts.push({ x: y, y: n }); });
      return { id, points: pts };
    });
  }

  /* ---------------- Estatísticas de campanha ---------------- */
  function aprov(p, pts) { return p ? Math.round((pts / (3 * p)) * 1000) / 10 : null; }
  function avg(n, d) { return d ? Math.round((n / d) * 100) / 100 : null; }

  /** Linha de classificação de um clube na temporada. */
  function clubSeasonRow(clubId, compId, sid) {
    const s = standings(compId, sid); if (!s) return null;
    return s.find(r => r.club === clubId) || null;
  }
  /** Última temporada documentada em que o clube aparece (preferindo a competição atual do clube). */
  function clubLatestSeason(clubId) {
    const c = club(clubId); if (!c) return null;
    const comps = c.league ? [c.league] : Object.keys(D.standings);
    let best = null;
    comps.forEach(cid => {
      seasonsOf(cid).forEach(s => {
        const row = clubSeasonRow(clubId, cid, s.id);
        if (row) { const rank = (s.id === defaultSeason(cid) ? 2 : 1); if (!best || rank > best.rank) best = { comp: cid, season: s.id, row, rank }; }
      });
    });
    return best;
  }
  function clubsIn(compId) { return leagueClubs(compId); }

  /* ---------------- Notícias ---------------- */
  function relatedNews(n, limit) {
    const score = x => (x.comps || []).filter(c => (n.comps || []).indexOf(c) >= 0).length * 2 + (x.clubs || []).filter(c => (n.clubs || []).indexOf(c) >= 0).length * 3 + (x.category === n.category ? 2 : 0);
    return D.news.filter(x => x.id !== n.id).map(x => ({ x, s: score(x) })).filter(o => o.s > 0).sort((a, b) => b.s - a.s || (b.x.date > a.x.date ? 1 : -1)).slice(0, limit || 3).map(o => o.x);
  }
  /** Substitui {{t:comp:club}} pela contagem calculada. */
  function interpolate(text) {
    return String(text).replace(/\{\{t:([a-z0-9-]+):([a-z0-9-]+)\}\}/g, (m, g, id) => String(count(id, g)));
  }

  /* ---------------- Partidas ---------------- */
  let matchCache = null, matchCacheDay = null;
  function allMatches() {
    const day = u.todayISO();
    if (matchCache && matchCacheDay === day) return matchCache;
    matchCacheDay = day;
    matchCache = D.realMatches.concat(D.buildDemoMatches(day)).sort((a, b) => (a.date + (a.time || '')) < (b.date + (b.time || '')) ? -1 : 1);
    return matchCache;
  }

  /* ---------------- Validação de integridade ---------------- */
  function validate() {
    const errors = [], warnings = [];
    const dup = (arr, label) => { const seen = new Set(); arr.forEach(x => { if (seen.has(x)) errors.push('Identificador duplicado em ' + label + ': ' + x); seen.add(x); }); };
    dup(D.clubs.map(c => c.id), 'clubes'); dup(D.nationalTeams.map(c => c.id), 'seleções'); dup(D.competitions.map(c => c.id), 'competições');
    dup(D.countries.map(c => c.id), 'países'); dup(D.news.map(n => n.id), 'notícias'); dup(D.players.map(p => p.id), 'jogadores'); dup(D.realMatches.map(m => m.id), 'partidas');
    dup(D.quizQuestions.map(q => q.id), 'quiz'); dup(titles.map(t => t.id), 'títulos (mesma competição/ano/campeão repetido)');
    const clubIds = new Set(D.clubs.map(c => c.id)), teamIds = new Set(D.nationalTeams.map(c => c.id)), compIds = new Set(D.competitions.map(c => c.id));

    D.clubs.forEach(c => {
      if (!idx.countries.has(c.country)) errors.push('Clube ' + c.id + ' com país inexistente: ' + c.country);
      if (c.league && !compIds.has(c.league)) errors.push('Clube ' + c.id + ' com liga inexistente: ' + c.league);
      if (clubIds.has(c.id) && teamIds.has(c.id)) errors.push('Id de clube colide com seleção: ' + c.id);
      if (!c.founded) warnings.push('Clube sem ano de fundação informado: ' + c.id);
      if (!c.colors || !c.colors[0]) errors.push('Clube sem cores: ' + c.id);
    });
    D.nationalTeams.forEach(t => { if (!idx.countries.has(t.country)) errors.push('Seleção ' + t.id + ' com país inexistente: ' + t.country); });
    Object.keys(D.clubExtra).forEach(id => { if (!clubIds.has(id)) errors.push('clubExtra para clube inexistente: ' + id); });

    titles.forEach(t => {
      if (!compIds.has(t.comp)) errors.push('Título com competição inexistente: ' + t.id);
      const ok = t.entity === 'club' ? clubIds.has(t.who) : teamIds.has(t.who);
      if (!ok) errors.push('Título com ' + (t.entity === 'club' ? 'clube' : 'seleção') + ' inexistente: ' + t.id);
    });

    D.competitions.forEach(c => {
      if (c.group && !D.rankGroups[c.group]) errors.push('Competição ' + c.id + ' sem rankGroup: ' + c.group);
      (c.includes || []).forEach(i => { if (!compIds.has(i)) errors.push('Competição ' + c.id + ' inclui inexistente: ' + i); });
    });

    // Classificações
    Object.keys(D.standings).forEach(cid => {
      if (!compIds.has(cid)) errors.push('Classificação de competição inexistente: ' + cid);
      Object.keys(D.standings[cid]).forEach(sid => {
        const label = cid + '/' + sid; const rows = D.standings[cid][sid];
        if (!idx.seasons.has(label)) errors.push('Classificação sem temporada cadastrada: ' + label);
        const exp = (comp(cid) || {}).clubCount; if (exp && rows.length !== exp) errors.push(label + ': esperado ' + exp + ' clubes, encontrado ' + rows.length);
        dup(rows.map(r => r.club), 'classificação ' + label);
        let sgf = 0, sga = 0, complete = true, sw = 0, sl = 0, sd = 0;
        rows.forEach(r => {
          if (!clubIds.has(r.club)) errors.push(label + ': clube inexistente ' + r.club);
          if (r.w != null && r.d != null && r.l != null) {
            if (r.w + r.d + r.l !== r.p) errors.push(label + ' ' + r.club + ': V+E+D (' + (r.w + r.d + r.l) + ') ≠ J (' + r.p + ')');
            if (r.w * 3 + r.d !== r.pts) errors.push(label + ' ' + r.club + ': pontos (' + r.pts + ') ≠ 3V+E (' + (r.w * 3 + r.d) + ')');
            sw += r.w; sl += r.l; sd += r.d;
          } else complete = false;
          if (r.gf != null && r.ga != null) { sgf += r.gf; sga += r.ga; } else complete = false;
        });
        if (complete) {
          if (sgf !== sga) errors.push(label + ': soma de gols marcados (' + sgf + ') ≠ sofridos (' + sga + ')');
          if (sw !== sl) errors.push(label + ': soma de vitórias (' + sw + ') ≠ derrotas (' + sl + ')');
          if (sd % 2) errors.push(label + ': soma de empates é ímpar (' + sd + ')');
        } else warnings.push(label + ': campanha parcial (colunas indisponíveis) — checagem de somas ignorada');
        const sorted = rows.every((r, i) => i === 0 || rows[i - 1].pts >= r.pts);
        if (!sorted) errors.push(label + ': pontos não estão em ordem decrescente');
        const gdSum = rows.reduce((s, r) => s + (r.gd == null ? 0 : r.gd), 0);
        if (rows.every(r => r.gd != null) && gdSum !== 0) errors.push(label + ': soma do saldo de gols é ' + gdSum + ' (esperado 0)');
      });
    });
    D.seasons.forEach(s => { if (!compIds.has(s.comp)) errors.push('Temporada de competição inexistente: ' + s.comp + '/' + s.id); if (!standings(s.comp, s.id)) warnings.push('Temporada sem classificação: ' + s.comp + '/' + s.id); (s.sources || []).forEach(x => { if (!D.sourcesById[x]) errors.push('Temporada ' + s.comp + '/' + s.id + ' cita fonte inexistente: ' + x); }); });

    // Copa do Mundo
    D.worldCup.editions.forEach(e => {
      [e.champion, e.runnerUp].forEach(t => { if (!teamIds.has(t)) errors.push('Copa ' + e.year + ': seleção inexistente ' + t); });
      if (e.third && e.third.id && !teamIds.has(e.third.id)) errors.push('Copa ' + e.year + ': 3º inexistente');
      (e.hosts || []).forEach(h => { if (!idx.countries.has(h)) errors.push('Copa ' + e.year + ': país-sede inexistente ' + h); });
      if (e.knockout) e.knockout.forEach(r => r.matches.forEach(m => {
        [m.a, m.b].forEach(x => { if (x && x.id && !teamIds.has(x.id)) errors.push('Copa ' + e.year + ' (' + r.round + '): seleção inexistente ' + x.id); });
        if (m.sa === m.sb && !m.pens && r.round !== 'Final' && !/prorr/.test(m.note || '')) { if (e.year >= 1934 && !(r.round === 'Semifinais' && e.year === 1982)) warnings.push('Copa ' + e.year + ' ' + r.round + ': empate sem pênaltis'); }
      }));
      if (e.knockout) { const fin = e.knockout.find(r => r.round === 'Final'); if (fin) { const m = fin.matches[0]; const w = m.sa > m.sb ? m.a : m.sb > m.sa ? m.b : (m.pens && m.pens[0] > m.pens[1] ? m.a : m.b); if (!w || w.id !== e.champion) errors.push('Copa ' + e.year + ': final do mata-mata não confere com o campeão'); } }
    });

    // Notícias, jogadores, partidas
    D.news.forEach(n => {
      (n.clubs || []).forEach(c => { if (!clubIds.has(c)) errors.push('Notícia ' + n.id + ': clube inexistente ' + c); });
      (n.comps || []).forEach(c => { if (!compIds.has(c)) errors.push('Notícia ' + n.id + ': competição inexistente ' + c); });
      (n.teams || []).forEach(c => { if (!teamIds.has(c)) errors.push('Notícia ' + n.id + ': seleção inexistente ' + c); });
      if (!D.newsCategories.some(c => c.id === n.category)) errors.push('Notícia ' + n.id + ': categoria inexistente ' + n.category);
      if (n.kind === 'noticia' && !(n.source && n.source.url)) errors.push('Notícia externa sem fonte/URL: ' + n.id);
      const toks = [n.title, n.subtitle, n.summary].concat(n.body).join(' ').match(/\{\{t:([a-z0-9-]+):([a-z0-9-]+)\}\}/g) || [];
      toks.forEach(tk => { const m = tk.match(/\{\{t:([a-z0-9-]+):([a-z0-9-]+)\}\}/); if (!D.rankGroups[m[1]] && !compIds.has(m[1])) errors.push('Notícia ' + n.id + ': token com grupo inexistente ' + m[1]); if (!entity(m[2])) errors.push('Notícia ' + n.id + ': token com entidade inexistente ' + m[2]); });
    });
    D.players.forEach(p => { if (!entity(p.team)) errors.push('Jogador ' + p.name + ': clube/seleção inexistente ' + p.team); if (!compIds.has(p.comp)) errors.push('Jogador ' + p.name + ': competição inexistente ' + p.comp); });
    D.realMatches.forEach(m => [m.home, m.away].forEach(x => { if (typeof x === 'string' && !entity(x)) errors.push('Partida ' + m.id + ': participante inexistente ' + x); }));
    D.quizQuestions.forEach(q => { if (q.wrong.length !== 3) errors.push('Quiz ' + q.id + ': precisa de 3 alternativas incorretas'); if (new Set(q.wrong.concat([q.correct])).size !== 4) errors.push('Quiz ' + q.id + ': alternativas repetidas'); if (!D.quizCategories.some(c => c.id === q.cat)) errors.push('Quiz ' + q.id + ': categoria inexistente'); });

    return {
      ok: errors.length === 0, errors, warnings,
      stats: {
        clubs: D.clubs.length, nationalTeams: D.nationalTeams.length, competitions: D.competitions.length, listedCompetitions: listedCompetitions().length,
        titles: titles.length, seasons: D.seasons.length, standingsRows: Object.keys(D.standings).reduce((n, c) => n + Object.keys(D.standings[c]).reduce((m, s) => m + D.standings[c][s].length, 0), 0),
        worldCupEditions: D.worldCup.editions.length, news: D.news.length, players: D.players.length, realMatches: D.realMatches.length, quizQuestions: D.quizQuestions.length
      }
    };
  }

  const CAT_LABEL = { 'national-league': 'Campeonato nacional', 'national-cup': 'Copa nacional', continental: 'Continental', world: 'Mundial', 'national-team': 'Seleções' };
  const CAT_LABEL_PL = { 'national-league': 'campeonatos nacionais', 'national-cup': 'copas nacionais', continental: 'continentais', world: 'mundiais' };
  /** Soma o detalhamento de um item de ranking por categoria de competição. */
  function breakdownByCategory(row) {
    const o = {}; Object.keys(row.breakdown).forEach(c => { const k = categoryOf(c); o[k] = (o[k] || 0) + row.breakdown[c]; }); return o;
  }

  return {
    CAT_LABEL, CAT_LABEL_PL, breakdownByCategory,
    idx, country, club, team, comp, entity, resolveRef, entityName, continentOf,
    seasonsOf, season, defaultSeason, standings, clubsOfSeason, leagueClubs, listedCompetitions, featuredLeagues,
    titles, titlesOf, titlesByCompetition, count, groupOf, categoryOf, ranking, titlesByDecade, championsByCountry, cumulative,
    aprov, avg, clubSeasonRow, clubLatestSeason, clubsIn, relatedNews, interpolate, allMatches, validate
  };
})();
