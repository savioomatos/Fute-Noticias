/*
 * Temporadas documentadas por campeonato. Cada temporada declara a cobertura, a origem e as zonas de classificação.
 * Para adicionar uma temporada: acrescente um objeto aqui e as linhas correspondentes em standings.js.
 *
 * coverage: 'completa' (todas as colunas conferidas) | 'parcial' (algumas colunas/linhas indisponíveis — veja notes)
 * zones: faixas de posição → chave de FN.data.zoneTypes. São zonas de referência pela posição final; as vagas
 *        efetivas dependem do regulamento e de vencedores de copas.
 */
window.FN = window.FN || {};
FN.data = FN.data || {};

FN.data.seasons = [
  {
    id: '2024-25', comp: 'premier-league', label: '2024-25', status: 'final', coverage: 'completa', dataKind: 'static', verifiedAt: null,
    sources: ['rsssf', 'wikipedia'], champion: 'liverpool',
    zones: [{ from: 1, to: 5, key: 'ucl' }, { from: 6, to: 6, key: 'uel' }, { from: 7, to: 7, key: 'uecl' }, { from: 18, to: 20, key: 'rel' }],
    notes: 'Tabela compilada de conhecimento prévio; os totais foram checados por consistência interna (pontos = 3V + E; soma de gols marcados = soma de gols sofridos). Não conferida contra a fonte online nesta sessão.'
  },
  {
    id: '2025-26', comp: 'premier-league', label: '2025-26', status: 'final', coverage: 'parcial', dataKind: 'verified', verifiedAt: '2026-11-27',
    sources: ['nbc-pl2526'], champion: 'arsenal',
    zones: [{ from: 1, to: 4, key: 'ucl' }, { from: 18, to: 20, key: 'rel' }],
    notes: 'Parcial: gols marcados/sofridos e as campanhas de Arsenal (85 pts) e Manchester City (78 pts) não estão cadastrados. O 20º colocado (Wolverhampton) consta em uma única fonte.'
  },
  {
    id: '2024-25', comp: 'laliga', label: '2024-25', status: 'final', coverage: 'parcial', dataKind: 'verified', verifiedAt: '2026-11-27',
    sources: ['wiki-laliga2425'], champion: 'barcelona',
    zones: [{ from: 1, to: 5, key: 'ucl' }, { from: 6, to: 7, key: 'uel' }, { from: 8, to: 8, key: 'uecl' }, { from: 18, to: 20, key: 'rel' }],
    notes: 'Parcial: do 1º ao 5º, campanha completa (conferida); do 6º ao 11º apenas pontos; do 12º ao 20º, pontos e saldo de gols (conferidos). Demais colunas indisponíveis na base.'
  },
  {
    id: '2024-25', comp: 'bundesliga', label: '2024-25', status: 'final', coverage: 'completa', dataKind: 'verified', verifiedAt: '2026-11-27',
    sources: ['rsssf-de2025'], champion: 'bayern-munchen',
    zones: [{ from: 1, to: 4, key: 'ucl' }, { from: 5, to: 5, key: 'uel' }, { from: 6, to: 6, key: 'uecl' }, { from: 16, to: 16, key: 'relpo' }, { from: 17, to: 18, key: 'rel' }],
    notes: 'Tabela final conforme RSSSF, com soma de gols marcados = sofridos.'
  },
  {
    id: '2024-25', comp: 'serie-a', label: '2024-25', status: 'final', coverage: 'completa', dataKind: 'verified', verifiedAt: '2026-11-27',
    sources: ['rsssf-it2025'], champion: 'napoli',
    zones: [{ from: 1, to: 4, key: 'ucl' }, { from: 5, to: 5, key: 'uel' }, { from: 6, to: 6, key: 'uecl' }, { from: 18, to: 20, key: 'rel' }],
    notes: 'Tabela final conforme RSSSF.'
  },
  {
    id: '2024-25', comp: 'ligue-1', label: '2024-25', status: 'final', coverage: 'completa', dataKind: 'verified', verifiedAt: '2026-11-27',
    sources: ['rsssf-fr2025'], champion: 'psg',
    zones: [{ from: 1, to: 3, key: 'ucl' }, { from: 4, to: 4, key: 'uclq' }, { from: 5, to: 6, key: 'uel' }, { from: 7, to: 7, key: 'uecl' }, { from: 16, to: 16, key: 'relpo' }, { from: 17, to: 18, key: 'rel' }],
    notes: 'Tabela final conforme RSSSF.'
  },
  {
    id: '2025', comp: 'brasileirao', label: '2025', status: 'final', coverage: 'parcial', dataKind: 'verified', verifiedAt: '2026-11-27',
    sources: ['bra2025'], champion: 'flamengo',
    zones: [{ from: 1, to: 5, key: 'lib' }, { from: 6, to: 7, key: 'libq' }, { from: 8, to: 14, key: 'sul' }, { from: 17, to: 20, key: 'rel' }],
    notes: 'Parcial: gols marcados e sofridos disponíveis apenas para parte dos clubes (indicados com "—").'
  },
  {
    id: '2024', comp: 'brasileirao', label: '2024', status: 'final', coverage: 'parcial', dataKind: 'verified', verifiedAt: '2026-11-27',
    sources: ['bra2024'], champion: 'botafogo',
    zones: [{ from: 1, to: 4, key: 'lib' }, { from: 5, to: 6, key: 'libq' }, { from: 7, to: 12, key: 'sul' }, { from: 17, to: 20, key: 'rel' }],
    notes: 'Parcial: gols marcados e sofridos disponíveis do 1º ao 14º colocado. A ordem entre clubes empatados em pontos segue as fontes consultadas.'
  }
];

/* Temporada exibida por padrão em cada competição (a mais recente com cobertura útil). */
FN.data.defaultSeason = {
  'brasileirao': '2025', 'premier-league': '2024-25', 'laliga': '2024-25', 'bundesliga': '2024-25', 'serie-a': '2024-25', 'ligue-1': '2024-25'
};
