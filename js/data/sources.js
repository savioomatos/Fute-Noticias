/*
 * Fontes e classificação da qualidade dos dados.
 *
 * dataKind (tipo de dado):
 *   verified — conferido contra fonte online durante o desenvolvimento (data em verifiedAt).
 *   static   — histórico estático compilado de conhecimento prévio; NÃO conferido online nesta
 *              sessão (o acesso de leitura direta às páginas das fontes estava indisponível).
 *   demo     — demonstrativo / fictício; sempre sinalizado na interface.
 */
window.FN = window.FN || {};
FN.data = FN.data || {};

FN.data.TODAY_BUILD = '2026-11-27';

FN.data.dataKinds = {
  verified: { label: 'Real verificado', short: 'Verificado', tone: 'ok', help: 'Conferido contra fonte online durante o desenvolvimento do portal.' },
  static:   { label: 'Histórico estático', short: 'Estático', tone: 'info', help: 'Compilado de conhecimento prévio e de listas históricas; pendente de conferência com a fonte primária.' },
  demo:     { label: 'Demonstração', short: 'Demo', tone: 'warn', help: 'Dado fictício criado apenas para demonstrar funcionalidades. Não representa fatos reais.' }
};

FN.data.sources = [
  { id: 'fifa', name: 'FIFA', url: 'https://www.fifa.com', type: 'oficial', note: 'Histórico da Copa do Mundo e do Mundial de Clubes.' },
  { id: 'fifa-wc2026', name: 'FIFA — Espanha campeã da Copa 2026', url: 'https://inside.fifa.com/organisation/news/spain-crowned-world-cup-2026-champions-new-york-new-jersey', type: 'oficial', note: 'Resultado da final da Copa do Mundo 2026.' },
  { id: 'uefa', name: 'UEFA', url: 'https://www.uefa.com', type: 'oficial', note: 'Champions League, Europa League e Eurocopa.' },
  { id: 'uefa-ucl2026', name: 'UEFA — final da Champions League 2025-26', url: 'https://www.uefa.com/uefachampionsleague/news/02a5-20901454177c-738c0ac757df-1000--paris-win-champions-league-meet-the-2025-26-victors/', type: 'oficial', note: 'PSG 1-1 Arsenal (4-3 nos pênaltis), Budapeste, 30/05/2026.' },
  { id: 'conmebol', name: 'CONMEBOL', url: 'https://www.conmebol.com', type: 'oficial', note: 'Libertadores, Sul-Americana e Copa América.' },
  { id: 'cbf', name: 'CBF', url: 'https://www.cbf.com.br', type: 'oficial', note: 'Campeonato Brasileiro e Copa do Brasil. Critério de unificação dos títulos (2010).' },
  { id: 'rsssf', name: 'RSSSF — Rec.Sport.Soccer Statistics Foundation', url: 'https://www.rsssf.org', type: 'histórica', note: 'Tabelas e listas históricas de campeões.' },
  { id: 'rsssf-it2025', name: 'RSSSF — Itália 2024/25', url: 'https://www.rsssf.org/tablesi/ital2025.html', type: 'histórica', note: 'Tabela final da Serie A 2024-25.' },
  { id: 'rsssf-de2025', name: 'RSSSF — Alemanha 2024/25', url: 'https://www.rsssf.org/tablesd/duit2025.html', type: 'histórica', note: 'Tabela final da Bundesliga 2024-25.' },
  { id: 'rsssf-fr2025', name: 'RSSSF — França 2024/25', url: 'https://www.rsssf.org/tablesf/fran2025.html', type: 'histórica', note: 'Tabela final da Ligue 1 2024-25.' },
  { id: 'wiki-laliga2425', name: 'Wikipedia — 2024–25 La Liga', url: 'https://en.wikipedia.org/wiki/2024%E2%80%9325_La_Liga', type: 'colaborativa', note: 'Referência cruzada da classificação da LaLiga 2024-25.' },
  { id: 'nbc-pl2526', name: 'NBC Sports — Premier League 2025-26', url: 'https://www.nbcsports.com/premier-league-table-2025-26-season-standings', type: 'imprensa', note: 'Tabela final da Premier League 2025-26 (parcial na base).' },
  { id: 'bra2025', name: 'Wikipédia (pt) / 90min — Brasileirão 2025', url: 'https://pt.wikipedia.org/wiki/Campeonato_Brasileiro_de_Futebol_de_2025_-_S%C3%A9rie_A', type: 'colaborativa', note: 'Classificação final do Brasileirão 2025 (parcial).' },
  { id: 'bra2024', name: 'Futebol Interior / 90min — Brasileirão 2024', url: 'https://www.futebolinterior.com.br/campeonato/brasileirao-serie-a-2024/', type: 'imprensa', note: 'Classificação final do Brasileirão 2024 (parcial).' },
  { id: 'espn-wc2026', name: 'ESPN — final da Copa 2026', url: 'https://www.espn.com/story/_/id/49397462', type: 'imprensa', note: 'Espanha 1-0 Argentina (prorrogação).' },
  { id: 'nbc-wc2026-awards', name: 'NBC Sports — prêmios da Copa 2026', url: 'https://www.nbcsports.com/soccer/news/2026-world-cup-award-winners-golden-boot-golden-ball-best-young-player-golden-glove', type: 'imprensa', note: 'Bola de Ouro (Rodri) e Chuteira de Ouro (Mbappé, 10 gols).' },
  { id: 'cbf-cdb2025', name: 'CBF — Copa do Brasil 2025', url: 'https://www.cbf.com.br/futebol-brasileiro/noticias/times/a/copa-do-brasil-titulo-do-corinthians-encerra-temporada-de-2025-do-futebol-brasileiro', type: 'oficial', note: 'Corinthians campeão da Copa do Brasil 2025.' },
  { id: 'conmebol-libertadores', name: 'CONMEBOL Libertadores', url: 'https://www.conmebol.com/competiciones/conmebol-libertadores/', type: 'oficial', note: 'Final de 2026 em Montevidéu (Palmeiras x Estudiantes).' },
  { id: 'wikipedia', name: 'Wikipedia', url: 'https://www.wikipedia.org', type: 'colaborativa', note: 'Usada apenas como referência cruzada; sempre que possível a fonte primária é citada.' },
  { id: 'clubs', name: 'Sites oficiais dos clubes', url: '', type: 'oficial', note: 'Dados institucionais (fundação, estádio) conferíveis nos sites dos clubes.' },
  { id: 'editorial', name: 'Redação FutNotícias', url: '', type: 'editorial', note: 'Textos originais, escritos para o portal a partir de fatos históricos amplamente documentados.' }
];

FN.data.sourcesById = {};
FN.data.sources.forEach(s => { FN.data.sourcesById[s.id] = s; });
