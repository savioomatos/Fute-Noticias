/* Fontes, critérios e cobertura dos dados + página 404. Namespace: FN.pages.about / FN.pages.notFound */
window.FN = window.FN || {};
FN.pages = FN.pages || {};

FN.pages.about = (function () {
  const u = FN.u, html = u.html, raw = u.raw, db = FN.db, D = FN.data, icon = (n, o) => FN.art.icon(n, o);

  function render(ctx) {
    ctx.title('Fontes e critérios dos dados');
    const v = db.validate();
    const datasets = [
      ['Campeões das 6 ligas, Copa do Brasil, Libertadores, Sul-Americana, Champions, Europa League, Mundial de Clubes, Copa América e Eurocopa', 'static', 'Completa nos períodos indicados em cada competição (até 2025/2026 nas principais). Não inclui estaduais, copas nacionais europeias e supercopas.'],
      ['Copa do Mundo 1930–2026 (edições, finais, artilheiros, mata-mata de 1930 a 2026 quando cadastrado)', 'static', 'Edições 1930–2022 estáticas; 2026 verificado em fontes de imprensa (final, 3º lugar, prêmios). Total de gols de 2026 e fase de grupos: não cadastrados.'],
      ['Classificações 2024-25: Bundesliga, Serie A, Ligue 1', 'verified', 'Completas. Conferidas em RSSSF (via busca) em 27/11/2026.'],
      ['Classificação 2024-25: Premier League', 'static', 'Completa; compilada de conhecimento prévio e validada por consistência interna (soma de gols marcados = sofridos etc.).'],
      ['Classificação 2024-25: LaLiga', 'verified', 'Parcial: 1º–5º completos; 6º–11º só pontos; 12º–20º pontos e saldo.'],
      ['Classificações: Premier League 2025-26, Brasileirão 2024 e 2025', 'verified', 'Parciais: gols disponíveis só para parte dos clubes; colunas indisponíveis aparecem como “—”.'],
      ['Clubes (identidade, estádio, fundação, apelidos, história, site)', 'static', 'Compilados de conhecimento prévio; capacidades são aproximadas (arredondadas em milhares).'],
      ['Partidas reais (finais e mata-mata)', 'verified', '2026, 2025 e Copa de 2022: resultados conferidos ou históricos. Eventos/estatísticas só quando documentados.'],
      ['Partidas “Demo”', 'demo', 'Geradas em torno da data atual para demonstrar o calendário e os estados. São fictícias.'],
      ['Notícias com fonte externa', 'verified', 'Resumos originais com link para a origem; sem reprodução de textos.'],
      ['Notícias editoriais', 'static', 'Textos originais sobre história e estatísticas; totais citados são calculados a partir dos registros de títulos.'],
      ['Artilharia / jogadores', 'static', 'Somente gols conferidos ou compilados com segurança; mistura de verified/static indicada por jogador.'],
      ['Quiz', 'static', 'Perguntas baseadas em fatos históricos documentados na base.']
    ];
    ctx.root.innerHTML = html`<div class="container page" style="max-width:1000px">
      <div class="page-head"><div><nav class="breadcrumb" aria-label="Você está em"><a href="#/inicio">Início</a><span aria-hidden="true">/</span><span>Fontes e critérios</span></nav><h1>Fontes e critérios dos dados</h1><p>O FutNotícias funciona com uma base estática: nada é “tempo real”. Cada conjunto de dados informa de onde vem e o quão verificado está.</p></div></div>

      <section class="section" aria-labelledby="h-kinds"><div class="section-head"><h2 id="h-kinds">Tipos de dado</h2></div>
        <div class="grid grid-3">${Object.keys(D.dataKinds).map(k => html`<div class="card card-pad"><div class="mb-4">${FN.ui.kind(k)}</div><strong>${D.dataKinds[k].label}</strong><p class="small muted mt-4">${D.dataKinds[k].help}</p></div>`)}</div>
        <div class="notice notice-warn mt-5">${icon('alert')}<div><strong>Nota sobre a verificação.</strong> Durante o desenvolvimento, o acesso direto de leitura às páginas das fontes (Wikipedia, RSSSF etc.) esteve indisponível. Por isso, o que está marcado como <em>Verificado</em> foi conferido por consultas de busca na web em ${u.fmtDate(D.TODAY_BUILD)}; o restante é <em>histórico estático</em> compilado de conhecimento prévio e checado por regras de consistência (veja a validação abaixo). Antes de usar os dados como referência oficial, confira-os nas fontes primárias.</div></div></section>

      <section class="section" aria-labelledby="h-cov"><div class="section-head"><h2 id="h-cov">Cobertura por conjunto de dados</h2></div>
        <div class="table-wrap"><table class="table"><caption class="sr-only">Cobertura dos dados</caption><thead><tr><th scope="col" class="l">Conjunto</th><th scope="col">Tipo</th><th scope="col" class="l">Cobertura e observações</th></tr></thead><tbody>${datasets.map(d => html`<tr><td class="l" style="white-space:normal;min-width:240px">${d[0]}</td><td>${FN.ui.kind(d[1])}</td><td class="l small" style="white-space:normal;min-width:260px">${d[2]}</td></tr>`)}</tbody></table></div></section>

      <section class="section" aria-labelledby="h-crit"><div class="section-head"><h2 id="h-crit">Critérios de contagem de títulos</h2><p>Aplicados nos rankings, nas páginas de clube e nas estatísticas.</p></div>
        <div class="stack">${Object.keys(D.rankGroups).map(g => html`<div class="card card-pad"><strong>${D.rankGroups[g].label}</strong><p class="small muted mt-4">${D.rankGroups[g].criteria}</p></div>`)}</div></section>

      <section class="section" aria-labelledby="h-src"><div class="section-head"><h2 id="h-src">Fontes consultadas</h2></div>
        <ul class="sources-list">${D.sources.map(s => html`<li><strong>${s.url ? html`<a href="${s.url}" target="_blank" rel="noopener noreferrer">${s.name}</a>` : s.name}</strong> <span class="tag">${s.type}</span> — ${s.note}</li>`)}</ul></section>

      <section class="section" aria-labelledby="h-val"><div class="section-head"><h2 id="h-val">Validação de integridade (executada agora, no seu navegador)</h2></div>
        <div class="card card-pad"><div class="grid grid-4 mb-4">${FN.cards.statTile(v.stats.clubs, 'Clubes')}${FN.cards.statTile(v.stats.competitions, 'Competições')}${FN.cards.statTile(v.stats.titles, 'Conquistas')}${FN.cards.statTile(v.stats.standingsRows, 'Linhas de classificação')}</div>
          <p>${v.ok ? html`<span class="tag tag-green">Nenhum erro de integridade</span>` : html`<span class="tag tag-red">${v.errors.length} erro(s)</span>`} <span class="tag">${v.warnings.length} aviso(s)</span></p>
          ${v.errors.length ? html`<ul class="sources-list mt-4">${v.errors.map(e => html`<li>${e}</li>`)}</ul>` : ''}
          ${v.warnings.length ? html`<details class="mt-4"><summary class="link-btn" style="cursor:pointer">Ver avisos</summary><ul class="sources-list mt-4">${v.warnings.map(e => html`<li>${e}</li>`)}</ul></details>` : ''}
          <p class="small muted mt-4">A validação confere identificadores únicos, relacionamentos (clube → país, título → competição etc.), somas das tabelas (V+E+D = J; pontos = 3V+E; gols marcados = sofridos) e consistência dos mata-matas da Copa.</p></div></section>

      <section class="section" aria-labelledby="h-lim"><div class="section-head"><h2 id="h-lim">Limitações conhecidas</h2></div>
        <ul class="sources-list"><li>Sem atualização em tempo real e sem partidas ao vivo reais; partidas “Demo” são fictícias.</li><li>Títulos estaduais/regionais, copas nacionais europeias, supercopas e a Europa League 2025-26 ainda não estão cadastrados.</li><li>Classificações cobrem apenas 2024-25 (Europa), 2024/2025 (Brasil) e parte de 2025-26; as colunas “Últimos 5 jogos” e mandante/visitante não têm dados.</li><li>Escudos são monogramas estilizados; não há fotografias de jogadores nem imagens licenciadas.</li><li>Capacidades de estádios são aproximadas e podem estar desatualizadas por obras (ex.: Camp Nou).</li><li>Artilharia: poucos jogadores por competição; jogos, minutos e cartões não cadastrados.</li></ul></section>
    </div>`.s;
    FN.ui.observe(ctx.root);
  }
  return { render };
})();

FN.pages.notFound = {
  render(ctx) {
    const u = FN.u;
    ctx.title('Página não encontrada');
    ctx.root.innerHTML = u.html`<div class="container page">${FN.ui.empty({ icon: 'alert', title: 'Página não encontrada', text: 'O endereço “' + ctx.path + '” não existe no FutNotícias. Verifique o link ou volte para uma das seções principais.', actions: u.raw('<a class="btn btn-primary" href="#/inicio">Voltar ao início</a> <a class="btn btn-ghost" href="#/campeonatos">Explorar campeonatos</a> <a class="btn btn-ghost" href="#/clubes">Explorar clubes</a>') })}</div>`.s;
  }
};
