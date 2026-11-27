/*
 * Seleções nacionais. id sempre com prefixo "sel-" para não colidir com ids de clubes.
 * participations = nº de Copas do Mundo disputadas até 2022 (valor conferido apenas para as seleções informadas;
 * null = não informado na base). Edições de 2026 contam nas estatísticas calculadas a partir das edições cadastradas.
 */
window.FN = window.FN || {};
FN.data = FN.data || {};

FN.data.nationalTeams = [
  // id, nome, país (bandeira), confederação, apelidos
  ['sel-brasil', 'Brasil', 'br', 'CONMEBOL', ['Seleção Brasileira', 'Canarinho']],
  ['sel-argentina', 'Argentina', 'ar', 'CONMEBOL', ['Albiceleste']],
  ['sel-uruguai', 'Uruguai', 'uy', 'CONMEBOL', ['Celeste']],
  ['sel-paraguai', 'Paraguai', 'py', 'CONMEBOL', []],
  ['sel-peru', 'Peru', 'pe', 'CONMEBOL', []],
  ['sel-bolivia', 'Bolívia', 'bo', 'CONMEBOL', []],
  ['sel-colombia', 'Colômbia', 'co', 'CONMEBOL', []],
  ['sel-chile', 'Chile', 'cl', 'CONMEBOL', []],
  ['sel-mexico', 'México', 'mx', 'CONCACAF', []],
  ['sel-eua', 'Estados Unidos', 'us', 'CONCACAF', ['EUA']],
  ['sel-alemanha', 'Alemanha', 'de', 'UEFA', ['Alemanha Ocidental', 'Die Mannschaft']],
  ['sel-italia', 'Itália', 'it', 'UEFA', ['Azzurra', 'Squadra Azzurra']],
  ['sel-franca', 'França', 'fr', 'UEFA', ['Les Bleus']],
  ['sel-inglaterra', 'Inglaterra', 'en', 'UEFA', ['Three Lions']],
  ['sel-espanha', 'Espanha', 'es', 'UEFA', ['La Roja']],
  ['sel-paises-baixos', 'Países Baixos', 'nl', 'UEFA', ['Holanda', 'Laranja Mecânica']],
  ['sel-croacia', 'Croácia', 'hr', 'UEFA', []],
  ['sel-tchecoslovaquia', 'Tchecoslováquia', 'cs', 'UEFA', []],
  ['sel-hungria', 'Hungria', 'hu', 'UEFA', ['Hungria de Puskás']],
  ['sel-suecia', 'Suécia', 'se', 'UEFA', []],
  ['sel-austria', 'Áustria', 'at', 'UEFA', []],
  ['sel-portugal', 'Portugal', 'pt', 'UEFA', []],
  ['sel-polonia', 'Polônia', 'pl', 'UEFA', []],
  ['sel-belgica', 'Bélgica', 'be', 'UEFA', []],
  ['sel-turquia', 'Turquia', 'tr', 'UEFA', []],
  ['sel-iugoslavia', 'Iugoslávia', 'yu', 'UEFA', []],
  ['sel-urss', 'União Soviética', 'su', 'UEFA', ['URSS']],
  ['sel-dinamarca', 'Dinamarca', 'dk', 'UEFA', []],
  ['sel-grecia', 'Grécia', 'gr', 'UEFA', []],
  ['sel-marrocos', 'Marrocos', 'ma', 'CAF', []],
  ['sel-coreia-do-sul', 'Coreia do Sul', 'kr', 'AFC', []]
].map(r => ({ id: r[0], name: r[1], country: r[2], confederation: r[3], aliases: r[4], kind: 'team' }));

FN.data.wcParticipations = {
  'sel-brasil': 22, 'sel-alemanha': 20, 'sel-italia': 18, 'sel-argentina': 18, 'sel-mexico': 17,
  'sel-franca': 16, 'sel-inglaterra': 16, 'sel-espanha': 16, 'sel-uruguai': 14, 'sel-belgica': 14,
  'sel-paises-baixos': 11, 'sel-croacia': 6
};
