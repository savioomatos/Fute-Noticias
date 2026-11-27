/*
 * Artilharia / jogadores. Somente registros com gols conferidos ou compilados com segurança.
 * Campos ausentes (jogos, minutos, cartões) ficam null e aparecem como "—". Sem fotos licenciadas: usa-se avatar neutro.
 * entity: 'club' (campeonato de clubes) | 'team' (Copa do Mundo, por seleção).
 * dataKind: verified = conferido em fontes de imprensa em 27/11/2026; static = compilado sem conferência online.
 */
window.FN = window.FN || {};
FN.data = FN.data || {};

FN.data.players = (function () {
  // [nome, nacionalidade, clube|seleção, posição, competição, temporada, gols, assistências, jogos, tipo, nota]
  const R = [
    ['Mohamed Salah', 'Egito', 'liverpool', 'Atacante', 'premier-league', '2024-25', 29, 18, null, 'static', 'Campeão da Premier League 2024-25 e líder de gols e assistências na temporada.'],
    ['Alexander Isak', 'Suécia', 'newcastle-united', 'Atacante', 'premier-league', '2024-25', 23, null, null, 'static', null],
    ['Erling Haaland', 'Noruega', 'manchester-city', 'Atacante', 'premier-league', '2024-25', 22, null, null, 'static', null],
    ['Bryan Mbeumo', 'Camarões', 'brentford', 'Atacante', 'premier-league', '2024-25', 20, null, null, 'static', null],
    ['Chris Wood', 'Nova Zelândia', 'nottingham-forest', 'Atacante', 'premier-league', '2024-25', 20, null, null, 'static', null],
    ['Yoane Wissa', 'RD Congo', 'brentford', 'Atacante', 'premier-league', '2024-25', 19, null, null, 'static', null],

    ['Kylian Mbappé', 'França', 'real-madrid', 'Atacante', 'laliga', '2024-25', 31, null, null, 'static', 'Artilheiro (Pichichi) da LaLiga 2024-25.'],
    ['Robert Lewandowski', 'Polônia', 'barcelona', 'Atacante', 'laliga', '2024-25', 27, null, null, 'static', null],
    ['Raphinha', 'Brasil', 'barcelona', 'Atacante', 'laliga', '2024-25', 18, null, null, 'static', null],

    ['Harry Kane', 'Inglaterra', 'bayern-munchen', 'Atacante', 'bundesliga', '2024-25', 26, null, null, 'verified', 'Artilheiro (Torjägerkanone) da Bundesliga 2024-25.'],
    ['Serhou Guirassy', 'Guiné', 'borussia-dortmund', 'Atacante', 'bundesliga', '2024-25', 21, null, null, 'static', null],
    ['Patrik Schick', 'República Tcheca', 'bayer-leverkusen', 'Atacante', 'bundesliga', '2024-25', 21, null, null, 'static', null],

    ['Mateo Retegui', 'Itália', 'atalanta', 'Atacante', 'serie-a', '2024-25', 25, null, null, 'static', 'Artilheiro (capocannoniere) da Serie A 2024-25.'],

    ['Ousmane Dembélé', 'França', 'psg', 'Atacante', 'ligue-1', '2024-25', 21, null, null, 'static', null],
    ['Mason Greenwood', 'Inglaterra', 'marseille', 'Atacante', 'ligue-1', '2024-25', 21, null, null, 'static', null],

    ['Kaio Jorge', 'Brasil', 'cruzeiro', 'Atacante', 'brasileirao', '2025', 21, null, null, 'verified', 'Artilheiro do Brasileirão 2025 (Troféu Roberto Dinamite).'],
    ['Yuri Alberto', 'Brasil', 'corinthians', 'Atacante', 'brasileirao', '2024', 15, null, null, 'verified', 'Dividiu a artilharia do Brasileirão 2024.'],
    ['Alerrandro', 'Brasil', 'vitoria', 'Atacante', 'brasileirao', '2024', 15, null, null, 'verified', 'Dividiu a artilharia do Brasileirão 2024.'],

    ['Kylian Mbappé', 'França', 'sel-franca', 'Atacante', 'world-cup', '2026', 10, 4, null, 'verified', 'Chuteira de Ouro da Copa de 2026.'],
    ['Ousmane Dembélé', 'França', 'sel-franca', 'Atacante', 'world-cup', '2026', 6, null, null, 'verified', null],
    ['Harry Kane', 'Inglaterra', 'sel-inglaterra', 'Atacante', 'world-cup', '2026', 6, null, null, 'verified', null],
    ['Mikel Oyarzabal', 'Espanha', 'sel-espanha', 'Atacante', 'world-cup', '2026', 5, null, null, 'verified', null],
    ['Kylian Mbappé', 'França', 'sel-franca', 'Atacante', 'world-cup', '2022', 8, 2, 7, 'static', 'Chuteira de Ouro da Copa de 2022.'],
    ['Lionel Messi', 'Argentina', 'sel-argentina', 'Atacante', 'world-cup', '2022', 7, 3, 7, 'static', 'Bola de Ouro da Copa de 2022.'],
    ['Olivier Giroud', 'França', 'sel-franca', 'Atacante', 'world-cup', '2022', 4, null, null, 'static', null],
    ['Julián Álvarez', 'Argentina', 'sel-argentina', 'Atacante', 'world-cup', '2022', 4, null, null, 'static', null]
  ];

  return R.map((r, i) => ({
    id: 'p' + (i + 1) + '-' + r[0].toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-') + '-' + r[4] + '-' + r[5],
    name: r[0], nationality: r[1], team: r[2], entity: r[2].indexOf('sel-') === 0 ? 'team' : 'club', position: r[3],
    comp: r[4], season: r[5], goals: r[6], assists: r[7], games: r[8], minutes: null, cards: null,
    avg: (r[8] ? Math.round((r[6] / r[8]) * 100) / 100 : null), dataKind: r[9], note: r[10]
  }));
})();
