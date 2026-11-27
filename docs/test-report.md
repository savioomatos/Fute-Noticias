# Relatório de testes

Data: 27/11/2026. Ambiente: navegador embutido do aplicativo Claude (Chromium) servindo o projeto por um servidor HTTP estático local (`python -m http.server`), e Node para validar a base de dados. Os testes funcionais foram executados por **scripts que disparam eventos reais no DOM** (cliques, `input`, `change`, `keydown`) e por **capturas de tela** em alguns pontos; não houve revisão manual exaustiva de todas as telas.

## Testes realmente executados

### Dados (Node — `node tools/validate-data.js`)
- **0 erros**, 6 avisos (2 clubes sem ano de fundação — `rc-paris`, `roubaix-tourcoing`; 4 temporadas com campanha parcial, onde as somas não podem ser checadas).
- Identificadores únicos (clubes, seleções, competições, países, notícias, jogadores, partidas, quiz, títulos); relacionamentos (clube→país/liga, título→competição/clube, notícia→clubes/competições, jogador→clube/seleção, partida→participantes, Copa→seleções/sedes).
- Classificações completas: J = V+E+D, Pts = 3V+E, Σ gols marcados = Σ sofridos, Σ vitórias = Σ derrotas, Σ empates par, Σ saldo = 0, pontos em ordem decrescente.
- Copa do Mundo: a final de cada mata-mata cadastrado confere com o campeão da edição.
- **37 contagens históricas conferem** (ex.: Real Madrid 36 LaLiga e 15 Champions; Liverpool e Manchester United 20; Juventus 36; Inter 21; Milan 19; PSG 14; Bayern 34; Palmeiras 12/Santos 8/Flamengo 8 no critério CBF; Independiente 7 Libertadores; Argentina 16/Uruguai 15/Brasil 9 na Copa América; Brasil 5 na Copa).

### Navegador
- **Rotas (42 URLs)**: início, notícias, notícia, campeonatos, 11 campeonatos, clubes, clube (inclui histórico/sem estatísticas), jogos, estatísticas, artilharia, Copa (principal e edições 1930/1950/2002/2022/2026), ranking, comparar, favoritos, quiz, fontes e rotas inválidas (`/rota-invalida`, `/clube/xxx`, `/noticia/xxx`, `/copa-do-mundo/1942`). Nenhuma exceção; nenhum texto `undefined`/`NaN`/`null`/`[object` renderizado.
- **Pesquisa global**: agrupamento por categoria, sem acento/caixa, "Copa do Mundo 2002", mensagem de ausência de resultados, ↓ + Enter navegando, Esc fechando.
- **Tabelas**: ordenar por vitórias/saldo, banner de "ordenação personalizada", restaurar ordem oficial, busca de clube, troca de temporada (inclui parcial), visão casa/fora desabilitada sem dados.
- **Abas do campeonato** (8) e **filtros combinados** de clubes (país + títulos mín. + internacionais mín., fundação, limpar, estado vazio), notícias (palavra-chave, categoria, data, ordem, carregar mais), Copa (campeão, sede, década, continente, ano, limpar) e jogadores.
- **Ranking**: exemplos (Brasileirão, internacionais de brasileiros → São Paulo 7, espanhóis nacionais → Real Madrid 36, desde 2000 → Bayern 26, seleções → Brasil 5), categoria "estaduais" (estado vazio explicativo).
- **Comparador**: Real Madrid x Barcelona (valores conferidos), trocar lados, URL atualizada, opção duplicada desabilitada, URL inválida corrigida.
- **Jogos**: dia anterior/seguinte, modo anteriores/próximas, filtro de status, modal de partida (abre, foco dentro, Esc fecha, scroll liberado).
- **Quiz**: partida completa de 10 perguntas, recorde salvo no LocalStorage, atalho 1–4, feedback com explicação, combinação categoria × dificuldade.
- **Favoritos**: adicionar/remover sem recarregar, badge no cabeçalho, toast com "Desfazer", persistência **após recarregar a página**, estado vazio de todas as seções. **Tema** claro/escuro alternado e persistido após recarregar.
- **Carrossel**: anterior, próximo, indicadores, pausa/retomada (preferência salva) e **avanço automático** (7 s).
- **Estatísticas**: os 7 tipos de gráfico trocam e redesenham ao mudar filtros (barras horizontais/verticais, linhas, rosca, progresso).
- **Histórico do navegador** (voltar/avançar) e acesso direto por URL; título da página por rota; foco/rolagem ao navegar.
- **Imagem indisponível**: `src` quebrado troca para o placeholder da identidade.
- **Menu mobile** (abrir, pesquisar dentro dele, navegar e fechar) e dropdown "Mais" do cabeçalho.
- **Responsividade**: rolagem horizontal da **página** verificada em todas as rotas principais em **360, 390, 768, 1024, 1440 e 1920 px** (tabelas rolam dentro do próprio contêiner); capturas visuais em 390, 1440 e 1920 (incl. tema claro).
- **Acessibilidade estática** (18 rotas): imagens com `alt`, botões/links com nome, campos com rótulo, ids únicos, apenas um `h1`, sem saltos de nível de título (após correção).
- **Console**: sem erros (o único `404` registrado é o do teste proposital de imagem quebrada). Nenhum `eval`/`new Function`/`document.write` no código; sem framework nem `import`.

## Problemas encontrados e corrigidos
| Problema | Correção |
|---|---|
| Carrossel do topo: texto/botões sobrepostos no celular (slides absolutos) | Slides empilhados em grade (`grid-area: 1/1`); altura passa a seguir o maior slide |
| Estouro horizontal de página em 360–768 px (abas de histórico, lista de notícias relacionadas, filtros, `dl` dos cartões de clube) | `minmax(0, 1fr)` nas grades, `min-width: 0` nos itens, rótulo de título mais curto |
| Links sem classe sublinhados em verde nos títulos dos cartões | Estilo de link padrão restrito a texto corrido |
| Saltos de título (h1 → h3) nas listas | `h2` visualmente oculto antes das grades/abas |
| Atributos ARIA booleanos renderizados vazios pelo template | Valores convertidos para texto (`"true"`/`"false"`) |
| Contagem esperada da Inter no teste (20) desatualizada após cadastrar 2025-26 | Esperado 21; divergência de fontes da Serie A 2025-26 registrada em nota |
| Linha "Ano de fundação" do comparador mostrava barras sem significado | Barras ocultas nas linhas sem "melhor valor" |
| Filtros inline `onsubmit` | Substituído por listeners |
| Tabelas de Copa/ranking sem favoritar seleções | Botão de favoritar adicionado |

## O que NÃO foi testado (e por quê)
- **Abrir `index.html` por `file://` em um navegador real**: o painel do aplicativo serve `file://` como instantâneo estático (scripts não rodam). O código não usa `fetch`/módulos e deve funcionar, mas isso **não foi confirmado**; os testes foram feitos por HTTP local.
- **Outros navegadores** (Firefox, Safari, Edge/Chrome desktop real) e dispositivos físicos; gestos de toque reais (só emulação de largura).
- **Leitores de tela** e uma passada **somente com Tab** (só foram testados atalhos/setas por eventos e a verificação estática de ARIA). Não foi medido contraste automaticamente (cores escolhidas com base na paleta pedida).
- **`prefers-reduced-motion`** (regras escritas, não emuladas) e zoom do navegador acima de 100%.
- **Lighthouse/profiling de performance**; carregamento sem internet (fontes do Google com fallback do sistema, não simulado).
- **Impressão**.
- **Verificação das fontes primárias**: ver `docs/data-sources.md` — o que consta como "Estático" não foi conferido online.
