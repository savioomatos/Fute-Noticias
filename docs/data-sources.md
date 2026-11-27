# Fontes de dados e critérios

## Tipos de dado

| Tipo | O que significa | Como aparece |
|---|---|---|
| **Real verificado** (`verified`) | Conferido contra fonte online durante o desenvolvimento, com data (`verifiedAt`). | Selo "Verificado" (tooltip mostra a data). |
| **Histórico estático** (`static`) | Compilado de conhecimento prévio / listas históricas e checado por regras de consistência. **Não** foi conferido online nesta sessão; deve ser confirmado nas fontes primárias antes de uso oficial. | Selo "Estático". |
| **Demonstrativo** (`demo`) | Fictício, apenas para demonstrar funcionalidades (calendário, estados de partida). | Selo/etiqueta "Demo" e avisos amarelos. |

> **Importante — como a verificação foi feita.** O acesso direto de leitura às páginas das fontes (Wikipedia/RSSSF) falhou durante o desenvolvimento (proxy de leitura indisponível). A verificação *online* foi feita por **consultas de busca na web** em 27/11/2026, cujos resumos citam as fontes. Isso confirma os fatos listados abaixo, mas **não** equivale a ler cada tabela na fonte primária. Todo o restante é conhecimento prévio checado por consistência interna.

## O que foi verificado online (27/11/2026)

| Dado | Resultado confirmado | Fonte citada pela busca |
|---|---|---|
| Copa do Mundo 2026 | Espanha 1–0 Argentina (prorrogação), MetLife Stadium, 19/07/2026, gol de Ferran Torres aos 106'. 3º lugar: Inglaterra 6–4 França. Chuteira de Ouro: Mbappé (10 gols); Bola de Ouro: Rodri; luva: Unai Simón; jovem: Pau Cubarsí. Mbappé 22 gols em Copas (Messi 21). | FIFA, ESPN, NBC Sports, The Score |
| Champions League 2025-26 | PSG 1–1 Arsenal (4–3 nos pênaltis), Budapeste, 30/05/2026 (Havertz 6', Dembélé 65' pên.). | UEFA.com |
| Campeões 2025-26 | Premier League: Arsenal (85 pts) à frente do Man. City (78); LaLiga: Barcelona; Bundesliga: Bayern (34º título); Ligue 1: PSG; Serie A: Inter (**fontes divergiram sobre a pontuação final — nenhuma tabela é exibida**). | NBC Sports, beIN SPORTS, Goal, ESPN |
| Brasileirão 2025 | Flamengo 79 pts (23V 10E 5D, 78–27); Palmeiras 76; Cruzeiro 70; Mirassol 67; Fluminense 64; Botafogo 63; Bahia 60. Rebaixados: Ceará, Fortaleza, Juventude, Sport. V/E/D dos 20 clubes; gols apenas de parte deles. Artilheiro: Kaio Jorge (21). | Wikipédia (pt), 90min, Folha Vitória, Netvasco |
| Brasileirão 2024 | Botafogo 79; Palmeiras 73; Flamengo 70 … Cuiabá 30; gols do 1º ao 14º. Artilheiros: Yuri Alberto e Alerrandro (15). | Futebol Interior, 90min, Soccerway |
| Copa do Brasil 2025 | Corinthians 2–1 Vasco (volta, 21/12/2025); ida 0–0. | CBF, Soccerway |
| Libertadores 2025 / 2026 | 2025: Flamengo 1–0 Palmeiras (Lima). 2026: final marcada para 28/11/2026, Montevidéu, Palmeiras x Estudiantes (sem resultado). | CONMEBOL, imprensa |
| Sul-Americana 2025 | Lanús 0–0 Atlético-MG (5–4 pên.), Assunção, 22/11/2025. | Soccerway, 90min |
| Bundesliga 2024-25 | Tabela final completa (18 clubes). | RSSSF |
| Serie A 2024-25 | Tabela final completa (20 clubes). | RSSSF |
| Ligue 1 2024-25 | Tabela final completa (18 clubes). | RSSSF |
| LaLiga 2024-25 | 1º–5º completos (Barcelona 88, Real Madrid 84 …); 12º–20º pontos e saldo de gols; 6º–11º apenas pontos (memória). | NBC Sports, Yahoo Sports, Wikipedia (template) |
| Premier League 2025-26 | 3º–20º com V/E/D e pontos (20º em uma única fonte). | NBC Sports, English Football Stats, Last Season |
| Artilheiro da Bundesliga 2024-25 | Harry Kane. | Yahoo Sports |

## Histórico estático (não conferido online)

- **Campeões** das seis ligas, Copa do Brasil, Libertadores (somente a edição de 2025 foi conferida online), Sul-Americana, Champions, Europa League, Intercontinental, Mundial FIFA, Copa América e Eurocopa: listas históricas compiladas e **validadas contra contagens conhecidas** (`tools/validate-data.js`: 37 totais como Real Madrid 36 LaLiga, Liverpool 20, Juventus 36, Palmeiras 12 no critério CBF etc. conferem).
- **Copa do Mundo 1930–2022**: campeão, vice, 3º/4º, placar da final, artilheiro, Bola de Ouro (desde 1982), nº de seleções/jogos/gols, mata-mata de 1994 a 2022 (e semifinais/final de 1930 a 1990 quando cadastrado) e grupos de 2018/2022 (apenas pontos).
- **Clubes**: fundação, cidade, estádio, apelidos, história resumida, site oficial. Capacidades são aproximadas (arredondadas em milhares).
- **Classificação da Premier League 2024-25** (consistente: Σ gols marcados = sofridos = 1115) e **artilharia 2024-25** das demais ligas, exceto Kane (verificado).
- **Quiz** e **notícias editoriais**.

## Critérios de contagem de títulos

Definidos em `FN.data.rankGroups` e exibidos nas telas e em `#/fontes`. Principais decisões:

- **Brasileirão (critério CBF, 2010):** Taça Brasil (1959–68) + Torneio Roberto Gomes Pedrosa (1967–70) + Campeonato Brasileiro (1971–). 1987 consta como do Sport (reconhecido pela CBF; o Flamengo contesta); 2000 (Copa João Havelange) conta para o Vasco.
- **Inglaterra:** primeira divisão desde 1888-89 (Football League até 1991-92). Sem campeonato em 1915-19 e 1939-46.
- **Espanha:** LaLiga desde 1928-29; 1936-39 sem campeonato (Guerra Civil).
- **Alemanha:** somente a Bundesliga unificada (1963-64+).
- **Itália:** campeonatos italianos desde 1898 (contagem da FIGC). 1922: dois campeões (Pro Vercelli e Novese). Juventus 2004-05 cassado (vago); 2005-06 atribuído à Inter → Juventus 36.
- **França:** primeira divisão profissional desde 1932-33. 1992-93 (Marseille) cassado e vago. Olympique Lillois é clube distinto do LOSC.
- **Mundial de Clubes:** Copa Intercontinental (1960–2004, reconhecida pela FIFA em 2017) + Copa do Mundo de Clubes da FIFA (2000, 2005–). A Copa Intercontinental FIFA (2024–) é competição distinta e **não** entra nessa soma.
- **Copa do Mundo:** Alemanha Ocidental e Alemanha são a mesma seleção (como na FIFA). 1950 não teve final (quadrangular).
- **Não duplicar conquistas:** o id do registro é `competição:ano:campeão`; a validação acusa repetições. Títulos da Copa são derivados de `world-cup.js` (não cadastrados duas vezes).
- **O que "total" significa:** total *contabilizado na base*. Não estão cadastrados: títulos estaduais/regionais, copas nacionais europeias (FA Cup, Copa del Rey, DFB-Pokal, Coppa Italia, Coupe de France), supercopas, Europa League 2025-26.

## Como atualizar

1. Cadastre os dados novos (veja o README).
2. Marque o `dataKind` (`verified` somente se você realmente conferiu na fonte) e `verifiedAt`.
3. Rode `node tools/validate-data.js` (ou abra `#/fontes`) e corrija avisos/erros.
4. Atualize `FN.data.TODAY_BUILD` em `js/data/sources.js` (data exibida no rodapé).
