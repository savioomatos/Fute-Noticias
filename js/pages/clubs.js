/* Exploração de clubes com filtros combinados. Namespace: FN.pages.clubs */
window.FN = window.FN || {};
FN.pages = FN.pages || {};

FN.pages.clubs = (function () {
  const u = FN.u, html = u.html, raw = u.raw, db = FN.db, D = FN.data, icon = (n, o) => FN.art.icon(n, o);
  const PAGE = 24;
  let counts = null;

  function titleCounts() {
    if (counts) return counts;
    counts = {};
    D.clubs.forEach(c => { counts[c.id] = { nat: 0, intl: 0, total: 0 }; });
    db.titles.forEach(t => {
      if (t.entity !== 'club' || !counts[t.who]) return;
      const cat = db.categoryOf(t.comp);
      if (cat === 'national-league' || cat === 'national-cup') counts[t.who].nat++; else counts[t.who].intl++;
      counts[t.who].total++;
    });
    return counts;
  }

  function render(ctx) {
    ctx.title('Clubes');
    const tc = titleCounts();
    const countryIds = u.uniq(D.clubs.map(c => c.country));
    const countries = countryIds.map(db.country).filter(Boolean).sort((a, b) => a.name.localeCompare(b.name, 'pt-BR'));
    const leagues = db.featuredLeagues();
    const q = ctx.query;
    const f = Object.assign({ q: '', country: '', comp: '', from: '', to: '', min: '', nat: '', intl: '', fav: false, ord: 'az' }, FN.filters.load('clubs', {}), { q: q.q || '', country: q.pais || '', comp: q.campeonato || '', from: q.de || '', to: q.ate || '', min: q.min || '', nat: q.nac || '', intl: q.int || '', fav: q.fav === '1', ord: q.ord || 'az' });
    let page = 1;

    ctx.root.innerHTML = html`<div class="container page">
      <div class="page-head"><div><nav class="breadcrumb" aria-label="Você está em"><a href="#/inicio">Início</a><span aria-hidden="true">/</span><span>Clubes</span></nav><h1>Clubes</h1><p>Clubes das seis ligas nas temporadas documentadas e clubes históricos campeões. Os filtros funcionam em conjunto e atualizam os resultados na hora. Os escudos são monogramas estilizados, não os emblemas oficiais.</p></div></div>
      <form class="filters" id="cf" role="search" aria-label="Filtros de clubes">
        <div class="field wide"><label for="cl-q">Nome do clube</label><input id="cl-q" class="input" type="search" name="q" value="${f.q}" placeholder="Ex.: Corinthians, Real Madrid…" autocomplete="off"></div>
        <div class="field"><label for="cl-country">País</label><select id="cl-country" class="select" name="country"><option value="">Todos</option>${countries.map(c => html`<option value="${c.id}" ${f.country === c.id ? 'selected' : ''}>${c.name}</option>`)}</select></div>
        <div class="field"><label for="cl-comp">Campeonato</label><select id="cl-comp" class="select" name="comp"><option value="">Todos</option>${leagues.map(c => html`<option value="${c.id}" ${f.comp === c.id ? 'selected' : ''}>${c.short}</option>`)}<option value="historico" ${f.comp === 'historico' ? 'selected' : ''}>Históricos / outras ligas</option></select></div>
        <div class="field"><label for="cl-from">Fundação (de)</label><input id="cl-from" class="input" type="number" name="from" min="1800" max="2026" value="${f.from}" placeholder="1850"></div>
        <div class="field"><label for="cl-to">Fundação (até)</label><input id="cl-to" class="input" type="number" name="to" min="1800" max="2026" value="${f.to}" placeholder="2010"></div>
        <div class="field"><label for="cl-min">Títulos totais (mín.)</label><input id="cl-min" class="input" type="number" name="min" min="0" value="${f.min}" placeholder="0"></div>
        <div class="field"><label for="cl-nat">Títulos nacionais (mín.)</label><input id="cl-nat" class="input" type="number" name="nat" min="0" value="${f.nat}" placeholder="0"></div>
        <div class="field"><label for="cl-int">Títulos internacionais (mín.)</label><input id="cl-int" class="input" type="number" name="intl" min="0" value="${f.intl}" placeholder="0"></div>
        <div class="field"><label for="cl-ord">Ordenar</label><select id="cl-ord" class="select" name="ord">${[['az', 'Ordem alfabética (A–Z)'], ['za', 'Ordem alfabética (Z–A)'], ['titles', 'Mais títulos'], ['old', 'Mais antigos'], ['new', 'Mais recentes']].map(o => html`<option value="${o[0]}" ${f.ord === o[0] ? 'selected' : ''}>${o[1]}</option>`)}</select></div>
        <div class="field"><label class="check" style="min-height:40px"><input type="checkbox" name="fav" ${f.fav ? 'checked' : ''}> Somente favoritos</label></div>
        <div class="field"><button type="button" class="btn btn-ghost" data-cl="clear">${icon('refresh', { size: 14 })} Limpar todos os filtros</button></div>
      </form>
      <div class="results-bar" id="cl-count" aria-live="polite"></div>
      <h2 class="sr-only">Clubes</h2><div id="cl-grid"></div><div class="load-more" id="cl-more"></div>
    </div>`.s;

    const form = ctx.root.querySelector('#cf'), grid = ctx.root.querySelector('#cl-grid'), count = ctx.root.querySelector('#cl-count'), more = ctx.root.querySelector('#cl-more');
    form.addEventListener('submit', e => e.preventDefault());

    function filtered() {
      const favs = FN.storage.favs.list('clubs');
      let list = D.clubs.filter(c => FN.filters.matchText([c.name, c.short, c.city, (D.clubExtra[c.id] || {}).official, ((D.clubExtra[c.id] || {}).nicknames || []).join(' ')], f.q));
      if (f.country) list = list.filter(c => c.country === f.country);
      if (f.comp === 'historico') list = list.filter(c => !c.league); else if (f.comp) list = list.filter(c => c.league === f.comp || db.clubsOfSeason(f.comp, db.defaultSeason(f.comp)).indexOf(c.id) >= 0 || db.seasonsOf(f.comp).some(s => db.clubsOfSeason(f.comp, s.id).indexOf(c.id) >= 0));
      if (f.from) list = list.filter(c => c.founded && c.founded >= +f.from);
      if (f.to) list = list.filter(c => c.founded && c.founded <= +f.to);
      if (f.min) list = list.filter(c => tc[c.id].total >= +f.min);
      if (f.nat) list = list.filter(c => tc[c.id].nat >= +f.nat);
      if (f.intl) list = list.filter(c => tc[c.id].intl >= +f.intl);
      if (f.fav) list = list.filter(c => favs.indexOf(c.id) >= 0);
      const sorters = { az: (a, b) => a.name.localeCompare(b.name, 'pt-BR'), za: (a, b) => b.name.localeCompare(a.name, 'pt-BR'), titles: (a, b) => tc[b.id].total - tc[a.id].total || a.name.localeCompare(b.name, 'pt-BR'), old: (a, b) => (a.founded || 9999) - (b.founded || 9999), new: (a, b) => (b.founded || 0) - (a.founded || 0) };
      return list.sort(sorters[f.ord] || sorters.az);
    }

    function draw() {
      const list = filtered(); const sl = FN.filters.slice(list, page, PAGE);
      count.innerHTML = html`<span><strong>${list.length}</strong> ${u.plural(list.length, 'clube encontrado', 'clubes encontrados')} de ${D.clubs.length}</span>`.s;
      grid.innerHTML = sl.items.length ? html`<div class="grid grid-auto stagger">${sl.items.map((c, i) => html`<div style="--i:${i % PAGE}">${FN.cards.clubCard(c)}</div>`)}</div>`.s
        : FN.ui.empty({ icon: 'search', title: f.fav && !FN.storage.favs.count() ? 'Você ainda não adicionou nenhum clube aos favoritos.' : 'Nenhum clube encontrado com os filtros selecionados.', text: f.fav && !FN.storage.favs.count() ? 'Use a estrela nos cartões dos clubes para montar sua lista.' : 'Remova alguns filtros ou tente outro nome.', actions: raw('<button type="button" class="btn btn-primary" data-cl="clear">Limpar filtros</button> <a class="btn btn-ghost" href="#/campeonatos">Explorar campeonatos</a>') }).s;
      more.innerHTML = sl.hasMore ? '<button type="button" class="btn" data-cl="more">Carregar mais clubes</button>' : '';
    }
    function sync() {
      Object.assign(f, { q: form.q.value, country: form.country.value, comp: form.comp.value, from: form.from.value, to: form.to.value, min: form.min.value, nat: form.nat.value, intl: form.intl.value, fav: form.fav.checked, ord: form.ord.value });
      ctx.setQuery({ q: f.q, pais: f.country, campeonato: f.comp, de: f.from, ate: f.to, min: f.min, nac: f.nat, int: f.intl, fav: f.fav ? '1' : '', ord: f.ord === 'az' ? '' : f.ord });
      page = 1; draw();
    }
    form.addEventListener('input', u.debounce(sync, 160)); form.addEventListener('change', sync);
    ctx.root.addEventListener('click', ev => {
      const b = ev.target.closest('[data-cl]'); if (!b) return;
      if (b.dataset.cl === 'clear') { ['q', 'country', 'comp', 'from', 'to', 'min', 'nat', 'intl'].forEach(k => { form[k].value = ''; }); form.fav.checked = false; form.ord.value = 'az'; sync(); }
      else if (b.dataset.cl === 'more') { page++; draw(); }
    });
    const onFav = () => { if (f.fav) draw(); };
    document.addEventListener('fn:favs', onFav); ctx.onCleanup(() => document.removeEventListener('fn:favs', onFav));
    draw();
  }
  return { render, titleCounts };
})();
