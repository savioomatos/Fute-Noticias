/*
 * Registros de conquistas (títulos). Cada conquista = 1 registro { comp, who, year, season, note }.
 * Os rankings são calculados sobre estes registros (nunca sobre totais fixos).
 *
 * Sintaxe de "data": "ano:id ano:id ano1-ano2:id ..."
 *   - fmt 'split'    → o ano é o de término da temporada (1999 = 1998-99).
 *   - fmt 'calendar' → o ano é o da final.
 *   - fmt 'italy'    → como 'split' a partir de 1930; antes disso, o ano do campeonato.
 *   - O mesmo ano pode aparecer duas vezes (ex.: 1922 na Itália; 1959 na Copa América).
 * Competições sem campeão em algum ano (guerras, títulos cassados) simplesmente não têm registro; veja "notes".
 * Tipo de dado: static (compilado de listas históricas; veja docs/data-sources.md e sources.js).
 * Os títulos da Copa do Mundo são derivados de FN.data.worldCup (não repetidos aqui).
 */
window.FN = window.FN || {};
FN.data = FN.data || {};

FN.data.championLists = [
  {
    comp: 'premier-league', fmt: 'split', entity: 'club', coverage: 'completa', dataKind: 'static',
    notes: { 1915: 'Última temporada antes da Primeira Guerra Mundial.', 1947: 'Primeira temporada após a Segunda Guerra Mundial.' },
    data: `1889:preston-north-end 1890:preston-north-end 1891:everton 1892:sunderland 1893:sunderland 1894:aston-villa 1895:sunderland 1896:aston-villa 1897:aston-villa 1898:sheffield-united 1899:aston-villa 1900:aston-villa
1901:liverpool 1902:sunderland 1903:sheffield-wednesday 1904:sheffield-wednesday 1905:newcastle-united 1906:liverpool 1907:newcastle-united 1908:manchester-united 1909:newcastle-united 1910:aston-villa
1911:manchester-united 1912:blackburn-rovers 1913:sunderland 1914:blackburn-rovers 1915:everton 1920:west-bromwich 1921:burnley 1922:liverpool 1923:liverpool 1924:huddersfield-town 1925:huddersfield-town 1926:huddersfield-town
1927:newcastle-united 1928:everton 1929:sheffield-wednesday 1930:sheffield-wednesday 1931:arsenal 1932:everton 1933:arsenal 1934:arsenal 1935:arsenal 1936:sunderland 1937:manchester-city 1938:arsenal 1939:everton
1947:liverpool 1948:arsenal 1949:portsmouth 1950:portsmouth 1951:tottenham 1952:manchester-united 1953:arsenal 1954:wolverhampton 1955:chelsea 1956:manchester-united 1957:manchester-united 1958:wolverhampton 1959:wolverhampton 1960:burnley
1961:tottenham 1962:ipswich-town 1963:everton 1964:liverpool 1965:manchester-united 1966:liverpool 1967:manchester-united 1968:manchester-city 1969:leeds-united 1970:everton 1971:arsenal 1972:derby-county 1973:liverpool 1974:leeds-united 1975:derby-county
1976:liverpool 1977:liverpool 1978:nottingham-forest 1979:liverpool 1980:liverpool 1981:aston-villa 1982:liverpool 1983:liverpool 1984:liverpool 1985:everton 1986:liverpool 1987:everton 1988:liverpool 1989:arsenal 1990:liverpool
1991:arsenal 1992:leeds-united 1993:manchester-united 1994:manchester-united 1995:blackburn-rovers 1996:manchester-united 1997:manchester-united 1998:arsenal 1999:manchester-united 2000:manchester-united 2001:manchester-united
2002:arsenal 2003:manchester-united 2004:arsenal 2005:chelsea 2006:chelsea 2007:manchester-united 2008:manchester-united 2009:manchester-united 2010:chelsea 2011:manchester-united 2012:manchester-city 2013:manchester-united
2014:manchester-city 2015:chelsea 2016:leicester-city 2017:chelsea 2018:manchester-city 2019:manchester-city 2020:liverpool 2021:manchester-city 2022:manchester-city 2023:manchester-city 2024:manchester-city 2025:liverpool 2026:arsenal`
  },
  {
    comp: 'laliga', fmt: 'split', entity: 'club', coverage: 'completa', dataKind: 'static',
    notes: { 1940: 'Primeira temporada após a Guerra Civil (1936–39 sem campeonato).' },
    data: `1929:barcelona 1930:athletic-club 1931:athletic-club 1932:real-madrid 1933:real-madrid 1934:athletic-club 1935:real-betis 1936:athletic-club 1940:atletico-madrid 1941:atletico-madrid 1942:valencia 1943:athletic-club
1944:valencia 1945:barcelona 1946:sevilla 1947:valencia 1948:barcelona 1949:barcelona 1950:atletico-madrid 1951:atletico-madrid 1952:barcelona 1953:barcelona 1954:real-madrid 1955:real-madrid 1956:athletic-club
1957:real-madrid 1958:real-madrid 1959:barcelona 1960:barcelona 1961-1965:real-madrid 1966:atletico-madrid 1967-1969:real-madrid 1970:atletico-madrid 1971:valencia 1972:real-madrid 1973:atletico-madrid 1974:barcelona
1975:real-madrid 1976:real-madrid 1977:atletico-madrid 1978-1980:real-madrid 1981:real-sociedad 1982:real-sociedad 1983:athletic-club 1984:athletic-club 1985:barcelona 1986-1990:real-madrid 1991-1994:barcelona
1995:real-madrid 1996:atletico-madrid 1997:real-madrid 1998:barcelona 1999:barcelona 2000:deportivo-la-coruna 2001:real-madrid 2002:valencia 2003:real-madrid 2004:valencia 2005:barcelona 2006:barcelona
2007:real-madrid 2008:real-madrid 2009:barcelona 2010:barcelona 2011:barcelona 2012:real-madrid 2013:barcelona 2014:atletico-madrid 2015:barcelona 2016:barcelona 2017:real-madrid 2018:barcelona 2019:barcelona
2020:real-madrid 2021:atletico-madrid 2022:real-madrid 2023:barcelona 2024:real-madrid 2025:barcelona 2026:barcelona`
  },
  {
    comp: 'bundesliga', fmt: 'split', entity: 'club', coverage: 'completa', dataKind: 'static', notes: {},
    data: `1964:koln 1965:werder-bremen 1966:1860-munchen 1967:eintracht-braunschweig 1968:nurnberg 1969:bayern-munchen 1970:borussia-monchengladbach 1971:borussia-monchengladbach 1972-1974:bayern-munchen
1975-1977:borussia-monchengladbach 1978:koln 1979:hamburg 1980:bayern-munchen 1981:bayern-munchen 1982:hamburg 1983:hamburg 1984:stuttgart 1985-1987:bayern-munchen 1988:werder-bremen 1989:bayern-munchen 1990:bayern-munchen
1991:kaiserslautern 1992:stuttgart 1993:werder-bremen 1994:bayern-munchen 1995:borussia-dortmund 1996:borussia-dortmund 1997:bayern-munchen 1998:kaiserslautern 1999-2001:bayern-munchen 2002:borussia-dortmund
2003:bayern-munchen 2004:werder-bremen 2005:bayern-munchen 2006:bayern-munchen 2007:stuttgart 2008:bayern-munchen 2009:wolfsburg 2010:bayern-munchen 2011:borussia-dortmund 2012:borussia-dortmund 2013-2023:bayern-munchen
2024:bayer-leverkusen 2025:bayern-munchen 2026:bayern-munchen`
  },
  {
    comp: 'serie-a', fmt: 'italy', entity: 'club', coverage: 'completa', dataKind: 'static',
    notes: {
      1922: 'Dois campeões: Pro Vercelli (FIGC) e Novese (liga dissidente CCI); ambos são contados na base.',
      1927: 'Título do Torino revogado; não há campeão oficial (sem registro).',
      2005: 'Título da Juventus cassado após a Calciopoli; sem campeão oficial (sem registro).',
      2006: 'Título atribuído à Inter após a cassação da Juventus.',
      1944: 'Campeonato de guerra não reconhecido pela FIGC (sem registro).',
      2026: 'Inter campeã de 2025-26 segundo a imprensa; as fontes consultadas divergiram sobre a pontuação final, por isso a tabela não está cadastrada.'
    },
    data: `1898:genoa 1899:genoa 1900:genoa 1901:milan 1902:genoa 1903:genoa 1904:genoa 1905:juventus 1906:milan 1907:milan 1908:pro-vercelli 1909:pro-vercelli 1910:inter 1911:pro-vercelli 1912:pro-vercelli 1913:pro-vercelli
1914:casale 1915:genoa 1920:inter 1921:pro-vercelli 1922:novese 1922:pro-vercelli 1923:genoa 1924:genoa 1925:bologna 1926:juventus 1928:torino 1929:bologna 1930:inter 1931-1935:juventus 1936:bologna 1937:bologna
1938:inter 1939:bologna 1940:inter 1941:bologna 1942:roma 1943:torino 1946-1949:torino 1950:juventus 1951:milan 1952:juventus 1953:inter 1954:inter 1955:milan 1956:fiorentina 1957:milan 1958:juventus 1959:milan
1960:juventus 1961:juventus 1962:milan 1963:inter 1964:bologna 1965:inter 1966:inter 1967:juventus 1968:milan 1969:fiorentina 1970:cagliari 1971:inter 1972:juventus 1973:juventus 1974:lazio 1975:juventus 1976:torino
1977:juventus 1978:juventus 1979:milan 1980:inter 1981:juventus 1982:juventus 1983:roma 1984:juventus 1985:hellas-verona 1986:juventus 1987:napoli 1988:milan 1989:inter 1990:napoli 1991:sampdoria 1992:milan
1993:milan 1994:milan 1995:juventus 1996:milan 1997:juventus 1998:juventus 1999:milan 2000:lazio 2001:roma 2002:juventus 2003:juventus 2004:milan 2006:inter 2007:inter 2008:inter 2009:inter 2010:inter 2011:milan
2012-2020:juventus 2021:inter 2022:milan 2023:napoli 2024:inter 2025:napoli 2026:inter`
  },
  {
    comp: 'ligue-1', fmt: 'split', entity: 'club', coverage: 'completa', dataKind: 'static',
    notes: { 1993: 'Título do Olympique de Marseille cassado; sem campeão oficial (sem registro).', 1946: 'Primeira temporada após a Segunda Guerra Mundial.' },
    data: `1933:olympique-lillois 1934:sete 1935:sochaux 1936:rc-paris 1937:marseille 1938:sochaux 1939:sete 1946:lille 1947:roubaix-tourcoing 1948:marseille 1949:reims 1950:bordeaux 1951:nice 1952:nice 1953:reims 1954:lille
1955:reims 1956:nice 1957:saint-etienne 1958:reims 1959:nice 1960:reims 1961:monaco 1962:reims 1963:monaco 1964:saint-etienne 1965:nantes 1966:nantes 1967-1970:saint-etienne 1971:marseille 1972:marseille
1973:nantes 1974-1976:saint-etienne 1977:nantes 1978:monaco 1979:strasbourg 1980:nantes 1981:saint-etienne 1982:monaco 1983:nantes 1984:bordeaux 1985:bordeaux 1986:psg 1987:bordeaux 1988:monaco 1989-1992:marseille
1994:psg 1995:nantes 1996:auxerre 1997:monaco 1998:lens 1999:bordeaux 2000:monaco 2001:nantes 2002-2008:lyon 2009:bordeaux 2010:marseille 2011:lille 2012:montpellier 2013-2016:psg 2017:monaco 2018-2020:psg
2021:lille 2022-2026:psg`
  },
  {
    comp: 'brasileirao', fmt: 'calendar', entity: 'club', coverage: 'completa', dataKind: 'static',
    notes: {
      1971: 'Primeiro Campeonato Brasileiro em formato nacional de pontos corridos/fases.',
      1987: 'Título atribuído ao Sport (reconhecido pela CBF); o Flamengo contesta a decisão.',
      2000: 'Copa João Havelange, reconhecida pela CBF como Campeonato Brasileiro.',
      2025: 'Flamengo campeão com 79 pontos (conferido em fontes de imprensa).'
    },
    data: `1971:atletico-mg 1972:palmeiras 1973:palmeiras 1974:vasco 1975:internacional 1976:internacional 1977:sao-paulo 1978:guarani 1979:internacional 1980:flamengo 1981:gremio 1982:flamengo 1983:flamengo 1984:fluminense
1985:coritiba 1986:sao-paulo 1987:sport 1988:bahia 1989:vasco 1990:corinthians 1991:sao-paulo 1992:flamengo 1993:palmeiras 1994:palmeiras 1995:botafogo 1996:gremio 1997:vasco 1998:corinthians 1999:corinthians
2000:vasco 2001:athletico-pr 2002:santos 2003:cruzeiro 2004:santos 2005:corinthians 2006:sao-paulo 2007:sao-paulo 2008:sao-paulo 2009:flamengo 2010:fluminense 2011:corinthians 2012:fluminense 2013:cruzeiro
2014:cruzeiro 2015:corinthians 2016:palmeiras 2017:corinthians 2018:palmeiras 2019:flamengo 2020:flamengo 2021:atletico-mg 2022:palmeiras 2023:palmeiras 2024:botafogo 2025:flamengo`
  },
  {
    comp: 'taca-brasil', fmt: 'calendar', entity: 'club', coverage: 'completa', dataKind: 'static', notes: {},
    data: `1959:bahia 1960:palmeiras 1961-1965:santos 1966:cruzeiro 1967:palmeiras 1968:botafogo`
  },
  {
    comp: 'robertao', fmt: 'calendar', entity: 'club', coverage: 'completa', dataKind: 'static', notes: {},
    data: `1967:palmeiras 1968:santos 1969:palmeiras 1970:fluminense`
  },
  {
    comp: 'copa-do-brasil', fmt: 'calendar', entity: 'club', coverage: 'completa', dataKind: 'static',
    notes: { 2020: 'Final disputada em 2021 (calendário afetado pela pandemia).', 2025: 'Corinthians 2–1 Vasco na volta (21/12/2025); ida 0–0. Conferido em fontes de imprensa.' },
    data: `1989:gremio 1990:flamengo 1991:criciuma 1992:internacional 1993:cruzeiro 1994:gremio 1995:corinthians 1996:cruzeiro 1997:gremio 1998:palmeiras 1999:juventude 2000:cruzeiro 2001:gremio 2002:corinthians
2003:cruzeiro 2004:santo-andre 2005:paulista-jundiai 2006:flamengo 2007:fluminense 2008:sport 2009:corinthians 2010:santos 2011:vasco 2012:palmeiras 2013:flamengo 2014:atletico-mg 2015:palmeiras 2016:gremio
2017:cruzeiro 2018:cruzeiro 2019:athletico-pr 2020:palmeiras 2021:atletico-mg 2022:flamengo 2023:sao-paulo 2024:flamengo 2025:corinthians`
  },
  {
    comp: 'libertadores', fmt: 'calendar', entity: 'club', coverage: 'completa até 2025', dataKind: 'static',
    notes: { 2025: 'Flamengo 1–0 Palmeiras, em Lima (29/11/2025). Conferido em fontes de imprensa.' },
    data: `1960:penarol 1961:penarol 1962:santos 1963:santos 1964:independiente 1965:independiente 1966:penarol 1967:racing-club 1968:estudiantes 1969:estudiantes 1970:estudiantes 1971:nacional-uy 1972-1975:independiente
1976:cruzeiro 1977:boca-juniors 1978:boca-juniors 1979:olimpia 1980:nacional-uy 1981:flamengo 1982:penarol 1983:gremio 1984:independiente 1985:argentinos-juniors 1986:river-plate 1987:penarol 1988:nacional-uy
1989:atletico-nacional 1990:olimpia 1991:colo-colo 1992:sao-paulo 1993:sao-paulo 1994:velez-sarsfield 1995:gremio 1996:river-plate 1997:cruzeiro 1998:vasco 1999:palmeiras 2000:boca-juniors 2001:boca-juniors
2002:olimpia 2003:boca-juniors 2004:once-caldas 2005:sao-paulo 2006:internacional 2007:boca-juniors 2008:ldu-quito 2009:estudiantes 2010:internacional 2011:santos 2012:corinthians 2013:atletico-mg 2014:san-lorenzo
2015:river-plate 2016:atletico-nacional 2017:gremio 2018:river-plate 2019:flamengo 2020:palmeiras 2021:palmeiras 2022:flamengo 2023:fluminense 2024:botafogo 2025:flamengo`
  },
  {
    comp: 'sul-americana', fmt: 'calendar', entity: 'club', coverage: 'completa até 2025', dataKind: 'static',
    notes: { 2025: 'Lanús 0–0 Atlético-MG (5–4 nos pênaltis), em Assunção (22/11/2025). Conferido em fontes de imprensa.' },
    data: `2002:san-lorenzo 2003:cienciano 2004:boca-juniors 2005:boca-juniors 2006:pachuca 2007:arsenal-sarandi 2008:internacional 2009:ldu-quito 2010:independiente 2011:universidad-de-chile 2012:sao-paulo 2013:lanus
2014:river-plate 2015:santa-fe 2016:chapecoense 2017:independiente 2018:athletico-pr 2019:independiente-del-valle 2020:defensa-y-justicia 2021:athletico-pr 2022:independiente-del-valle 2023:ldu-quito
2024:racing-club 2025:lanus`
  },
  {
    comp: 'champions-league', fmt: 'split', entity: 'club', coverage: 'completa até 2025-26', dataKind: 'static',
    notes: { 2026: 'PSG 1–1 Arsenal (4–3 nos pênaltis), Budapeste, 30/05/2026. Conferido na UEFA.' },
    data: `1956-1960:real-madrid 1961:benfica 1962:benfica 1963:milan 1964:inter 1965:inter 1966:real-madrid 1967:celtic 1968:manchester-united 1969:milan 1970:feyenoord 1971-1973:ajax 1974-1976:bayern-munchen
1977:liverpool 1978:liverpool 1979:nottingham-forest 1980:nottingham-forest 1981:liverpool 1982:aston-villa 1983:hamburg 1984:liverpool 1985:juventus 1986:steaua-bucuresti 1987:porto 1988:psv 1989:milan 1990:milan
1991:estrela-vermelha 1992:barcelona 1993:marseille 1994:milan 1995:ajax 1996:juventus 1997:borussia-dortmund 1998:real-madrid 1999:manchester-united 2000:real-madrid 2001:bayern-munchen 2002:real-madrid 2003:milan
2004:porto 2005:liverpool 2006:barcelona 2007:milan 2008:manchester-united 2009:barcelona 2010:inter 2011:barcelona 2012:chelsea 2013:bayern-munchen 2014:real-madrid 2015:barcelona 2016-2018:real-madrid
2019:liverpool 2020:bayern-munchen 2021:chelsea 2022:real-madrid 2023:manchester-city 2024:real-madrid 2025:psg 2026:psg`
  },
  {
    comp: 'europa-league', fmt: 'split', entity: 'club', coverage: 'completa até 2024-25', dataKind: 'static', notes: {},
    data: `1972:tottenham 1973:liverpool 1974:feyenoord 1975:borussia-monchengladbach 1976:liverpool 1977:juventus 1978:psv 1979:borussia-monchengladbach 1980:eintracht-frankfurt 1981:ipswich-town 1982:ifk-goteborg
1983:anderlecht 1984:tottenham 1985:real-madrid 1986:real-madrid 1987:ifk-goteborg 1988:bayer-leverkusen 1989:napoli 1990:juventus 1991:inter 1992:ajax 1993:juventus 1994:inter 1995:parma 1996:bayern-munchen
1997:schalke-04 1998:inter 1999:parma 2000:galatasaray 2001:liverpool 2002:feyenoord 2003:porto 2004:valencia 2005:cska-moscou 2006:sevilla 2007:sevilla 2008:zenit 2009:shakhtar 2010:atletico-madrid
2011:porto 2012:atletico-madrid 2013:chelsea 2014:sevilla 2015:sevilla 2016:sevilla 2017:manchester-united 2018:atletico-madrid 2019:chelsea 2020:sevilla 2021:villarreal 2022:eintracht-frankfurt 2023:sevilla
2024:atalanta 2025:tottenham`
  },
  {
    comp: 'intercontinental', fmt: 'calendar', entity: 'club', coverage: 'completa', dataKind: 'static',
    notes: { 1974: 'O Bayern recusou o confronto; o Atlético de Madrid (finalista) enfrentou o Independiente e venceu, título reconhecido pela FIFA.', 1975: 'Não disputada.', 1978: 'Não disputada.' },
    data: `1960:real-madrid 1961:penarol 1962:santos 1963:santos 1964:inter 1965:inter 1966:penarol 1967:racing-club 1968:estudiantes 1969:milan 1970:feyenoord 1971:nacional-uy 1972:ajax 1973:independiente
1974:atletico-madrid 1976:bayern-munchen 1977:boca-juniors 1979:olimpia 1980:nacional-uy 1981:flamengo 1982:penarol 1983:gremio 1984:independiente 1985:juventus 1986:river-plate 1987:porto 1988:nacional-uy
1989:milan 1990:milan 1991:estrela-vermelha 1992:sao-paulo 1993:sao-paulo 1994:velez-sarsfield 1995:ajax 1996:juventus 1997:borussia-dortmund 1998:real-madrid 1999:manchester-united 2000:boca-juniors
2001:bayern-munchen 2002:real-madrid 2003:boca-juniors 2004:porto`
  },
  {
    comp: 'club-world-cup', fmt: 'calendar', entity: 'club', coverage: 'completa até 2025', dataKind: 'static',
    notes: { 2020: 'Disputada em fevereiro de 2021.', 2021: 'Disputada em fevereiro de 2022.', 2022: 'Disputada em fevereiro de 2023.' },
    data: `2000:corinthians 2005:sao-paulo 2006:internacional 2007:milan 2008:manchester-united 2009:barcelona 2010:inter 2011:barcelona 2012:corinthians 2013:bayern-munchen 2014:real-madrid 2015:barcelona 2016:real-madrid
2017:real-madrid 2018:real-madrid 2019:liverpool 2020:bayern-munchen 2021:chelsea 2022:real-madrid 2023:manchester-city 2025:chelsea`
  },
  {
    comp: 'fifa-intercontinental', fmt: 'calendar', entity: 'club', coverage: 'parcial (apenas 2024)', dataKind: 'static', notes: {},
    data: `2024:real-madrid`
  },
  {
    comp: 'copa-america', fmt: 'calendar', entity: 'team', coverage: 'completa até 2024', dataKind: 'static',
    notes: { 1959: 'Duas edições em 1959: Argentina (março, campeã Argentina) e Equador (dezembro, campeão Uruguai).' },
    data: `1916:sel-uruguai 1917:sel-uruguai 1919:sel-brasil 1920:sel-uruguai 1921:sel-argentina 1922:sel-brasil 1923:sel-uruguai 1924:sel-uruguai 1925:sel-argentina 1926:sel-uruguai 1927:sel-argentina 1929:sel-argentina
1935:sel-uruguai 1937:sel-argentina 1939:sel-peru 1941:sel-argentina 1942:sel-uruguai 1945:sel-argentina 1946:sel-argentina 1947:sel-argentina 1949:sel-brasil 1953:sel-paraguai 1955:sel-argentina 1956:sel-uruguai
1957:sel-argentina 1959:sel-argentina 1959:sel-uruguai 1963:sel-bolivia 1967:sel-uruguai 1975:sel-peru 1979:sel-paraguai 1983:sel-uruguai 1987:sel-uruguai 1989:sel-brasil 1991:sel-argentina 1993:sel-argentina
1995:sel-uruguai 1997:sel-brasil 1999:sel-brasil 2001:sel-colombia 2004:sel-brasil 2007:sel-brasil 2011:sel-uruguai 2015:sel-chile 2016:sel-chile 2019:sel-brasil 2021:sel-argentina 2024:sel-argentina`
  },
  {
    comp: 'euro', fmt: 'calendar', entity: 'team', coverage: 'completa até 2024', dataKind: 'static',
    notes: { 2020: 'Edição de 2020 disputada em 2021 (pandemia).' },
    data: `1960:sel-urss 1964:sel-espanha 1968:sel-italia 1972:sel-alemanha 1976:sel-tchecoslovaquia 1980:sel-alemanha 1984:sel-franca 1988:sel-paises-baixos 1992:sel-dinamarca 1996:sel-alemanha 2000:sel-franca
2004:sel-grecia 2008:sel-espanha 2012:sel-espanha 2016:sel-portugal 2020:sel-italia 2024:sel-espanha`
  }
];

/* Expande as listas em registros individuais (FN.data.titles). Os da Copa do Mundo vêm de FN.data.worldCup. */
FN.data.titles = (function () {
  function seasonLabel(fmt, y) {
    if (fmt === 'calendar') return String(y);
    if (fmt === 'italy' && y < 1930) return String(y);
    return (y - 1) + '-' + String(y).slice(-2);
  }
  const out = [];
  FN.data.championLists.forEach(list => {
    list.data.split(/\s+/).filter(Boolean).forEach(tok => {
      const m = tok.match(/^(\d{4})(?:-(\d{4}))?:(.+)$/);
      if (!m) { console.warn('[FN] token inválido em titles.js:', tok); return; }
      const a = +m[1], b = m[2] ? +m[2] : a;
      for (let y = a; y <= b; y++) {
        out.push({ id: list.comp + ':' + y + ':' + m[3], comp: list.comp, who: m[3], entity: list.entity, year: y, season: seasonLabel(list.fmt, y), note: list.notes[y] || null });
      }
    });
  });
  FN.data.worldCup.editions.forEach(ed => {
    out.push({ id: 'world-cup:' + ed.year + ':' + ed.champion, comp: 'world-cup', who: ed.champion, entity: 'team', year: ed.year, season: String(ed.year), note: ed.noFinal ? 'Sem final convencional (quadrangular final).' : null });
  });
  return out;
})();
