/*
 * Copa do Mundo FIFA masculina — edições 1930–2026.
 * Formato compacto: cada edição vira um objeto em FN.data.worldCup.editions (ver parser no fim do arquivo).
 * Campos: y ano | host países-sede | c campeão | r vice | t 3º | f 4º | sc placar da final [c, r] | aet | pens [c, r]
 *         top artilheiro | best melhor jogador | n seleções | m partidas | g gols | fmt formato | note observação
 * Tipo de dado: 2026 = verified (busca em fontes de imprensa em 27/11/2026); demais = static.
 * Edições de 1942 e 1946 não foram disputadas (Segunda Guerra Mundial).
 */
window.FN = window.FN || {};
FN.data = FN.data || {};

FN.data.worldCup = (function () {
  const E = [
    { y: 1930, host: ['uy'], c: 'sel-uruguai', r: 'sel-argentina', t: 'EUA', f: 'sel-iugoslavia', sc: [4, 2], top: ['Guillermo Stábile', 'sel-argentina', 8], best: null, n: 13, m: 18, g: 70, fmt: '13 seleções, 4 grupos e semifinais. Não houve disputa de 3º lugar; EUA e Iugoslávia foram semifinalistas (classificação de 3º/4º segundo a FIFA).', note: 'Primeira Copa do Mundo, disputada em Montevidéu.' },
    { y: 1934, host: ['it'], c: 'sel-italia', r: 'sel-tchecoslovaquia', t: 'sel-alemanha', f: 'sel-austria', sc: [2, 1], aet: true, top: ['Oldřich Nejedlý', 'sel-tchecoslovaquia', 5], best: null, n: 16, m: 17, g: 70, fmt: '16 seleções em mata-mata direto desde as oitavas.', note: 'Itália campeã em casa, com gol decisivo na prorrogação.' },
    { y: 1938, host: ['fr'], c: 'sel-italia', r: 'sel-hungria', t: 'sel-brasil', f: 'sel-suecia', sc: [4, 2], top: ['Leônidas da Silva', 'sel-brasil', 7], best: null, n: 15, m: 18, g: 84, fmt: '15 seleções em mata-mata (a Áustria desistiu após a anexação pela Alemanha).', note: 'Bicampeonato italiano.' },
    { y: 1950, host: ['br'], c: 'sel-uruguai', r: 'sel-brasil', t: 'sel-suecia', f: 'sel-espanha', sc: [2, 1], noFinal: true, top: ['Ademir de Menezes', 'sel-brasil', 9], best: null, n: 13, m: 22, g: 88, fmt: '13 seleções. Na fase final, quatro seleções jogaram um quadrangular em pontos corridos — não houve uma final convencional.', note: 'O jogo decisivo do quadrangular final, Uruguai 2–1 Brasil (Maracanã), ficou conhecido como "Maracanazo".' },
    { y: 1954, host: ['ch'], c: 'sel-alemanha', r: 'sel-hungria', t: 'sel-austria', f: 'sel-uruguai', sc: [3, 2], top: ['Sándor Kocsis', 'sel-hungria', 11], best: null, n: 16, m: 26, g: 140, fmt: '16 seleções, grupos e mata-mata.', note: 'Alemanha Ocidental campeã ("Milagre de Berna"); média de 5,38 gols por jogo, a maior da história.' },
    { y: 1958, host: ['se'], c: 'sel-brasil', r: 'sel-suecia', t: 'sel-franca', f: 'sel-alemanha', sc: [5, 2], top: ['Just Fontaine', 'sel-franca', 13], best: null, n: 16, m: 35, g: 126, fmt: '16 seleções, grupos e mata-mata.', note: 'Primeiro título do Brasil; Fontaine marcou 13 gols, recorde em uma única edição.' },
    { y: 1962, host: ['cl'], c: 'sel-brasil', r: 'sel-tchecoslovaquia', t: 'sel-chile', f: 'sel-iugoslavia', sc: [3, 1], top: ['Garrincha, Vavá, Leonel Sánchez, Flórián Albert, Valentin Ivanov e Dražan Jerković', null, 4], topShared: true, best: null, n: 16, m: 32, g: 89, fmt: '16 seleções, grupos e mata-mata.', note: 'Bicampeonato brasileiro; seis jogadores dividiram a artilharia com 4 gols.' },
    { y: 1966, host: ['en'], c: 'sel-inglaterra', r: 'sel-alemanha', t: 'sel-portugal', f: 'sel-urss', sc: [4, 2], aet: true, top: ['Eusébio', 'sel-portugal', 9], best: null, n: 16, m: 32, g: 89, fmt: '16 seleções, grupos e mata-mata.', note: 'Único título da Inglaterra, com final decidida na prorrogação.' },
    { y: 1970, host: ['mx'], c: 'sel-brasil', r: 'sel-italia', t: 'sel-alemanha', f: 'sel-uruguai', sc: [4, 1], top: ['Gerd Müller', 'sel-alemanha', 10], best: null, n: 16, m: 32, g: 95, fmt: '16 seleções, grupos e mata-mata.', note: 'Tricampeonato brasileiro; a Taça Jules Rimet ficou definitivamente com o Brasil.' },
    { y: 1974, host: ['de'], c: 'sel-alemanha', r: 'sel-paises-baixos', t: 'sel-polonia', f: 'sel-brasil', sc: [2, 1], top: ['Grzegorz Lato', 'sel-polonia', 7], best: null, n: 16, m: 38, g: 97, fmt: '16 seleções, duas fases de grupos e final.', note: 'Primeira edição com o troféu atual da FIFA.' },
    { y: 1978, host: ['ar'], c: 'sel-argentina', r: 'sel-paises-baixos', t: 'sel-brasil', f: 'sel-italia', sc: [3, 1], aet: true, top: ['Mario Kempes', 'sel-argentina', 6], best: null, n: 16, m: 38, g: 102, fmt: '16 seleções, duas fases de grupos e final.', note: 'Primeiro título da Argentina.' },
    { y: 1982, host: ['es'], c: 'sel-italia', r: 'sel-alemanha', t: 'sel-polonia', f: 'sel-franca', sc: [3, 1], top: ['Paolo Rossi', 'sel-italia', 6], best: ['Paolo Rossi', 'sel-italia'], n: 24, m: 52, g: 146, fmt: '24 seleções; primeira fase de grupos, segunda fase em grupos de três e mata-mata.', note: 'Primeira Copa com 24 seleções; Itália tricampeã.' },
    { y: 1986, host: ['mx'], c: 'sel-argentina', r: 'sel-alemanha', t: 'sel-franca', f: 'Bélgica', sc: [3, 2], top: ['Gary Lineker', 'sel-inglaterra', 6], best: ['Diego Maradona', 'sel-argentina'], n: 24, m: 52, g: 132, fmt: '24 seleções, grupos e mata-mata desde as oitavas.', note: 'Segundo título da Argentina, com Maradona como grande nome.' },
    { y: 1990, host: ['it'], c: 'sel-alemanha', r: 'sel-argentina', t: 'sel-italia', f: 'sel-inglaterra', sc: [1, 0], top: ['Salvatore Schillaci', 'sel-italia', 6], best: ['Salvatore Schillaci', 'sel-italia'], n: 24, m: 52, g: 115, fmt: '24 seleções, grupos e mata-mata.', note: 'Último título da Alemanha Ocidental antes da reunificação.' },
    { y: 1994, host: ['us'], c: 'sel-brasil', r: 'sel-italia', t: 'sel-suecia', f: 'Bulgária', sc: [0, 0], pens: [3, 2], top: ['Hristo Stoichkov e Oleg Salenko', null, 6], topShared: true, best: ['Romário', 'sel-brasil'], n: 24, m: 52, g: 141, fmt: '24 seleções, grupos e mata-mata.', note: 'Primeira final de Copa decidida nos pênaltis; tetracampeonato do Brasil.' },
    { y: 1998, host: ['fr'], c: 'sel-franca', r: 'sel-brasil', t: 'sel-croacia', f: 'sel-paises-baixos', sc: [3, 0], top: ['Davor Šuker', 'sel-croacia', 6], best: ['Ronaldo', 'sel-brasil'], n: 32, m: 64, g: 171, fmt: '32 seleções em oito grupos de quatro, seguidos de mata-mata.', note: 'Primeiro título da França, em casa.' },
    { y: 2002, host: ['kr', 'jp'], c: 'sel-brasil', r: 'sel-alemanha', t: 'sel-turquia', f: 'sel-coreia-do-sul', sc: [2, 0], top: ['Ronaldo', 'sel-brasil', 8], best: ['Oliver Kahn', 'sel-alemanha'], n: 32, m: 64, g: 161, fmt: '32 seleções, grupos e mata-mata.', note: 'Pentacampeonato do Brasil, na primeira Copa com dois países-sede.' },
    { y: 2006, host: ['de'], c: 'sel-italia', r: 'sel-franca', t: 'sel-alemanha', f: 'sel-portugal', sc: [1, 1], pens: [5, 3], top: ['Miroslav Klose', 'sel-alemanha', 5], best: ['Zinedine Zidane', 'sel-franca'], n: 32, m: 64, g: 147, fmt: '32 seleções, grupos e mata-mata.', note: 'Itália tetracampeã nos pênaltis.' },
    { y: 2010, host: ['za'], c: 'sel-espanha', r: 'sel-paises-baixos', t: 'sel-alemanha', f: 'sel-uruguai', sc: [1, 0], aet: true, top: ['Thomas Müller', 'sel-alemanha', 5], best: ['Diego Forlán', 'sel-uruguai'], n: 32, m: 64, g: 145, fmt: '32 seleções, grupos e mata-mata.', note: 'Primeiro título da Espanha; primeira Copa na África.' },
    { y: 2014, host: ['br'], c: 'sel-alemanha', r: 'sel-argentina', t: 'sel-paises-baixos', f: 'sel-brasil', sc: [1, 0], aet: true, top: ['James Rodríguez', 'sel-colombia', 6], best: ['Lionel Messi', 'sel-argentina'], n: 32, m: 64, g: 171, fmt: '32 seleções, grupos e mata-mata.', note: 'Tetracampeonato alemão; Alemanha 7–1 Brasil na semifinal.' },
    { y: 2018, host: ['ru'], c: 'sel-franca', r: 'sel-croacia', t: 'sel-belgica', f: 'sel-inglaterra', sc: [4, 2], top: ['Harry Kane', 'sel-inglaterra', 6], best: ['Luka Modrić', 'sel-croacia'], n: 32, m: 64, g: 169, fmt: '32 seleções, grupos e mata-mata.', note: 'Segundo título da França.' },
    { y: 2022, host: ['qa'], c: 'sel-argentina', r: 'sel-franca', t: 'sel-croacia', f: 'sel-marrocos', sc: [3, 3], pens: [4, 2], top: ['Kylian Mbappé', 'sel-franca', 8], best: ['Lionel Messi', 'sel-argentina'], n: 32, m: 64, g: 172, fmt: '32 seleções, grupos e mata-mata; disputada em novembro e dezembro.', note: 'Terceiro título da Argentina; Marrocos foi a primeira seleção africana a chegar a uma semifinal.' },
    { y: 2026, host: ['us', 'ca', 'mx'], c: 'sel-espanha', r: 'sel-argentina', t: 'sel-inglaterra', f: 'sel-franca', sc: [1, 0], aet: true, top: ['Kylian Mbappé', 'sel-franca', 10], best: ['Rodri', 'sel-espanha'], n: 48, m: 104, g: null, fmt: 'Primeira Copa com 48 seleções e três países-sede (EUA, Canadá e México): 104 partidas.', note: 'Espanha 1–0 Argentina na final (MetLife Stadium, 19/07/2026), gol de Ferran Torres aos 106 minutos. Inglaterra venceu a França por 6–4 na disputa do 3º lugar.', dataKind: 'verified', verifiedAt: '2026-11-27', sources: ['fifa-wc2026', 'espn-wc2026', 'nbc-wc2026-awards'] }
  ];

  /* Rodadas eliminatórias: "Seleção a-b Seleção (nota)". Nomes iguais aos de FN.data.nationalTeams ou texto livre. */
  const KO = {
    1930: { 'Semifinais': 'Argentina 6-1 EUA; Uruguai 6-1 Iugoslávia', 'Final': 'Uruguai 4-2 Argentina' },
    1934: { 'Semifinais': 'Itália 1-0 Áustria; Tchecoslováquia 3-1 Alemanha', '3º lugar': 'Alemanha 3-2 Áustria', 'Final': 'Itália 2-1 Tchecoslováquia (prorr.)' },
    1938: { 'Semifinais': 'Itália 2-1 Brasil; Hungria 5-1 Suécia', '3º lugar': 'Brasil 4-2 Suécia', 'Final': 'Itália 4-2 Hungria' },
    1954: { 'Semifinais': 'Alemanha 6-1 Áustria; Hungria 4-2 Uruguai (prorr.)', '3º lugar': 'Áustria 3-1 Uruguai', 'Final': 'Alemanha 3-2 Hungria' },
    1958: { 'Semifinais': 'Brasil 5-2 França; Suécia 3-1 Alemanha', '3º lugar': 'França 6-3 Alemanha', 'Final': 'Brasil 5-2 Suécia' },
    1962: { 'Semifinais': 'Brasil 4-2 Chile; Tchecoslováquia 3-1 Iugoslávia', '3º lugar': 'Chile 1-0 Iugoslávia', 'Final': 'Brasil 3-1 Tchecoslováquia' },
    1966: { 'Semifinais': 'Inglaterra 2-1 Portugal; Alemanha 2-1 União Soviética', '3º lugar': 'Portugal 2-1 União Soviética', 'Final': 'Inglaterra 4-2 Alemanha (prorr.)' },
    1970: { 'Semifinais': 'Itália 4-3 Alemanha (prorr.); Brasil 3-1 Uruguai', '3º lugar': 'Alemanha 1-0 Uruguai', 'Final': 'Brasil 4-1 Itália' },
    1982: { 'Semifinais': 'Itália 2-1 Polônia; Alemanha 3-3 França (pen 5-4)', '3º lugar': 'Polônia 3-2 França', 'Final': 'Itália 3-1 Alemanha' },
    1986: { 'Semifinais': 'Argentina 2-0 Bélgica; Alemanha 2-0 França', '3º lugar': 'França 4-2 Bélgica (prorr.)', 'Final': 'Argentina 3-2 Alemanha' },
    1990: { 'Semifinais': 'Argentina 1-1 Itália (pen 4-3); Alemanha 1-1 Inglaterra (pen 4-3)', '3º lugar': 'Itália 2-1 Inglaterra', 'Final': 'Alemanha 1-0 Argentina' },
    1994: {
      'Oitavas de final': 'Alemanha 3-2 Bélgica; Espanha 3-0 Suíça; Suécia 3-1 Arábia Saudita; Romênia 3-2 Argentina; Países Baixos 2-0 Irlanda; Brasil 1-0 EUA; Nigéria 1-2 Itália (prorr.); México 1-1 Bulgária (pen 1-3)',
      'Quartas de final': 'Itália 2-1 Espanha; Brasil 3-2 Países Baixos; Bulgária 2-1 Alemanha; Suécia 2-2 Romênia (pen 5-4)',
      'Semifinais': 'Brasil 1-0 Suécia; Itália 2-1 Bulgária', '3º lugar': 'Suécia 4-0 Bulgária', 'Final': 'Brasil 0-0 Itália (pen 3-2)'
    },
    1998: {
      'Oitavas de final': 'Brasil 4-1 Chile; Dinamarca 4-1 Nigéria; França 1-0 Paraguai (gol de ouro); Alemanha 2-1 México; Países Baixos 2-1 Iugoslávia; Argentina 2-2 Inglaterra (pen 4-3); Itália 1-0 Noruega; Croácia 1-0 Romênia',
      'Quartas de final': 'Itália 0-0 França (pen 3-4); Brasil 3-2 Dinamarca; Países Baixos 2-1 Argentina; Alemanha 0-3 Croácia',
      'Semifinais': 'Brasil 1-1 Países Baixos (pen 4-2); França 2-1 Croácia', '3º lugar': 'Croácia 2-1 Países Baixos', 'Final': 'França 3-0 Brasil'
    },
    2002: {
      'Oitavas de final': 'Alemanha 1-0 Paraguai; Dinamarca 0-3 Inglaterra; Suécia 1-2 Senegal (gol de ouro); Espanha 1-1 Irlanda (pen 3-2); México 0-2 EUA; Brasil 2-0 Bélgica; Japão 0-1 Turquia; Coreia do Sul 2-1 Itália (gol de ouro)',
      'Quartas de final': 'Inglaterra 1-2 Brasil; Alemanha 1-0 EUA; Espanha 0-0 Coreia do Sul (pen 3-5); Senegal 0-1 Turquia (gol de ouro)',
      'Semifinais': 'Alemanha 1-0 Coreia do Sul; Brasil 1-0 Turquia', '3º lugar': 'Turquia 3-2 Coreia do Sul', 'Final': 'Brasil 2-0 Alemanha'
    },
    2006: {
      'Oitavas de final': 'Alemanha 2-0 Suécia; Argentina 2-1 México (prorr.); Inglaterra 1-0 Equador; Portugal 1-0 Países Baixos; Itália 1-0 Austrália; Ucrânia 0-0 Suíça (pen 3-0); Brasil 3-0 Gana; França 3-1 Espanha',
      'Quartas de final': 'Alemanha 1-1 Argentina (pen 4-2); Itália 3-0 Ucrânia; Inglaterra 0-0 Portugal (pen 1-3); Brasil 0-1 França',
      'Semifinais': 'Alemanha 0-2 Itália (prorr.); Portugal 0-1 França', '3º lugar': 'Alemanha 3-1 Portugal', 'Final': 'Itália 1-1 França (pen 5-3)'
    },
    2010: {
      'Oitavas de final': 'Uruguai 2-1 Coreia do Sul; EUA 1-2 Gana (prorr.); Alemanha 4-1 Inglaterra; Argentina 3-1 México; Países Baixos 2-1 Eslováquia; Brasil 3-0 Chile; Paraguai 0-0 Japão (pen 5-3); Espanha 1-0 Portugal',
      'Quartas de final': 'Países Baixos 2-1 Brasil; Uruguai 1-1 Gana (pen 4-2); Argentina 0-4 Alemanha; Paraguai 0-1 Espanha',
      'Semifinais': 'Uruguai 2-3 Países Baixos; Alemanha 0-1 Espanha', '3º lugar': 'Uruguai 2-3 Alemanha', 'Final': 'Espanha 1-0 Países Baixos (prorr.)'
    },
    2014: {
      'Oitavas de final': 'Brasil 1-1 Chile (pen 3-2); Colômbia 2-0 Uruguai; Países Baixos 2-1 México; Costa Rica 1-1 Grécia (pen 5-3); França 2-0 Nigéria; Alemanha 2-1 Argélia (prorr.); Argentina 1-0 Suíça (prorr.); Bélgica 2-1 EUA (prorr.)',
      'Quartas de final': 'França 0-1 Alemanha; Brasil 2-1 Colômbia; Argentina 1-0 Bélgica; Países Baixos 0-0 Costa Rica (pen 4-3)',
      'Semifinais': 'Brasil 1-7 Alemanha; Países Baixos 0-0 Argentina (pen 2-4)', '3º lugar': 'Brasil 0-3 Países Baixos', 'Final': 'Alemanha 1-0 Argentina (prorr.)'
    },
    2018: {
      'Oitavas de final': 'França 4-3 Argentina; Uruguai 2-1 Portugal; Espanha 1-1 Rússia (pen 3-4); Croácia 1-1 Dinamarca (pen 3-2); Brasil 2-0 México; Bélgica 3-2 Japão; Suécia 1-0 Suíça; Colômbia 1-1 Inglaterra (pen 3-4)',
      'Quartas de final': 'Uruguai 0-2 França; Brasil 1-2 Bélgica; Suécia 0-2 Inglaterra; Rússia 2-2 Croácia (pen 3-4)',
      'Semifinais': 'França 1-0 Bélgica; Croácia 2-1 Inglaterra (prorr.)', '3º lugar': 'Bélgica 2-0 Inglaterra', 'Final': 'França 4-2 Croácia'
    },
    2022: {
      'Oitavas de final': 'Países Baixos 3-1 EUA; Argentina 2-1 Austrália; França 3-1 Polônia; Inglaterra 3-0 Senegal; Japão 1-1 Croácia (pen 1-3); Brasil 4-1 Coreia do Sul; Marrocos 0-0 Espanha (pen 3-0); Portugal 6-1 Suíça',
      'Quartas de final': 'Croácia 1-1 Brasil (pen 4-2); Países Baixos 2-2 Argentina (pen 3-4); Marrocos 1-0 Portugal; Inglaterra 1-2 França',
      'Semifinais': 'Argentina 3-0 Croácia; França 2-0 Marrocos', '3º lugar': 'Croácia 2-1 Marrocos', 'Final': 'Argentina 3-3 França (pen 4-2)'
    },
    2026: { '3º lugar': 'Inglaterra 6-4 França', 'Final': 'Espanha 1-0 Argentina (prorr.)' }
  };

  /* Fase de grupos (pontos) — apenas edições documentadas na base. */
  const GROUPS = {
    2018: 'A: Uruguai 9, Rússia 6, Arábia Saudita 3, Egito 0 | B: Espanha 5, Portugal 5, Irã 4, Marrocos 1 | C: França 7, Dinamarca 5, Peru 3, Austrália 1 | D: Croácia 9, Argentina 4, Nigéria 3, Islândia 1 | E: Brasil 7, Suíça 5, Sérvia 3, Costa Rica 1 | F: Suécia 6, México 6, Coreia do Sul 3, Alemanha 3 | G: Bélgica 9, Inglaterra 6, Tunísia 3, Panamá 0 | H: Colômbia 6, Japão 4, Senegal 4, Polônia 3',
    2022: 'A: Países Baixos 7, Senegal 6, Equador 4, Catar 0 | B: Inglaterra 7, EUA 5, Irã 3, País de Gales 1 | C: Argentina 6, Polônia 4, México 4, Arábia Saudita 3 | D: França 6, Austrália 6, Tunísia 4, Dinamarca 1 | E: Japão 6, Espanha 4, Alemanha 4, Costa Rica 3 | F: Marrocos 7, Croácia 5, Bélgica 4, Canadá 0 | G: Brasil 6, Suíça 6, Camarões 4, Sérvia 1 | H: Portugal 6, Coreia do Sul 4, Uruguai 4, Gana 3'
  };

  const nameToTeam = {};
  FN.data.nationalTeams.forEach(t => { nameToTeam[t.name] = t.id; });
  nameToTeam['EUA'] = 'sel-eua';

  function ref(v) {
    if (!v) return null;
    if (v.indexOf('sel-') === 0) return { id: v };
    return { id: nameToTeam[v] || null, name: v };
  }

  function parseMatch(s) {
    const m = s.trim().match(/^(.+?) (\d+)-(\d+) (.+?)(?: \((.+)\))?$/);
    if (!m) return null;
    const out = { a: ref(nameToTeam[m[1]] || m[1]), b: ref(nameToTeam[m[4]] || m[4]), sa: +m[2], sb: +m[3], note: null, pens: null };
    if (m[5]) {
      const p = m[5].match(/^pen (\d+)-(\d+)$/);
      if (p) out.pens = [+p[1], +p[2]]; else out.note = m[5];
    }
    return out;
  }

  const editions = E.map(e => {
    const ed = {
      id: String(e.y), year: e.y, hosts: e.host, champion: e.c, runnerUp: e.r, third: ref(e.t), fourth: ref(e.f),
      finalScore: e.sc, aet: !!e.aet, pens: e.pens || null, noFinal: !!e.noFinal,
      topScorer: { name: e.top[0], team: e.top[1], goals: e.top[2], shared: !!e.topShared },
      bestPlayer: e.best ? { name: e.best[0], team: e.best[1] } : null,
      teams: e.n, matches: e.m, goals: e.g, format: e.fmt, note: e.note,
      dataKind: e.dataKind || 'static', verifiedAt: e.verifiedAt || null, sources: e.sources || ['fifa', 'rsssf'],
      knockout: null, groups: null
    };
    if (KO[e.y]) {
      ed.knockout = Object.keys(KO[e.y]).map(round => ({ round, matches: KO[e.y][round].split(';').map(parseMatch).filter(Boolean) }));
    }
    if (GROUPS[e.y]) {
      ed.groups = GROUPS[e.y].split('|').map(g => {
        const [letter, rest] = g.trim().split(': ');
        return { letter, teams: rest.split(', ').map(t => { const k = t.lastIndexOf(' '); return { ref: ref(nameToTeam[t.slice(0, k)] || t.slice(0, k)), pts: +t.slice(k + 1) }; }) };
      });
    }
    return ed;
  });

  return {
    editions,
    notHeld: [{ year: 1942, reason: 'Segunda Guerra Mundial' }, { year: 1946, reason: 'Segunda Guerra Mundial' }],
    facts: [
      'A Copa de 1930 teve apenas 13 seleções, sendo quatro da Europa (Bélgica, França, Iugoslávia e Romênia).',
      'O Brasil é a única seleção presente em todas as edições disputadas até 2022 (22 participações).',
      'Em 1950 não houve final: o título foi decidido em um quadrangular, e o jogo decisivo foi Uruguai 2–1 Brasil.',
      'A Taça Jules Rimet foi entregue definitivamente ao Brasil após o tricampeonato de 1970; a taça atual estreou em 1974.',
      'Just Fontaine (França) marcou 13 gols na Copa de 1958, recorde em uma única edição.',
      'A maior goleada da história das Copas é Hungria 10–1 El Salvador, em 1982.',
      'Mário Zagallo (1970), Franz Beckenbauer (1990) e Didier Deschamps (2018) foram campeões como jogador e como treinador.',
      'Lionel Messi venceu a Bola de Ouro em 2014 e 2022, o único jogador com dois prêmios entre as edições cadastradas; Rodri recebeu o prêmio em 2026.',
      'A Copa de 2026 foi a primeira com 48 seleções e três países-sede, e teve a Espanha como campeã, segundo fontes de imprensa.',
      'Kylian Mbappé terminou a Copa de 2026 com 22 gols em Copas, o maior número da história, segundo a ESPN.'
    ],
    records: [
      { label: 'Mais títulos', value: 'Brasil — 5 (1958, 1962, 1970, 1994, 2002)' },
      { label: 'Mais gols em uma edição', value: 'Just Fontaine — 13 (1958)' },
      { label: 'Mais gols em Copas', value: 'Kylian Mbappé — 22 (até 2026); Lionel Messi — 21; Miroslav Klose — 16; Ronaldo — 15; Gerd Müller — 14' },
      { label: 'Edição com mais gols (64 jogos)', value: '2022 — 172 gols (até 2022; total de 2026 não cadastrado)' },
      { label: 'Maior média de gols por jogo', value: '1954 — 5,38' }
    ],
    wcTopScorersAllTime: [
      { name: 'Kylian Mbappé', team: 'sel-franca', goals: 22, note: 'Até 2026 (12 até 2022 + 10 em 2026)' },
      { name: 'Lionel Messi', team: 'sel-argentina', goals: 21, note: 'Até 2026 (13 até 2022 + 8 em 2026, segundo a ESPN)' },
      { name: 'Miroslav Klose', team: 'sel-alemanha', goals: 16, note: '2002–2014' },
      { name: 'Ronaldo', team: 'sel-brasil', goals: 15, note: '1998–2006' },
      { name: 'Gerd Müller', team: 'sel-alemanha', goals: 14, note: '1970–1974' },
      { name: 'Just Fontaine', team: 'sel-franca', goals: 13, note: '1958' }
    ]
  };
})();
