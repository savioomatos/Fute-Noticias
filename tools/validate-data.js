/*
 * Validação opcional da base de dados (não é necessária para executar o site).
 * Uso (Node 16+, sem instalar nada):  node tools/validate-data.js
 * Carrega os arquivos js/data/* e js/core/{utils,db}.js em um contexto isolado e executa FN.db.validate().
 */
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const root = path.join(__dirname, '..');
const ctx = { console, Intl, Date, Math, Map, Set, Array, Object, String, Number, JSON, RegExp, Error };
ctx.window = ctx;
vm.createContext(ctx);

const files = [
  'js/core/utils.js',
  'js/data/countries.js', 'js/data/sources.js', 'js/data/competitions.js', 'js/data/clubs.js', 'js/data/national-teams.js',
  'js/data/world-cup.js', 'js/data/titles.js', 'js/data/seasons.js', 'js/data/standings.js', 'js/data/players.js',
  'js/data/matches.js', 'js/data/news.js', 'js/data/quiz.js', 'js/core/db.js'
];
files.forEach(f => vm.runInContext(fs.readFileSync(path.join(root, f), 'utf8'), ctx, { filename: f }));

const FN = ctx.FN;
const r = FN.db.validate();
console.log('Estatísticas:', JSON.stringify(r.stats, null, 2));
console.log('\nErros (' + r.errors.length + '):');
r.errors.forEach(e => console.log('  ✗ ' + e));
console.log('\nAvisos (' + r.warnings.length + '):');
r.warnings.forEach(w => console.log('  • ' + w));

// Conferências de contagem (recortes conhecidos)
const checks = [
  ['premier-league', 'liverpool', 20], ['premier-league', 'manchester-united', 20], ['premier-league', 'arsenal', 14], ['premier-league', 'manchester-city', 10],
  ['laliga', 'real-madrid', 36], ['laliga', 'barcelona', 29], ['laliga', 'atletico-madrid', 11], ['bundesliga', 'bayern-munchen', 34], ['serie-a', 'juventus', 36], ['serie-a', 'inter', 21],
  ['serie-a', 'milan', 19], ['ligue-1', 'psg', 14], ['ligue-1', 'marseille', 9], ['brasileirao', 'palmeiras', 12], ['brasileirao', 'santos', 8], ['brasileirao', 'flamengo', 8],
  ['brasileirao', 'corinthians', 7], ['brasileirao', 'sao-paulo', 6], ['champions-league', 'real-madrid', 15], ['champions-league', 'milan', 7], ['champions-league', 'bayern-munchen', 6],
  ['champions-league', 'liverpool', 6], ['champions-league', 'barcelona', 5], ['libertadores', 'independiente', 7], ['libertadores', 'boca-juniors', 6], ['libertadores', 'flamengo', 4],
  ['mundial-clubes', 'real-madrid', 8], ['world-cup', 'sel-brasil', 5], ['world-cup', 'sel-alemanha', 4], ['world-cup', 'sel-italia', 4], ['world-cup', 'sel-argentina', 3],
  ['copa-america', 'sel-argentina', 16], ['copa-america', 'sel-uruguai', 15], ['copa-america', 'sel-brasil', 9], ['euro', 'sel-espanha', 4], ['euro', 'sel-alemanha', 3], ['copa-do-brasil', 'cruzeiro', 6]
];
let bad = 0;
console.log('\nConferência de contagens esperadas:');
checks.forEach(([g, id, n]) => {
  const got = FN.db.count(id, g);
  if (got !== n) { bad++; console.log('  ✗ ' + g + ' / ' + id + ': esperado ' + n + ', obtido ' + got); }
});
console.log(bad ? '  ' + bad + ' divergência(s)' : '  todas as ' + checks.length + ' contagens conferem');
process.exit(r.errors.length || bad ? 1 : 0);
