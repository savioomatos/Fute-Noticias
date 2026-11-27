/* Quiz de futebol. Namespace: FN.pages.quiz */
window.FN = window.FN || {};
FN.pages = FN.pages || {};

FN.pages.quiz = (function () {
  const u = FN.u, html = u.html, raw = u.raw, D = FN.data, icon = (n, o) => FN.art.icon(n, o);
  const DIFFS = [['facil', 'Fácil', 10], ['medio', 'Médio', 15], ['dificil', 'Difícil', 20], ['misto', 'Misto', null]];
  const PTS = { facil: 10, medio: 15, dificil: 20 };
  const ROUND = 10;

  function shuffle(a) { const r = a.slice(); for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; }
  const key = (cat, diff) => cat + '|' + diff;
  const letter = i => 'ABCD'.charAt(i);

  function render(ctx) {
    ctx.title('Quiz de futebol');
    const cats = [{ id: 'todas', label: 'Todas as categorias' }].concat(D.quizCategories);
    const setup = { cat: 'todas', diff: 'misto' };
    let game = null;

    ctx.root.innerHTML = '<div class="container page" style="max-width:860px"><div id="quiz"></div></div>';
    const root = ctx.root.querySelector('#quiz');

    const pool = (cat, diff) => D.quizQuestions.filter(q => (cat === 'todas' || q.cat === cat) && (diff === 'misto' || q.diff === diff));
    const best = () => FN.storage.get('quiz:best', {}) || {};

    function showSetup() {
      const n = pool(setup.cat, setup.diff).length, b = best()[key(setup.cat, setup.diff)];
      root.innerHTML = html`
        <div class="page-head"><div><nav class="breadcrumb" aria-label="Você está em"><a href="#/inicio">Início</a><span aria-hidden="true">/</span><span>Quiz</span></nav><h1>Quiz de futebol</h1><p>Teste seus conhecimentos com perguntas baseadas em fatos históricos documentados. Quatro alternativas, explicação a cada resposta e recorde pessoal salvo no seu navegador.</p></div></div>
        <div class="card card-pad stack">
          <div class="field"><span class="label" id="q-cat-l">Categoria</span><div class="chips" role="group" aria-labelledby="q-cat-l">${cats.map(c => html`<button type="button" class="chip" data-q="cat" data-v="${c.id}" aria-pressed="${String(setup.cat === c.id)}">${c.label}</button>`)}</div></div>
          <div class="field"><span class="label" id="q-diff-l">Nível de dificuldade</span><div class="chips" role="group" aria-labelledby="q-diff-l">${DIFFS.map(d => html`<button type="button" class="chip" data-q="diff" data-v="${d[0]}" aria-pressed="${String(setup.diff === d[0])}">${d[1]}${d[2] ? ' · ' + d[2] + ' pts' : ''}</button>`)}</div></div>
          <div class="row-wrap between"><span class="muted">${n ? html`<strong>${Math.min(n, ROUND)}</strong> ${u.plural(Math.min(n, ROUND), 'pergunta', 'perguntas')} nesta rodada (${n} disponíveis)` : 'Nenhuma pergunta disponível nesta combinação.'}${b ? html` · <span class="accent">Recorde: ${b.score} pts (${b.hits}/${b.total})</span>` : ''}</span>
            <button type="button" class="btn btn-primary btn-lg" data-q="start" ${n ? '' : 'disabled'}>Começar quiz ${icon('arrow-r', { size: 16 })}</button></div>
          ${n === 0 ? FN.ui.empty({ icon: 'info', title: 'Ainda não existem perguntas para esta combinação.', text: 'Escolha outro nível de dificuldade ou categoria.' }) : ''}
        </div>`.s;
    }

    function startGame() {
      const qs = shuffle(pool(setup.cat, setup.diff)).slice(0, ROUND).map(q => ({ q, opts: shuffle([q.correct].concat(q.wrong)) }));
      game = { qs, i: 0, score: 0, hits: 0, answered: false };
      showQuestion();
    }

    function showQuestion() {
      const g = game, cur = g.qs[g.i], q = cur.q;
      const pct = (g.i / g.qs.length) * 100;
      root.innerHTML = html`
        <div class="quiz-top"><span class="small muted">Pergunta <strong class="num">${g.i + 1}</strong> de ${g.qs.length} · ${D.quizCategories.find(c => c.id === q.cat).label} · ${DIFFS.find(d => d[0] === q.diff)[1]}</span><span class="quiz-score num" aria-live="polite">${g.score} pts</span></div>
        <div class="progress" role="progressbar" aria-valuemin="0" aria-valuemax="${g.qs.length}" aria-valuenow="${g.i}" aria-label="Progresso do quiz"><i style="--w:${pct}%"></i></div>
        <div class="card card-pad mt-5"><h2 class="h-plain quiz-q" id="quiz-q" tabindex="-1">${q.q}</h2>
          <div class="quiz-opts" role="group" aria-labelledby="quiz-q">${cur.opts.map((o, i) => html`<button type="button" class="quiz-opt" data-q="answer" data-i="${i}"><span class="qo-l">${letter(i)}</span><span>${o}</span></button>`)}</div>
          <div id="quiz-fb" aria-live="polite"></div></div>
        <p class="small muted mt-4">Dica: use as teclas 1 a 4 para responder.</p>`.s;
      root.querySelector('#quiz-q').focus({ preventScroll: true });
    }

    function answer(i) {
      const g = game; if (g.answered) return; g.answered = true;
      const cur = g.qs[g.i], q = cur.q, ok = cur.opts[i] === q.correct;
      if (ok) { g.score += PTS[q.diff]; g.hits++; }
      root.querySelectorAll('.quiz-opt').forEach((b, k) => { b.disabled = true; if (cur.opts[k] === q.correct) b.classList.add('is-correct'); else if (k === i) b.classList.add('is-wrong'); });
      root.querySelector('.quiz-score').textContent = g.score + ' pts';
      const last = g.i === g.qs.length - 1;
      root.querySelector('#quiz-fb').innerHTML = html`<div class="quiz-fb ${ok ? 'ok' : 'no'}" role="status">${icon(ok ? 'check' : 'x')}<div><strong>${ok ? 'Correto! +' + PTS[q.diff] + ' pts' : 'Não foi dessa vez.'}</strong><p>${ok ? '' : 'Resposta certa: ' + q.correct + '. '}${q.exp}</p></div></div><div class="row-wrap mt-4" style="justify-content:flex-end"><button type="button" class="btn btn-primary" data-q="next" autofocus>${last ? 'Ver resultado' : 'Próxima pergunta'} ${icon('arrow-r', { size: 15 })}</button></div>`.s;
      const nb = root.querySelector('[data-q="next"]'); if (nb) nb.focus();
    }

    function showResult() {
      const g = game, max = g.qs.reduce((s, c) => s + PTS[c.q.diff], 0);
      const b = best(), k = key(setup.cat, setup.diff), prev = b[k];
      const isRecord = !prev || g.score > prev.score;
      if (isRecord) { b[k] = { score: g.score, hits: g.hits, total: g.qs.length, date: u.todayISO() }; FN.storage.set('quiz:best', b); }
      const pct = Math.round((g.hits / g.qs.length) * 100);
      const msg = pct === 100 ? 'Perfeito! Você é craque.' : pct >= 70 ? 'Ótimo desempenho!' : pct >= 40 ? 'Bom jogo — dá para melhorar.' : 'Continue treinando e tente de novo.';
      root.innerHTML = html`
        <div class="card card-pad center quiz-result">${FN.art.trophy(isRecord ? '#FACC15' : '#94A3B8', 84)}<h1 class="h-plain" style="font-size:var(--fs-3xl)">Resultado final</h1>
          <p class="quiz-big num"><span data-count="${g.score}">0</span><small> / ${max} pts</small></p>
          <p>${g.hits} ${u.plural(g.hits, 'acerto', 'acertos')} em ${g.qs.length} perguntas (${pct}%). ${msg}</p>
          ${isRecord ? html`<p><span class="tag tag-green">Novo recorde pessoal!</span></p>` : html`<p class="muted">Seu recorde nesta combinação: <strong>${prev.score} pts</strong> (${prev.hits}/${prev.total}).</p>`}
          <div class="row-wrap mt-5" style="justify-content:center"><button type="button" class="btn btn-primary btn-lg" data-q="again">Jogar novamente</button><button type="button" class="btn btn-ghost btn-lg" data-q="setup">Mudar categoria / nível</button></div></div>
        <section class="mt-5"><h2 class="h-plain" style="font-size:var(--fs-lg)">Revisão das respostas</h2><ul class="sources-list mt-4">${g.qs.map(c => html`<li><strong>${c.q.q}</strong> — ${c.q.correct}. <span class="muted">${c.q.exp}</span></li>`)}</ul></section>`.s;
      FN.ui.observe(root);
    }

    ctx.root.addEventListener('click', ev => {
      const b = ev.target.closest('[data-q]'); if (!b) return;
      const a = b.dataset.q;
      if (a === 'cat') { setup.cat = b.dataset.v; showSetup(); }
      else if (a === 'diff') { setup.diff = b.dataset.v; showSetup(); }
      else if (a === 'start' || a === 'again') startGame();
      else if (a === 'setup') showSetup();
      else if (a === 'answer') answer(+b.dataset.i);
      else if (a === 'next') { if (game.i === game.qs.length - 1) showResult(); else { game.i++; game.answered = false; showQuestion(); } }
    });
    const onKey = ev => { if (game && !game.answered && /^[1-4]$/.test(ev.key) && root.querySelector('.quiz-opt')) answer(+ev.key - 1); };
    document.addEventListener('keydown', onKey); ctx.onCleanup(() => document.removeEventListener('keydown', onKey));
    showSetup();
  }
  return { render };
})();
