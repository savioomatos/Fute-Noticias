/* Central de jogos (calendário) e detalhes da partida. Namespace: FN.pages.matches */
window.FN = window.FN || {};
FN.pages = FN.pages || {};

FN.pages.matches = (function () {
  const u = FN.u, html = u.html, raw = u.raw, db = FN.db, D = FN.data, icon = (n, o) => FN.art.icon(n, o);

  const ids = m => [typeof m.home === 'string' ? m.home : null, typeof m.away === 'string' ? m.away : null].filter(Boolean);

  function render(ctx) {
    ctx.title('Jogos');
    const all = db.allMatches();
    const today = u.todayISO();
    const q = ctx.query;
    const f = { date: q.data || today, mode: q.modo || 'dia', comp: q.campeonato || '', club: q.clube || '', status: q.status || '', fav: q.fav === '1' };
    const compOpts = u.uniq(all.map(m => m.comp)).map(db.comp).filter(Boolean);
    const clubOpts = u.uniq([].concat.apply([], all.map(ids))).map(db.entity).filter(Boolean).sort((a, b) => a.name.localeCompare(b.name, 'pt-BR'));

    ctx.root.innerHTML = html`<div class="container page">
      <div class="page-head"><div><nav class="breadcrumb" aria-label="Você está em"><a href="#/inicio">Início</a><span aria-hidden="true">/</span><span>Jogos</span></nav><h1>Central de jogos</h1><p>Calendário interativo com partidas reais documentadas (finais e mata-mata) e partidas demonstrativas geradas em torno da data de hoje, identificadas como Demo.</p></div></div>
      ${FN.ui.demoNotice('Não há uma fonte de dados ao vivo conectada: nenhuma partida é exibida como “ao vivo” sem confirmação. Os jogos “Demo” simulam os estados (agendada, em andamento, intervalo, encerrada, adiada e cancelada).')}
      <div class="calendar card card-pad mt-4">
        <div class="cal-nav"><button type="button" class="icon-btn" data-m="prev" aria-label="Dia anterior">${icon('chev-l')}</button>
          <div class="cal-current"><label class="sr-only" for="m-date">Selecionar data</label><input type="date" id="m-date" class="input" value="${f.date}"><button type="button" class="btn btn-sm" data-m="today">Hoje</button></div>
          <button type="button" class="icon-btn" data-m="next" aria-label="Próximo dia">${icon('chev-r')}</button></div>
        <div class="cal-strip" id="m-strip" role="group" aria-label="Dias próximos"></div>
        <div class="chips mt-4" role="group" aria-label="Modo de visualização">${[['dia', 'Por dia'], ['anteriores', 'Partidas anteriores'], ['proximas', 'Próximas partidas']].map(m => html`<button type="button" class="chip" data-m="mode" data-v="${m[0]}" aria-pressed="${String(f.mode === m[0])}">${m[1]}</button>`)}</div>
      </div>
      <form class="filters mt-4" id="mf" aria-label="Filtros de partidas">
        <div class="field"><label for="mf-comp">Campeonato</label><select id="mf-comp" class="select" name="comp"><option value="">Todos</option>${compOpts.map(c => html`<option value="${c.id}" ${f.comp === c.id ? 'selected' : ''}>${c.short}</option>`)}</select></div>
        <div class="field"><label for="mf-club">Clube / seleção</label><select id="mf-club" class="select" name="club"><option value="">Todos</option>${clubOpts.map(c => html`<option value="${c.id}" ${f.club === c.id ? 'selected' : ''}>${c.name}</option>`)}</select></div>
        <div class="field"><label for="mf-status">Status</label><select id="mf-status" class="select" name="status"><option value="">Todos</option>${Object.keys(D.statusLabels).map(k => html`<option value="${k}" ${f.status === k ? 'selected' : ''}>${D.statusLabels[k]}</option>`)}</select></div>
        <div class="field"><label class="check" style="min-height:40px"><input type="checkbox" name="fav" ${f.fav ? 'checked' : ''}> Somente favoritos</label></div>
        <div class="field"><button type="button" class="btn btn-ghost" data-m="clear">Limpar filtros</button></div>
      </form>
      <div class="results-bar" id="m-count" aria-live="polite"></div>
      <div id="m-list" class="mlist"></div>
    </div>`.s;

    const form = ctx.root.querySelector('#mf'), list = ctx.root.querySelector('#m-list'), count = ctx.root.querySelector('#m-count'), strip = ctx.root.querySelector('#m-strip'), dateEl = ctx.root.querySelector('#m-date');
    form.addEventListener('submit', e => e.preventDefault());

    function base() {
      const favClubs = FN.storage.favs.list('clubs'), favTeams = FN.storage.favs.list('teams');
      return all.filter(m => (!f.comp || m.comp === f.comp) && (!f.club || ids(m).indexOf(f.club) >= 0) && (!f.status || m.status === f.status) && (!f.fav || ids(m).some(i => favClubs.indexOf(i) >= 0 || favTeams.indexOf(i) >= 0)));
    }
    function drawStrip(b) {
      const days = []; for (let i = -3; i <= 3; i++) days.push(u.addDays(f.date, i));
      strip.innerHTML = days.map(d => { const n = b.filter(m => m.date === d).length; return html`<button type="button" class="cal-day" data-m="day" data-d="${d}" aria-pressed="${String(d === f.date)}" aria-label="${u.fmtDate(d, 'long')}, ${n} ${u.plural(n, 'partida', 'partidas')}"><span class="cd-w">${u.fmtDate(d, 'day').split(' ')[0].replace(',', '')}</span><span class="cd-n num">${d.slice(8)}</span><span class="cd-c">${n ? n + ' jogo' + (n > 1 ? 's' : '') : '—'}</span>${d === today ? html`<i class="cd-today">hoje</i>` : ''}</button>`.s; }).join('');
    }
    function groupHtml(ms, withDate) {
      const byDate = withDate ? u.groupBy(ms, m => m.date) : { x: ms };
      return Object.keys(byDate).map(d => {
        const byComp = u.groupBy(byDate[d], m => m.comp);
        return html`${withDate ? html`<h3 class="mday">${u.fmtDate(d, 'long')}</h3>` : ''}${Object.keys(byComp).map(cid => { const c = db.comp(cid); return html`<section class="mgroup" aria-label="${c ? c.name : cid}"><header class="mgroup-head"><span class="comp-mark sm" style="--cc:${FN.cards.compColor(cid)}" aria-hidden="true">${FN.cards.compCode(cid)}</span><a href="${cid === 'world-cup' ? '#/copa-do-mundo' : '#/campeonato/' + cid}">${c ? c.name : cid}</a><span class="muted small">${byComp[cid].length} ${u.plural(byComp[cid].length, 'partida', 'partidas')}</span></header>${byComp[cid].map(m => FN.cards.matchRow(m))}</section>`; })}`.s;
      }).join('');
    }
    function draw() {
      const b = base();
      dateEl.value = f.date;
      ctx.root.querySelectorAll('[data-m="mode"]').forEach(x => x.setAttribute('aria-pressed', String(x.dataset.v === f.mode)));
      strip.hidden = f.mode !== 'dia'; drawStrip(b);
      let ms;
      if (f.mode === 'dia') ms = b.filter(m => m.date === f.date);
      else if (f.mode === 'anteriores') ms = b.filter(m => m.date < today).sort((a, z) => (a.date < z.date ? 1 : -1)).slice(0, 40);
      else ms = b.filter(m => m.date >= today).sort((a, z) => (a.date > z.date ? 1 : -1)).slice(0, 40);
      count.innerHTML = html`<span><strong>${ms.length}</strong> ${u.plural(ms.length, 'partida', 'partidas')} ${f.mode === 'dia' ? 'em ' + u.fmtDate(f.date, 'long') : f.mode === 'anteriores' ? '(anteriores a hoje)' : '(a partir de hoje)'}</span><span>${ms.some(m => m.demo) ? 'Inclui partidas demonstrativas (Demo).' : ''}</span>`.s;
      if (ms.length) { list.innerHTML = groupHtml(ms, f.mode !== 'dia'); return; }
      const prev = b.filter(m => m.date < f.date).sort((a, z) => (a.date < z.date ? 1 : -1))[0], nxt = b.filter(m => m.date > f.date).sort((a, z) => (a.date > z.date ? 1 : -1))[0];
      list.innerHTML = FN.ui.empty({ icon: 'calendar', title: 'Nenhuma partida encontrada para este recorte.', text: 'Não há partidas cadastradas com os filtros selecionados nesta data. Tente outro dia ou limpe os filtros.', actions: raw(
        (prev ? '<button type="button" class="btn" data-m="day" data-d="' + prev.date + '">← Jogo anterior (' + u.esc(u.fmtDate(prev.date, 'dm')) + ')</button> ' : '') + (nxt ? '<button type="button" class="btn" data-m="day" data-d="' + nxt.date + '">Próximo jogo (' + u.esc(u.fmtDate(nxt.date, 'dm')) + ') →</button> ' : '') + '<button type="button" class="btn btn-primary" data-m="clear">Limpar filtros</button>') }).s;
    }
    function sync() { ctx.setQuery({ data: f.date === today ? '' : f.date, modo: f.mode === 'dia' ? '' : f.mode, campeonato: f.comp, clube: f.club, status: f.status, fav: f.fav ? '1' : '' }); draw(); }
    form.addEventListener('change', () => { f.comp = form.comp.value; f.club = form.club.value; f.status = form.status.value; f.fav = form.fav.checked; sync(); });
    dateEl.addEventListener('change', () => { if (dateEl.value) { f.date = dateEl.value; f.mode = 'dia'; sync(); } });
    ctx.root.addEventListener('click', ev => {
      const b = ev.target.closest('[data-m]'); if (!b) return;
      const a = b.dataset.m;
      if (a === 'prev') { f.date = u.addDays(f.date, -1); f.mode = 'dia'; }
      else if (a === 'next') { f.date = u.addDays(f.date, 1); f.mode = 'dia'; }
      else if (a === 'today') { f.date = today; f.mode = 'dia'; }
      else if (a === 'day') { f.date = b.dataset.d; f.mode = 'dia'; }
      else if (a === 'mode') { f.mode = b.dataset.v; }
      else if (a === 'clear') { f.comp = f.club = f.status = ''; f.fav = false; form.comp.value = form.club.value = form.status.value = ''; form.fav.checked = false; }
      sync();
    });
    const onFav = () => { if (f.fav) draw(); };
    document.addEventListener('fn:favs', onFav); ctx.onCleanup(() => document.removeEventListener('fn:favs', onFav));
    draw();
    FN.ui.observe(ctx.root);
  }

  /* ---------- Detalhes da partida (modal) ---------- */
  function sideInfo(ref) {
    const e = db.resolveRef(ref);
    if (e.colors) {
      const ctry = db.country(e.country);
      return html`<div class="card card-pad stack" style="gap:var(--s-2)"><div class="ent">${FN.art.crest(e, 36)}<a href="#/clube/${e.id}" data-modal-close><strong>${e.name}</strong></a></div><dl class="dl-grid" style="grid-template-columns:1fr 1fr"><div><dt>País</dt><dd>${ctry ? ctry.name : '—'}</dd></div><div><dt>Fundação</dt><dd>${e.founded || '—'}</dd></div><div><dt>Estádio</dt><dd>${e.stadium || '—'}</dd></div><div><dt>Títulos na base</dt><dd>${db.titlesOf(e.id).length}</dd></div></dl></div>`;
    }
    if (e.kind === 'team') return html`<div class="card card-pad stack" style="gap:var(--s-2)"><div class="ent">${FN.art.flag(e.country, { h: 20 })}<strong>${e.name}</strong></div><dl class="dl-grid" style="grid-template-columns:1fr 1fr"><div><dt>Confederação</dt><dd>${e.confederation}</dd></div><div><dt>Copas conquistadas</dt><dd>${db.count(e.id, 'world-cup')}</dd></div></dl></div>`;
    return html`<div class="card card-pad"><div class="ent">${FN.art.badge(e, 28)}<strong>${e.name}</strong></div><p class="small muted mt-4">Informações detalhadas não disponíveis na base atual.</p></div>`;
  }

  function openMatch(id) {
    const m = db.allMatches().find(x => x.id === id);
    if (!m) { FN.toast.show('Partida não encontrada.', { type: 'warn' }); return; }
    const h = db.resolveRef(m.home), a = db.resolveRef(m.away), c = db.comp(m.comp);
    const sc = FN.cards.scoreText(m);
    const evIcon = t => t === 'goal' ? icon('ball', { size: 16 }) : t === 'red' ? raw('<span class="card-ev red"></span>') : t === 'yellow' ? raw('<span class="card-ev yellow"></span>') : icon('info', { size: 16 });
    const h2h = db.allMatches().filter(x => x.id !== m.id && !x.demo && !m.demo && ((x.home === m.home && x.away === m.away) || (x.home === m.away && x.away === m.home)));
    FN.modal.open({ size: 'lg', title: (c ? c.short + ' · ' : '') + (m.stage || 'Partida'), html: html`
      ${m.demo ? FN.ui.demoNotice('Esta partida e todos os seus dados (placar, eventos e estatísticas) são fictícios.') : ''}
      <div class="scoreboard${m.demo ? ' mt-4' : ''}">
        <div class="sb-team">${FN.art.badge(h, 56)}<strong>${h.name}</strong></div>
        <div class="sb-mid"><span class="sb-score num">${m.hs != null ? m.hs + ' – ' + m.as : 'x'}</span>${FN.cards.statusBadge(m)}${m.pens ? html`<span class="small muted">Pênaltis: ${m.pens[0]}–${m.pens[1]}</span>` : ''}${m.aet && !m.pens ? html`<span class="small muted">Após prorrogação</span>` : ''}</div>
        <div class="sb-team">${FN.art.badge(a, 56)}<strong>${a.name}</strong></div>
      </div>
      <p class="center small muted mt-4">${m.date ? u.fmtDate(m.date, 'long') : ''}${m.time ? ' · ' + m.time : ''}${m.stadium ? ' · ' + m.stadium : ''}</p>
      ${m.note ? html`<p class="center small mt-4">${m.note}</p>` : ''}
      <h3 class="h-plain mday">Placar e autores dos gols</h3>
      ${m.events && m.events.length ? html`<ul class="events">${m.events.map(e => html`<li class="ev ev-${e.side}"><span class="ev-min num">${e.min ? e.min + '’' : '—'}</span><span class="ev-ic">${evIcon(e.type)}</span><span><strong>${e.player || ''}</strong>${e.text ? ' — ' + e.text : ''}${e.type === 'goal' ? html` <span class="muted small">(${e.side === 'home' ? h.name : a.name})</span>` : ''}</span></li>`)}</ul>` : html`<p class="muted">${m.hs === 0 && m.as === 0 ? 'Partida sem gols no tempo regulamentar.' : 'Eventos e autores dos gols não estão disponíveis na base atual.'}</p>`}
      <h3 class="h-plain mday">Estatísticas</h3>
      ${m.stats ? html`${FN.charts.matchStat('Posse de bola', m.stats.poss[0], m.stats.poss[1], '%')}${FN.charts.matchStat('Finalizações', m.stats.shots[0], m.stats.shots[1])}${FN.charts.matchStat('Finalizações no alvo', m.stats.onTarget[0], m.stats.onTarget[1])}${FN.charts.matchStat('Escanteios', m.stats.corners[0], m.stats.corners[1])}${FN.charts.matchStat('Faltas', m.stats.fouls[0], m.stats.fouls[1])}${FN.charts.matchStat('Cartões amarelos', m.stats.yellow[0], m.stats.yellow[1])}` : html`<p class="muted">Estatísticas não estão disponíveis na base atual para esta partida.</p>`}
      <h3 class="h-plain mday">Informações dos participantes</h3>
      <div class="grid grid-2">${sideInfo(m.home)}${sideInfo(m.away)}</div>
      <h3 class="h-plain mday">Escalações</h3><p class="muted">Escalações não estão disponíveis na base atual.</p>
      <h3 class="h-plain mday">Histórico de confrontos</h3>
      ${h2h.length ? html`<div class="list-plain">${h2h.map(x => html`<button type="button" class="list-item" data-action="open-match" data-id="${x.id}"><span>${u.fmtDate(x.date)} — ${db.resolveRef(x.home).name} ${FN.cards.scoreText(x)} ${db.resolveRef(x.away).name}</span>${icon('chev-r', { size: 16 })}</button>`)}</div>` : html`<p class="muted">Histórico de confrontos não cadastrado na base atual.</p>`}
      <div class="mt-5 small muted">${m.demo ? FN.ui.kind('demo') : FN.cards.sourceLine(m.dataKind, m.verifiedAt, m.sources)}</div>
      <div class="row-wrap mt-4"><button type="button" class="btn btn-sm" data-action="share" data-title="${h.name} x ${a.name}" data-url="#/jogos?data=${m.date}">${icon('share', { size: 15 })} Compartilhar</button></div>` });
  }

  return { render, openMatch };
})();
