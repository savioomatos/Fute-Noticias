# FutNotícias

Portal independente de notícias e estatísticas de futebol, feito **somente com HTML5, CSS3 e JavaScript puro** (sem frameworks, sem build, sem backend, sem dependências do npm). Todos os dados ficam em arquivos JavaScript estáticos e todas as telas são geradas dinamicamente a partir deles.

> **Leia antes de usar os dados:** o portal não é atualizado em tempo real. Cada conjunto de dados informa se é **Verificado**, **Histórico estático** ou **Demonstração** (veja [Fontes de dados](#fontes-de-dados) e [`docs/data-sources.md`](docs/data-sources.md)).

## Como executar

Basta **abrir o arquivo `index.html` no navegador** (duplo clique). Não há `fetch` de JSON nem módulos ES: os dados são `<script>` clássicos, então funciona direto por `file://`.

Se preferir um servidor local (opcional), qualquer servidor estático serve, por exemplo:

```powershell
python -m http.server 8765 --bind 127.0.0.1
```

e depois abrir `http://localhost:8765/`. As fontes (Barlow Condensed, Inter, Manrope) são carregadas do Google Fonts; sem internet o portal usa fontes do sistema.

Validação opcional da base de dados (Node 16+, sem instalar nada):

```powershell
node tools/validate-data.js
```

## Funcionalidades

- **Início**: barra de partidas com rolagem, carrossel de destaques (setas, indicadores, autoplay com botão de pausa), cards das seis ligas, notícias com filtros, classificação rápida por abas, "maiores campeões" por recorte, destaque da Copa do Mundo.
- **Campeonatos** (filtros por país, continente e tipo) e **página de cada campeonato** com 8 abas: visão geral, classificação, jogos, artilharia, clubes, estatísticas, histórico de campeões e notícias; seletor de temporada.
- **Classificação interativa**: busca de clube, ordenação (pontos, vitórias, gols, saldo, aproveitamento), zonas (campeão, continental, repescagem, rebaixamento), indicação clara de "ordenação personalizada ≠ classificação oficial", alternância total/casa/fora (quando houver dados).
- **Clubes** com filtros combinados (nome, país, campeonato, fundação, títulos totais/nacionais/internacionais, favoritos, ordem) e **página do clube** com sala de troféus interativa, histórico por categoria, estatísticas e partidas.
- **Ranking de títulos** calculado a partir de cada conquista cadastrada, com pódio, barras animadas, detalhamento por competição/ano, critério explicado e filtros (categoria, competição, país, continente, clube, período, ano inicial/final) — clubes ou seleções.
- **Duelo de Gigantes**: comparação lado a lado de dois clubes, troca de lados, bloqueio de seleção duplicada, escolha de temporada e link compartilhável (`#/comparar?a=…&b=…`).
- **Copa do Mundo** (1930–2026): linha do tempo filtrável, tabela das edições, ranking de seleções, página de cada edição com colocação final, final, fase de grupos (2018/2022), chaveamento interativo e artilharia.
- **Jogos**: calendário por dia/anteriores/próximas, filtros (campeonato, clube, status, favoritos), detalhes da partida em modal.
- **Notícias**: busca, filtros (categoria, campeonato, clube, data, ordenação, salvas), "carregar mais", página de leitura com referências e relacionadas.
- **Estatísticas**: gráficos em HTML/CSS/SVG (barras horizontais e verticais, linhas, rosca, progresso, comparativos) que se atualizam com os filtros.
- **Artilharia e jogadores**: filtros, ordenações, pódio e avatares neutros.
- **Pesquisa global** com sugestões agrupadas, debounce, teclado (↑ ↓ Enter Esc, atalho `/`), sem acento/caixa e apelidos.
- **Meu Futebol** (favoritos persistentes), **quiz** (64 perguntas, 7 categorias, 3 níveis, recorde pessoal), modo claro/escuro, toasts, modais acessíveis, rotas por hash com tratamento de rota inexistente.

## Estrutura de arquivos

```
Fute-Noticias/
├── index.html
├── README.md
├── assets/icons/favicon.svg        (imagens/escudos/bandeiras são gerados em SVG pelo código)
├── css/   variables · reset · base · layout · components · pages · animations · responsive
├── js/
│   ├── app.js · router.js
│   ├── core/        utils · storage · theme · db · art · filters · search
│   ├── data/        countries · sources · competitions · clubs · national-teams · world-cup · titles
│   │                seasons · standings · players · matches · news · quiz
│   ├── components/  toast · modal · ui · cards · charts · carousel · tables · header · footer
│   └── pages/       home · news · competitions · competition-details · clubs · club-details · matches
│                    statistics · players · world-cup · rankings · compare · favorites · quiz · about
├── docs/   architecture.md · data-sources.md · test-report.md
└── tools/  validate-data.js        (opcional; Node)
```

A ordem dos `<script>` em `index.html` importa (dados → núcleo → componentes → roteador → páginas → `app.js`). Tudo vive no namespace global único `FN` (`FN.data`, `FN.db`, `FN.u`, `FN.ui`, `FN.pages` …).

## Como cadastrar dados

Toda a interface é gerada por funções a partir destes arquivos — **não é preciso mexer em HTML/CSS**. Rode `node tools/validate-data.js` (ou abra `#/fontes`) para conferir relacionamentos e somas.

### Novo clube — `js/data/clubs.js`
Adicione uma linha na tabela `T`:
`['id-unico', 'Nome', 'SIG', 'país(id)', 'Cidade', fundação, 'Estádio', capacidade_em_milhares, '#cor1', '#cor2', 'id-da-liga-ou-vazio']`.
Opcional: texto, apelidos, nome oficial e site em `FN.data.clubExtra['id-unico']`.

### Novo campeonato — `js/data/competitions.js`
Acrescente um objeto (`id`, `name`, `short`, `country`, `scope`, `category`, `entity`, `group`, `format`, `description`, `listed`, `featured`, `clubCount` …). Se for uma competição "guarda-chuva" (ex.: Brasileirão = Taça Brasil + Robertão + Série A), use `group`/`includes` e descreva o critério em `FN.data.rankGroups`. Se tiver zonas de classificação, os tipos estão em `FN.data.zoneTypes`.

### Nova temporada — `js/data/seasons.js` e `js/data/standings.js`
1. Em `seasons.js`: `{ id: '2025-26', comp, label, status, coverage: 'completa'|'parcial', dataKind, verifiedAt, sources: [ids], zones: [{from,to,key}], notes }`.
2. Em `standings.js`, na chave da competição e da temporada, uma linha por clube na **ordem oficial**: `[clube, J, V, E, D, GP, GC, Pts, SG?]`. Use `null` para o que não for conhecido (a tela mostra "—").
3. (Opcional) `FN.data.standingsForm[comp][temporada][clube] = 'VVEDV'` preenche "Últimos 5 jogos"; `FN.data.standingsHomeAway[comp][temporada] = { home: [...], away: [...] }` habilita as visões casa/fora.
4. Para mudar a temporada padrão: `FN.data.defaultSeason`.

### Novos títulos — `js/data/titles.js`
Dentro de `FN.data.championLists`, na competição correspondente, acrescente tokens `ano:id-do-clube` (ex.: `2026:flamengo`) ou intervalos (`2013-2016:psg`). `fmt: 'split'` interpreta o ano como o de **término** da temporada (`2025` = 2024-25); `'calendar'` = ano da final. Anos sem campeão (guerras, títulos cassados) simplesmente não têm token — explique em `notes`. Cada registro vira uma conquista única; os rankings, as páginas de clube e as estatísticas são recalculados sozinhos. Os títulos da Copa do Mundo vêm de `world-cup.js` (não repetir).

### Novas notícias — `js/data/news.js`
Objeto com `id`, `kind` (`'noticia'` com `source:{name,url}` ou `'editorial'`), `category`, `date`, `comps`, `clubs`, `teams`, `title`, `subtitle`, `summary`, `art:{motif,c1,c2,seed}`, `body:[parágrafos]`, `refs`, `dataKind`. Use `{{t:competição:clube}}` no texto para inserir um total **calculado** de títulos. Não reproduza textos de terceiros: resuma e linke a fonte.

### Copa do Mundo — `js/data/world-cup.js`
Acrescente uma edição ao vetor `E` (campeão, vice, 3º/4º, placar, artilheiro, melhor jogador, nº de seleções/jogos/gols, formato), e, se tiver dados, o mata-mata em `KO` (`"Time a-b Time (pen x-y)"`) e os grupos em `GROUPS`. Não é necessário cadastrar o título em outro lugar.

### Partidas — `js/data/matches.js`
Partidas reais ficam em `realMatches` (sem inventar eventos: só o que estiver documentado). As partidas **Demo** são geradas em tempo de execução e sempre marcadas como fictícias.

## Como funcionam os filtros, rankings e o LocalStorage

- **Filtros** (`js/core/filters.js` + cada página): funções puras `dados + estado → resultados`; a URL (`ctx.setQuery`) reflete o estado, então qualquer filtro é compartilhável e o botão voltar funciona.
- **Rankings** (`FN.db.ranking`): percorrem os registros de `FN.data.titles`, agrupam por clube/seleção respeitando categoria, grupo de competição, país, continente, nome e intervalo de anos, e ordenam por total (empates dividem a posição). Cada conquista é contada uma única vez (o id do registro é `competição:ano:campeão`; a validação acusa duplicatas). Os critérios de cada grupo estão em `FN.data.rankGroups` e aparecem na tela.
- **LocalStorage** (prefixo `fn:`): `theme`, `favs` (ids de clubes/seleções/campeonatos/notícias), `prefs` (autoplay do carrossel), `lastComp`, `standings:<liga>` (ordenação escolhida), `filters:clubs`, `quiz:best`. Nada sensível é guardado. Se o armazenamento estiver bloqueado, o portal usa memória durante a sessão.

## Fontes de dados

Resumo (detalhes e critérios em [`docs/data-sources.md`](docs/data-sources.md), e na página `#/fontes`):

| Tipo | Significado |
|---|---|
| **Verificado** | Conferido em fonte online durante o desenvolvimento (data registrada). |
| **Histórico estático** | Compilado de conhecimento prévio e checado por regras de consistência; **pendente de conferência com a fonte primária**. |
| **Demonstração** | Fictício, só para demonstrar funcionalidades; sempre sinalizado. |

Fontes usadas ou citadas: FIFA, UEFA, CONMEBOL, CBF, RSSSF, páginas de imprensa/estatística (NBC Sports, ESPN, 90min, Futebol Interior) e Wikipédia como referência cruzada.

## Limitações conhecidas

- Sem atualização em tempo real e sem partidas ao vivo reais; partidas "Demo" são fictícias.
- Escudos são **monogramas estilizados** (não os emblemas oficiais); não há fotografias de jogadores nem imagens licenciadas — ilustrações de notícias são vetoriais geradas pelo código.
- Classificações cobrem 2024-25 (cinco ligas europeias; LaLiga e Premier League 2025-26 parciais) e Brasileirão 2024/2025 (parcial). "Últimos 5 jogos" e casa/fora não têm dados.
- Não cadastrados: títulos estaduais/regionais, copas nacionais europeias, supercopas, Europa League 2025-26, total de gols e fase de grupos da Copa de 2026.
- Artilharia: poucos jogadores por competição; jogos/minutos/cartões não cadastrados.
- Capacidades de estádios são aproximadas.
- Veja `docs/test-report.md` para o que foi e o que **não** foi testado.

## Aviso

O FutNotícias é um projeto independente, sem vínculo com federações, ligas ou clubes. Marcas, nomes, escudos e logotipos pertencem aos seus respectivos proprietários.
