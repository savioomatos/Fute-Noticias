/*
 * Cartões e blocos reutilizáveis. Todas as funções retornam HTML seguro (FN.u.Raw). Namespace: FN.cards
 */
window.FN = window.FN || {};

FN.cards = (function () {
  const u = FN.u, html = u.html, raw = u.raw, db = FN.db, D = FN.data, icon = (n, o) => FN.art.icon(n, o);

  const COMP_STYLE = {
    brasileirao: ['#16A34A', 'BRA'], 'premier-league': ['#8B5CF6', 'PL'], laliga: ['#F97316', 'LL'], bundesliga: ['#DC2626', 'BUN'],
    'serie-a': ['#0EA5E9', 'SA'], 'ligue-1': ['#2563EB', 'L1'], 'world-cup': ['#B45309', 'WC'], 'champions-league': ['#1D4ED8', 'UCL'],
    libertadores: ['#D97706', 'LIB'], 'mundial-clubes': ['#0F766E', 'MC'], 'copa-america': ['#15803D', 'CA'], euro: ['#4F46E5', 'EUR'],
    'copa-do-brasil': ['#15803D', 'CDB'], 'europa-league': ['#EA580C', 'UEL'], 'sul-americana': ['#0369A1', 'SUL']
  };
  function compColor(id) { return (COMP_STYLE[id] || ['#22C55E', '??'])[0]; }
  function compCode(id) { return (COMP_STYLE[id] || [0, String(id).slice(0, 3).toUpperCase()])[1]; }

  /** Entidade (clube, seleção ou nome livre) com escudo/bandeira. opts: size, link (default true), cls */
  function entity(ref, opts) {
    opts = opts || {};
    const e = db.resolveRef(ref);
    const size = opts.size || 24;
    const badge = FN.art.badge(e, size);
    const name = e.short && opts.short ? e.short : e.name;
    const href = (opts.link !== false && e.id) ? (e.kind === 'team' ? '#/copa-do-mundo?selecao=' + e.id : (e.colors ? '#/clube/' + e.id : null)) : null;
    const label = href ? html`<a href="${href}" class="ent-name">${name}</a>` : html`<span class="ent-name">${name}</span>`;
    return html`<span class="ent ${opts.cls || ''}">${badge}${label}</span>`;
  }

  function statusBadge(m) {
    const k = m.status === 'LIVE' ? 'live' : m.status === 'HT' ? 'live' : m.status === 'FT' ? 'ft' : m.status === 'NS' ? 'ns' : m.status === 'PST' ? 'pst' : 'can';
    let label = D.statusLabels[m.status] || m.status;
    if (m.status === 'LIVE' && m.minute) label = m.minute + '’';
    if (m.demo && (m.status === 'LIVE' || m.status === 'HT')) label += ' (demo)';
    return html`<span class="status status-${k}">${label}</span>`;
  }

  function scoreText(m) {
    if (m.hs == null || m.as == null) return null;
    return m.hs + ' – ' + m.as + (m.pens ? ' (' + m.pens[0] + '–' + m.pens[1] + ' pên.)' : '') + (m.aet && !m.pens ? ' (prorr.)' : '');
  }

  /** Cartão da barra de partidas. */
  function matchChip(m) {
    const h = db.resolveRef(m.home), a = db.resolveRef(m.away);
    const c = db.comp(m.comp);
    const done = m.status === 'FT';
    const hw = done && (m.hs > m.as || (m.pens && m.pens[0] > m.pens[1])), aw = done && (m.as > m.hs || (m.pens && m.pens[1] > m.pens[0]));
    const when = m.date ? u.fmtDate(m.date, 'dm') + (m.time ? ' · ' + m.time : '') : '';
    return html`<button type="button" class="match-chip" data-action="open-match" data-id="${m.id}" aria-label="${h.name} contra ${a.name}. ${D.statusLabels[m.status]}. Ver detalhes">
      <span class="mc-top"><span class="truncate">${c ? c.short : ''}${m.demo ? html` <span class="tag tag-demo">Demo</span>` : ''}</span>${statusBadge(m)}</span>
      <span class="mc-row${hw ? ' is-winner' : aw ? ' is-loser' : ''}"><span class="ent">${FN.art.badge(h, 22)}<span class="ent-name">${h.name}</span></span><span class="mc-score">${m.hs != null ? m.hs : ''}</span></span>
      <span class="mc-row${aw ? ' is-winner' : hw ? ' is-loser' : ''}"><span class="ent">${FN.art.badge(a, 22)}<span class="ent-name">${a.name}</span></span><span class="mc-score">${m.as != null ? m.as : ''}</span></span>
      <span class="mc-top"><span>${when}</span><span class="truncate">${m.pens ? 'Pênaltis ' + m.pens[0] + '–' + m.pens[1] : ''}</span></span>
    </button>`;
  }

  /** Linha de partida para a central de jogos. */
  function matchRow(m) {
    const h = db.resolveRef(m.home), a = db.resolveRef(m.away);
    const sc = scoreText(m);
    return html`<button type="button" class="mrow" data-action="open-match" data-id="${m.id}" aria-label="${h.name} ${sc ? sc : 'contra'} ${a.name}. ${D.statusLabels[m.status]}">
      <span class="mrow-time num">${m.time || (m.status === 'FT' ? 'Enc.' : '—')}</span>
      <span class="mrow-teams">
        <span class="ent mrow-home"><span class="ent-name">${h.name}</span>${FN.art.badge(h, 26)}</span>
        <span class="mrow-score num">${sc ? raw(u.esc(m.hs) + '<i>–</i>' + u.esc(m.as)) : 'x'}</span>
        <span class="ent mrow-away">${FN.art.badge(a, 26)}<span class="ent-name">${a.name}</span></span>
      </span>
      <span class="mrow-info"><span class="muted truncate">${m.stage || ''}</span><span class="muted truncate">${m.stadium || ''}</span></span>
      <span class="mrow-status">${statusBadge(m)}${m.demo ? html` <span class="tag tag-demo">Demo</span>` : ''}</span>
    </button>`;
  }

  /** Cartão de campeonato (liga nacional ou internacional). */
  function compCard(c) {
    const seasonId = db.defaultSeason(c.id);
    const rows = seasonId ? db.standings(c.id, seasonId) : null;
    const leader = rows && rows[0] ? db.club(rows[0].club) : null;
    const rank = db.ranking({ groups: [c.group], entity: c.entity === 'team' ? 'team' : 'club' })[0];
    const rankEnt = rank ? db.entity(rank.id) : null;
    const isWC = c.id === 'world-cup';
    const href = isWC ? '#/copa-do-mundo' : '#/campeonato/' + c.id;
    const ctry = c.country ? db.country(c.country) : null;
    return html`<article class="card comp-card card-hover" style="--cc:${compColor(c.id)}">
      <div class="comp-card-head">
        <span class="comp-mark" aria-hidden="true">${compCode(c.id)}</span>
        <div class="min0"><h3><a href="${href}">${c.short === c.name ? c.name : c.short}</a></h3>
          <span class="where">${c.country ? FN.art.flag(c.country, { h: 14 }) : icon('globe', { size: 16 })} ${c.region}</span></div>
        <span class="comp-fav">${FN.ui.favBtn('comps', c.id, { name: c.short })}</span>
      </div>
      <dl>
        <div><dt>Temporada</dt><dd>${seasonId ? seasonId : (isWC ? 'Até 2026' : 'Histórico')}</dd></div>
        <div><dt>${c.entity === 'team' ? 'Seleções' : 'Clubes'}</dt><dd>${c.clubCount ? c.clubCount : (isWC ? '48 (2026)' : '—')}</dd></div>
        <div><dt>${seasonId ? 'Líder da temporada' : 'Último campeão'}</dt><dd>${leader ? entity(leader.id, { size: 18, link: false }) : lastChampion(c)}</dd></div>
        <div><dt>Maior campeão</dt><dd>${rankEnt ? html`${entity(rankEnt.id, { size: 18, link: false })} <span class="muted">(${rank.total})</span>` : '—'}</dd></div>
      </dl>
      <div class="cc-actions"><a class="btn btn-primary btn-sm" href="${href}">Explorar ${icon('arrow-r', { size: 14 })}</a></div>
    </article>`;
  }
  function lastChampion(c) {
    const ts = (db.titles.filter(t => t.comp === c.id || (c.includes || []).indexOf(t.comp) >= 0)).sort((a, b) => b.year - a.year)[0];
    return ts ? html`${entity(ts.who, { size: 18, link: false })} <span class="muted">(${ts.season})</span>` : raw('—');
  }

  /** Cartão de notícia. opts: featured */
  function newsCard(n, opts) {
    opts = opts || {};
    const cat = D.newsCategories.find(c => c.id === n.category);
    const clubRel = n.clubs && n.clubs[0] ? db.club(n.clubs[0]) : null;
    const compRel = n.comps && n.comps[0] ? db.comp(n.comps[0]) : null;
    return html`<article class="card news-card card-hover${opts.featured ? ' is-featured' : ''}">
      <div class="thumb">${FN.ui.img(FN.art.newsArt(n.art), 'Ilustração: ' + n.title, { w: 800, h: 450 })}<span class="tag">${cat ? cat.label : ''}</span></div>
      <div class="nc-body">
        <div class="row-wrap muted small"><time datetime="${n.date}">${u.fmtDate(n.date)}</time>${compRel ? html`<span aria-hidden="true">·</span><span>${compRel.short}</span>` : ''}${clubRel ? html`<span aria-hidden="true">·</span><span>${clubRel.name}</span>` : ''}</div>
        <h3><a href="#/noticia/${n.id}">${n.title}</a></h3>
        <p>${db.interpolate(n.summary)}</p>
        <div class="nc-foot"><span class="truncate">${n.kind === 'noticia' && n.source ? 'Fonte: ' + n.source.name : n.author}</span>${FN.ui.favBtn('news', n.id, { name: 'Notícia' })}</div>
      </div>
    </article>`;
  }

  /** Cartão de clube. */
  function clubCard(c, opts) {
    opts = opts || {};
    const ctry = db.country(c.country);
    const comp = c.league ? db.comp(c.league) : null;
    const nat = db.titles.filter(t => t.who === c.id && ['national-league', 'national-cup'].indexOf(db.categoryOf(t.comp)) >= 0).length;
    const intl = db.titles.filter(t => t.who === c.id && ['continental', 'world'].indexOf(db.categoryOf(t.comp)) >= 0).length;
    return html`<article class="card club-card card-hover" style="--c1:${c.colors[0]}">
      <div class="cc-top">${FN.art.crest(c, 48)}<div class="min0"><h3><a href="#/clube/${c.id}">${c.name}</a></h3><span class="muted small">${ctry ? FN.art.flag(c.country, { h: 12 }) : ''} ${ctry ? ctry.name : ''}${c.city ? ' · ' + c.city : ''}</span></div>${FN.ui.favBtn('clubs', c.id, { name: c.name })}</div>
      <dl>
        <div><dt>Campeonato</dt><dd>${comp ? comp.short : 'Histórico / outro'}</dd></div>
        <div><dt>Fundação</dt><dd>${c.founded || '—'}</dd></div>
        <div><dt>Estádio</dt><dd class="truncate">${c.stadium || '—'}</dd></div>
        <div><dt>Títulos nac./int.</dt><dd><span class="titles-count">${icon('trophy', { size: 15 })}${nat} / ${intl}</span></dd></div>
      </dl>
      <div class="cc-foot"><span class="muted small">${nat + intl} títulos na base</span><a class="link-btn" href="#/clube/${c.id}">Detalhes ${icon('arrow-r', { size: 14 })}</a></div>
    </article>`;
  }

  function statTile(num, label, opts) {
    opts = opts || {};
    const n = typeof num === 'number' ? html`<span class="st-num num" data-count="${num}" ${opts.dec ? html`data-dec="${opts.dec}"` : ''}>0</span>` : html`<span class="st-num">${num}</span>`;
    return html`<div class="card stat-tile reveal">${n}<span class="st-label">${label}</span></div>`;
  }

  /** Metadados de uma conquista (anos). */
  function yearChips(items) {
    return html`<div class="chips">${items.map(t => html`<span class="tag ${t.note ? 'tag-info' : ''}" ${t.note ? html`data-tip="${t.note}" tabindex="0"` : ''}>${t.season}</span>`)}</div>`;
  }

  function sourceLine(dataKind, verifiedAt, sources) {
    const list = (sources || []).map(id => D.sourcesById[id]).filter(Boolean);
    return html`<div class="row-wrap small muted">${FN.ui.kind(dataKind, verifiedAt)}${list.length ? html`<span>Fonte${list.length > 1 ? 's' : ''}: ${list.map((s, i) => html`${i ? ', ' : ''}${s.url ? html`<a href="${s.url}" target="_blank" rel="noopener noreferrer">${s.name}</a>` : s.name}`)}</span>` : ''}${verifiedAt ? html`<span>· verificado em ${u.fmtDate(verifiedAt)}</span>` : ''}</div>`;
  }

  return { compColor, compCode, entity, statusBadge, scoreText, matchChip, matchRow, compCard, newsCard, clubCard, statTile, yearChips, sourceLine };
})();
