/* Copa do Mundo FIFA: visão geral, linha do tempo, ranking de seleções e página de cada edição. Namespace: FN.pages.worldCup */
window.FN = window.FN || {};
FN.pages = FN.pages || {};

FN.pages.worldCup = (function () {
  const u = FN.u, html = u.html, raw = u.raw, db = FN.db, D = FN.data, icon = (n, o) => FN.art.icon(n, o);
  const WC = D.worldCup, EDS = WC.editions;

  const tm = ref => db.resolveRef(ref);
  const teamInline = (ref, size) => { const e = tm(ref); return html`<span class="ent">${FN.art.badge(e, size || 20)}<span class="ent-name">${e.name}</span></span>`; };
  const hostsText = ed => ed.hosts.map(h => (db.country(h) || {}).name).filter(Boolean).join(' / ');
  const hostFlags = ed => ed.hosts.map(h => FN.art.flag(h, { h: 14 }));
  const hostContinents = ed => u.uniq(ed.hosts.map(h => (db.country(h) || {}).continent).filter(Boolean));
  function finalText(ed) {
    if (ed.noFinal) return 'Sem final: ' + ed.finalScore[0] + '–' + ed.finalScore[1] + ' no jogo decisivo';
    return ed.finalScore[0] + '–' + ed.finalScore[1] + (ed.pens ? ' (pên. ' + ed.pens[0] + '–' + ed.pens[1] + ')' : '') + (ed.aet && !ed.pens ? ' (prorr.)' : '');
  }
  function finalistsText(ed) { return db.entityName(ed.champion) + ' ' + finalText(ed) + ' ' + db.entityName(ed.runnerUp); }
  function scorerText(ed) { const t = ed.topScorer; return t.name + ' — ' + t.goals + (t.goals === 1 ? ' gol' : ' gols') + (t.team ? ' (' + db.entityName(t.team) + ')' : ''); }

  /* ---------- Ranking de seleções ---------- */
  function teamTable() {
    const m = {};
    const add = (id, k) => { if (!id) return; const r = m[id] || (m[id] = { id, ref: tm(id), titles: [], vice: [], third: 0, fourth: 0 }); if (k === 'c') r.titles.push(null); };
    const rows = {};
    EDS.forEach(ed => {
      [['c', ed.champion], ['r', ed.runnerUp], ['t', ed.third && ed.third.id], ['f', ed.fourth && ed.fourth.id]].forEach(([k, id]) => {
        if (!id) return; const r = rows[id] || (rows[id] = { id, titles: [], vice: [], third: [], fourth: [] });
        if (k === 'c') r.titles.push(ed.year); else if (k === 'r') r.vice.push(ed.year); else if (k === 't') r.third.push(ed.year); else r.fourth.push(ed.year);
      });
    });
    return Object.keys(rows).map(k => rows[k]).sort((a, b) => b.titles.length - a.titles.length || b.vice.length - a.vice.length || b.third.length - a.third.length || db.entityName(a.id).localeCompare(db.entityName(b.id), 'pt-BR'));
  }
  function bestText(r) { return r.titles.length ? 'Campeão' : r.vice.length ? 'Vice-campeão' : r.third.length ? '3º lugar' : '4º lugar'; }

  /* ---------- Página principal ---------- */
  function renderMain(ctx) {
    ctx.title('Copa do Mundo FIFA');
    const q = ctx.query;
    const f = { year: q.ano || '', team: q.selecao || '', host: q.sede || '', cont: q.continente || '', champ: q.campeao || '', dec: q.decada || '' };
    const teams = teamTable();
    const allTeams = u.uniq(EDS.reduce((a, ed) => a.concat([ed.champion, ed.runnerUp, ed.third && ed.third.id, ed.fourth && ed.fourth.id]), []).filter(Boolean));
    const hostsAll = u.uniq([].concat.apply([], EDS.map(e => e.hosts))).map(db.country).filter(Boolean).sort((a, b) => a.name.localeCompare(b.name, 'pt-BR'));
    const champs = u.uniq(EDS.map(e => e.champion));
    const decades = u.uniq(EDS.map(e => Math.floor(e.year / 10) * 10));
    const last = EDS[EDS.length - 1];
    const lastChamp = db.team(last.champion);
    const formats = u.uniq(EDS.map(e => e.teams)).sort((a, b) => a - b);

    ctx.root.innerHTML = html`<div class="wc-page">
      <section class="wc-hero"><div class="container">
        <nav class="breadcrumb" aria-label="Você está em"><a href="#/inicio">Início</a><span aria-hidden="true">/</span><span>Copa do Mundo</span></nav>
        <span class="eyebrow">Seção especial</span>
        <h1>Copa do Mundo <span class="gold">FIFA</span></h1>
        <p class="wc-lead">Da primeira edição em Montevidéu (1930) ao título da Espanha em 2026: ${EDS.length} edições, ${teams.filter(t => t.titles.length).length} campeões diferentes, recordes e curiosidades documentadas.</p>
        <div class="grid grid-4 wc-stats">${FN.cards.statTile(EDS.length, 'Edições (1930–2026)')}${FN.cards.statTile(teams.filter(t => t.titles.length).length, 'Seleções campeãs')}${FN.cards.statTile(u.sum(EDS.filter(e => e.goals), e => e.goals), 'Gols nas edições com total cadastrado')}${FN.cards.statTile(48, 'Seleções em 2026')}</div>
        <div class="row-wrap mt-5"><a class="btn btn-primary btn-lg" href="#/copa-do-mundo/${last.year}">Última edição: ${last.year}</a><a class="btn btn-ghost btn-lg" href="#wc-timeline" data-wc-scroll="wc-timeline">Linha do tempo</a><span class="small muted">${lastChamp.name} campeã ${FN.art.flag(lastChamp.country, { h: 12 })} · ${FN.ui.kind('verified', D.TODAY_BUILD)}</span></div>
      </div></section>

      <div class="container page" style="padding-top:var(--s-6)">
        <section class="section" aria-labelledby="h-wc-info"><div class="section-head"><div><span class="eyebrow">Informações gerais</span><h2 id="h-wc-info">História, formatos e recordes</h2></div></div>
          <div class="split"><div class="stack">
            <div class="card card-pad"><div class="card-title">A competição</div><dl class="dl-grid">
              <div><dt>Primeira edição</dt><dd>1930 — Uruguai (campeão: Uruguai)</dd></div><div><dt>Periodicidade</dt><dd>A cada quatro anos</dd></div>
              <div><dt>Edições não disputadas</dt><dd>${WC.notHeld.map(n => n.year + ' (' + n.reason + ')').join('; ')}</dd></div>
              <div><dt>Formatos (nº de seleções)</dt><dd>${formats.join(', ')} seleções ao longo da história</dd></div>
              <div style="grid-column:1/-1"><dt>Resumo do formato por época</dt><dd>1930–1938 mata-mata/grupos curtos · 1950 quadrangular final · 1954–1970 grupos + mata-mata (16) · 1974–1978 duas fases de grupos · 1982–1994 (24) · 1998–2022 (32) · 2026 (48 seleções, 104 jogos).</dd></div></dl>
              <p class="small muted mt-4">${FN.cards.sourceLine('static', null, ['fifa', 'rsssf'])}</p></div>
            <div class="card card-pad"><div class="card-title">Recordes históricos</div><ul class="sources-list">${WC.records.map(r => html`<li><strong>${r.label}:</strong> ${r.value}</li>`)}</ul>
              <div class="card-title" style="margin-top:var(--s-4)">Maiores artilheiros de todos os tempos</div>
              ${FN.charts.hbar(WC.wcTopScorersAllTime.map(t => ({ value: t.goals, label: t.name, color: 'var(--yellow)', labelHtml: html`${FN.art.flag(db.team(t.team).country, { h: 14 })}<span>${t.name}</span>`, display: t.goals + ' gols' })), { max: WC.wcTopScorersAllTime[0].goals })}
              <p class="small muted mt-4">Mbappé e Messi: totais até a Copa de 2026 segundo a ESPN (<a href="https://www.espn.com/soccer/story/_/id/49394546/fifa-world-cup-2026-stats-kylian-mbappe-tops-lionel-messi-22-michael-olise-breaks-pele-record-7-jude-bellingham-7-most-ever-england" target="_blank" rel="noopener noreferrer">fonte</a>).</p></div>
          </div>
          <div class="card card-pad"><div class="card-title">Curiosidades documentadas</div><ul class="wc-facts">${WC.facts.map(x => html`<li>${x}</li>`)}</ul></div></div>
        </section>

        <section class="section" id="wc-timeline" aria-labelledby="h-wc-tl"><div class="section-head"><div><span class="eyebrow">Interativo</span><h2 id="h-wc-tl">Linha do tempo das edições</h2><p>Selecione uma edição para ver o painel completo. Use os filtros para refinar.</p></div></div>
          <form class="filters" id="wf" aria-label="Filtros das edições">
            <div class="field"><label for="wf-year">Ano</label><select id="wf-year" class="select" name="year"><option value="">Todos</option>${EDS.map(e => html`<option value="${e.year}" ${f.year === String(e.year) ? 'selected' : ''}>${e.year}</option>`)}</select></div>
            <div class="field"><label for="wf-team">Seleção (top 4)</label><select id="wf-team" class="select" name="team"><option value="">Todas</option>${allTeams.map(db.team).sort((a, b) => a.name.localeCompare(b.name, 'pt-BR')).map(t => html`<option value="${t.id}" ${f.team === t.id ? 'selected' : ''}>${t.name}</option>`)}</select></div>
            <div class="field"><label for="wf-host">País-sede</label><select id="wf-host" class="select" name="host"><option value="">Todos</option>${hostsAll.map(c => html`<option value="${c.id}" ${f.host === c.id ? 'selected' : ''}>${c.name}</option>`)}</select></div>
            <div class="field"><label for="wf-cont">Continente da sede</label><select id="wf-cont" class="select" name="cont"><option value="">Todos</option>${u.uniq([].concat.apply([], EDS.map(hostContinents))).map(c => html`<option ${f.cont === c ? 'selected' : ''}>${c}</option>`)}</select></div>
            <div class="field"><label for="wf-champ">Campeão</label><select id="wf-champ" class="select" name="champ"><option value="">Todos</option>${champs.map(db.team).sort((a, b) => a.name.localeCompare(b.name, 'pt-BR')).map(t => html`<option value="${t.id}" ${f.champ === t.id ? 'selected' : ''}>${t.name}</option>`)}</select></div>
            <div class="field"><label for="wf-dec">Década</label><select id="wf-dec" class="select" name="dec"><option value="">Todas</option>${decades.map(d => html`<option value="${d}" ${f.dec === String(d) ? 'selected' : ''}>${d}s</option>`)}</select></div>
            <div class="field"><button type="button" class="btn btn-ghost" data-w="clear">Limpar filtros</button></div>
          </form>
          <div class="results-bar" id="w-count" aria-live="polite"></div>
          <div class="timeline" id="w-timeline" role="list" aria-label="Edições da Copa do Mundo"></div>
          <div id="w-table"></div>
        </section>

        <section class="section" aria-labelledby="h-wc-teams"><div class="section-head"><div><span class="eyebrow">Seleções</span><h2 id="h-wc-teams">Ranking de seleções</h2><p>Títulos, vice-campeonatos e melhor desempenho entre as quatro primeiras colocações de cada edição cadastrada.</p></div></div>
          ${f.team ? html`<div class="notice notice-info mb-4">${icon('info')}<div>Destacando <strong>${db.entityName(f.team)}</strong>. <a href="#/copa-do-mundo">Remover destaque</a></div></div>` : ''}
          <div class="table-wrap"><table class="table"><caption class="sr-only">Ranking de seleções na Copa do Mundo</caption><thead><tr><th scope="col">#</th><th scope="col" class="l">Seleção</th><th scope="col">Títulos</th><th scope="col" class="l">Anos das conquistas</th><th scope="col">Vices</th><th scope="col">Participações</th><th scope="col">Melhor desempenho</th><th scope="col"><span class="sr-only">Favoritar</span></th></tr></thead>
          <tbody>${teams.map((r, i) => { const e = db.team(r.id); return html`<tr class="${f.team === r.id ? 'is-hl' : ''}"><td class="num">${i + 1}</td><td class="l">${FN.cards.entity(r.id, { size: 22, link: false })}</td><td class="pts num">${r.titles.length}</td><td class="l small" style="white-space:normal;min-width:170px">${r.titles.length ? r.titles.join(', ') : '—'}</td><td class="num">${r.vice.length}${r.vice.length ? html`<span class="small muted" style="display:block">${r.vice.join(', ')}</span>` : ''}</td><td class="num">${D.wcParticipations[r.id] != null ? D.wcParticipations[r.id] : html`<span class="muted" data-tip="Número de participações não cadastrado na base" tabindex="0">—</span>`}</td><td>${bestText(r)}</td><td>${FN.ui.favBtn('teams', r.id, { name: e.name })}</td></tr>`; })}</tbody></table></div>
          <p class="small muted mt-4">Participações (até 2022) só estão cadastradas para algumas seleções; “Melhor desempenho” considera apenas as quatro primeiras colocações de cada edição.</p>
        </section>
      </div></div>`.s;

    const form = ctx.root.querySelector('#wf'), tl = ctx.root.querySelector('#w-timeline'), count = ctx.root.querySelector('#w-count'), table = ctx.root.querySelector('#w-table');
    form.addEventListener('submit', e => e.preventDefault());
    function matches(ed) {
      return (!f.year || String(ed.year) === f.year) && (!f.team || [ed.champion, ed.runnerUp, ed.third && ed.third.id, ed.fourth && ed.fourth.id].indexOf(f.team) >= 0) && (!f.host || ed.hosts.indexOf(f.host) >= 0)
        && (!f.cont || hostContinents(ed).indexOf(f.cont) >= 0) && (!f.champ || ed.champion === f.champ) && (!f.dec || String(Math.floor(ed.year / 10) * 10) === f.dec);
    }
    function draw() {
      const list = EDS.filter(matches);
      count.innerHTML = html`<span><strong>${list.length}</strong> ${u.plural(list.length, 'edição', 'edições')}</span><span>Em 1942 e 1946 não houve Copa (Segunda Guerra Mundial).</span>`.s;
      if (!list.length) { tl.innerHTML = ''; table.innerHTML = FN.ui.empty({ icon: 'search', title: 'Nenhuma edição encontrada com os filtros selecionados.', actions: raw('<button type="button" class="btn btn-primary" data-w="clear">Limpar filtros</button>') }).s; return; }
      tl.innerHTML = list.map((ed, i) => {
        const c = db.team(ed.champion);
        const gap = (i > 0 && ed.year - list[i - 1].year > 4 && !(f.year || f.team || f.host || f.cont || f.champ || f.dec)) ? '<div class="tl-gap" role="listitem" aria-label="Sem Copa em 1942 e 1946"><span>1942<br>1946</span><small>sem Copa</small></div>' : '';
        return gap + html`<a class="tl-item" role="listitem" href="#/copa-do-mundo/${ed.year}" aria-label="Copa de ${ed.year}, sede ${hostsText(ed)}, campeão ${c.name}"><span class="tl-year num">${ed.year}</span><span class="tl-flag">${FN.art.flag(c.country, { h: 22 })}</span><span class="tl-champ">${c.name}</span><span class="tl-host small muted">${hostsText(ed)}</span><span class="tl-final small num">${finalText(ed)}</span></a>`.s;
      }).join('');
      table.innerHTML = html`<div class="table-wrap mt-5"><table class="table"><caption class="sr-only">Histórico das edições da Copa do Mundo</caption><thead><tr><th scope="col" class="l">Ano</th><th scope="col" class="l">País-sede</th><th scope="col" class="l">Campeão</th><th scope="col" class="l">Vice</th><th scope="col" class="l">3º lugar</th><th scope="col" class="l">4º lugar</th><th scope="col">Final</th><th scope="col" class="l">Artilheiro</th><th scope="col" class="l">Melhor jogador</th><th scope="col">Seleções</th><th scope="col">Jogos</th><th scope="col">Gols</th></tr></thead>
        <tbody>${list.map(ed => html`<tr><td class="l num"><a href="#/copa-do-mundo/${ed.year}"><strong>${ed.year}</strong></a></td><td class="l"><span class="ent">${hostFlags(ed)}<span class="ent-name">${hostsText(ed)}</span></span></td><td class="l">${teamInline(ed.champion)}</td><td class="l">${teamInline(ed.runnerUp)}</td><td class="l">${ed.third ? teamInline(ed.third) : '—'}</td><td class="l">${ed.fourth ? teamInline(ed.fourth) : '—'}</td><td class="num">${finalText(ed)}</td><td class="l small" style="white-space:normal;min-width:180px">${scorerText(ed)}</td><td class="l small">${ed.bestPlayer ? ed.bestPlayer.name : html`<span class="muted" data-tip="A Bola de Ouro só passou a ser concedida em 1982" tabindex="0">—</span>`}</td><td class="num">${ed.teams}</td><td class="num">${ed.matches}</td><td class="num">${u.fmtInt(ed.goals)}</td></tr>`)}</tbody></table></div><p class="small muted mt-4">“—” indica informação não concedida/disponível (ex.: Bola de Ouro antes de 1982; total de gols de 2026 ainda não cadastrado). ${FN.ui.kind('static')}</p>`.s;
    }
    function sync() {
      Object.assign(f, { year: form.year.value, team: form.team.value, host: form.host.value, cont: form.cont.value, champ: form.champ.value, dec: form.dec.value });
      ctx.setQuery({ ano: f.year, selecao: f.team, sede: f.host, continente: f.cont, campeao: f.champ, decada: f.dec }); draw();
    }
    form.addEventListener('change', sync);
    ctx.root.addEventListener('click', ev => {
      if (ev.target.closest('[data-w="clear"]')) { Object.keys(f).forEach(k => { f[k] = ''; }); Array.from(form.elements).forEach(el => { if (el.tagName === 'SELECT') el.value = ''; }); sync(); }
      const s = ev.target.closest('[data-wc-scroll]'); if (s) { ev.preventDefault(); const el = ctx.root.querySelector('#' + s.dataset.wcScroll); if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 150, behavior: FN.ui.reduceMotion() ? 'auto' : 'smooth' }); }
    });
    draw(); FN.ui.observe(ctx.root);
  }

  /* ---------- Chaveamento ---------- */
  function bracket(ed) {
    if (!ed.knockout) return '';
    const main = ed.knockout.filter(r => r.round !== '3º lugar'), third = ed.knockout.find(r => r.round === '3º lugar');
    const winner = m => (m.sa > m.sb ? m.a : m.sb > m.sa ? m.b : (m.pens ? (m.pens[0] > m.pens[1] ? m.a : m.b) : null));
    const box = m => {
      const w = winner(m); const cell = (t, s, p) => { const e = tm(t); const win = w && (w.id ? w.id === (t && t.id) : w.name === (t && t.name)); return html`<div class="b-team${win ? ' win' : ''}" data-team="${e.id || e.name}">${FN.art.badge(e, 16)}<span class="b-name">${e.name}</span><span class="b-score num">${s}${p != null ? html`<sup>(${p})</sup>` : ''}</span></div>`; };
      return html`<div class="b-match" role="group" aria-label="${tm(m.a).name} ${m.sa} a ${m.sb} ${tm(m.b).name}${m.pens ? ', pênaltis ' + m.pens[0] + ' a ' + m.pens[1] : ''}">${cell(m.a, m.sa, m.pens ? m.pens[0] : null)}${cell(m.b, m.sb, m.pens ? m.pens[1] : null)}${m.note ? html`<div class="b-note">${m.note}</div>` : ''}</div>`;
    };
    return html`<div class="bracket-wrap"><p class="small muted mb-4">Clique em uma seleção para destacar a sua trajetória. Placares após prorrogação aparecem com a observação; pênaltis entre parênteses.</p>
      <div class="bracket" id="bracket">${main.map(r => html`<div class="b-round"><h4 class="b-title">${r.round}</h4><div class="b-matches">${r.matches.map(box)}</div></div>`)}</div>
      ${third ? html`<div class="b-third"><h4 class="b-title">${third.round}</h4>${third.matches.map(box)}</div>` : ''}</div>`;
  }

  /* ---------- Página de uma edição ---------- */
  function renderEdition(ctx) {
    const ed = EDS.find(e => String(e.year) === ctx.params.year);
    if (!ed) {
      ctx.title('Edição não encontrada');
      ctx.root.innerHTML = html`<div class="container page">${FN.ui.empty({ icon: 'search', title: 'Esta edição da Copa do Mundo não foi encontrada.', text: 'A Copa não foi disputada em 1942 e 1946 (Segunda Guerra Mundial), e a base cobre as edições de 1930 a 2026.', actions: raw('<a class="btn btn-primary" href="#/copa-do-mundo">Ver todas as edições</a> <a class="btn btn-ghost" href="#/inicio">Voltar ao início</a>') })}</div>`.s;
      return;
    }
    ctx.title('Copa do Mundo ' + ed.year);
    const i = EDS.indexOf(ed), prev = EDS[i - 1], next = EDS[i + 1];
    const champ = tm(ed.champion), run = tm(ed.runnerUp);
    const finalMatch = db.allMatches().find(m => m.comp === 'world-cup' && m.id.indexOf('wc' + ed.year + '-') === 0 && /final/i.test(m.id) && !/semi|quartas|oitavas/.test(m.id));
    const players = D.players.filter(p => p.comp === 'world-cup' && p.season === String(ed.year));
    const podiumItems = [[1, ed.champion], [2, ed.runnerUp], [3, ed.third], [4, ed.fourth]];
    ctx.root.innerHTML = html`<div class="wc-page"><section class="wc-hero wc-edition"><div class="container">
      <nav class="breadcrumb" aria-label="Você está em"><a href="#/inicio">Início</a><span aria-hidden="true">/</span><a href="#/copa-do-mundo">Copa do Mundo</a><span aria-hidden="true">/</span><span>${ed.year}</span></nav>
      <span class="eyebrow">Edição ${i + 1} de ${EDS.length}</span>
      <h1>Copa <span class="gold">${ed.year}</span></h1>
      <p class="wc-lead"><span class="ent">${hostFlags(ed)}</span> ${hostsText(ed)} · campeã: <strong>${champ.name}</strong> ${FN.art.flag(champ.country, { h: 14 })}</p>
      <div class="row-wrap mt-4">${FN.ui.kind(ed.dataKind, ed.verifiedAt)}<button type="button" class="btn btn-sm" data-action="share" data-title="Copa do Mundo ${ed.year}" data-url="#/copa-do-mundo/${ed.year}">${icon('share', { size: 15 })} Compartilhar</button></div>
      <div class="row-wrap between mt-5"><a class="btn btn-sm btn-ghost ${prev ? '' : 'is-off'}" ${prev ? html`href="#/copa-do-mundo/${prev.year}"` : 'aria-disabled="true"'}>← ${prev ? prev.year : 'Primeira edição'}</a><a class="btn btn-sm btn-ghost" href="#/copa-do-mundo">Todas as edições</a><a class="btn btn-sm btn-ghost ${next ? '' : 'is-off'}" ${next ? html`href="#/copa-do-mundo/${next.year}"` : 'aria-disabled="true"'}>${next ? next.year : 'Edição mais recente'} →</a></div>
    </div></section>
    <div class="container page" style="padding-top:var(--s-6)">
      <div class="grid grid-4 mb-5">${FN.cards.statTile(ed.teams, 'Seleções')}${FN.cards.statTile(ed.matches, 'Partidas')}${ed.goals != null ? FN.cards.statTile(ed.goals, 'Gols') : FN.cards.statTile('—', 'Gols (não cadastrado)')}${ed.goals != null ? FN.cards.statTile(u.fmtNum(ed.goals / ed.matches, 2), 'Gols por jogo') : FN.cards.statTile('—', 'Média de gols')}</div>
      <div class="split"><div class="stack">
        <div class="card card-pad"><div class="card-title">Colocação final</div><ol class="wc-podium">${podiumItems.map(p => html`<li class="wcp wcp-${p[0]}"><span class="wcp-pos num">${p[0]}º</span>${p[1] ? teamInline(p[1], 28) : '—'}<span class="muted small">${p[0] === 1 ? 'Campeão' : p[0] === 2 ? 'Vice-campeão' : p[0] === 3 ? 'Terceiro lugar' : 'Quarto lugar'}</span></li>`)}</ol>
          ${ed.year === 1930 ? html`<p class="small muted mt-4">Em 1930 não houve disputa de 3º lugar; EUA e Iugoslávia perderam as semifinais.</p>` : ''}</div>
        <div class="card card-pad"><div class="card-title">A final</div>
          ${ed.noFinal ? html`<div class="notice notice-info mb-4">${icon('info')}<div><strong>Esta edição não teve uma final convencional.</strong> O título foi decidido em um quadrangular final em pontos corridos; o jogo decisivo foi ${champ.name} ${ed.finalScore[0]}–${ed.finalScore[1]} ${run.name}.</div></div>` : ''}
          <div class="wc-final"><span class="ent">${FN.art.badge(champ, 36)}<strong>${champ.name}</strong></span><span class="wc-final-score num">${ed.finalScore[0]} – ${ed.finalScore[1]}</span><span class="ent">${FN.art.badge(run, 36)}<strong>${run.name}</strong></span></div>
          <p class="center small muted">${ed.pens ? 'Decidida nos pênaltis (' + ed.pens[0] + '–' + ed.pens[1] + ').' : ed.aet ? 'Decidida na prorrogação.' : ed.noFinal ? 'Jogo decisivo do quadrangular final.' : 'Decidida no tempo regulamentar.'}</p>
          ${finalMatch ? html`<div class="row-wrap mt-4" style="justify-content:center"><button type="button" class="btn btn-sm" data-action="open-match" data-id="${finalMatch.id}">Detalhes da final</button></div>` : ''}</div>
        ${ed.groups ? html`<div class="card card-pad"><div class="card-title">Fase de grupos (pontos)</div><div class="grid grid-4" style="gap:var(--s-3)">${ed.groups.map(g => html`<div class="gtable"><h4>Grupo ${g.letter}</h4>${g.teams.map((t, k) => html`<div class="g-row${k < 2 ? ' adv' : ''}">${teamInline(t.ref, 16)}<span class="num">${t.pts}</span></div>`)}</div>`)}</div><p class="small muted mt-4">Os dois primeiros de cada grupo avançaram. Somente pontos estão cadastrados (jogos e saldo de gols não).</p></div>` : html`<div class="card card-pad"><div class="card-title">Fase de grupos</div>${FN.ui.empty({ icon: 'info', title: 'Esta informação não está disponível na base atual.', text: 'A fase de grupos desta edição ainda não foi cadastrada. Ela está disponível para 2018 e 2022.' })}</div>`}
      </div>
      <div class="stack">
        <div class="card card-pad"><div class="card-title">Destaques individuais</div><dl class="dl-grid" style="grid-template-columns:1fr">
          <div><dt>Artilheiro${ed.topScorer.shared ? 's' : ''}</dt><dd>${scorerText(ed)}</dd></div>
          <div><dt>Melhor jogador (Bola de Ouro)</dt><dd>${ed.bestPlayer ? ed.bestPlayer.name + ' (' + db.entityName(ed.bestPlayer.team) + ')' : 'Prêmio não concedido nesta edição (criado em 1982)'}</dd></div>
          <div><dt>País-sede</dt><dd>${hostsText(ed)}</dd></div></dl></div>
        <div class="card card-pad"><div class="card-title">Formato</div><p>${ed.format}</p><p class="mt-4">${ed.note}</p><div class="mt-4">${FN.cards.sourceLine(ed.dataKind, ed.verifiedAt, ed.sources)}</div></div>
        <div class="card card-pad"><div class="card-title">Artilharia da edição</div>${players.length ? html`<div class="list-plain">${players.sort((a, b) => b.goals - a.goals).map((p, k) => html`<div class="list-item"><span class="ent">${FN.art.avatar(24)}<span><strong>${p.name}</strong><span class="small muted" style="display:block">${db.entityName(p.team)}</span></span></span><strong class="num">${p.goals}</strong></div>`)}</div>` : html`<p class="muted small">Lista completa não cadastrada; destaque: ${scorerText(ed)}.</p>`}</div>
      </div></div>
      <section class="section" aria-labelledby="h-bracket"><div class="section-head"><div><span class="eyebrow">Fases eliminatórias</span><h2 id="h-bracket">Chaveamento</h2></div></div>
        ${ed.knockout ? bracket(ed) : FN.ui.empty({ icon: 'info', title: 'Esta informação não está disponível na base atual.', text: ed.year === 1950 ? 'Em 1950 não houve fase eliminatória: o título saiu de um quadrangular final.' : ed.year <= 1986 && [1974, 1978].indexOf(ed.year) >= 0 ? 'Nesta edição a fase seguinte aos grupos foi disputada em grupos, e não em mata-mata; o chaveamento não se aplica e as partidas não estão cadastradas.' : 'O chaveamento desta edição ainda não foi cadastrado na base.' })}
      </section></div></div>`.s;

    const br = ctx.root.querySelector('#bracket');
    if (br) br.addEventListener('click', ev => {
      const t = ev.target.closest('[data-team]'); if (!t) return;
      const id = t.dataset.team; const on = !t.classList.contains('hl');
      br.querySelectorAll('[data-team]').forEach(x => x.classList.toggle('hl', on && x.dataset.team === id));
      br.querySelectorAll('.b-match').forEach(m => m.classList.toggle('dim', on && !m.querySelector('.hl')));
    });
    FN.ui.observe(ctx.root);
  }

  return { renderMain, renderEdition };
})();
