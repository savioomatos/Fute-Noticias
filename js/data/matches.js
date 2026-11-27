/*
 * Partidas.
 *  - REAIS: resultados de finais e jogos de mata-mata documentados (verified/static). Não contêm eventos inventados:
 *    só constam gols/autores conferidos; o restante aparece como "não disponível".
 *  - DEMONSTRATIVAS: geradas em tempo de execução ao redor da data atual (FN.data.buildDemoMatches) para demonstrar
 *    calendário, filtros e estados (agendada, em andamento, intervalo, encerrada, adiada, cancelada).
 *    Todas têm demo:true e são sinalizadas na interface. Nunca representam fatos reais.
 *
 * status: NS agendada | LIVE em andamento | HT intervalo | FT encerrada | PST adiada | CAN cancelada
 * home/away: id de clube ou de seleção (prefixo "sel-"); para seleções fora da base, use {name:'Austrália'}.
 */
window.FN = window.FN || {};
FN.data = FN.data || {};

FN.data.statusLabels = {
  NS: 'Agendada', LIVE: 'Em andamento', HT: 'Intervalo', FT: 'Encerrada', PST: 'Adiada', CAN: 'Cancelada'
};

FN.data.realMatches = (function () {
  const M = [
    {
      id: 'wc2026-final', comp: 'world-cup', stage: 'Final — Copa do Mundo 2026', date: '2026-07-19', time: null, status: 'FT',
      home: 'sel-espanha', away: 'sel-argentina', hs: 1, as: 0, aet: true, stadium: 'MetLife Stadium (East Rutherford, EUA)', dataKind: 'verified', verifiedAt: '2026-11-27',
      sources: ['fifa-wc2026', 'espn-wc2026'],
      events: [{ min: '106', side: 'home', type: 'goal', player: 'Ferran Torres' }, { min: '90+', side: 'away', type: 'red', player: 'Enzo Fernández', text: 'expulso nos acréscimos' }]
    },
    {
      id: 'wc2026-3rd', comp: 'world-cup', stage: 'Disputa do 3º lugar — Copa do Mundo 2026', date: '2026-07-18', time: null, status: 'FT',
      home: 'sel-inglaterra', away: 'sel-franca', hs: 6, as: 4, stadium: null, dataKind: 'verified', verifiedAt: '2026-11-27', sources: ['nbc-wc2026-awards'],
      events: [{ min: null, side: 'home', type: 'note', text: 'Bukayo Saka marcou três gols (hat-trick). Kylian Mbappé se tornou o maior artilheiro da história das Copas.' }]
    },
    {
      id: 'ucl2026-final', comp: 'champions-league', stage: 'Final — Champions League 2025-26', date: '2026-05-30', time: null, status: 'FT',
      home: 'psg', away: 'arsenal', hs: 1, as: 1, pens: [4, 3], aet: true, stadium: 'Puskás Aréna (Budapeste)', dataKind: 'verified', verifiedAt: '2026-11-27', sources: ['uefa-ucl2026'],
      events: [{ min: '6', side: 'away', type: 'goal', player: 'Kai Havertz' }, { min: '65', side: 'home', type: 'goal', player: 'Ousmane Dembélé', text: 'pênalti' }]
    },
    {
      id: 'ucl2025-final', comp: 'champions-league', stage: 'Final — Champions League 2024-25', date: '2025-05-31', time: null, status: 'FT',
      home: 'psg', away: 'inter', hs: 5, as: 0, stadium: 'Allianz Arena (Munique)', dataKind: 'static', sources: ['uefa'],
      events: [
        { min: '12', side: 'home', type: 'goal', player: 'Achraf Hakimi' }, { min: '20', side: 'home', type: 'goal', player: 'Désiré Doué' },
        { min: '63', side: 'home', type: 'goal', player: 'Désiré Doué' }, { min: '73', side: 'home', type: 'goal', player: 'Khvicha Kvaratskhelia' },
        { min: '86', side: 'home', type: 'goal', player: 'Senny Mayulu' }
      ]
    },
    {
      id: 'lib2025-final', comp: 'libertadores', stage: 'Final — Libertadores 2025', date: '2025-11-29', time: null, status: 'FT',
      home: 'flamengo', away: 'palmeiras', hs: 1, as: 0, stadium: 'Estadio Monumental (Lima)', dataKind: 'verified', verifiedAt: '2026-11-27', sources: ['conmebol-libertadores'], events: []
    },
    {
      id: 'sula2025-final', comp: 'sul-americana', stage: 'Final — Sul-Americana 2025', date: '2025-11-22', time: null, status: 'FT',
      home: 'lanus', away: 'atletico-mg', hs: 0, as: 0, pens: [5, 4], stadium: 'Estadio Defensores del Chaco (Assunção)', dataKind: 'verified', verifiedAt: '2026-11-27', sources: ['conmebol'], events: []
    },
    {
      id: 'cdb2025-final-volta', comp: 'copa-do-brasil', stage: 'Final (volta) — Copa do Brasil 2025', date: '2025-12-21', time: null, status: 'FT',
      home: 'vasco', away: 'corinthians', hs: 1, as: 2, stadium: 'Maracanã (Rio de Janeiro)', dataKind: 'verified', verifiedAt: '2026-11-27', sources: ['cbf-cdb2025'],
      events: [{ min: null, side: 'away', type: 'goal', player: 'Yuri Alberto' }, { min: null, side: 'away', type: 'goal', player: 'Memphis Depay' }, { min: null, side: 'home', type: 'goal', player: 'Nuno Moreira' }],
      note: 'A partida de ida terminou 0–0. Minutos dos gols não cadastrados.'
    },
    {
      id: 'lib2026-final', comp: 'libertadores', stage: 'Final — Libertadores 2026', date: '2026-11-28', time: null, status: 'NS',
      home: 'palmeiras', away: 'estudiantes', hs: null, as: null, stadium: 'Estádio Centenário (Montevidéu)', dataKind: 'verified', verifiedAt: '2026-11-27', sources: ['conmebol-libertadores'], events: [],
      note: 'Jogo único. Horário não cadastrado.'
    }
  ];

  // Mata-mata da Copa de 2022 (dados do mesmo módulo world-cup.js, com datas)
  const wc22 = FN.data.worldCup.editions.find(e => e.year === 2022);
  const dates = { 'Oitavas de final': ['2022-12-03', '2022-12-03', '2022-12-04', '2022-12-04', '2022-12-05', '2022-12-05', '2022-12-06', '2022-12-06'], 'Quartas de final': ['2022-12-09', '2022-12-09', '2022-12-10', '2022-12-10'], 'Semifinais': ['2022-12-13', '2022-12-14'], '3º lugar': ['2022-12-17'], 'Final': ['2022-12-18'] };
  const finalEvents = [
    { min: '23', side: 'home', type: 'goal', player: 'Lionel Messi', text: 'pênalti' }, { min: '36', side: 'home', type: 'goal', player: 'Ángel Di María' },
    { min: '80', side: 'away', type: 'goal', player: 'Kylian Mbappé', text: 'pênalti' }, { min: '81', side: 'away', type: 'goal', player: 'Kylian Mbappé' },
    { min: '108', side: 'home', type: 'goal', player: 'Lionel Messi' }, { min: '118', side: 'away', type: 'goal', player: 'Kylian Mbappé', text: 'pênalti' }
  ];
  wc22.knockout.forEach(rd => {
    rd.matches.forEach((m, i) => {
      const ref = x => (x.id ? x.id : { name: x.name });
      const isFinal = rd.round === 'Final';
      M.push({
        id: 'wc2022-' + rd.round.replace(/\W+/g, '').toLowerCase() + '-' + (i + 1), comp: 'world-cup', stage: rd.round + ' — Copa do Mundo 2022',
        date: dates[rd.round][i], time: null, status: 'FT', home: ref(m.a), away: ref(m.b), hs: m.sa, as: m.sb, pens: m.pens, aet: m.note === 'prorr.',
        stadium: isFinal ? 'Lusail Stadium (Lusail, Catar)' : null, dataKind: 'static', sources: ['fifa'], events: isFinal ? finalEvents : []
      });
    });
  });
  return M;
})();

/* ---------- Partidas demonstrativas (fictícias), geradas em torno da data atual ---------- */
FN.data.buildDemoMatches = function (todayISO) {
  function hash(s) { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  function rng(seed) { let a = hash(seed); return function () { a |= 0; a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  function addDays(iso, n) { const d = new Date(iso + 'T12:00:00'); d.setDate(d.getDate() + n); return d.toISOString().slice(0, 10); }

  const pairs = [
    ['brasileirao', 'flamengo', 'palmeiras'], ['brasileirao', 'corinthians', 'sao-paulo'], ['brasileirao', 'cruzeiro', 'atletico-mg'], ['brasileirao', 'gremio', 'internacional'],
    ['brasileirao', 'fluminense', 'botafogo'], ['brasileirao', 'santos', 'vasco'], ['brasileirao', 'bahia', 'fortaleza'],
    ['premier-league', 'liverpool', 'manchester-united'], ['premier-league', 'arsenal', 'chelsea'], ['premier-league', 'manchester-city', 'tottenham'], ['premier-league', 'newcastle-united', 'aston-villa'],
    ['laliga', 'real-madrid', 'barcelona'], ['laliga', 'atletico-madrid', 'sevilla'], ['laliga', 'athletic-club', 'real-sociedad'],
    ['bundesliga', 'bayern-munchen', 'borussia-dortmund'], ['bundesliga', 'bayer-leverkusen', 'rb-leipzig'], ['bundesliga', 'eintracht-frankfurt', 'stuttgart'],
    ['serie-a', 'milan', 'juventus'], ['serie-a', 'inter', 'napoli'], ['serie-a', 'roma', 'lazio'],
    ['ligue-1', 'psg', 'marseille'], ['ligue-1', 'lyon', 'monaco'], ['ligue-1', 'lille', 'nice']
  ];
  // offset de dia e status por posição — cobre todos os estados
  const plan = [
    [-3, 'FT'], [-3, 'FT'], [-2, 'FT'], [-2, 'FT'], [-2, 'FT'], [-1, 'FT'], [-1, 'FT'], [-1, 'FT'], [-1, 'FT'],
    [0, 'LIVE'], [0, 'HT'], [0, 'FT'], [0, 'NS'], [0, 'NS'], [0, 'PST'],
    [1, 'NS'], [1, 'NS'], [1, 'NS'], [2, 'NS'], [2, 'NS'], [2, 'CAN'], [3, 'NS'], [3, 'NS']
  ];
  const clubs = {};
  FN.data.clubs.forEach(c => { clubs[c.id] = c; });
  const times = ['16:00', '18:30', '19:00', '20:00', '21:30', '15:00', '17:00'];

  return pairs.map((p, i) => {
    const [off, st] = plan[i % plan.length];
    const id = 'demo-' + (i + 1);
    const r = rng(id);
    const finished = st === 'FT', live = st === 'LIVE' || st === 'HT';
    const hs = (finished || live) ? Math.floor(r() * 4) : null;
    const as = (finished || live) ? Math.floor(r() * 3) : null;
    const total = (hs || 0) + (as || 0);
    const events = [];
    if (hs != null) {
      const mins = [];
      for (let k = 0; k < total; k++) mins.push(3 + Math.floor(r() * (live && st === 'HT' ? 42 : live ? 55 : 88)));
      mins.sort((a, b) => a - b);
      let h = hs, a = as;
      mins.forEach(min => {
        const side = (h > 0 && (a === 0 || r() < 0.55)) ? 'home' : 'away';
        if (side === 'home') h--; else a--;
        events.push({ min: String(min), side, type: 'goal', player: 'Autor do gol (demonstração)' });
      });
      if (r() < 0.6) events.push({ min: String(20 + Math.floor(r() * 60)), side: r() < 0.5 ? 'home' : 'away', type: 'yellow', player: 'Jogador fictício' });
      events.sort((x, y) => parseInt(x.min, 10) - parseInt(y.min, 10));
    }
    const bias = hs == null ? 0 : (hs - as) * 3;
    const poss = Math.max(34, Math.min(66, Math.round(50 + bias + (r() - 0.5) * 14)));
    const sh1 = 6 + Math.floor(r() * 12), sh2 = 5 + Math.floor(r() * 11);
    const stats = hs == null ? null : {
      poss: [poss, 100 - poss], shots: [sh1, sh2], onTarget: [Math.min(sh1, hs + 1 + Math.floor(r() * 4)), Math.min(sh2, as + 1 + Math.floor(r() * 3))],
      corners: [2 + Math.floor(r() * 8), 1 + Math.floor(r() * 7)], fouls: [8 + Math.floor(r() * 10), 8 + Math.floor(r() * 10)], yellow: [Math.floor(r() * 4), Math.floor(r() * 4)]
    };
    return {
      id, comp: p[0], stage: 'Rodada ' + (10 + (i % 20)) + ' (demonstração)', date: addDays(todayISO, off), time: times[i % times.length], status: st,
      home: p[1], away: p[2], hs, as, stadium: clubs[p[1]] ? clubs[p[1]].stadium : null, dataKind: 'demo', demo: true, events, stats,
      minute: st === 'LIVE' ? (55 + (i % 30)) : null
    };
  });
};
