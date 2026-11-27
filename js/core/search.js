/*
 * Pesquisa global: índice em memória + componente com sugestões, teclado e debounce. Namespace: FN.search
 * Ignora acentos e caixa; considera apelidos, siglas e nomes alternativos cadastrados.
 */
window.FN = window.FN || {};

FN.search = (function () {
  const u = FN.u, D = FN.data;
  let index = null;

  const GROUPS = [
    { type: 'club', label: 'Clubes' }, { type: 'team', label: 'Seleções' }, { type: 'comp', label: 'Campeonatos e competições' },
    { type: 'wc', label: 'Edições da Copa do Mundo' }, { type: 'player', label: 'Jogadores' }, { type: 'news', label: 'Notícias' }
  ];

  function build() {
    const out = [];
    D.clubs.forEach(c => {
      const ex = D.clubExtra[c.id] || {};
      const country = FN.db.country(c.country);
      out.push({ type: 'club', id: c.id, title: c.name, sub: [c.city, country && country.name].filter(Boolean).join(' · '), kw: [c.short, c.city, ex.official].concat(ex.nicknames || []).join(' '), url: '#/clube/' + c.id, ref: c });
    });
    D.nationalTeams.forEach(t => {
      out.push({ type: 'team', id: t.id, title: t.name, sub: 'Seleção · ' + t.confederation, kw: t.aliases.join(' '), url: '#/copa-do-mundo?selecao=' + t.id, ref: t });
    });
    D.competitions.filter(c => c.listed).forEach(c => {
      out.push({ type: 'comp', id: c.id, title: c.name, sub: c.region, kw: [c.short, c.region].join(' '), url: c.id === 'world-cup' ? '#/copa-do-mundo' : '#/campeonato/' + c.id, ref: c });
    });
    D.worldCup.editions.forEach(e => {
      const hosts = e.hosts.map(h => (FN.db.country(h) || {}).name).filter(Boolean).join(' / ');
      out.push({ type: 'wc', id: 'wc' + e.year, title: 'Copa do Mundo ' + e.year, sub: 'Sede: ' + hosts, kw: 'copa mundo ' + e.year + ' ' + hosts + ' ' + FN.db.entityName(e.champion), url: '#/copa-do-mundo/' + e.year });
    });
    D.players.forEach(p => {
      out.push({ type: 'player', id: p.id, title: p.name, sub: FN.db.entityName(p.team) + ' · ' + p.nationality, kw: p.nationality, url: '#/artilharia?q=' + encodeURIComponent(p.name) });
    });
    D.news.forEach(n => {
      out.push({ type: 'news', id: n.id, title: n.title, sub: u.fmtDate(n.date), kw: [n.subtitle, n.category].join(' '), url: '#/noticia/' + n.id });
    });
    out.forEach(e => { e.nt = u.norm(e.title); e.nk = u.norm(e.kw || ''); });
    // remove duplicados de jogadores com o mesmo nome
    const seen = new Set();
    return out.filter(e => { if (e.type !== 'player') return true; const k = e.nt; if (seen.has(k)) return false; seen.add(k); return true; });
  }

  function query(q, perGroup) {
    if (!index) index = build();
    const nq = u.norm(q);
    if (!nq) return [];
    const toks = nq.split(' ');
    const res = [];
    index.forEach(e => {
      let score = 0, ok = true;
      for (const t of toks) {
        if (e.nt.indexOf(t) === 0) score += 100;
        else if (e.nt.indexOf(' ' + t) >= 0) score += 60;
        else if (e.nt.indexOf(t) >= 0) score += 30;
        else if (e.nk.indexOf(t) >= 0) score += 15;
        else { ok = false; break; }
      }
      if (ok) { if (e.nt === nq) score += 200; res.push({ e, score }); }
    });
    const groups = [];
    GROUPS.forEach(g => {
      const items = res.filter(r => r.e.type === g.type).sort((a, b) => b.score - a.score || a.e.title.localeCompare(b.e.title, 'pt-BR')).slice(0, perGroup || 5).map(r => r.e);
      if (items.length) groups.push({ type: g.type, label: g.label, items });
    });
    return groups;
  }

  function highlight(title, q) {
    const nt = u.norm(title), nq = u.norm(q).split(' ').filter(Boolean).sort((a, b) => b.length - a.length)[0];
    if (!nq || nt.length !== title.length) return u.esc(title);
    const i = nt.indexOf(nq);
    if (i < 0) return u.esc(title);
    return u.esc(title.slice(0, i)) + '<mark>' + u.esc(title.slice(i, i + nq.length)) + '</mark>' + u.esc(title.slice(i + nq.length));
  }

  function visual(e) {
    if (e.type === 'club') return FN.art.crest(e.ref, 26);
    if (e.type === 'team') return FN.art.flag(e.ref.country, { h: 16 });
    if (e.type === 'comp') return e.ref.country ? FN.art.flag(e.ref.country, { h: 16 }) : FN.art.icon('globe');
    if (e.type === 'wc') return FN.art.icon('trophy');
    if (e.type === 'player') return FN.art.icon('user');
    return FN.art.icon('list');
  }

  /**
   * Liga uma caixa de busca (input) a um painel de sugestões.
   * onNavigate(url) é chamado ao escolher um resultado (Enter/clique).
   */
  function mount(input, panel, onNavigate) {
    let items = [], active = -1, lastQ = '';
    const uid = 'sg' + Math.random().toString(36).slice(2, 7);
    input.setAttribute('role', 'combobox');
    input.setAttribute('aria-autocomplete', 'list');
    input.setAttribute('aria-expanded', 'false');
    input.setAttribute('aria-controls', uid);
    panel.id = uid; panel.setAttribute('role', 'listbox'); panel.setAttribute('aria-label', 'Sugestões de pesquisa');

    function close() { panel.hidden = true; input.setAttribute('aria-expanded', 'false'); input.removeAttribute('aria-activedescendant'); active = -1; }
    function open() { panel.hidden = false; input.setAttribute('aria-expanded', 'true'); }

    function render(q) {
      const groups = query(q);
      items = [];
      if (!groups.length) {
        panel.innerHTML = '<div class="search-empty" role="status">Nenhum resultado para “' + u.esc(q) + '”.<br><small>Tente outro nome, apelido ou ano (ex.: Corinthians, Real Madrid, Copa do Mundo 2002).</small></div>';
        open(); return;
      }
      let n = 0;
      panel.innerHTML = groups.map(g => '<div role="group" aria-label="' + u.esc(g.label) + '"><div class="search-group-title">' + u.esc(g.label) + '</div>' +
        g.items.map(e => { const id = uid + '-' + (n++); items.push(e); return '<div class="search-item" role="option" id="' + id + '" data-i="' + (n - 1) + '" aria-selected="false">' + visual(e) + '<span class="si-main"><span class="si-title">' + highlight(e.title, q) + '</span><span class="si-sub">' + u.esc(e.sub) + '</span></span></div>'; }).join('') + '</div>').join('');
      active = -1; open();
    }
    function setActive(i) {
      const els = panel.querySelectorAll('.search-item');
      if (!els.length) return;
      active = (i + els.length) % els.length;
      els.forEach((el, k) => el.setAttribute('aria-selected', k === active ? 'true' : 'false'));
      const a = els[active]; input.setAttribute('aria-activedescendant', a.id); a.scrollIntoView({ block: 'nearest' });
    }
    function choose(i) {
      const e = items[i]; if (!e) return;
      close(); input.value = ''; input.blur(); onNavigate(e.url);
    }

    const run = u.debounce(() => { const q = input.value; if (q.trim().length < 1) { close(); return; } lastQ = q; render(q); }, 120);
    input.addEventListener('input', run);
    input.addEventListener('focus', () => { if (input.value.trim()) run(); });
    input.addEventListener('keydown', ev => {
      if (ev.key === 'ArrowDown') { ev.preventDefault(); if (panel.hidden && input.value.trim()) render(input.value); setActive(active + 1); }
      else if (ev.key === 'ArrowUp') { ev.preventDefault(); setActive(active - 1); }
      else if (ev.key === 'Enter') {
        ev.preventDefault();
        if (panel.hidden && input.value.trim()) { render(input.value); }
        if (items.length) choose(active >= 0 ? active : 0);
      } else if (ev.key === 'Escape') { if (!panel.hidden) { ev.preventDefault(); close(); } else { input.value = ''; } }
    });
    panel.addEventListener('mousedown', ev => { ev.preventDefault(); });
    panel.addEventListener('click', ev => { const el = ev.target.closest('.search-item'); if (el) choose(+el.dataset.i); });
    panel.addEventListener('mousemove', ev => { const el = ev.target.closest('.search-item'); if (el && +el.dataset.i !== active) setActive(+el.dataset.i); });
    document.addEventListener('click', ev => { if (!panel.contains(ev.target) && ev.target !== input) close(); });
    input.addEventListener('blur', () => setTimeout(() => { if (document.activeElement !== input) close(); }, 150));
    close();
    return { close, render };
  }

  return { query, mount, build: () => { index = build(); return index.length; } };
})();
