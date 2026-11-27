/*
 * Banco de perguntas do quiz. Formato: [categoria, dificuldade, pergunta, resposta correta, [3 incorretas], explicação]
 * As alternativas são embaralhadas a cada partida (js/pages/quiz.js). Dificuldades: facil | medio | dificil.
 * Perguntas baseadas em fatos históricos documentados na base do portal.
 */
window.FN = window.FN || {};
FN.data = FN.data || {};

FN.data.quizCategories = [
  { id: 'copa-do-mundo', label: 'Copa do Mundo' }, { id: 'brasileirao', label: 'Brasileirão' }, { id: 'europeu', label: 'Futebol europeu' },
  { id: 'clubes', label: 'História dos clubes' }, { id: 'campeoes', label: 'Campeões' }, { id: 'jogadores', label: 'Jogadores' }, { id: 'curiosidades', label: 'Curiosidades' }
];

FN.data.quizQuestions = [
  // ---------- Copa do Mundo ----------
  ['copa-do-mundo', 'facil', 'Qual seleção tem mais títulos da Copa do Mundo masculina?', 'Brasil', ['Alemanha', 'Itália', 'Argentina'], 'O Brasil soma cinco títulos: 1958, 1962, 1970, 1994 e 2002.'],
  ['copa-do-mundo', 'facil', 'Quem venceu a Copa do Mundo de 2022, no Catar?', 'Argentina', ['França', 'Croácia', 'Marrocos'], 'Argentina 3–3 França, e 4–2 nos pênaltis.'],
  ['copa-do-mundo', 'facil', 'Qual seleção foi campeã da Copa do Mundo de 2026?', 'Espanha', ['Argentina', 'França', 'Inglaterra'], 'A Espanha venceu a Argentina por 1–0 na prorrogação, gol de Ferran Torres (fontes: FIFA e ESPN).'],
  ['copa-do-mundo', 'facil', 'Em que país foi disputada a Copa do Mundo de 2014?', 'Brasil', ['África do Sul', 'Rússia', 'Alemanha'], 'A Alemanha foi campeã, vencendo a Argentina na prorrogação.'],
  ['copa-do-mundo', 'medio', 'Quantos gols Just Fontaine marcou na Copa de 1958, recorde em uma única edição?', '13', ['11', '10', '9'], 'Fontaine (França) marcou 13 gols em 1958.'],
  ['copa-do-mundo', 'medio', 'Qual país sediou a primeira Copa do Mundo, em 1930?', 'Uruguai', ['Brasil', 'Itália', 'Argentina'], 'O Uruguai sediou e venceu o torneio, com 13 seleções.'],
  ['copa-do-mundo', 'medio', 'Quem foi o artilheiro da Copa do Mundo de 2002?', 'Ronaldo', ['Rivaldo', 'Miroslav Klose', 'Ronaldinho Gaúcho'], 'Ronaldo marcou 8 gols e o Brasil foi pentacampeão.'],
  ['copa-do-mundo', 'medio', 'Qual seleção venceu a Copa do Mundo de 2010?', 'Espanha', ['Países Baixos', 'Alemanha', 'Uruguai'], 'Espanha 1–0 Países Baixos, na prorrogação.'],
  ['copa-do-mundo', 'medio', 'Quantas seleções disputaram a Copa do Mundo de 2026?', '48', ['32', '40', '36'], 'A edição de 2026 foi a primeira com 48 seleções e 104 partidas.'],
  ['copa-do-mundo', 'medio', 'Qual foi o placar da semifinal Brasil x Alemanha, na Copa de 2014?', 'Alemanha 7–1', ['Alemanha 3–1', 'Brasil 2–1', 'Alemanha 4–0'], 'Foi a pior derrota da história da seleção em Copas.'],
  ['copa-do-mundo', 'medio', 'Quem foi o campeão da Copa do Mundo de 1966?', 'Inglaterra', ['Alemanha Ocidental', 'Brasil', 'Portugal'], 'Inglaterra 4–2 Alemanha Ocidental, na prorrogação.'],
  ['copa-do-mundo', 'dificil', 'Como foi decidido o título da Copa do Mundo de 1950?', 'Quadrangular final em pontos corridos', ['Final em jogo único', 'Melhor de três partidas', 'Mata-mata com prorrogação'], 'Não houve final: o Uruguai decidiu o título vencendo o Brasil por 2–1 no último jogo do quadrangular.'],
  ['copa-do-mundo', 'dificil', 'Em qual Copa ocorreu a primeira final decidida nos pênaltis?', '1994', ['1990', '1998', '2006'], 'Brasil 0–0 Itália (3–2 nos pênaltis), nos EUA.'],
  ['copa-do-mundo', 'dificil', 'Quantas seleções europeias disputaram a Copa de 1930?', '4', ['2', '6', '8'], 'Bélgica, França, Iugoslávia e Romênia viajaram a Montevidéu.'],
  ['copa-do-mundo', 'dificil', 'Quem é o maior artilheiro da história das Copas, segundo a cobertura da ESPN após 2026?', 'Kylian Mbappé', ['Lionel Messi', 'Miroslav Klose', 'Ronaldo'], 'Mbappé chegou a 22 gols em Copas, superando os 21 de Messi.'],

  // ---------- Brasileirão ----------
  ['brasileirao', 'facil', 'Qual clube tem mais títulos do Brasileirão pelo critério CBF?', 'Palmeiras', ['Flamengo', 'Santos', 'Corinthians'], 'O Palmeiras soma 12 títulos entre Taça Brasil, Robertão e Brasileirão.'],
  ['brasileirao', 'facil', 'Quem foi o campeão brasileiro de 2025?', 'Flamengo', ['Palmeiras', 'Cruzeiro', 'Botafogo'], 'O Flamengo fez 79 pontos; o Palmeiras foi vice com 76.'],
  ['brasileirao', 'facil', 'Quantos clubes disputam a Série A do Brasileirão?', '20', ['18', '22', '24'], 'São 38 rodadas em pontos corridos.'],
  ['brasileirao', 'medio', 'Quem foi o campeão brasileiro de 2024?', 'Botafogo', ['Palmeiras', 'Flamengo', 'Fortaleza'], 'O Botafogo terminou com 79 pontos e também venceu a Libertadores de 2024.'],
  ['brasileirao', 'medio', 'Qual clube foi o primeiro campeão do Campeonato Brasileiro em 1971?', 'Atlético Mineiro', ['Palmeiras', 'Santos', 'Fluminense'], 'O Galo foi campeão em 1971.'],
  ['brasileirao', 'medio', 'Quem foi o artilheiro do Brasileirão 2025, com 21 gols?', 'Kaio Jorge', ['Pablo Vegetti', 'Yuri Alberto', 'Gabigol'], 'Kaio Jorge, do Cruzeiro, recebeu o Troféu Roberto Dinamite.'],
  ['brasileirao', 'medio', 'Qual clube bicampeão brasileiro venceu em 2022 e em 2023?', 'Palmeiras', ['Flamengo', 'Atlético-MG', 'Internacional'], 'O Palmeiras venceu 2022 e 2023.'],
  ['brasileirao', 'medio', 'Quem venceu a Copa do Brasil de 2025?', 'Corinthians', ['Vasco', 'Flamengo', 'Cruzeiro'], 'Corinthians 2–1 Vasco na volta (21/12/2025); ida 0–0.'],
  ['brasileirao', 'dificil', 'Quais torneios a CBF passou a reconhecer como campeonatos brasileiros em 2010?', 'Taça Brasil e Robertão', ['Copa do Brasil e Supercopa', 'Rio–São Paulo e Taça Brasil', 'Copa União e Copa dos Campeões'], 'A unificação inclui a Taça Brasil (1959–68) e o Torneio Roberto Gomes Pedrosa (1967–70).'],
  ['brasileirao', 'dificil', 'Qual clube do interior paulista foi campeão brasileiro em 1978?', 'Guarani', ['Ponte Preta', 'Portuguesa', 'Santo André'], 'O Guarani, de Campinas, foi campeão em 1978.'],

  // ---------- Futebol europeu ----------
  ['europeu', 'facil', 'Qual clube tem mais títulos da Champions League/Copa dos Campeões?', 'Real Madrid', ['Milan', 'Bayern de Munique', 'Liverpool'], 'O Real Madrid soma 15 títulos até 2024.'],
  ['europeu', 'facil', 'Quem venceu a Champions League 2024-25, com um 5–0 na final?', 'PSG', ['Inter', 'Barcelona', 'Arsenal'], 'PSG 5–0 Inter, em Munique.'],
  ['europeu', 'facil', 'Qual clube foi campeão espanhol em 2024-25?', 'Barcelona', ['Real Madrid', 'Atlético de Madrid', 'Athletic Club'], 'O Barcelona terminou com 88 pontos.'],
  ['europeu', 'medio', 'Qual clube foi campeão inglês em 2024-25?', 'Liverpool', ['Arsenal', 'Manchester City', 'Chelsea'], 'O Liverpool fez 84 pontos, igualando o Manchester United em 20 títulos.'],
  ['europeu', 'medio', 'Qual clube foi campeão alemão de forma invicta em 2023-24?', 'Bayer Leverkusen', ['Bayern de Munique', 'Borussia Dortmund', 'RB Leipzig'], 'Foi o primeiro título do clube.'],
  ['europeu', 'medio', 'Quem foi o campeão italiano de 2024-25?', 'Napoli', ['Inter', 'Atalanta', 'Juventus'], 'O Napoli fez 82 pontos, um a mais que a Inter.'],
  ['europeu', 'medio', 'Qual clube francês foi o primeiro campeão da Champions League, em 1993?', 'Olympique de Marseille', ['PSG', 'Monaco', 'Lyon'], 'O título francês da mesma temporada, porém, foi cassado.'],
  ['europeu', 'medio', 'Quem venceu a Liga Europa 2024-25?', 'Tottenham', ['Manchester United', 'Atalanta', 'Athletic Club'], 'O Tottenham foi campeão em 2025.'],
  ['europeu', 'medio', 'Quantos títulos da Bundesliga o Bayern de Munique soma até 2024-25?', '33', ['28', '31', '35'], 'Conta apenas a Bundesliga (desde 1963-64).'],
  ['europeu', 'dificil', 'Quantos scudetti a federação italiana reconhece para a Juventus?', '36', ['38', '34', '32'], 'Os títulos de 2004-05 e 2005-06 foram cassados.'],
  ['europeu', 'dificil', 'Em qual cidade foi disputada a final da Champions League 2025-26?', 'Budapeste', ['Munique', 'Londres', 'Madri'], 'PSG 1–1 Arsenal, 4–3 nos pênaltis, no Puskás Aréna.'],

  // ---------- História dos clubes ----------
  ['clubes', 'facil', 'Em que estádio joga o Real Madrid?', 'Santiago Bernabéu', ['Camp Nou', 'Metropolitano', 'San Siro'], 'O estádio fica em Madri.'],
  ['clubes', 'facil', 'Em que estádio o Liverpool joga como mandante?', 'Anfield', ['Old Trafford', 'Etihad', 'Stamford Bridge'], 'Anfield é a casa do Liverpool desde 1892.'],
  ['clubes', 'medio', 'Qual clube brasileiro foi fundado como Palestra Italia?', 'Palmeiras', ['Corinthians', 'Santos', 'Cruzeiro'], 'O Palmeiras foi fundado em 1914.'],
  ['clubes', 'medio', 'Em que ano o Corinthians foi fundado?', '1910', ['1895', '1902', '1914'], 'O Corinthians foi fundado em 1910, em São Paulo.'],
  ['clubes', 'medio', 'Em que ano o Real Madrid foi fundado?', '1902', ['1899', '1903', '1900'], 'O clube é de 1902; o Barcelona é de 1899.'],
  ['clubes', 'medio', 'Qual clube alemão foi fundado apenas em 2009?', 'RB Leipzig', ['Hoffenheim', 'Union Berlin', 'Wolfsburg'], 'O RB Leipzig surgiu em 2009.'],
  ['clubes', 'medio', 'Qual clube nasceu em 1895 como clube de remo?', 'Flamengo', ['Vasco', 'Fluminense', 'Botafogo'], 'O departamento de futebol veio em 1911.'],
  ['clubes', 'dificil', 'Em que ano o Barcelona foi fundado?', '1899', ['1902', '1905', '1894'], 'Foi fundado por Joan Gamper e amigos, em 1899.'],

  // ---------- Campeões ----------
  ['campeoes', 'facil', 'Quem venceu a Libertadores em 2019?', 'Flamengo', ['River Plate', 'Palmeiras', 'Grêmio'], 'Flamengo 2–1 River Plate, em Lima.'],
  ['campeoes', 'medio', 'Qual clube tem mais títulos de Libertadores?', 'Independiente', ['Boca Juniors', 'Peñarol', 'River Plate'], 'O Independiente tem 7 títulos.'],
  ['campeoes', 'medio', 'Quem foi o campeão da Libertadores de 2023?', 'Fluminense', ['Boca Juniors', 'Internacional', 'Flamengo'], 'Primeiro título do Fluminense na competição.'],
  ['campeoes', 'medio', 'Qual clube foi campeão da Libertadores de 2024?', 'Botafogo', ['Atlético-MG', 'Fluminense', 'Palmeiras'], 'O Botafogo venceu o Atlético-MG na final.'],
  ['campeoes', 'medio', 'Quem o Flamengo derrotou na Copa Intercontinental de 1981?', 'Liverpool', ['Juventus', 'Hamburgo', 'Ajax'], 'Flamengo 3–0 Liverpool, em Tóquio.'],
  ['campeoes', 'medio', 'Quem venceu o Mundial de Clubes de 2012?', 'Corinthians', ['Chelsea', 'Real Madrid', 'Bayern'], 'Corinthians 1–0 Chelsea.'],
  ['campeoes', 'dificil', 'Quem venceu o primeiro Mundial de Clubes da FIFA, em 2000?', 'Corinthians', ['Vasco', 'Real Madrid', 'Boca Juniors'], 'O torneio de 2000 foi disputado no Brasil.'],
  ['campeoes', 'dificil', 'Qual seleção tem mais títulos da Copa América até 2024?', 'Argentina', ['Uruguai', 'Brasil', 'Chile'], 'Argentina 16, Uruguai 15 e Brasil 9.'],
  ['campeoes', 'dificil', 'Qual clube venceu a Sul-Americana de 2025 nos pênaltis sobre o Atlético-MG?', 'Lanús', ['Racing', 'LDU Quito', 'Independiente'], 'Segundo título do Lanús, que também venceu em 2013.'],

  // ---------- Jogadores ----------
  ['jogadores', 'facil', 'Quem foi o artilheiro da Copa do Mundo de 2022?', 'Kylian Mbappé', ['Lionel Messi', 'Olivier Giroud', 'Julián Álvarez'], 'Mbappé marcou 8 gols, três deles na final.'],
  ['jogadores', 'medio', 'Quem fez um hat-trick na final da Copa de 2022, mesmo na derrota?', 'Kylian Mbappé', ['Lionel Messi', 'Ángel Di María', 'Olivier Giroud'], 'Mbappé marcou três gols contra a Argentina.'],
  ['jogadores', 'medio', 'Quem foi o artilheiro da Bundesliga 2024-25?', 'Harry Kane', ['Serhou Guirassy', 'Patrik Schick', 'Jamal Musiala'], 'Kane marcou 26 gols pelo Bayern.'],
  ['jogadores', 'medio', 'Quem venceu a Bola de Ouro da Copa de 2026?', 'Rodri', ['Lionel Messi', 'Kylian Mbappé', 'Lamine Yamal'], 'Rodri recebeu o prêmio à frente de Messi (prata) e Mbappé (bronze).'],
  ['jogadores', 'dificil', 'Quantos gols Mohamed Salah marcou na Premier League 2024-25?', '29', ['25', '32', '22'], 'Salah também liderou a competição em assistências (18).'],

  // ---------- Curiosidades ----------
  ['curiosidades', 'facil', 'Em qual país foi disputada a Copa do Mundo de 2022?', 'Catar', ['Rússia', 'Emirados Árabes', 'Arábia Saudita'], 'Foi a primeira Copa disputada em novembro e dezembro.'],
  ['curiosidades', 'medio', 'Qual Copa do Mundo teve a maior média de gols por jogo?', '1954', ['1930', '1958', '1998'], '140 gols em 26 jogos, média de 5,38.'],
  ['curiosidades', 'medio', 'Quem foi o campeão da Eurocopa de 2004, em uma das maiores zebras do futebol?', 'Grécia', ['Portugal', 'República Tcheca', 'França'], 'A Grécia venceu Portugal na final por 1–0.'],
  ['curiosidades', 'medio', 'Em qual temporada o Leicester City foi campeão inglês?', '2015-16', ['2013-14', '2016-17', '2017-18'], 'Foi o único título do clube.'],
  ['curiosidades', 'medio', 'O que é o "Maracanazo"?', 'A vitória do Uruguai sobre o Brasil na Copa de 1950', ['O gol de Pelé em 1970', 'A final de 2014', 'A reabertura do Maracanã em 2013'], 'Uruguai 2–1 Brasil decidiu a Copa de 1950.'],
  ['curiosidades', 'dificil', 'Qual é o único país presente em todas as edições da Copa do Mundo disputadas até 2022?', 'Brasil', ['Alemanha', 'Itália', 'Argentina'], 'O Brasil disputou todas as 22 edições até 2022.']
].map((r, i) => ({ id: 'q' + (i + 1), cat: r[0], diff: r[1], q: r[2], correct: r[3], wrong: r[4], exp: r[5] }));
