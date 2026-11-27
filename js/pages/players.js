/* Artilharia e jogadores. Namespace: FN.pages.players */
window.FN = window.FN || {};
FN.pages = FN.pages || {};

FN.pages.players = (function () {
  const u = FN.u, html = u.html, raw = u.raw, db = FN.db, D = FN.data, icon = (n, o) => FN.art.icon(n, o);

  const SORTS = [['goals', 'Gols'], ['assists', 'Assistências'], ['games', 'Jogos'], ['avg', 'Média de gols'], ['minutes', 'Minutos jogados']];

  function render(ctx) {
    ctx.title('Artilharia e jogadores');
    const P = D.players;
    const q = ctx.query;
    const f = { q: q.q || '', comp: q.campeonato != null ? q.campeonato : (q.q ? '' : 'premier-league'), season: q.temporada || '', club: q.clube || '', nat: q.nac || '', pos: q.pos || '', sort: q.ord || 'goals' };
    if (f.comp === 'premier-league' && !q.temporada) f.season = '2024-25';

    const comps = u.uniq(P.map(p => p.comp)).map(db.comp).filter(Boolean);
    const nats = u.uniq(P.map(p => p.nationality)).sort((a, b) => a.localeCompare(b, 'pt-BR'));
    const poss = u.uniq(P.map(p => p.position)).sort();
    const teams = u.uniq(P.map(p => p.team)).map(db.entity).filter(Boolean).sort((a, b) => a.name.localeCompare(b.name, 'pt-BR'));

    ctx.root.innerHTML = html`<div class="container page">
      <div class="page-head"><div><nav class="breadcrumb" aria-label="Você está em"><a href="#/inicio">Início</a><span aria-hidden="true">/</span><span>Artilharia e jogadores</span></nav><h1>Artilharia e jogadores</h1><p>Rankings por competição e temporada. A base inclui apenas artilharias conferidas ou compiladas com segurança; campos sem dado aparecem como “—”. Sem fotografias licenciadas, os jogadores usam avatares neutros.</p></div></div>
      <form class="filters" id="pf" role="search" aria-label="Filtros de jogadores">
        <div class="field wide"><label for="pf-q">Pesquisar jogador</label><input id="pf-q" class="input" type="search" name="q" value="${f.q}" placeholder="Ex.: Mbappé, Salah…" autocomplete="off"></div>
        <div class="field"><label for="pf-comp">Campeonato</label><select id="pf-comp" class="select" name="comp"><option value="">Todos</option>${comps.map(c => html`<option value="${c.id}" ${f.comp === c.id ? 'selected' : ''}>${c.short}</option>`)}</select></div>
        <div class="field"><label for="pf-season">Temporada</label><select id="pf-season" class="select" name="season"></select></div>
        <div class="field"><label for="pf-club">Clube / seleção</label><select id="pf-club" class="select" name="club"><option value="">Todos</option>${teams.map(t => html`<option value="${t.id}" ${f.club === t.id ? 'selected' : ''}>${t.name}</option>`)}</select></div>
        <div class="field"><label for="pf-nat">Nacionalidade</label><select id="pf-nat" class="select" name="nat"><option value="">Todas</option>${nats.map(n => html`<option ${f.nat === n ? 'selected' : ''}>${n}</option>`)}</select></div>
        <div class="field"><label for="pf-pos">Posição</label><select id="pf-pos" class="select" name="pos"><option value="">Todas</option>${poss.map(n => html`<option ${f.pos === n ? 'selected' : ''}>${n}</option>`)}</select></div>
        <div class="field"><label for="pf-sort">Ordenar por</label><select id="pf-sort" class="select" name="sort">${SORTS.map(s => html`<option value="${s[0]}" ${f.sort === s[0] ? 'selected' : ''}>${s[1]}</option>`)}</select></div>
        <div class="field"><button type="button" class="btn btn-ghost" data-p="clear">Limpar filtros</button></div>
      </form>
      <div id="p-out"></div>
    </div>`.s;

    const form = ctx.root.querySelector('#pf'), out = ctx.root.querySelector('#p-out');
    form.addEventListener('submit', e => e.preventDefault());

    function seasonOptions() {
      const seasons = u.uniq(P.filter(p => !f.comp || p.comp === f.comp).map(p => p.season)).sort().reverse();
      if (f.season && seasons.indexOf(f.season) < 0) f.season = '';
      form.season.innerHTML = '<option value="">Todas</option>' + seasons.map(s => '<option value="' + u.esc(s) + '"' + (f.season === s ? ' selected' : '') + '>' + u.esc(s) + '</option>').join('');
    }
    function filtered() {
      let list = P.filter(p => (!f.comp || p.comp === f.comp) && (!f.season || p.season === f.season) && (!f.club || p.team === f.club) && (!f.nat || p.nationality === f.nat) && (!f.pos || p.position === f.pos) && FN.filters.matchText([p.name, p.nationality, db.entityName(p.team)], f.q));
      const key = { goals: p => p.goals, assists: p => p.assists, games: p => p.games, avg: p => p.avg, minutes: p => p.minutes }[f.sort];
      return u.sortBy(list, key, 'desc');
    }
    function podium(list) {
      const top = list.slice(0, 3); if (top.length < 3) return '';
      const order = [top[1], top[0], top[2]], place = [2, 1, 3];
      return html`<div class="podium" role="list" aria-label="Pódio dos três maiores artilheiros do recorte">${order.map((p, i) => html`<div class="pod pod-${place[i]}" role="listitem"><div class="pod-card">${FN.art.avatar(place[i] === 1 ? 64 : 52)}<strong class="pod-name">${p.name}</strong><span class="ent small muted">${FN.cards.entity(p.team, { size: 16 })}</span><span class="pod-goals num">${p.goals}<small> gols</small></span></div><div class="pod-step"><span>${place[i]}º</span></div></div>`)}</div>`;
    }
    function draw() {
      const list = filtered();
      const recorte = [f.comp ? db.comp(f.comp).short : 'todas as competições', f.season ? 'temporada ' + f.season : null].filter(Boolean).join(' · ');
      if (!list.length) { out.innerHTML = FN.ui.empty({ icon: 'search', title: 'Nenhum jogador encontrado com os filtros selecionados.', text: 'A base cadastra poucos jogadores por competição (apenas artilharias conferidas). Limpe os filtros ou explore outra competição.', actions: raw('<button type="button" class="btn btn-primary" data-p="clear">Limpar filtros</button> <a class="btn btn-ghost" href="#/campeonatos">Explorar campeonatos</a>') }).s; return; }
      const noExtra = list.every(p => p.games == null && p.minutes == null && p.cards == null);
      out.innerHTML = html`<div class="results-bar"><span><strong>${list.length}</strong> ${u.plural(list.length, 'jogador', 'jogadores')} · recorte: <strong>${recorte}</strong></span></div>
        ${f.comp && f.sort === 'goals' ? podium(list) : ''}
        ${noExtra ? html`<div class="notice notice-info mb-4">${icon('info')}<div>Jogos, minutos jogados e cartões ainda não estão cadastrados para este recorte; apenas gols (e assistências, quando conhecidas).</div></div>` : ''}
        <div class="table-wrap"><table class="table"><caption class="sr-only">Jogadores — ${recorte}</caption><thead><tr><th scope="col">#</th><th scope="col" class="l">Jogador</th><th scope="col" class="l">Clube / seleção</th><th scope="col">Pos.</th><th scope="col">Comp.</th><th scope="col">Jogos</th><th scope="col">Min.</th><th scope="col">Gols</th><th scope="col">Assist.</th><th scope="col">Média</th><th scope="col">Cartões</th></tr></thead>
        <tbody>${list.map((p, i) => html`<tr><td class="num">${i + 1}</td><td class="l"><span class="ent">${FN.art.avatar(30)}<span class="min0"><strong>${p.name}</strong><span class="small muted" style="display:block">${p.nationality}</span></span></span></td><td class="l">${FN.cards.entity(p.team, { size: 20 })}</td><td>${p.position}</td><td>${db.comp(p.comp).short}<span class="small muted" style="display:block">${p.season}</span></td><td class="num">${u.fmtInt(p.games)}</td><td class="num">${u.fmtInt(p.minutes)}</td><td class="pts num">${p.goals}</td><td class="num">${u.fmtInt(p.assists)}</td><td class="num">${p.avg != null ? u.fmtNum(p.avg, 2) : '—'}</td><td class="num">${u.fmtInt(p.cards)}</td></tr>`)}</tbody></table></div>
        <div class="row-wrap small muted mt-4">${FN.ui.kind('static')}<span>Marcados como “Verificado” quando conferidos em fonte online; veja a nota de cada jogador e a página <a href="#/fontes">Fontes</a>.</span></div>
        ${list.some(p => p.note) ? html`<ul class="sources-list mt-4">${list.filter(p => p.note).slice(0, 6).map(p => html`<li><strong>${p.name}</strong> (${db.comp(p.comp).short} ${p.season}, ${D.dataKinds[p.dataKind].short}): ${p.note}</li>`)}</ul>` : ''}`.s;
    }
    function sync() {
      Object.assign(f, { q: form.q.value, comp: form.comp.value, season: form.season.value, club: form.club.value, nat: form.nat.value, pos: form.pos.value, sort: form.sort.value });
      ctx.setQuery({ q: f.q, campeonato: f.comp || 'todas', temporada: f.season, clube: f.club, nac: f.nat, pos: f.pos, ord: f.sort === 'goals' ? '' : f.sort });
      draw();
    }
    seasonOptions();
    form.addEventListener('input', u.debounce(() => { if (document.activeElement === form.q) sync(); }, 180));
    form.addEventListener('change', ev => { if (ev.target === form.comp) { f.comp = form.comp.value; f.season = ''; seasonOptions(); } sync(); });
    ctx.root.addEventListener('click', ev => {
      if (!ev.target.closest('[data-p="clear"]')) return;
      f.q = ''; f.comp = ''; f.season = ''; f.club = ''; f.nat = ''; f.pos = ''; f.sort = 'goals';
      form.q.value = ''; form.comp.value = ''; form.club.value = ''; form.nat.value = ''; form.pos.value = ''; form.sort.value = 'goals'; seasonOptions(); sync();
    });
    if (q.campeonato === 'todas') { f.comp = ''; form.comp.value = ''; seasonOptions(); }
    draw();
  }
  return { render };
})();
