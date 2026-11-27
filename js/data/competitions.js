/*
 * Competições. Para adicionar um campeonato: inclua um objeto aqui, as temporadas em seasons.js,
 * classificações em standings.js e (opcional) campeões em titles.js. Nenhuma tela precisa ser alterada.
 *
 * category: national-league | national-cup | continental | world | national-team
 * scope:    national | continental | world
 * entity:   club | team (clubes ou seleções)
 * group:    competição "guarda-chuva" usada nos rankings (ex.: Taça Brasil + Robertão + Brasileirão).
 * listed:   aparece na página de campeonatos? (false = competição auxiliar usada só em títulos)
 */
window.FN = window.FN || {};
FN.data = FN.data || {};

FN.data.competitions = [
  // ============ Ligas nacionais prioritárias ============
  {
    id: 'brasileirao', name: 'Campeonato Brasileiro Série A', short: 'Brasileirão', country: 'br', region: 'Brasil', continent: 'América do Sul',
    scope: 'national', category: 'national-league', entity: 'club', kind: 'clubes', featured: true, listed: true, group: 'brasileirao',
    founded: 1971, seasonFormat: 'calendar', clubCount: 20,
    format: '20 clubes em pontos corridos, turno e returno (38 rodadas). Os 4 últimos colocados são rebaixados à Série B.',
    description: 'A principal divisão do futebol brasileiro. Desde 2010 a CBF reconhece como campeões brasileiros também os vencedores da Taça Brasil (1959–1968) e do Torneio Roberto Gomes Pedrosa, o Robertão (1967–1970); o portal segue esse critério nos rankings e detalha cada competição.',
    includes: ['taca-brasil', 'robertao', 'brasileirao'], sources: ['cbf', 'rsssf'], dataKind: 'static', verifiedAt: '2026-11-27'
  },
  {
    id: 'premier-league', name: 'Premier League', short: 'Premier League', country: 'en', region: 'Inglaterra', continent: 'Europa',
    scope: 'national', category: 'national-league', entity: 'club', kind: 'clubes', featured: true, listed: true, group: 'premier-league',
    founded: 1992, seasonFormat: 'split', clubCount: 20,
    format: '20 clubes em pontos corridos (38 rodadas). Os 3 últimos colocados são rebaixados à EFL Championship.',
    description: 'A primeira divisão inglesa. Para o ranking histórico, o portal considera os títulos da primeira divisão desde 1888-89 (Football League First Division até 1991-92 e Premier League a partir de 1992-93).',
    includes: ['premier-league'], sources: ['rsssf'], dataKind: 'static', verifiedAt: '2026-11-27'
  },
  {
    id: 'laliga', name: 'LaLiga', short: 'LaLiga', country: 'es', region: 'Espanha', continent: 'Europa',
    scope: 'national', category: 'national-league', entity: 'club', kind: 'clubes', featured: true, listed: true, group: 'laliga',
    founded: 1929, seasonFormat: 'split', clubCount: 20,
    format: '20 clubes em pontos corridos (38 rodadas). Os 3 últimos colocados são rebaixados à Segunda División.',
    description: 'A primeira divisão do futebol espanhol, disputada desde 1928-29. Não houve campeonato entre 1936 e 1939 (Guerra Civil Espanhola).',
    includes: ['laliga'], sources: ['rsssf'], dataKind: 'static', verifiedAt: '2026-11-27'
  },
  {
    id: 'bundesliga', name: 'Bundesliga', short: 'Bundesliga', country: 'de', region: 'Alemanha', continent: 'Europa',
    scope: 'national', category: 'national-league', entity: 'club', kind: 'clubes', featured: true, listed: true, group: 'bundesliga',
    founded: 1963, seasonFormat: 'split', clubCount: 18,
    format: '18 clubes em pontos corridos (34 rodadas). O 17º e o 18º são rebaixados; o 16º disputa uma repescagem.',
    description: 'A primeira divisão alemã desde 1963-64. Os campeonatos alemães anteriores (1903–1963) não entram no ranking da Bundesliga.',
    includes: ['bundesliga'], sources: ['rsssf'], dataKind: 'static', verifiedAt: '2026-11-27'
  },
  {
    id: 'serie-a', name: 'Serie A', short: 'Serie A', country: 'it', region: 'Itália', continent: 'Europa',
    scope: 'national', category: 'national-league', entity: 'club', kind: 'clubes', featured: true, listed: true, group: 'serie-a',
    founded: 1929, seasonFormat: 'split', clubCount: 20,
    format: '20 clubes em pontos corridos (38 rodadas). Os 3 últimos colocados são rebaixados à Serie B.',
    description: 'A primeira divisão italiana em pontos corridos desde 1929-30. O ranking considera também os campeonatos italianos de 1898 a 1929, como faz a federação (FIGC) na contagem de scudetti.',
    includes: ['serie-a'], sources: ['rsssf'], dataKind: 'static', verifiedAt: '2026-11-27'
  },
  {
    id: 'ligue-1', name: 'Ligue 1', short: 'Ligue 1', country: 'fr', region: 'França', continent: 'Europa',
    scope: 'national', category: 'national-league', entity: 'club', kind: 'clubes', featured: true, listed: true, group: 'ligue-1',
    founded: 1932, seasonFormat: 'split', clubCount: 18,
    format: '18 clubes (desde 2023-24) em pontos corridos (34 rodadas). Dois rebaixamentos diretos e uma repescagem para o 16º colocado.',
    description: 'A primeira divisão francesa profissional, disputada desde 1932-33. O título de 1992-93 do Olympique de Marseille foi cassado e consta como vago.',
    includes: ['ligue-1'], sources: ['rsssf'], dataKind: 'static', verifiedAt: '2026-11-27'
  },

  // ============ Competições internacionais ============
  {
    id: 'world-cup', name: 'Copa do Mundo FIFA', short: 'Copa do Mundo', country: null, region: 'Mundial', continent: 'Mundial',
    scope: 'world', category: 'national-team', entity: 'team', kind: 'seleções', featured: true, listed: true, group: 'world-cup',
    founded: 1930, seasonFormat: 'calendar',
    format: 'Torneio de seleções masculinas a cada quatro anos. 13 seleções em 1930; 32 entre 1998 e 2022; 48 seleções e 104 jogos a partir de 2026.',
    description: 'A principal competição do futebol de seleções. Edições desde 1930, exceto 1942 e 1946 (Segunda Guerra Mundial). Veja a seção especial Copa do Mundo.',
    includes: ['world-cup'], sources: ['fifa'], dataKind: 'static', verifiedAt: '2026-11-27'
  },
  {
    id: 'champions-league', name: 'UEFA Champions League', short: 'Champions League', country: null, region: 'Europa', continent: 'Europa',
    scope: 'continental', category: 'continental', entity: 'club', kind: 'clubes', featured: false, listed: true, group: 'champions-league',
    founded: 1955, seasonFormat: 'split',
    format: 'Desde 2024-25: fase de liga com 36 clubes (formato suíço) seguida de mata-mata. Antes, fase de grupos com 32 clubes.',
    description: 'Principal torneio de clubes da Europa. Iniciado em 1955-56 como Copa dos Campeões Europeus; renomeado Champions League em 1992-93. A base cobre os campeões de 1955-56 a 2025-26.',
    includes: ['champions-league'], sources: ['uefa', 'rsssf'], dataKind: 'static', verifiedAt: '2026-11-27'
  },
  {
    id: 'libertadores', name: 'Copa Libertadores da América', short: 'Libertadores', country: null, region: 'América do Sul', continent: 'América do Sul',
    scope: 'continental', category: 'continental', entity: 'club', kind: 'clubes', featured: false, listed: true, group: 'libertadores',
    founded: 1960, seasonFormat: 'calendar',
    format: 'Fase de grupos e mata-mata; final em jogo único desde 2019. A final de 2026 será em Montevidéu, em 28/11/2026 (Palmeiras x Estudiantes).',
    description: 'Principal torneio de clubes da América do Sul, organizado pela CONMEBOL desde 1960. A base cobre os campeões de 1960 a 2025; a edição de 2026 ainda não foi decidida na data de elaboração.',
    includes: ['libertadores'], sources: ['conmebol', 'rsssf'], dataKind: 'static', verifiedAt: '2026-11-27'
  },
  {
    id: 'mundial-clubes', name: 'Mundial de Clubes FIFA', short: 'Mundial de Clubes', country: null, region: 'Mundial', continent: 'Mundial',
    scope: 'world', category: 'world', entity: 'club', kind: 'clubes', featured: false, listed: true, group: 'mundial-clubes',
    founded: 1960, seasonFormat: 'calendar',
    format: 'Copa Intercontinental (campeão europeu x campeão sul-americano, 1960–2004) e Copa do Mundo de Clubes da FIFA (2000 e 2005 em diante). Em 2025 o torneio passou a ter 32 clubes.',
    description: 'Em 2017 a FIFA reconheceu os vencedores da Copa Intercontinental como campeões mundiais de clubes. O portal soma Intercontinental e Mundial FIFA, mostrando o detalhamento de cada um. A Copa Intercontinental FIFA (a partir de 2024) é uma competição distinta e é listada à parte.',
    includes: ['intercontinental', 'club-world-cup'], sources: ['fifa', 'rsssf'], dataKind: 'static', verifiedAt: '2026-11-27'
  },
  {
    id: 'copa-america', name: 'Copa América', short: 'Copa América', country: null, region: 'América do Sul', continent: 'América do Sul',
    scope: 'continental', category: 'national-team', entity: 'team', kind: 'seleções', featured: false, listed: true, group: 'copa-america',
    founded: 1916, seasonFormat: 'calendar',
    format: 'Torneio de seleções da CONMEBOL, com convidadas de outras confederações em várias edições.',
    description: 'O torneio continental de seleções mais antigo do mundo (1916). A base lista 1916–2024; em 1959 houve duas edições (Argentina e Equador).',
    includes: ['copa-america'], sources: ['conmebol', 'rsssf'], dataKind: 'static', verifiedAt: '2026-11-27'
  },
  {
    id: 'euro', name: 'Eurocopa (Campeonato Europeu da UEFA)', short: 'Eurocopa', country: null, region: 'Europa', continent: 'Europa',
    scope: 'continental', category: 'national-team', entity: 'team', kind: 'seleções', featured: false, listed: true, group: 'euro',
    founded: 1960, seasonFormat: 'calendar',
    format: 'Torneio de seleções europeias a cada quatro anos; 24 seleções desde 2016.',
    description: 'Disputada desde 1960. A Alemanha Ocidental e a Alemanha são tratadas como a mesma seleção na contagem de títulos.',
    includes: ['euro'], sources: ['uefa', 'rsssf'], dataKind: 'static', verifiedAt: '2026-11-27'
  },

  // ============ Competições auxiliares (usadas nos títulos dos clubes) ============
  { id: 'taca-brasil', name: 'Taça Brasil', short: 'Taça Brasil', country: 'br', region: 'Brasil', continent: 'América do Sul', scope: 'national', category: 'national-league', entity: 'club', listed: false, group: 'brasileirao', founded: 1959, seasonFormat: 'calendar', description: 'Torneio de campeões estaduais disputado de 1959 a 1968, unificado ao Brasileirão pela CBF em 2010.', sources: ['cbf'], dataKind: 'static' },
  { id: 'robertao', name: 'Torneio Roberto Gomes Pedrosa (Robertão)', short: 'Robertão', country: 'br', region: 'Brasil', continent: 'América do Sul', scope: 'national', category: 'national-league', entity: 'club', listed: false, group: 'brasileirao', founded: 1967, seasonFormat: 'calendar', description: 'Torneio interestadual disputado de 1967 a 1970, unificado ao Brasileirão pela CBF em 2010.', sources: ['cbf'], dataKind: 'static' },
  { id: 'copa-do-brasil', name: 'Copa do Brasil', short: 'Copa do Brasil', country: 'br', region: 'Brasil', continent: 'América do Sul', scope: 'national', category: 'national-cup', entity: 'club', listed: true, featured: false, kind: 'clubes', group: 'copa-do-brasil', founded: 1989, seasonFormat: 'calendar', format: 'Mata-mata em jogos de ida e volta, com cerca de 90 clubes.', description: 'A copa nacional do Brasil, disputada desde 1989. A base cobre os campeões de 1989 a 2025 (a final de 2025 foi decidida em 21/12/2025).', includes: ['copa-do-brasil'], sources: ['cbf'], dataKind: 'static', verifiedAt: '2026-11-27' },
  { id: 'europa-league', name: 'UEFA Europa League (Copa da UEFA)', short: 'Europa League', country: null, region: 'Europa', continent: 'Europa', scope: 'continental', category: 'continental', entity: 'club', listed: true, featured: false, kind: 'clubes', group: 'europa-league', founded: 1971, seasonFormat: 'split', format: 'Torneio continental de segundo escalão da UEFA; Copa da UEFA até 2008-09.', description: 'A base cobre os campeões de 1971-72 a 2024-25; as edições seguintes ainda não foram cadastradas.', includes: ['europa-league'], sources: ['uefa', 'rsssf'], dataKind: 'static', verifiedAt: '2026-11-27' },
  { id: 'sul-americana', name: 'Copa Sul-Americana', short: 'Sul-Americana', country: null, region: 'América do Sul', continent: 'América do Sul', scope: 'continental', category: 'continental', entity: 'club', listed: true, featured: false, kind: 'clubes', group: 'sul-americana', founded: 2002, seasonFormat: 'calendar', format: 'Torneio continental de segundo escalão da CONMEBOL.', description: 'Disputada desde 2002. A base cobre os campeões de 2002 a 2025 (Lanús venceu a edição de 2025 nos pênaltis sobre o Atlético-MG).', includes: ['sul-americana'], sources: ['conmebol'], dataKind: 'static', verifiedAt: '2026-11-27' },
  { id: 'intercontinental', name: 'Copa Intercontinental', short: 'Intercontinental', country: null, region: 'Mundial', continent: 'Mundial', scope: 'world', category: 'world', entity: 'club', listed: false, group: 'mundial-clubes', founded: 1960, seasonFormat: 'calendar', description: 'Confronto entre campeões da Europa e da América do Sul (1960–2004). Não foi disputada em 1975 e 1978.', sources: ['fifa', 'rsssf'], dataKind: 'static' },
  { id: 'club-world-cup', name: 'Copa do Mundo de Clubes da FIFA', short: 'Mundial FIFA', country: null, region: 'Mundial', continent: 'Mundial', scope: 'world', category: 'world', entity: 'club', listed: false, group: 'mundial-clubes', founded: 2000, seasonFormat: 'calendar', description: 'Torneio da FIFA com campeões continentais (2000 e 2005 em diante; novo formato com 32 clubes em 2025).', sources: ['fifa'], dataKind: 'static' },
  { id: 'fifa-intercontinental', name: 'Copa Intercontinental FIFA', short: 'Intercontinental FIFA', country: null, region: 'Mundial', continent: 'Mundial', scope: 'world', category: 'world', entity: 'club', listed: false, group: 'fifa-intercontinental', founded: 2024, seasonFormat: 'calendar', description: 'Competição da FIFA criada em 2024 entre campeões continentais; não faz parte da contagem do Mundial de Clubes. A base cobre apenas a edição de 2024.', sources: ['fifa'], dataKind: 'static' }
];

/* Rótulos e critérios para agrupar competições nos rankings. */
FN.data.rankGroups = {
  'brasileirao': { label: 'Campeonato Brasileiro (critério CBF)', criteria: 'Soma Taça Brasil (1959–68), Torneio Roberto Gomes Pedrosa (1967–70) e Campeonato Brasileiro (1971–). Critério adotado pela CBF em 2010. O título de 1987 consta como do Sport (reconhecido pela CBF; o Flamengo contesta) e o de 2000 (Copa João Havelange) como do Vasco.' },
  'premier-league': { label: 'Premier League / 1ª divisão inglesa', criteria: 'Primeira divisão inglesa desde 1888-89 (Football League até 1991-92; Premier League depois). Sem campeonato em 1915-19 e 1939-46 (guerras).' },
  'laliga': { label: 'LaLiga', criteria: 'Primeira divisão espanhola desde 1928-29. Sem campeonato entre 1935-36 e 1938-39 (Guerra Civil).' },
  'bundesliga': { label: 'Bundesliga', criteria: 'Somente a Bundesliga unificada (1963-64 em diante). Campeonatos alemães anteriores não estão na base.' },
  'serie-a': { label: 'Serie A / Campeonato Italiano', criteria: 'Campeonatos italianos desde 1898, como na contagem da FIGC. 1922: dois campeões (Pro Vercelli e Novese, em ligas rivais). Juventus 2004-05 cassado (vago); 2005-06 atribuído à Inter.' },
  'ligue-1': { label: 'Ligue 1 / Division 1', criteria: 'Primeira divisão profissional francesa desde 1932-33. 1992-93 (Olympique de Marseille) cassado e vago. Olympique Lillois (1932-33) é tratado como clube distinto do LOSC.' },
  'world-cup': { label: 'Copa do Mundo FIFA', criteria: 'Campeão de cada edição masculina (1930–). Alemanha Ocidental e Alemanha unificada contam como a mesma seleção, como faz a FIFA.' },
  'champions-league': { label: 'Champions League / Copa dos Campeões', criteria: 'Copa dos Campeões Europeus (1955-56 a 1991-92) e UEFA Champions League (1992-93 em diante).' },
  'libertadores': { label: 'Copa Libertadores', criteria: 'Todas as edições desde 1960.' },
  'mundial-clubes': { label: 'Mundial de Clubes (Intercontinental + FIFA)', criteria: 'Copa Intercontinental (1960–2004, reconhecida pela FIFA em 2017) somada à Copa do Mundo de Clubes da FIFA (2000, 2005–). A Copa Intercontinental FIFA (2024–) não entra nesta soma.' },
  'fifa-intercontinental': { label: 'Copa Intercontinental FIFA (2024–)', criteria: 'Competição distinta criada em 2024. Base cobre somente a edição de 2024.' },
  'copa-do-brasil': { label: 'Copa do Brasil', criteria: 'Todas as edições desde 1989.' },
  'europa-league': { label: 'Europa League / Copa da UEFA', criteria: 'Copa da UEFA (1971-72 a 2008-09) e Europa League (2009-10 em diante). Base até 2024-25.' },
  'sul-americana': { label: 'Copa Sul-Americana', criteria: 'Todas as edições desde 2002.' },
  'copa-america': { label: 'Copa América', criteria: 'Todas as edições reconhecidas pela CONMEBOL desde 1916 (duas em 1959).' },
  'euro': { label: 'Eurocopa', criteria: 'Todas as edições desde 1960. Alemanha Ocidental e Alemanha contam como a mesma seleção.' }
};

/* Rótulos das zonas de classificação (usados nas tabelas). */
FN.data.zoneTypes = {
  ucl:  { label: 'Champions League', tone: 'green' },
  uclq: { label: 'Qualificatória da Champions League', tone: 'green-soft' },
  uel:  { label: 'Europa League', tone: 'blue' },
  uecl: { label: 'Conference League', tone: 'teal' },
  lib:  { label: 'Libertadores (fase de grupos)', tone: 'green' },
  libq: { label: 'Libertadores (fase preliminar)', tone: 'green-soft' },
  sul:  { label: 'Sul-Americana', tone: 'blue' },
  relpo: { label: 'Repescagem de rebaixamento', tone: 'orange' },
  rel:  { label: 'Rebaixamento', tone: 'red' }
};
