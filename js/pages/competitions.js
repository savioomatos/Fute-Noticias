/* Lista de campeonatos com filtros. Namespace: FN.pages.competitions */
window.FN = window.FN || {};
FN.pages = FN.pages || {};

FN.pages.competitions = (function () {
  const u = FN.u, html = u.html, raw = u.raw, db = FN.db, D = FN.data, icon = (n, o) => FN.art.icon(n, o);

  const TYPES = [
    { id: '', label: 'Todos' }, { id: 'nacionais', label: 'Competições nacionais', f: c => c.scope === 'national' },
    { id: 'internacionais', label: 'Competições internacionais', f: c => c.scope !== 'national' },
    { id: 'clubes', label: 'Competições de clubes', f: c => c.entity === 'club' }, { id: 'selecoes', label: 'Competições de seleções', f: c => c.entity === 'team' }
  ];

  function render(ctx) {
    ctx.title('Campeonatos');
    const all = db.listedCompetitions();
    const countries = u.uniq(all.filter(c => c.country).map(c => c.country)).map(db.country);
    const continents = u.uniq(all.map(c => c.continent)).filter(Boolean).sort();
    const f = { tipo: ctx.query.tipo || '', pais: ctx.query.pais || '', cont: ctx.query.continente || '' };

    ctx.root.innerHTML = html`<div class="container page">
      <div class="page-head"><div><nav class="breadcrumb" aria-label="Você está em"><a href="#/inicio">Início</a><span aria-hidden="true">/</span><span>Campeonatos</span></nav><h1>Campeonatos</h1><p>Seis ligas nacionais com cobertura completa de campeões e temporadas documentadas, a Copa do Mundo e as principais competições internacionais. A arquitetura permite incluir novos campeonatos apenas cadastrando dados.</p></div></div>
      <div class="chips" role="group" aria-label="Tipo de competição" style="margin-bottom:var(--s-4)">${TYPES.map(t => html`<button type="button" class="chip" data-c="tipo" data-v="${t.id}" aria-pressed="${String(f.tipo === t.id)}">${t.label}</button>`)}</div>
      <div class="filters">
        <div class="field"><label for="cf-country">País</label><select id="cf-country" class="select" data-c="pais"><option value="">Todos</option>${countries.map(c => html`<option value="${c.id}" ${f.pais === c.id ? 'selected' : ''}>${c.name}</option>`)}</select></div>
        <div class="field"><label for="cf-cont">Continente</label><select id="cf-cont" class="select" data-c="cont"><option value="">Todos</option>${continents.map(c => html`<option value="${c}" ${f.cont === c ? 'selected' : ''}>${c}</option>`)}</select></div>
        <div class="field"><button type="button" class="btn btn-ghost" data-c="clear">Limpar filtros</button></div>
      </div>
      <div class="results-bar" id="cf-count" aria-live="polite"></div>
      <h2 class="sr-only">Competições</h2><div id="cf-grid"></div>
    </div>`.s;

    const grid = ctx.root.querySelector('#cf-grid'), count = ctx.root.querySelector('#cf-count');
    function draw() {
      const t = TYPES.find(x => x.id === f.tipo);
      const list = all.filter(c => (!t || !t.f || t.f(c)) && (!f.pais || c.country === f.pais) && (!f.cont || c.continent === f.cont));
      count.innerHTML = html`<span><strong>${list.length}</strong> ${u.plural(list.length, 'competição encontrada', 'competições encontradas')}</span>`.s;
      grid.innerHTML = list.length ? html`<div class="grid grid-3 stagger">${list.map((c, i) => html`<div style="--i:${i}">${FN.cards.compCard(c)}</div>`)}</div>`.s
        : FN.ui.empty({ icon: 'filter', title: 'Nenhum campeonato encontrado com os filtros selecionados.', text: 'Tente outra combinação de país, continente ou tipo.', actions: raw('<button type="button" class="btn btn-primary" data-c="clear">Limpar filtros</button>') }).s;
    }
    function sync() { ctx.setQuery({ tipo: f.tipo, pais: f.pais, continente: f.cont }); draw(); }
    ctx.root.addEventListener('click', ev => {
      const b = ev.target.closest('[data-c]'); if (!b) return;
      if (b.dataset.c === 'tipo') { f.tipo = b.dataset.v; ctx.root.querySelectorAll('[data-c="tipo"]').forEach(x => x.setAttribute('aria-pressed', String(x === b))); sync(); }
      else if (b.dataset.c === 'clear') { f.tipo = ''; f.pais = ''; f.cont = ''; ctx.root.querySelector('#cf-country').value = ''; ctx.root.querySelector('#cf-cont').value = ''; ctx.root.querySelectorAll('[data-c="tipo"]').forEach(x => x.setAttribute('aria-pressed', String(x.dataset.v === ''))); sync(); }
    });
    ctx.root.addEventListener('change', ev => { const s = ev.target.closest('select[data-c]'); if (!s) return; if (s.dataset.c === 'pais') f.pais = s.value; else f.cont = s.value; sync(); });
    draw();
    FN.ui.observe(ctx.root);
  }
  return { render };
})();
