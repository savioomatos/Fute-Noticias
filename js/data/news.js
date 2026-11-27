/*
 * Notícias e conteúdos editoriais.
 *  - kind 'noticia': resumo curto e original de um fato recente, com link para a fonte original (sem reproduzir o texto).
 *  - kind 'editorial': texto original do portal sobre história, curiosidades e estatísticas verificáveis.
 * Tokens {{t:competição:clube}} são substituídos em tempo de execução pela contagem calculada nos registros de títulos.
 * Imagens: ilustrações vetoriais geradas pelo portal (art = motivo + cores); não há fotografias.
 */
window.FN = window.FN || {};
FN.data = FN.data || {};

FN.data.newsCategories = [
  { id: 'futebol-brasileiro', label: 'Futebol brasileiro' }, { id: 'futebol-ingles', label: 'Futebol inglês' },
  { id: 'futebol-espanhol', label: 'Futebol espanhol' }, { id: 'futebol-alemao', label: 'Futebol alemão' },
  { id: 'futebol-italiano', label: 'Futebol italiano' }, { id: 'futebol-frances', label: 'Futebol francês' },
  { id: 'copa-do-mundo', label: 'Copa do Mundo' }, { id: 'libertadores', label: 'Libertadores' },
  { id: 'champions-league', label: 'Champions League' }, { id: 'mercado-da-bola', label: 'Mercado da bola' },
  { id: 'curiosidades', label: 'Curiosidades' }, { id: 'historia-do-futebol', label: 'História do futebol' },
  { id: 'estatisticas', label: 'Estatísticas' }
];

FN.data.news = [
  // ================= Notícias com fonte externa (resumos originais) =================
  {
    id: 'espanha-campea-copa-2026', kind: 'noticia', category: 'copa-do-mundo', date: '2026-07-19', comps: ['world-cup'], clubs: [], teams: ['sel-espanha', 'sel-argentina'],
    title: 'Espanha supera a Argentina na prorrogação e é campeã da Copa do Mundo de 2026',
    subtitle: 'Ferran Torres marcou aos 106 minutos, em Nova Jersey; Rodri foi eleito o melhor jogador do torneio.',
    summary: 'Final em MetLife Stadium terminou 1–0 para os espanhóis, que conquistaram o segundo título mundial, 16 anos depois de 2010.',
    art: { motif: 'trophy', c1: '#C8102E', c2: '#FACC15', seed: 11 }, author: 'Redação FutNotícias', source: { name: 'FIFA / ESPN', url: 'https://inside.fifa.com/organisation/news/spain-crowned-world-cup-2026-champions-new-york-new-jersey' },
    body: [
      'A Espanha venceu a Argentina por 1 a 0, após prorrogação, na final da Copa do Mundo de 2026, disputada em 19 de julho em East Rutherford, Nova Jersey. O gol decisivo foi de Ferran Torres, aos 106 minutos.',
      'Foi o segundo título mundial da seleção espanhola, que havia vencido em 2010. A Argentina, atual campeã de 2022, terminou o jogo com um jogador a menos: Enzo Fernández foi expulso nos acréscimos, segundo os relatos de imprensa.',
      'Nos prêmios individuais, Rodri recebeu a Bola de Ouro, à frente de Lionel Messi (Bola de Prata) e Kylian Mbappé (Bola de Bronze). Mbappé, com 10 gols, ficou com a Chuteira de Ouro; Unai Simón foi eleito melhor goleiro e Pau Cubarsí, melhor jogador jovem.',
      'A edição foi a primeira com 48 seleções, 104 partidas e três países-sede (Estados Unidos, Canadá e México).'
    ],
    refs: [{ name: 'FIFA — Spain crowned World Cup 2026 champions', url: 'https://inside.fifa.com/organisation/news/spain-crowned-world-cup-2026-champions-new-york-new-jersey' }, { name: 'ESPN — recap da final', url: 'https://www.espn.com/story/_/id/49397462' }, { name: 'NBC Sports — prêmios da Copa 2026', url: 'https://www.nbcsports.com/soccer/news/2026-world-cup-award-winners-golden-boot-golden-ball-best-young-player-golden-glove' }],
    dataKind: 'verified'
  },
  {
    id: 'inglaterra-terceiro-lugar-2026', kind: 'noticia', category: 'copa-do-mundo', date: '2026-07-18', comps: ['world-cup'], clubs: [], teams: ['sel-inglaterra', 'sel-franca'],
    title: 'Inglaterra vence a França por 6 a 4 e fica com o terceiro lugar da Copa de 2026',
    subtitle: 'Bukayo Saka fez três gols; Mbappé se tornou o maior artilheiro da história das Copas.',
    summary: 'Em jogo movimentado, os ingleses garantiram sua segunda melhor campanha em Copas, atrás apenas do título de 1966.',
    art: { motif: 'ball', c1: '#1D4ED8', c2: '#EF4444', seed: 12 }, author: 'Redação FutNotícias', source: { name: 'The Score / Korea JoongAng Daily', url: 'https://www.thescore.com/news/3567778' },
    body: [
      'A disputa pelo terceiro lugar da Copa de 2026 terminou em 6 a 4 para a Inglaterra sobre a França — dez gols em um único jogo. Bukayo Saka marcou três vezes.',
      'Kylian Mbappé, que encerrou o torneio com 10 gols, passou a ser o maior artilheiro da história das Copas, com 22 gols no total, superando os 21 de Lionel Messi, segundo a cobertura da ESPN.',
      'Com o resultado, a Inglaterra repetiu sua segunda melhor colocação em Copas do Mundo; o melhor resultado segue sendo o título de 1966.'
    ],
    refs: [{ name: 'The Score — England defeats France', url: 'https://www.thescore.com/news/3567778' }, { name: 'ESPN — estatísticas da Copa 2026', url: 'https://www.espn.com/soccer/story/_/id/49394546/fifa-world-cup-2026-stats-kylian-mbappe-tops-lionel-messi-22-michael-olise-breaks-pele-record-7-jude-bellingham-7-most-ever-england' }],
    dataKind: 'verified'
  },
  {
    id: 'psg-champions-2025-26', kind: 'noticia', category: 'champions-league', date: '2026-05-30', comps: ['champions-league'], clubs: ['psg', 'arsenal'], teams: [],
    title: 'PSG supera o Arsenal nos pênaltis e conquista a Champions League 2025-26',
    subtitle: 'Parisienses empataram em 1–1 em Budapeste e venceram a disputa por 4–3; é o bicampeonato europeu.',
    summary: 'Havertz abriu o placar aos 6 minutos para o Arsenal; Dembélé empatou de pênalti aos 65. O PSG repetiu o título de 2025.',
    art: { motif: 'stadium', c1: '#004170', c2: '#DA291C', seed: 13 }, author: 'Redação FutNotícias', source: { name: 'UEFA.com', url: 'https://www.uefa.com/uefachampionsleague/news/02a5-20901454177c-738c0ac757df-1000--paris-win-champions-league-meet-the-2025-26-victors/' },
    body: [
      'O Paris Saint-Germain venceu a final da Champions League 2025-26, disputada em 30 de maio de 2026 no Puskás Aréna, em Budapeste. Depois de empatar em 1 a 1 com o Arsenal no tempo regulamentar e na prorrogação, os franceses levaram a disputa de pênaltis por 4 a 3.',
      'Kai Havertz abriu o placar aos 6 minutos para o Arsenal. Ousmane Dembélé igualou de pênalti aos 65 minutos.',
      'O PSG se tornou o primeiro clube a conquistar títulos consecutivos da competição desde a sequência de três do Real Madrid (2016 a 2018), segundo a UEFA.'
    ],
    refs: [{ name: 'UEFA.com — PSG win Champions League', url: 'https://www.uefa.com/uefachampionsleague/news/02a5-20901454177c-738c0ac757df-1000--paris-win-champions-league-meet-the-2025-26-victors/' }],
    dataKind: 'verified'
  },
  {
    id: 'flamengo-campeao-brasileiro-2025', kind: 'noticia', category: 'futebol-brasileiro', date: '2025-12-07', comps: ['brasileirao'], clubs: ['flamengo', 'palmeiras'], teams: [],
    title: 'Flamengo é campeão brasileiro de 2025 com 79 pontos',
    subtitle: 'Rubro-negro confirmou o título com uma rodada de antecedência; Palmeiras foi o vice, com 76.',
    summary: 'Campanha de 23 vitórias, 10 empates e 5 derrotas, com o melhor ataque (78 gols) e a melhor defesa (27) do campeonato.',
    art: { motif: 'trophy', c1: '#D91E2B', c2: '#000000', seed: 14 }, author: 'Redação FutNotícias', source: { name: 'Wikipédia (pt) / 90min', url: 'https://www.90min.com/pt-br/tudo-definido-como-ficou-a-classificacao-final-do-brasileirao-2025' },
    body: [
      'O Flamengo terminou o Campeonato Brasileiro de 2025 na liderança, com 79 pontos, e conquistou o oitavo título nacional pelo critério de contagem da CBF. O Palmeiras ficou com o vice (76 pontos), seguido por Cruzeiro (70), Mirassol (67) e Fluminense (64).',
      'Os quatro últimos colocados, rebaixados para a Série B, foram Ceará, Fortaleza, Juventude e Sport.',
      'A artilharia da competição ficou com Kaio Jorge, do Cruzeiro, com 21 gols.'
    ],
    refs: [{ name: '90min — classificação final do Brasileirão 2025', url: 'https://www.90min.com/pt-br/tudo-definido-como-ficou-a-classificacao-final-do-brasileirao-2025' }, { name: 'Wikipédia — Brasileirão 2025', url: 'https://pt.wikipedia.org/wiki/Campeonato_Brasileiro_de_Futebol_de_2025_-_S%C3%A9rie_A' }],
    dataKind: 'verified'
  },
  {
    id: 'corinthians-copa-do-brasil-2025', kind: 'noticia', category: 'futebol-brasileiro', date: '2025-12-21', comps: ['copa-do-brasil'], clubs: ['corinthians', 'vasco'], teams: [],
    title: 'Corinthians vence o Vasco no Maracanã e conquista o tetra da Copa do Brasil',
    subtitle: 'Yuri Alberto e Memphis Depay marcaram na decisão; a ida havia terminado 0–0.',
    summary: 'Título de 2025 iguala o Corinthians ao Palmeiras como o terceiro maior campeão da competição, com quatro conquistas.',
    art: { motif: 'trophy', c1: '#111827', c2: '#F8FAFC', seed: 15 }, author: 'Redação FutNotícias', source: { name: 'CBF', url: 'https://www.cbf.com.br/futebol-brasileiro/noticias/undefined/sport-recife-x-palmeiras/corinthians-vence-vasco-e-conquista-seu-quarto-titulo-da-copa-do-brasil' },
    body: [
      'O Corinthians derrotou o Vasco por 2 a 1 no Maracanã, em 21 de dezembro de 2025, e levantou a Copa do Brasil pela quarta vez (1995, 2002, 2009 e 2025). O jogo de ida, na Neo Química Arena, havia terminado 0 a 0.',
      'Yuri Alberto e Memphis Depay marcaram para o Corinthians; Nuno Moreira descontou para o Vasco.'
    ],
    refs: [{ name: 'CBF — título do Corinthians', url: 'https://www.cbf.com.br/futebol-brasileiro/noticias/times/a/copa-do-brasil-titulo-do-corinthians-encerra-temporada-de-2025-do-futebol-brasileiro' }],
    dataKind: 'verified'
  },
  {
    id: 'lanus-sulamericana-2025', kind: 'noticia', category: 'libertadores', date: '2025-11-22', comps: ['sul-americana'], clubs: ['lanus', 'atletico-mg'], teams: [],
    title: 'Lanús vence o Atlético-MG nos pênaltis e é campeão da Sul-Americana 2025',
    subtitle: 'Após 0–0 em Assunção, os argentinos levaram a decisão por 5–4; é o segundo título do clube na competição.',
    summary: 'O Lanús já havia conquistado a Sul-Americana em 2013. O Atlético-MG ficou com o vice.',
    art: { motif: 'net', c1: '#8C1D40', c2: '#0EA5E9', seed: 16 }, author: 'Redação FutNotícias', source: { name: 'Soccerway / 90min', url: 'https://br.soccerway.com/noticias/futebol-copa-sul-americana-atletico-mg-perde-para-lanus-nos-penaltis-e-e-vice-da-sul-americana/nX0B0TM9' },
    body: ['A final da Copa Sul-Americana de 2025 foi disputada em 22 de novembro, no estádio Defensores del Chaco, em Assunção. O tempo normal terminou sem gols e o Lanús venceu a disputa de pênaltis por 5 a 4 sobre o Atlético-MG.', 'O título é o segundo do Lanús na competição, que também venceu em 2013.'],
    refs: [{ name: 'Soccerway — Atlético-MG perde para o Lanús', url: 'https://br.soccerway.com/noticias/futebol-copa-sul-americana-atletico-mg-perde-para-lanus-nos-penaltis-e-e-vice-da-sul-americana/nX0B0TM9' }],
    dataKind: 'verified'
  },
  {
    id: 'final-libertadores-2026', kind: 'noticia', category: 'libertadores', date: '2026-11-27', comps: ['libertadores'], clubs: ['palmeiras', 'estudiantes'], teams: [],
    title: 'Palmeiras e Estudiantes decidem a Libertadores 2026 neste sábado, em Montevidéu',
    subtitle: 'Jogo único no Estádio Centenário, em 28 de novembro; não é uma final 100% brasileira.',
    summary: 'A CONMEBOL confirmou o Centenário como sede da decisão. O resultado ainda não existe: esta página será atualizada pela redação quando houver fonte confirmada.',
    art: { motif: 'stadium', c1: '#006437', c2: '#E31B23', seed: 17 }, author: 'Redação FutNotícias', source: { name: 'CONMEBOL / imprensa', url: 'https://www.conmebol.com/competiciones/conmebol-libertadores/' },
    body: ['A final da Copa Libertadores de 2026 será disputada em 28 de novembro de 2026, no Estádio Centenário, em Montevidéu, entre Palmeiras e Estudiantes de La Plata, de acordo com as informações divulgadas pela CONMEBOL e pela imprensa.', 'Na data em que este texto foi escrito, a partida ainda não havia sido realizada. O portal não apresenta resultado, horário ou escalações enquanto não houver fonte confirmada.'],
    refs: [{ name: 'CONMEBOL — Libertadores', url: 'https://www.conmebol.com/competiciones/conmebol-libertadores/' }],
    dataKind: 'verified'
  },
  {
    id: 'balanco-ligas-2025-26', kind: 'noticia', category: 'futebol-ingles', date: '2026-11-27', comps: ['premier-league', 'laliga', 'bundesliga', 'serie-a', 'ligue-1'], clubs: ['arsenal', 'barcelona', 'bayern-munchen', 'inter', 'psg'], teams: [],
    title: 'Balanço 2025-26: Arsenal, Barcelona, Bayern, Inter e PSG ficam com as cinco grandes ligas',
    subtitle: 'Resumo dos campeões nacionais da temporada europeia, segundo a imprensa especializada.',
    summary: 'O Arsenal encerrou um jejum de 22 anos na Premier League; Bayern, PSG e Barcelona confirmaram favoritismos.',
    art: { motif: 'chart', c1: '#22C55E', c2: '#0B1120', seed: 18 }, author: 'Redação FutNotícias', source: { name: 'NBC Sports / beIN SPORTS', url: 'https://www.nbcsports.com/premier-league-table-2025-26-season-standings' },
    body: [
      'Premier League: o Arsenal foi campeão com 85 pontos, sete à frente do Manchester City (78), no primeiro título inglês do clube em 22 anos.',
      'LaLiga: o Barcelona conquistou o bicampeonato espanhol. Bundesliga: o Bayern de Munique foi campeão e chegou ao 34º título alemão. Ligue 1: o PSG levou mais uma edição. Serie A: a Inter foi campeã.',
      'As tabelas completas de 2025-26 ainda não estão cadastradas na base do portal (exceto a Premier League, de forma parcial). As fontes divergiram sobre a pontuação final da Serie A, por isso nenhum total é apresentado aqui.'
    ],
    refs: [{ name: 'NBC Sports — tabela final da Premier League 2025-26', url: 'https://www.nbcsports.com/premier-league-table-2025-26-season-standings' }, { name: 'Goal — vencedores e perdedores da temporada europeia', url: 'https://www.goal.com/en-us/lists/winners-losers-2025-26-european-football-season/blt6678c190ea8e31ad' }],
    dataKind: 'verified'
  },
  {
    id: 'kaio-jorge-artilheiro-2025', kind: 'noticia', category: 'futebol-brasileiro', date: '2025-12-08', comps: ['brasileirao'], clubs: ['cruzeiro'], teams: [],
    title: 'Kaio Jorge, do Cruzeiro, é o artilheiro do Brasileirão 2025 com 21 gols',
    subtitle: 'Atacante recebeu o Troféu Roberto Dinamite, criado pela CBF para o goleador da Série A.',
    summary: 'Pablo Vegetti, do Vasco, foi o maior artilheiro do futebol brasileiro no ano (todas as competições), mas fez 14 gols no Brasileirão.',
    art: { motif: 'net', c1: '#0A3C8F', c2: '#F8FAFC', seed: 19 }, author: 'Redação FutNotícias', source: { name: 'Netvasco / imprensa', url: 'https://www.netvasco.com.br/n/374364/artilheiro-do-campeonato-brasileiro-kaio-jorge-do-cruzeiro-recebe-o-trofeu-roberto-dinamite' },
    body: ['Kaio Jorge terminou como artilheiro isolado da Série A de 2025, com 21 gols, e foi premiado com o Troféu Roberto Dinamite. A artilharia de 2024 havia sido dividida por Yuri Alberto (Corinthians) e Alerrandro (Vitória), com 15 gols cada.'],
    refs: [{ name: 'Netvasco — Troféu Roberto Dinamite', url: 'https://www.netvasco.com.br/n/374364/artilheiro-do-campeonato-brasileiro-kaio-jorge-do-cruzeiro-recebe-o-trofeu-roberto-dinamite' }],
    dataKind: 'verified'
  },

  // ================= Conteúdos editoriais (histórico / verificável) =================
  {
    id: 'maracanazo-1950', kind: 'editorial', category: 'historia-do-futebol', date: '2026-11-20', comps: ['world-cup'], clubs: [], teams: ['sel-uruguai', 'sel-brasil'],
    title: 'Maracanazo: a Copa de 1950 que não teve final',
    subtitle: 'Como um quadrangular decidiu o campeonato — e por que Uruguai 2–1 Brasil entrou para a história.',
    summary: 'Em 1950, o título foi decidido em um quadrangular final; o Brasil precisava apenas de um empate no último jogo.',
    art: { motif: 'stadium', c1: '#0EA5E9', c2: '#FACC15', seed: 21 }, author: 'Redação FutNotícias',
    body: [
      'A Copa do Mundo de 1950, no Brasil, foi a primeira depois da Segunda Guerra Mundial. Com 13 seleções, o regulamento previa um quadrangular final em pontos corridos — por isso não houve uma final convencional.',
      'No último jogo, em 16 de julho, no Maracanã, o Uruguai venceu o Brasil por 2 a 1 e ficou com o título. O resultado ficou conhecido como "Maracanazo".',
      'Ademir de Menezes foi o artilheiro da edição, com 9 gols. O portal classifica o Uruguai como campeão e o Brasil como vice, e identifica a edição como "sem final" na linha do tempo da Copa.'
    ],
    refs: [{ name: 'FIFA — história das Copas', url: 'https://www.fifa.com' }, { name: 'RSSSF — World Cup 1950', url: 'https://www.rsssf.org' }], dataKind: 'static'
  },
  {
    id: 'cbf-unificacao-titulos', kind: 'editorial', category: 'futebol-brasileiro', date: '2026-11-18', comps: ['brasileirao'], clubs: ['palmeiras', 'santos', 'flamengo'], teams: [],
    title: 'Taça Brasil, Robertão e Brasileirão: como a CBF unificou os títulos nacionais',
    subtitle: 'O critério de 2010 explica por que Palmeiras e Santos somam títulos anteriores a 1971.',
    summary: 'Em 2010 a CBF passou a reconhecer a Taça Brasil e o Robertão como campeonatos brasileiros. Entenda o impacto nos rankings.',
    art: { motif: 'chart', c1: '#22C55E', c2: '#111827', seed: 22 }, author: 'Redação FutNotícias',
    body: [
      'Até 2010, a contagem de campeões brasileiros começava em 1971. Naquele ano, a CBF reconheceu como títulos nacionais também os da Taça Brasil (1959–1968) e do Torneio Roberto Gomes Pedrosa, o Robertão (1967–1970).',
      'Pelo critério atual, o Palmeiras soma {{t:brasileirao:palmeiras}} títulos (inclui 1960, 1967 e 1969) e o Santos, {{t:brasileirao:santos}} (cinco da Taça Brasil e um Robertão, além de 2002 e 2004).',
      'O ranking do FutNotícias usa o critério CBF e mostra o detalhamento por competição. Há ainda controvérsias: o título de 1987 consta como do Sport, mas o Flamengo contesta; o de 2000 (Copa João Havelange) é contado para o Vasco.'
    ],
    refs: [{ name: 'CBF', url: 'https://www.cbf.com.br' }, { name: 'RSSSF — Brazil Championships', url: 'https://www.rsssf.org' }], dataKind: 'static'
  },
  {
    id: 'calciopoli-scudetti', kind: 'editorial', category: 'futebol-italiano', date: '2026-11-16', comps: ['serie-a'], clubs: ['juventus', 'inter'], teams: [],
    title: 'Por que a Juventus tem 36 scudetti reconhecidos — e não 38',
    subtitle: 'O escândalo Calciopoli e a atribuição do título de 2005-06 à Inter.',
    summary: 'O título de 2004-05 ficou vago e o de 2005-06 foi atribuído à Inter, o que explica a diferença na contagem.',
    art: { motif: 'chart', c1: '#111827', c2: '#F8FAFC', seed: 23 }, author: 'Redação FutNotícias',
    body: [
      'Após a investigação conhecida como Calciopoli, a federação italiana cassou os títulos da Juventus nas temporadas 2004-05 e 2005-06. O primeiro ficou vago; o segundo foi atribuído à Inter.',
      'Por isso, a contagem oficial da Juventus é de {{t:serie-a:juventus}} scudetti na base do portal, enquanto o clube costuma citar 38 em suas comunicações. O FutNotícias segue a contagem oficial da federação e registra a controvérsia nas notas.',
      'A Inter tem {{t:serie-a:inter}} títulos e o Milan, {{t:serie-a:milan}}, de acordo com os registros cadastrados.'
    ],
    refs: [{ name: 'RSSSF — Italy Championship', url: 'https://www.rsssf.org' }], dataKind: 'static'
  },
  {
    id: 'real-madrid-cinco-europas', kind: 'editorial', category: 'champions-league', date: '2026-11-14', comps: ['champions-league'], clubs: ['real-madrid'], teams: [],
    title: 'As cinco primeiras Copas dos Campeões: o domínio do Real Madrid (1956–1960)',
    subtitle: 'Do pentacampeonato inicial ao total atual de campeonatos europeus.',
    summary: 'O Real Madrid venceu todas as edições entre 1955-56 e 1959-60 e segue como maior campeão da competição.',
    art: { motif: 'trophy', c1: '#F8FAFC', c2: '#FEBE10', seed: 24 }, author: 'Redação FutNotícias',
    body: [
      'A Copa dos Campeões Europeus foi criada para a temporada 1955-56. O Real Madrid venceu as cinco primeiras edições (de 1955-56 a 1959-60) e seguiu acumulando títulos.',
      'Com os registros da base, o Real Madrid soma {{t:champions-league:real-madrid}} títulos na competição, à frente de Milan ({{t:champions-league:milan}}), Bayern de Munique ({{t:champions-league:bayern-munchen}}) e Liverpool ({{t:champions-league:liverpool}}).',
      'O torneio foi renomeado Champions League a partir de 1992-93.'
    ],
    refs: [{ name: 'UEFA — história da Champions League', url: 'https://www.uefa.com' }], dataKind: 'static'
  },
  {
    id: 'leverkusen-invicto', kind: 'editorial', category: 'futebol-alemao', date: '2026-11-12', comps: ['bundesliga'], clubs: ['bayer-leverkusen'], teams: [],
    title: 'Bayer Leverkusen: o primeiro título alemão, sem perder um jogo',
    subtitle: 'A temporada 2023-24 que interrompeu uma sequência do Bayern de Munique.',
    summary: 'O Leverkusen foi campeão da Bundesliga em 2023-24 sem derrotas, encerrando uma série de onze títulos consecutivos do Bayern.',
    art: { motif: 'ball', c1: '#E32221', c2: '#111827', seed: 25 }, author: 'Redação FutNotícias',
    body: [
      'Em 2023-24, o Bayer Leverkusen conquistou o primeiro título alemão de sua história e terminou a Bundesliga invicto, com 28 vitórias e 6 empates em 34 jogos. O clube também venceu a Copa da Alemanha na mesma temporada.',
      'O título encerrou a série de onze campeonatos consecutivos do Bayern de Munique (de 2012-13 a 2022-23). O Bayern retomou o troféu em 2024-25.',
      'Antes, o clube tinha apenas um título europeu: a Copa da UEFA de 1987-88.'
    ],
    refs: [{ name: 'RSSSF — Germany', url: 'https://www.rsssf.org' }], dataKind: 'static'
  },
  {
    id: 'novo-formato-champions', kind: 'editorial', category: 'champions-league', date: '2026-11-10', comps: ['champions-league'], clubs: [], teams: [],
    title: 'Como funciona a fase de liga da Champions League',
    subtitle: 'Desde 2024-25, 36 clubes disputam uma única tabela, sem grupos.',
    summary: 'Cada clube joga oito partidas contra oito adversários diferentes; os oito primeiros avançam direto às oitavas.',
    art: { motif: 'chart', c1: '#1D4ED8', c2: '#0B1120', seed: 26 }, author: 'Redação FutNotícias',
    body: [
      'A partir da temporada 2024-25, a Champions League substituiu a fase de grupos por uma fase de liga com 36 clubes em tabela única. Cada equipe joga oito partidas, quatro em casa e quatro fora, contra adversários diferentes.',
      'Os oito primeiros avançam diretamente às oitavas de final; do 9º ao 24º lugar, os clubes disputam uma fase de play-off; do 25º em diante, a campanha termina.',
      'O PSG foi campeão em 2024-25 (5–0 na Inter) e em 2025-26 (nos pênaltis sobre o Arsenal).'
    ],
    refs: [{ name: 'UEFA — regulamento da competição', url: 'https://www.uefa.com' }], dataKind: 'static'
  },
  {
    id: 'marseille-titulo-cassado', kind: 'editorial', category: 'futebol-frances', date: '2026-11-08', comps: ['ligue-1', 'champions-league'], clubs: ['marseille'], teams: [],
    title: 'Olympique de Marseille 1992-93: campeão europeu, mas sem o título francês',
    subtitle: 'Um caso de manipulação de resultados custou o troféu nacional ao único clube francês campeão da Europa antes do PSG.',
    summary: 'O Marseille venceu a Champions League em 1993, mas o título da liga francesa daquela temporada foi cassado.',
    art: { motif: 'stadium', c1: '#2FAEE0', c2: '#F8FAFC', seed: 27 }, author: 'Redação FutNotícias',
    body: [
      'Em 1993, o Olympique de Marseille venceu a Champions League e se tornou o primeiro clube francês campeão europeu. O PSG igualou o feito apenas em 2025.',
      'O título da Ligue 1 de 1992-93 foi retirado do clube após um caso de manipulação de resultados, e a temporada consta como vaga na história da competição. Por isso, o FutNotícias contabiliza {{t:ligue-1:marseille}} títulos franceses para o Marseille.'
    ],
    refs: [{ name: 'RSSSF — France', url: 'https://www.rsssf.org' }], dataKind: 'static'
  },
  {
    id: 'santos-bi-mundial-1962-63', kind: 'editorial', category: 'historia-do-futebol', date: '2026-11-06', comps: ['libertadores', 'mundial-clubes'], clubs: ['santos'], teams: [],
    title: 'O Santos de Pelé: bicampeão da Libertadores e do Mundial (1962 e 1963)',
    subtitle: 'Como o time da Vila Belmiro ficou mundialmente famoso nos anos 1960.',
    summary: 'O Santos venceu a Libertadores e a Copa Intercontinental em 1962 e 1963.',
    art: { motif: 'ball', c1: '#F8FAFC', c2: '#111827', seed: 28 }, author: 'Redação FutNotícias',
    body: [
      'O Santos conquistou a Taça Libertadores em 1962 e 1963 e, nas duas temporadas, venceu a Copa Intercontinental (contra Benfica, em 1962, e Milan, em 1963).',
      'Em 2017, a FIFA reconheceu os vencedores da Intercontinental como campeões mundiais de clubes. No ranking do portal, o Santos soma {{t:mundial-clubes:santos}} títulos mundiais e {{t:libertadores:santos}} da Libertadores.'
    ],
    refs: [{ name: 'FIFA — Intercontinental Cup', url: 'https://www.fifa.com' }, { name: 'RSSSF — Intercontinental Cup', url: 'https://www.rsssf.org' }], dataKind: 'static'
  },
  {
    id: 'liverpool-united-20', kind: 'editorial', category: 'estatisticas', date: '2026-11-04', comps: ['premier-league'], clubs: ['liverpool', 'manchester-united'], teams: [],
    title: 'Liverpool e Manchester United: o empate em 20 títulos ingleses',
    subtitle: 'Os números calculados a partir dos registros de campeões da primeira divisão desde 1888-89.',
    summary: 'Os dois gigantes do noroeste inglês lideram o ranking histórico, seguidos por Arsenal e Manchester City.',
    art: { motif: 'chart', c1: '#C8102E', c2: '#FBE122', seed: 29 }, author: 'Redação FutNotícias',
    body: [
      'Considerando a primeira divisão inglesa desde 1888-89, o Liverpool soma {{t:premier-league:liverpool}} títulos e o Manchester United, {{t:premier-league:manchester-united}}.',
      'Na sequência aparecem Arsenal ({{t:premier-league:arsenal}}) e Manchester City ({{t:premier-league:manchester-city}}). Os números são calculados pelo portal a partir de cada conquista cadastrada — e podem ser filtrados por período na página de ranking.'
    ],
    refs: [{ name: 'RSSSF — England Championship', url: 'https://www.rsssf.org' }], dataKind: 'static'
  },
  {
    id: 'barcelona-real-madrid-laliga', kind: 'editorial', category: 'futebol-espanhol', date: '2026-11-02', comps: ['laliga'], clubs: ['real-madrid', 'barcelona'], teams: [],
    title: 'LaLiga em números: a rivalidade entre Real Madrid e Barcelona',
    subtitle: 'Quantos campeonatos espanhóis cada clube soma na base do portal.',
    summary: 'Os dois clubes concentram a maior parte dos títulos de LaLiga desde 1928-29.',
    art: { motif: 'ball', c1: '#A50044', c2: '#F8FAFC', seed: 30 }, author: 'Redação FutNotícias',
    body: [
      'Desde a primeira temporada de LaLiga (1928-29), o Real Madrid soma {{t:laliga:real-madrid}} campeonatos e o Barcelona, {{t:laliga:barcelona}}. O Atlético de Madrid tem {{t:laliga:atletico-madrid}} e o Athletic Club, {{t:laliga:athletic-club}}.',
      'O campeonato espanhol não foi disputado entre 1936 e 1939, por causa da Guerra Civil.'
    ],
    refs: [{ name: 'RSSSF — Spain Championship', url: 'https://www.rsssf.org' }], dataKind: 'static'
  },
  {
    id: 'leicester-2016', kind: 'editorial', category: 'curiosidades', date: '2026-10-30', comps: ['premier-league'], clubs: ['leicester-city'], teams: [],
    title: 'Leicester City 2015-16: o título inglês mais improvável do século',
    subtitle: 'Um clube que lutara contra o rebaixamento na temporada anterior levantou a Premier League.',
    summary: 'O Leicester City foi campeão em 2015-16, o único título inglês da história do clube.',
    art: { motif: 'trophy', c1: '#003090', c2: '#FDBE11', seed: 31 }, author: 'Redação FutNotícias',
    body: [
      'O Leicester City, que escapara do rebaixamento na temporada 2014-15, foi campeão da Premier League em 2015-16, o único título inglês de sua história.',
      'A campanha é frequentemente citada como uma das maiores zebras do esporte moderno. No ranking do portal, o clube aparece com {{t:premier-league:leicester-city}} título entre os campeões da primeira divisão.'
    ],
    refs: [{ name: 'Premier League', url: 'https://www.premierleague.com' }], dataKind: 'static'
  },
  {
    id: 'grecia-euro-2004', kind: 'editorial', category: 'curiosidades', date: '2026-10-28', comps: ['euro'], clubs: [], teams: ['sel-grecia'],
    title: 'Grécia 2004: a maior surpresa da história da Eurocopa',
    subtitle: 'Sem nunca ter vencido uma partida em Eurocopas, a seleção grega foi campeã em Portugal.',
    summary: 'Em 2004, a Grécia venceu a Eurocopa na final contra a seleção anfitriã, Portugal.',
    art: { motif: 'trophy', c1: '#0D5EAF', c2: '#F8FAFC', seed: 32 }, author: 'Redação FutNotícias',
    body: [
      'A Grécia conquistou a Eurocopa de 2004, disputada em Portugal, vencendo a seleção anfitriã na final por 1 a 0. Foi o único título europeu da seleção grega.',
      'O resultado é lembrado como uma das maiores surpresas da história dos torneios de seleções.'
    ],
    refs: [{ name: 'UEFA — história da Eurocopa', url: 'https://www.uefa.com' }], dataKind: 'static'
  },
  {
    id: 'copa-1954-gols', kind: 'editorial', category: 'curiosidades', date: '2026-10-26', comps: ['world-cup'], clubs: [], teams: ['sel-hungria', 'sel-alemanha'],
    title: 'Copa de 1954: a maior média de gols da história',
    subtitle: '140 gols em 26 jogos, e a final conhecida como "Milagre de Berna".',
    summary: 'A Copa da Suíça teve média de 5,38 gols por partida, recorde que permanece até hoje.',
    art: { motif: 'net', c1: '#F8FAFC', c2: '#EF4444', seed: 33 }, author: 'Redação FutNotícias',
    body: [
      'A Copa do Mundo de 1954, na Suíça, teve 140 gols em 26 partidas — média de 5,38 por jogo, a maior da história do torneio.',
      'A Alemanha Ocidental foi campeã ao vencer a Hungria por 3 a 2 na final; o húngaro Sándor Kocsis foi o artilheiro, com 11 gols.'
    ],
    refs: [{ name: 'FIFA', url: 'https://www.fifa.com' }], dataKind: 'static'
  },
  {
    id: 'o-que-e-clausula-rescisao', kind: 'editorial', category: 'mercado-da-bola', date: '2026-10-24', comps: [], clubs: [], teams: [],
    title: 'Mercado da bola: como funcionam as janelas de transferências',
    subtitle: 'Um guia explicativo — sem rumores e sem negociações em andamento.',
    summary: 'Explicamos o que são janelas, empréstimos, cláusulas de rescisão e contratos, sem especular sobre transferências reais.',
    art: { motif: 'chart', c1: '#FACC15', c2: '#0B1120', seed: 34 }, author: 'Redação FutNotícias',
    body: [
      'As transferências de jogadores só podem ser registradas em períodos definidos pelas federações, as chamadas janelas. Cada país organiza suas datas; fora delas, em geral, só é possível contratar atletas sem clube.',
      'Um empréstimo cede temporariamente o atleta a outro clube, com ou sem opção de compra. A cláusula de rescisão é o valor definido em contrato para que o jogador possa ser liberado unilateralmente, e é usada principalmente no futebol espanhol.',
      'Este portal não publica rumores nem negociações em andamento. Quando houver uma fonte confiável para uma contratação confirmada, a notícia será apresentada com resumo e link para a origem.'
    ],
    refs: [{ name: 'FIFA — Regulamento de Transferências', url: 'https://www.fifa.com' }], dataKind: 'static'
  },
  {
    id: 'titulos-por-decada', kind: 'editorial', category: 'estatisticas', date: '2026-10-22', comps: [], clubs: [], teams: [],
    title: 'Estatísticas: quem dominou cada década nas cinco grandes ligas europeias',
    subtitle: 'Uma pergunta que o gráfico "Títulos por década" responde em segundos.',
    summary: 'A página de Estatísticas permite escolher o campeonato e ver como os títulos se distribuem por década.',
    art: { motif: 'chart', c1: '#22C55E', c2: '#111827', seed: 35 }, author: 'Redação FutNotícias',
    body: [
      'Com cada conquista cadastrada de forma individual, o portal consegue calcular qualquer recorte: por campeonato, país, clube ou intervalo de anos.',
      'Experimente abrir a página de Estatísticas, escolher "Títulos por década" e alternar entre os campeonatos: o gráfico é redesenhado instantaneamente a partir dos registros.'
    ],
    refs: [], dataKind: 'static'
  },
  {
    id: 'libertadores-tricampeoes', kind: 'editorial', category: 'libertadores', date: '2026-10-20', comps: ['libertadores'], clubs: ['independiente', 'boca-juniors'], teams: [],
    title: 'Libertadores: Independiente lidera com 7 títulos',
    subtitle: 'O ranking da competição mostra a força argentina e o avanço dos brasileiros nos anos 2000.',
    summary: 'Independiente tem {{t:libertadores:independiente}} títulos, seguido por Boca Juniors ({{t:libertadores:boca-juniors}}) e Peñarol ({{t:libertadores:penarol}}).',
    art: { motif: 'trophy', c1: '#E31B23', c2: '#F8FAFC', seed: 36 }, author: 'Redação FutNotícias',
    body: [
      'O Independiente de Avellaneda é o maior campeão da Libertadores, com {{t:libertadores:independiente}} títulos (1964, 1965, 1972, 1973, 1974, 1975 e 1984). Boca Juniors soma {{t:libertadores:boca-juniors}} e Peñarol, {{t:libertadores:penarol}}.',
      'Entre os brasileiros, Flamengo ({{t:libertadores:flamengo}}), São Paulo ({{t:libertadores:sao-paulo}}) e Palmeiras ({{t:libertadores:palmeiras}}) lideram.',
      'A edição de 2026 será decidida em 28 de novembro, entre Palmeiras e Estudiantes. Ela ainda não consta nos totais.'
    ],
    refs: [{ name: 'CONMEBOL', url: 'https://www.conmebol.com' }], dataKind: 'static'
  },
  {
    id: 'bayern-33-titulos', kind: 'editorial', category: 'futebol-alemao', date: '2026-10-18', comps: ['bundesliga'], clubs: ['bayern-munchen', 'borussia-dortmund'], teams: [],
    title: 'Bundesliga: o domínio do Bayern em números',
    subtitle: 'De 1964 até hoje, quem levou a Salva de Prata.',
    summary: 'O Bayern soma {{t:bundesliga:bayern-munchen}} títulos na Bundesliga na base do portal; Borussia Dortmund e Gladbach vêm atrás.',
    art: { motif: 'chart', c1: '#DC052D', c2: '#F8FAFC', seed: 37 }, author: 'Redação FutNotícias',
    body: [
      'Desde a criação da Bundesliga, em 1963-64, o Bayern de Munique soma {{t:bundesliga:bayern-munchen}} títulos. O Borussia Dortmund tem {{t:bundesliga:borussia-dortmund}} e o Borussia Mönchengladbach, {{t:bundesliga:borussia-monchengladbach}}.',
      'Somente a Bundesliga unificada entra neste ranking. Os campeonatos alemães anteriores a 1963 não estão na base.'
    ],
    refs: [{ name: 'RSSSF — Germany', url: 'https://www.rsssf.org' }], dataKind: 'static'
  },
  {
    id: 'psg-ligue1-numeros', kind: 'editorial', category: 'futebol-frances', date: '2026-10-16', comps: ['ligue-1'], clubs: ['psg', 'saint-etienne'], teams: [],
    title: 'Ligue 1: PSG lidera e Saint-Étienne segue como lembrança de uma era',
    subtitle: 'O ranking histórico da primeira divisão francesa desde 1932-33.',
    summary: 'PSG soma {{t:ligue-1:psg}} títulos, à frente do Saint-Étienne ({{t:ligue-1:saint-etienne}}) e do Marseille ({{t:ligue-1:marseille}}).',
    art: { motif: 'ball', c1: '#004170', c2: '#DA291C', seed: 38 }, author: 'Redação FutNotícias',
    body: [
      'O Paris Saint-Germain é hoje o maior campeão francês da base do portal, com {{t:ligue-1:psg}} títulos. O Saint-Étienne, que dominou os anos 1960 e 1970, tem {{t:ligue-1:saint-etienne}}; o Marseille, {{t:ligue-1:marseille}}; Monaco e Nantes aparecem em seguida.',
      'O título de 1992-93 consta como vago e não é contabilizado.'
    ],
    refs: [{ name: 'RSSSF — France', url: 'https://www.rsssf.org' }], dataKind: 'static'
  },
  {
    id: 'brasileirao-numeros-clubes', kind: 'editorial', category: 'estatisticas', date: '2026-10-14', comps: ['brasileirao'], clubs: ['palmeiras', 'flamengo', 'corinthians'], teams: [],
    title: 'Brasileirão: os campeões pelo critério CBF',
    subtitle: 'Palmeiras lidera; Flamengo e Corinthians aparecem logo atrás.',
    summary: 'Contagem calculada a partir dos registros de Taça Brasil, Robertão e Brasileirão.',
    art: { motif: 'chart', c1: '#006437', c2: '#F8FAFC', seed: 39 }, author: 'Redação FutNotícias',
    body: [
      'No critério CBF, o Palmeiras lidera com {{t:brasileirao:palmeiras}} títulos. O Flamengo soma {{t:brasileirao:flamengo}} e o Santos, {{t:brasileirao:santos}}. O Corinthians tem {{t:brasileirao:corinthians}} e o São Paulo, {{t:brasileirao:sao-paulo}}.',
      'A página de ranking mostra o detalhamento por competição (Taça Brasil, Robertão e Brasileirão) para cada clube.'
    ],
    refs: [{ name: 'CBF', url: 'https://www.cbf.com.br' }], dataKind: 'static'
  },
  {
    id: 'mundial-clubes-reconhecimento', kind: 'editorial', category: 'historia-do-futebol', date: '2026-10-12', comps: ['mundial-clubes'], clubs: ['real-madrid', 'corinthians'], teams: [],
    title: 'Mundial de Clubes: o que a FIFA reconhece como título mundial',
    subtitle: 'Copa Intercontinental, Mundial FIFA e a Copa Intercontinental FIFA de 2024.',
    summary: 'Em 2017 a FIFA reconheceu os campeões da Intercontinental como campeões mundiais; o portal soma as duas competições, mas lista a de 2024 à parte.',
    art: { motif: 'globe', c1: '#0EA5E9', c2: '#111827', seed: 40 }, author: 'Redação FutNotícias',
    body: [
      'A Copa Intercontinental (1960–2004) reunia o campeão europeu e o sul-americano. A Copa do Mundo de Clubes da FIFA foi disputada em 2000 e, a partir de 2005, anualmente; em 2025 ganhou novo formato, com 32 clubes.',
      'Pelo critério do portal, o Real Madrid soma {{t:mundial-clubes:real-madrid}} títulos mundiais (três Intercontinentais e cinco Mundiais FIFA); o Corinthians, {{t:mundial-clubes:corinthians}}. A Copa Intercontinental FIFA de 2024 (Real Madrid) é uma competição diferente e fica de fora dessa soma.'
    ],
    refs: [{ name: 'FIFA — Club World Cup', url: 'https://www.fifa.com' }], dataKind: 'static'
  }
];
