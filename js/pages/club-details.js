/* Página individual de clube. Namespace: FN.pages.club */
window.FN = window.FN || {};
FN.pages = FN.pages || {};

FN.pages.club = (function () {
  const u = FN.u, html = u.html, raw = u.raw, db = FN.db, D = FN.data, icon = (n, o) => FN.art.icon(n, o);
  const CAT_COLOR = { 'national-league': '#FACC15', 'national-cup': '#CBD5E1', continental: '#22C55E', world: '#38BDF8' };

  function render(ctx) {
    const c = db.club(ctx.params.id);
    if (!c) {
      ctx.title('Clube não encontrado');
      ctx.root.innerHTML = html`<div class="container page">${FN.ui.empty({ icon: 'search', title: 'Este clube não foi encontrado.', text: 'O endereço pode estar incorreto ou o clube ainda não faz parte da base.', actions: raw('<a class="btn btn-primary" href="#/clubes">Explorar clubes</a> <a class="btn btn-ghost" href="#/inicio">Voltar ao início</a>') })}</div>`.s;
      return;
    }
    ctx.title(c.name);
    const ex = D.clubExtra[c.id] || {};
    const ctry = db.country(c.country);
    const comp = c.league ? db.comp(c.league) : null;
    const byComp = db.titlesByCompetition(c.id);
    const total = u.sum(byComp, x => x.count);
    const nat = byComp.filter(x => ['national-league', 'national-cup'].indexOf(x.category) >= 0), intl = byComp.filter(x => ['continental', 'world'].indexOf(x.category) >= 0);
    const light = x => (x === '#FFFFFF' ? '#CBD5E1' : x === '#000000' ? '#475569' : x);
    const accent = light(c.colors[0]);

    ctx.root.innerHTML = html`<div class="container page club-page" style="--c1:${accent};--c2:${light(c.colors[1] || c.colors[0])}">
      <nav class="breadcrumb" aria-label="Você está em"><a href="#/inicio">Início</a><span aria-hidden="true">/</span><a href="#/clubes">Clubes</a><span aria-hidden="true">/</span><span>${c.name}</span></nav>
      <header class="club-hero card">
        <div class="club-hero-crest">${FN.art.crest(c, 112)}</div>
        <div class="min0">
          <div class="row-wrap muted small" style="margin-bottom:6px">${FN.art.flag(c.country, { h: 14 })}<span>${ctry ? ctry.name : ''}</span><span aria-hidden="true">·</span><span>${c.city}</span>${comp ? html`<span aria-hidden="true">·</span><a href="#/campeonato/${comp.id}">${comp.short}</a>` : ''}</div>
          <h1 class="h-plain club-title">${c.name}</h1>
          ${ex.nicknames && ex.nicknames.length ? html`<p class="muted">Apelidos: ${ex.nicknames.join(', ')}</p>` : ''}
          <div class="row-wrap mt-4"><span class="titles-count" style="font-size:var(--fs-xl)">${icon('trophy', { size: 20 })} ${total} ${u.plural(total, 'título', 'títulos')} na base</span> ${FN.ui.kind('static')}</div>
        </div>
        <div class="club-hero-actions">${FN.ui.favBtn('clubs', c.id, { large: true, name: c.name })}<button type="button" class="btn btn-sm" data-action="share" data-title="${c.name}" data-url="#/clube/${c.id}">${icon('share', { size: 15 })} Compartilhar</button><a class="btn btn-sm btn-primary" href="#/comparar?a=${c.id}">${icon('swap', { size: 15 })} Comparar</a></div>
      </header>
      <nav class="anchor-nav" aria-label="Seções do clube">${[['info', 'Informações'], ['titulos', 'Sala de troféus'], ['historico', 'Histórico de títulos'], ['stats', 'Estatísticas'], ['jogos', 'Partidas'], ['noticias', 'Notícias']].map(a => html`<a class="chip" href="#" data-anchor="${a[0]}">${a[1]}</a>`)}</nav>

      <section class="section" id="sec-info" aria-labelledby="h-info">
        <div class="section-head"><h2 id="h-info">Informações gerais</h2></div>
        <div class="split"><div class="card card-pad"><dl class="dl-grid">
          <div><dt>Nome oficial</dt><dd>${ex.official || c.name}</dd></div><div><dt>Nome popular</dt><dd>${c.name}</dd></div>
          <div><dt>Apelidos</dt><dd>${ex.nicknames && ex.nicknames.length ? ex.nicknames.join(', ') : 'Não disponível na base atual'}</dd></div>
          <div><dt>País</dt><dd>${ctry ? ctry.name : '—'}</dd></div><div><dt>Cidade</dt><dd>${c.city || '—'}</dd></div>
          <div><dt>Ano de fundação</dt><dd>${c.founded || 'Não disponível'}</dd></div>
          <div><dt>Estádio</dt><dd>${c.stadium || 'Não disponível'}</dd></div>
          <div><dt>Capacidade (aprox.)</dt><dd>${c.capacity ? u.fmtInt(c.capacity) + ' lugares' : 'Não disponível'}</dd></div>
          <div><dt>Cores</dt><dd class="row-wrap">${c.colors.map(h => html`<span class="swatch" style="background:${h}" title="${h}" aria-label="Cor ${h}"></span>`)}<span class="muted small">${c.colors.join(' · ')}</span></dd></div>
          <div><dt>Campeonato</dt><dd>${comp ? html`<a href="#/campeonato/${comp.id}">${comp.name}</a>` : 'Clube histórico ou de outra liga'}</dd></div>
          <div><dt>Site oficial</dt><dd>${ex.site ? html`<a href="${ex.site}" target="_blank" rel="noopener noreferrer">${ex.site.replace(/^https?:\/\//, '')} ${icon('external', { size: 12 })}</a>` : 'Não disponível'}</dd></div>
        </dl></div>
        <div class="card card-pad"><div class="card-title">Breve história</div><p>${ex.history || 'Texto histórico ainda não cadastrado para este clube. Os dados institucionais (fundação, estádio, cidade) vêm da base estática do portal.'}</p></div></div>
      </section>

      <section class="section" id="sec-titulos" aria-labelledby="h-room">
        <div class="section-head"><div><span class="eyebrow">Interativo</span><h2 id="h-room">Sala de troféus</h2><p>Clique em um troféu para ver todos os anos da conquista.</p></div></div>
        ${byComp.length ? html`<div class="trophy-room stagger" role="list">${byComp.map((x, i) => html`<button type="button" class="trophy-tile" role="listitem" style="--i:${i};--tc:${CAT_COLOR[x.category] || '#FACC15'}" data-action="trophy" data-club="${c.id}" data-comp="${x.compId}" aria-label="${x.comp.short}: ${x.count} ${u.plural(x.count, 'título', 'títulos')}. Ver anos">${FN.art.trophy(CAT_COLOR[x.category] || '#FACC15', 64)}<span class="tt-count num">${x.count}</span><span class="tt-name">${x.comp.short}</span><span class="tt-cat">${db.CAT_LABEL[x.category]}</span></button>`)}</div>`
          : FN.ui.empty({ icon: 'trophy', title: 'Nenhum título cadastrado para este clube na base atual.', text: 'A base registra campeonatos nacionais, a Copa do Brasil e as competições continentais/mundiais. Títulos estaduais e de outras copas nacionais ainda não foram cadastrados.', actions: raw('<a class="btn btn-primary" href="#/ranking">Ver ranking de títulos</a>') })}
      </section>

      <section class="section" id="sec-historico" aria-labelledby="h-hist">
        <div class="section-head"><div><h2 id="h-hist">Histórico de títulos</h2><p>Quantidade, anos, categoria e fonte de cada competição.</p></div></div>
        <div class="stack">
          ${titleGroup('Títulos nacionais', 'Campeonato nacional, copa nacional e supercopa (somente o que está cadastrado).', nat, 'Nenhum título nacional cadastrado.')}
          ${titleGroup('Títulos internacionais', 'Libertadores, Champions League, Sul-Americana, Europa League, Mundial de Clubes e demais competições documentadas.', intl, 'Nenhum título internacional cadastrado.')}
          <div class="card card-pad"><h3 class="h-plain" style="font-size:var(--fs-lg)">Títulos estaduais e regionais</h3>${FN.ui.empty({ icon: 'info', title: 'Esta informação não está disponível na base atual.', text: c.country === 'br' ? 'Os campeonatos estaduais e regionais (Paulista, Carioca, Mineiro, Gaúcho etc.) ainda não foram cadastrados — veja o README para adicionar novos títulos.' : 'Não se aplica ou ainda não foi cadastrado.' })}</div>
        </div>
      </section>

      <section class="section" id="sec-stats" aria-labelledby="h-stats">${statsSection(c)}</section>

      <section class="section" id="sec-jogos" aria-labelledby="h-games">${gamesSection(c)}</section>

      <section class="section" id="sec-noticias" aria-labelledby="h-news">
        <div class="section-head"><h2 id="h-news">Notícias relacionadas</h2></div>
        ${(() => { const n = D.news.filter(x => x.clubs.indexOf(c.id) >= 0).sort((a, b) => (a.date < b.date ? 1 : -1)); return n.length ? html`<div class="grid grid-3">${n.slice(0, 6).map(x => FN.cards.newsCard(x))}</div>` : FN.ui.empty({ icon: 'list', title: 'Ainda não existem notícias relacionadas a este clube.', actions: raw('<a class="btn btn-primary" href="#/noticias">Ver todas as notícias</a>') }); })()}
      </section>
    </div>`.s;

    ctx.root.addEventListener('click', ev => {
      const a = ev.target.closest('[data-anchor]');
      if (a) { ev.preventDefault(); const el = ctx.root.querySelector('#sec-' + a.dataset.anchor); if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 150, behavior: FN.ui.reduceMotion() ? 'auto' : 'smooth' }); }
    });
    FN.ui.observe(ctx.root);
  }

  function titleGroup(title, hint, list, emptyText) {
    return html`<div class="card card-pad"><h3 class="h-plain" style="font-size:var(--fs-lg)">${title}</h3><p class="small muted" style="margin-bottom:var(--s-3)">${hint}</p>
      ${list.length ? html`<div class="stack" style="gap:var(--s-3)">${list.map(x => html`<div class="title-row"><div class="tr-head"><strong>${x.comp.name}</strong><span class="tag tag-green">${db.CAT_LABEL[x.category]}</span><span class="titles-count">${icon('trophy', { size: 14 })} ${x.count}</span></div>${FN.cards.yearChips(x.items)}<div class="small muted">${FN.cards.sourceLine(x.comp.dataKind || 'static', null, x.comp.sources)}${x.comp.id !== x.compId ? '' : ''}</div></div>`)}</div>` : html`<p class="muted">${emptyText}</p>`}</div>`;
  }

  function statsSection(c) {
    const info = db.clubLatestSeason(c.id);
    const header = html`<div class="section-head"><div><h2 id="h-stats">Estatísticas do clube</h2><p>Dados da temporada documentada mais recente em que o clube aparece.</p></div></div>`;
    if (!info) return html`${header}${FN.ui.empty({ icon: 'chart', title: 'Ainda não existem estatísticas disponíveis para este clube.', text: 'Este clube não aparece em nenhuma temporada documentada na base atual.', actions: raw('<a class="btn btn-primary" href="#/campeonatos">Explorar campeonatos</a>') })}`;
    const r = info.row, comp = db.comp(info.comp), s = db.season(info.comp, info.season);
    const seasons = db.seasonsOf(info.comp).map(se => ({ se, row: db.clubSeasonRow(c.id, info.comp, se.id) })).filter(x => x.row).sort((a, b) => (a.se.id < b.se.id ? -1 : 1));
    const hasWDL = r.w != null, hasGoals = r.gf != null;
    return html`${header}
      <p class="small muted mb-4">${comp.name} · temporada ${info.season} ${FN.ui.kind(s.dataKind, s.verifiedAt)}${s.coverage !== 'completa' ? html` <span class="tag tag-demo">Cobertura parcial</span>` : ''}</p>
      <div class="grid grid-4 mb-5">${FN.cards.statTile(r.pos + 'º', 'Posição na temporada')}${FN.cards.statTile(r.p, 'Jogos')}${FN.cards.statTile(r.pts, 'Pontos')}${FN.cards.statTile(r.ppct != null ? u.fmtNum(r.ppct, 1) + '%' : '—', 'Aproveitamento')}</div>
      <div class="grid grid-2">
        <div class="card chart-card"><h3>Vitórias, empates e derrotas</h3><p class="chart-sub">Campanha em ${comp.short} ${info.season}</p>${hasWDL ? FN.charts.donut([{ label: 'Vitórias', value: r.w, color: 'var(--green)' }, { label: 'Empates', value: r.d, color: 'var(--yellow)' }, { label: 'Derrotas', value: r.l, color: 'var(--red)' }], { title: 'Resultados', centerLabel: 'jogos' }) : html`<p class="muted">V/E/D não disponíveis na base atual para este clube.</p>`}</div>
        <div class="card chart-card"><h3>Gols e saldo</h3><p class="chart-sub">Gols marcados × sofridos</p>${hasGoals ? html`${FN.charts.hbar([{ label: 'Marcados', value: r.gf, color: 'var(--green)' }, { label: 'Sofridos', value: r.ga, color: 'var(--red)' }], { max: Math.max(r.gf, r.ga) })}<p class="mt-4 num"><strong>Saldo:</strong> ${u.fmtSigned(r.gd)} · <strong>Média de gols:</strong> ${u.fmtNum(r.gf / r.p, 2)} por jogo</p><div class="mt-4"><span class="small muted">Aproveitamento</span>${FN.charts.progress(r.ppct || 0, 'var(--green)', 'Aproveitamento')}</div>` : html`<p class="muted">Gols não disponíveis na base atual para esta temporada. Saldo: ${u.fmtSigned(r.gd)}.</p>${r.ppct != null ? html`<div class="mt-4"><span class="small muted">Aproveitamento: ${u.fmtNum(r.ppct, 1)}%</span>${FN.charts.progress(r.ppct, 'var(--green)', 'Aproveitamento')}</div>` : ''}`}</div>
      </div>
      ${seasons.length > 1 ? html`<div class="card chart-card mt-5"><h3>Desempenho por temporada</h3><p class="chart-sub">Pontos e posição em ${comp.short}</p>${FN.charts.vbar(seasons.map(x => ({ label: x.se.label + ' · ' + x.row.pos + 'º', value: x.row.pts, tt: x.se.label + ': ' + x.row.pos + 'º lugar, ' + x.row.pts + ' pontos' })))}</div>` : ''}
      <p class="small muted mt-4">${FN.cards.sourceLine(s.dataKind, s.verifiedAt, s.sources)}</p>`;
  }

  function gamesSection(c) {
    const all = db.allMatches().filter(m => (typeof m.home === 'string' && m.home === c.id) || (typeof m.away === 'string' && m.away === c.id));
    const next = all.filter(m => m.status !== 'FT' && m.status !== 'CAN').sort((a, b) => (a.date > b.date ? 1 : -1)).slice(0, 4);
    const last = all.filter(m => m.status === 'FT').sort((a, b) => (a.date < b.date ? 1 : -1)).slice(0, 5);
    const demo = all.some(m => m.demo);
    return html`<div class="section-head"><div><h2 id="h-games">Últimas e próximas partidas</h2></div></div>
      ${demo ? FN.ui.demoNotice() : ''}
      <div class="grid grid-2 mt-4"><div><h3 class="h-plain mday" style="margin-top:0">Próximas</h3>${next.length ? next.map(m => FN.cards.matchRow(m)) : html`<p class="muted small">Nenhuma partida futura cadastrada.</p>`}</div>
      <div><h3 class="h-plain mday" style="margin-top:0">Últimas</h3>${last.length ? last.map(m => FN.cards.matchRow(m)) : html`<p class="muted small">Nenhuma partida encerrada cadastrada.</p>`}</div></div>`;
  }

  /** Modal com todos os anos de uma competição para um clube. */
  function openTrophy(clubId, compId) {
    const x = db.titlesByCompetition(clubId).find(t => t.compId === compId); const c = db.club(clubId);
    if (!x) return;
    FN.modal.open({ title: x.comp.name + ' — ' + c.name, html: html`<div class="row-wrap" style="margin-bottom:var(--s-4)">${FN.art.trophy(CAT_COLOR[x.category] || '#FACC15', 56)}<div><div class="num" style="font:800 2rem var(--font-display)">${x.count} ${u.plural(x.count, 'título', 'títulos')}</div><span class="tag tag-green">${db.CAT_LABEL[x.category]}</span></div></div>
      ${FN.cards.yearChips(x.items)}${x.items.some(i => i.note) ? html`<ul class="sources-list mt-4">${x.items.filter(i => i.note).map(i => html`<li><strong>${i.season}:</strong> ${i.note}</li>`)}</ul>` : ''}
      <div class="mt-4 small muted">${FN.cards.sourceLine(x.comp.dataKind || 'static', null, x.comp.sources)}</div>` });
  }

  return { render, openTrophy };
})();
