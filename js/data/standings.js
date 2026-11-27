/*
 * Classificações. Linha: [clube, J, V, E, D, GP, GC, Pts, SG(opcional, quando GP/GC são desconhecidos)]
 * Valor null = informação indisponível (a interface mostra "—"). A ordem das linhas é a classificação OFICIAL.
 * Opcional por temporada: FN.data.standingsForm[comp][season][clube] = 'VVEDV' (últimos 5), e home/away.
 */
window.FN = window.FN || {};
FN.data = FN.data || {};

(function () {
  const RAW = {
    'premier-league': {
      '2024-25': [
        ['liverpool', 38, 25, 9, 4, 86, 41, 84], ['arsenal', 38, 20, 14, 4, 69, 34, 74], ['manchester-city', 38, 21, 8, 9, 72, 44, 71],
        ['chelsea', 38, 20, 9, 9, 64, 43, 69], ['newcastle-united', 38, 20, 6, 12, 68, 47, 66], ['aston-villa', 38, 19, 9, 10, 58, 51, 66],
        ['nottingham-forest', 38, 19, 8, 11, 58, 46, 65], ['brighton', 38, 16, 13, 9, 66, 59, 61], ['bournemouth', 38, 15, 11, 12, 58, 46, 56],
        ['brentford', 38, 16, 8, 14, 66, 57, 56], ['fulham', 38, 15, 9, 14, 54, 54, 54], ['crystal-palace', 38, 13, 14, 11, 51, 51, 53],
        ['everton', 38, 11, 15, 12, 42, 44, 48], ['west-ham', 38, 11, 10, 17, 46, 62, 43], ['manchester-united', 38, 11, 9, 18, 44, 54, 42],
        ['wolverhampton', 38, 12, 6, 20, 54, 69, 42], ['tottenham', 38, 11, 5, 22, 64, 65, 38], ['leicester-city', 38, 6, 7, 25, 33, 80, 25],
        ['ipswich-town', 38, 4, 10, 24, 36, 82, 22], ['southampton', 38, 2, 6, 30, 26, 86, 12]
      ],
      '2025-26': [
        ['arsenal', 38, null, null, null, null, null, 85], ['manchester-city', 38, null, null, null, null, null, 78],
        ['manchester-united', 38, 20, 11, 7, null, null, 71], ['aston-villa', 38, 19, 8, 11, null, null, 65], ['liverpool', 38, 17, 9, 12, null, null, 60],
        ['bournemouth', 38, 13, 18, 7, null, null, 57], ['sunderland', 38, 14, 12, 12, null, null, 54], ['brighton', 38, 14, 11, 13, null, null, 53],
        ['brentford', 38, 14, 11, 13, null, null, 53], ['chelsea', 38, 14, 10, 14, null, null, 52], ['fulham', 38, 15, 7, 16, null, null, 52],
        ['newcastle-united', 38, 14, 7, 17, null, null, 49], ['everton', 38, 13, 10, 15, null, null, 49], ['leeds-united', 38, 11, 14, 13, null, null, 47],
        ['crystal-palace', 38, 11, 12, 15, null, null, 45], ['nottingham-forest', 38, 11, 11, 16, null, null, 44], ['tottenham', 38, 10, 11, 17, null, null, 41],
        ['west-ham', 38, 10, 9, 19, null, null, 39], ['burnley', 38, 4, 10, 24, null, null, 22], ['wolverhampton', 38, 3, 11, 24, null, null, 20]
      ]
    },
    'laliga': {
      '2024-25': [
        ['barcelona', 38, 28, 4, 6, 102, 39, 88], ['real-madrid', 38, 26, 6, 6, 78, 38, 84], ['atletico-madrid', 38, 22, 10, 6, 68, 30, 76],
        ['athletic-club', 38, 19, 13, 6, 54, 29, 70], ['villarreal', 38, 20, 10, 8, 71, 51, 70],
        ['real-betis', 38, null, null, null, null, null, 60], ['celta-vigo', 38, null, null, null, null, null, 55], ['rayo-vallecano', 38, null, null, null, null, null, 53],
        ['osasuna', 38, null, null, null, null, null, 50], ['mallorca', 38, null, null, null, null, null, 50], ['real-sociedad', 38, null, null, null, null, null, 49],
        ['valencia', 38, null, null, null, null, null, 46, -10], ['getafe', 38, null, null, null, null, null, 42, -5], ['espanyol', 38, null, null, null, null, null, 42, -11],
        ['alaves', 38, null, null, null, null, null, 42, -10], ['girona', 38, null, null, null, null, null, 41, -16], ['sevilla', 38, null, null, null, null, null, 41, -13],
        ['leganes', 38, null, null, null, null, null, 40, -17], ['las-palmas', 38, null, null, null, null, null, 32, -21], ['real-valladolid', 38, null, null, null, null, null, 16, -64]
      ]
    },
    'bundesliga': {
      '2024-25': [
        ['bayern-munchen', 34, 25, 7, 2, 99, 32, 82], ['bayer-leverkusen', 34, 19, 12, 3, 72, 43, 69], ['eintracht-frankfurt', 34, 17, 9, 8, 68, 46, 60],
        ['borussia-dortmund', 34, 17, 6, 11, 71, 51, 57], ['freiburg', 34, 16, 7, 11, 49, 53, 55], ['mainz', 34, 14, 10, 10, 55, 43, 52],
        ['rb-leipzig', 34, 13, 12, 9, 53, 48, 51], ['werder-bremen', 34, 14, 9, 11, 54, 57, 51], ['stuttgart', 34, 14, 8, 12, 64, 53, 50],
        ['borussia-monchengladbach', 34, 13, 6, 15, 55, 57, 45], ['wolfsburg', 34, 11, 10, 13, 56, 54, 43], ['augsburg', 34, 11, 10, 13, 35, 51, 43],
        ['union-berlin', 34, 10, 10, 14, 35, 51, 40], ['st-pauli', 34, 8, 8, 18, 28, 41, 32], ['hoffenheim', 34, 7, 11, 16, 46, 68, 32],
        ['heidenheim', 34, 8, 5, 21, 37, 64, 29], ['holstein-kiel', 34, 6, 7, 21, 49, 80, 25], ['vfl-bochum', 34, 6, 7, 21, 33, 67, 25]
      ]
    },
    'serie-a': {
      '2024-25': [
        ['napoli', 38, 24, 10, 4, 59, 27, 82], ['inter', 38, 24, 9, 5, 79, 35, 81], ['atalanta', 38, 22, 8, 8, 78, 37, 74], ['juventus', 38, 18, 16, 4, 58, 35, 70],
        ['roma', 38, 20, 9, 9, 56, 35, 69], ['fiorentina', 38, 19, 8, 11, 60, 41, 65], ['lazio', 38, 18, 11, 9, 61, 49, 65], ['milan', 38, 18, 9, 11, 61, 43, 63],
        ['bologna', 38, 16, 14, 8, 57, 47, 62], ['como', 38, 13, 10, 15, 49, 52, 49], ['torino', 38, 10, 14, 14, 39, 45, 44], ['udinese', 38, 12, 8, 18, 41, 56, 44],
        ['genoa', 38, 10, 13, 15, 37, 49, 43], ['hellas-verona', 38, 10, 7, 21, 34, 66, 37], ['cagliari', 38, 9, 9, 20, 40, 56, 36], ['parma', 38, 7, 15, 16, 44, 58, 36],
        ['lecce', 38, 8, 10, 20, 27, 58, 34], ['empoli', 38, 6, 13, 19, 33, 59, 31], ['venezia', 38, 5, 14, 19, 32, 56, 29], ['monza', 38, 3, 9, 26, 28, 69, 18]
      ]
    },
    'ligue-1': {
      '2024-25': [
        ['psg', 34, 26, 6, 2, 92, 35, 84], ['marseille', 34, 20, 5, 9, 74, 47, 65], ['monaco', 34, 18, 7, 9, 63, 41, 61], ['nice', 34, 17, 9, 8, 66, 41, 60],
        ['lille', 34, 17, 9, 8, 52, 36, 60], ['lyon', 34, 17, 6, 11, 65, 46, 57], ['strasbourg', 34, 16, 9, 9, 56, 44, 57], ['lens', 34, 15, 7, 12, 42, 39, 52],
        ['brest', 34, 15, 5, 14, 52, 59, 50], ['toulouse', 34, 11, 9, 14, 44, 43, 42], ['auxerre', 34, 11, 9, 14, 48, 51, 42], ['rennes', 34, 13, 2, 19, 51, 50, 41],
        ['nantes', 34, 8, 12, 14, 39, 52, 36], ['angers', 34, 10, 6, 18, 32, 53, 36], ['le-havre', 34, 10, 4, 20, 40, 71, 34], ['reims', 34, 8, 9, 17, 33, 47, 33],
        ['saint-etienne', 34, 8, 6, 20, 39, 77, 30], ['montpellier', 34, 4, 4, 26, 23, 79, 16]
      ]
    },
    'brasileirao': {
      '2025': [
        ['flamengo', 38, 23, 10, 5, 78, 27, 79], ['palmeiras', 38, 23, 7, 8, 66, 33, 76], ['cruzeiro', 38, 19, 13, 6, 55, 31, 70], ['mirassol', 38, 18, 13, 7, 63, 39, 67],
        ['fluminense', 38, 19, 7, 12, 50, 39, 64], ['botafogo', 38, 17, 12, 9, 58, 38, 63], ['bahia', 38, 17, 9, 12, 50, 46, 60], ['sao-paulo', 38, 14, 9, 15, 43, 47, 51],
        ['gremio', 38, 13, 10, 15, 47, 50, 49], ['red-bull-bragantino', 38, 14, 6, 18, null, null, 48], ['atletico-mg', 38, 12, 12, 14, null, null, 48],
        ['santos', 38, 12, 11, 15, null, null, 47], ['corinthians', 38, 12, 11, 15, null, null, 47], ['vasco', 38, 13, 6, 19, null, null, 45], ['vitoria', 38, 11, 12, 15, null, null, 45],
        ['internacional', 38, 11, 11, 16, null, null, 44], ['ceara', 38, 11, 10, 17, null, null, 43], ['fortaleza', 38, 11, 10, 17, null, null, 43],
        ['juventude', 38, 9, 8, 21, 35, 69, 35], ['sport', 38, 2, 11, 25, 28, 75, 17]
      ],
      '2024': [
        ['botafogo', 38, 23, 10, 5, 59, 29, 79], ['palmeiras', 38, 22, 7, 9, 60, 33, 73], ['flamengo', 38, 20, 10, 8, 61, 42, 70], ['fortaleza', 38, 19, 11, 8, 53, 39, 68],
        ['internacional', 38, 18, 11, 9, 53, 36, 65], ['sao-paulo', 38, 17, 8, 13, 53, 43, 59], ['corinthians', 38, 15, 11, 12, 54, 45, 56], ['bahia', 38, 15, 8, 15, 49, 49, 53],
        ['cruzeiro', 38, 14, 10, 14, 43, 41, 52], ['vasco', 38, 14, 8, 16, 43, 56, 50], ['vitoria', 38, 13, 8, 17, 45, 52, 47], ['atletico-mg', 38, 11, 14, 13, 47, 54, 47],
        ['fluminense', 38, 12, 10, 16, 33, 39, 46], ['gremio', 38, 12, 9, 17, 44, 50, 45], ['juventude', 38, 11, 12, 15, null, null, 45], ['red-bull-bragantino', 38, 10, 14, 14, null, null, 44],
        ['athletico-pr', 38, 11, 9, 18, null, null, 42], ['criciuma', 38, 9, 11, 18, null, null, 38], ['atletico-go', 38, 7, 9, 22, null, null, 30], ['cuiaba', 38, 6, 12, 20, null, null, 30]
      ]
    }
  };

  /* Expande para objetos: { pos, club, p, w, d, l, gf, ga, gd, pts, ppct } */
  const out = {};
  Object.keys(RAW).forEach(comp => {
    out[comp] = {};
    Object.keys(RAW[comp]).forEach(season => {
      out[comp][season] = RAW[comp][season].map((r, i) => {
        const gf = r[5], ga = r[6];
        const gd = (gf != null && ga != null) ? gf - ga : (r[8] != null ? r[8] : null);
        return {
          pos: i + 1, club: r[0], p: r[1], w: r[2], d: r[3], l: r[4], gf, ga, gd, pts: r[7],
          ppct: (r[1] ? Math.round((r[7] / (3 * r[1])) * 1000) / 10 : null), form: null
        };
      });
    });
  });
  FN.data.standings = out;

  /* Últimos cinco jogos, por temporada/clube (ex.: FN.data.standingsForm['premier-league']['2024-25'].liverpool = 'VVEVD').
     Nenhuma sequência está cadastrada na base atual: a coluna aparece como "—" até que sejam informadas. */
  FN.data.standingsForm = {};
  FN.data.standingsHomeAway = {};
})();
