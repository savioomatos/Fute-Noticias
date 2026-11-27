/*
 * Arte vetorial gerada pelo portal: bandeiras, escudos (monogramas), ilustrações de notícias, ícones e logotipo.
 * Nada aqui usa imagens externas: tudo é SVG inline ou data URI, com placeholders consistentes.
 * Os escudos são monogramas estilizados — NÃO são os escudos oficiais, que pertencem aos respectivos clubes.
 */
window.FN = window.FN || {};

FN.art = (function () {
  const u = FN.u;

  /* ======================= Ícones (24x24, traço) ======================= */
  const ICONS = {
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
    star: '<path d="M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.9L12 16.9l-5.2 2.8 1-5.9-4.3-4.1 5.9-.8z"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    moon: '<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/>',
    menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
    x: '<path d="M6 6l12 12M18 6 6 18"/>',
    'chev-l': '<path d="m15 5-7 7 7 7"/>', 'chev-r': '<path d="m9 5 7 7-7 7"/>', 'chev-d': '<path d="m5 9 7 7 7-7"/>', 'chev-u': '<path d="m5 15 7-7 7 7"/>',
    play: '<path d="M7 4.5v15l12-7.5z"/>', pause: '<path d="M8 5v14M16 5v14"/>',
    'arrow-up': '<path d="M12 19V5M5 12l7-7 7 7"/>', 'arrow-r': '<path d="M5 12h14M13 6l6 6-6 6"/>',
    share: '<path d="M4 12v7a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-7M16 6l-4-4-4 4M12 2v13"/>',
    calendar: '<rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
    trophy: '<path d="M8 4h8v5a4 4 0 0 1-8 0zM8 6H4.5v1.5A3.5 3.5 0 0 0 8 11M16 6h3.5v1.5A3.5 3.5 0 0 1 16 11M12 13v4M8.5 20h7M10 17h4v3h-4z"/>',
    ball: '<circle cx="12" cy="12" r="9"/><path d="m12 7.5 3.8 2.8-1.4 4.4H9.6l-1.4-4.4zM12 3v4.5M3.6 9.8l4.6.5M20.4 9.8l-4.6.5M7 19l2.6-4.3M17 19l-2.6-4.3"/>',
    filter: '<path d="M4 5h16l-6 7.5V19l-4-2v-4.5z"/>', check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8v.01"/>',
    external: '<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>',
    swap: '<path d="M7 7h12l-3-3M17 17H5l3 3"/>', bolt: '<path d="M13 2 5 13.5h6L10 22l8-11.5h-6z"/>',
    trash: '<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>', copy: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/>',
    bookmark: '<path d="M6 4h12v17l-6-4-6 4z"/>', link: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7L11.8 6.5M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1.2-1.2"/>',
    home: '<path d="M4 11 12 4l8 7v9h-5v-6H9v6H4z"/>', grid: '<rect x="4" y="4" width="7" height="7" rx="1"/><rect x="13" y="4" width="7" height="7" rx="1"/><rect x="4" y="13" width="7" height="7" rx="1"/><rect x="13" y="13" width="7" height="7" rx="1"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c1-4.5 4-6 8-6s7 1.5 8 6"/>', shield: '<path d="M12 3 5 6v6c0 4.5 3 7.5 7 9 4-1.5 7-4.5 7-9V6z"/>',
    dot: '<circle cx="12" cy="12" r="4"/>', refresh: '<path d="M20 11a8 8 0 0 0-14-4.5L4 9M4 4v5h5M4 13a8 8 0 0 0 14 4.5L20 15M20 20v-5h-5"/>',
    list: '<path d="M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01"/>', globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>',
    chart: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>', alert: '<path d="M12 4 3 20h18zM12 10v4M12 17v.01"/>'
  };
  function icon(name, opts) {
    opts = opts || {};
    const size = opts.size || 20;
    const fill = opts.fill ? 'currentColor' : 'none';
    const filled = (name === 'play') ? 'currentColor' : fill;
    return u.raw('<svg class="ic' + (opts.cls ? ' ' + opts.cls : '') + '" width="' + size + '" height="' + size + '" viewBox="0 0 24 24" fill="' + filled + '" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' + (ICONS[name] || ICONS.dot) + '</svg>');
  }

  /* ======================= Bandeiras (30x20) ======================= */
  const R = (x, y, w, h, c) => '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + c + '"/>';
  const C = (cx, cy, r, c) => '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + c + '"/>';
  const P = (pts, c) => '<polygon points="' + pts + '" fill="' + c + '"/>';
  const H = (cols, weights) => { let y = 0; const tot = (weights || cols.map(() => 1)).reduce((a, b) => a + b, 0); return cols.map((c, i) => { const h = 20 * (weights ? weights[i] : 1) / tot; const s = R(0, y, 30, h + 0.2, c); y += h; return s; }).join(''); };
  const V = cols => cols.map((c, i) => R(i * 30 / cols.length, 0, 30 / cols.length + 0.2, 20, c)).join('');
  function star(cx, cy, r, fill, stroke) {
    let pts = [];
    for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5; const rr = i % 2 ? r * 0.4 : r; pts.push((cx + rr * Math.cos(a)).toFixed(2) + ',' + (cy + rr * Math.sin(a)).toFixed(2)); }
    return '<polygon points="' + pts.join(' ') + '" fill="' + (fill || 'none') + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="0.8"' : '') + '/>';
  }
  const stripes = (a, b, n, h) => { let s = ''; for (let i = 0; i < n; i++) s += R(0, i * (h || 20) / n, 30, (h || 20) / n + 0.1, i % 2 ? b : a); return s; };
  const FLAGS = {
    br: () => R(0, 0, 30, 20, '#009C3B') + P('15,2.5 27.5,10 15,17.5 2.5,10', '#FFDF00') + C(15, 10, 4.4, '#002776') + '<path d="M10.8 9.4Q15 8 19.2 11" stroke="#fff" stroke-width="0.9" fill="none"/>',
    ar: () => H(['#74ACDF', '#FFFFFF', '#74ACDF']) + C(15, 10, 1.8, '#F6B40E'),
    uy: () => stripes('#FFFFFF', '#0038A8', 9) + R(0, 0, 12, 11, '#FFFFFF') + C(6, 5.5, 2.6, '#FCD116'),
    py: () => H(['#D52B1E', '#FFFFFF', '#0038A8']) + C(15, 10, 2, '#7BA05B'),
    co: () => H(['#FCD116', '#003893', '#CE1126'], [2, 1, 1]),
    cl: () => R(0, 0, 30, 10, '#FFFFFF') + R(0, 10, 30, 10, '#D52B1E') + R(0, 0, 10, 10, '#0039A6') + star(5, 5, 3, '#FFFFFF'),
    ec: () => H(['#FFDD00', '#034EA2', '#ED1C24'], [2, 1, 1]),
    pe: () => V(['#D91023', '#FFFFFF', '#D91023']),
    bo: () => H(['#D52B1E', '#F9E300', '#007934']),
    mx: () => V(['#006847', '#FFFFFF', '#CE1126']) + C(15, 10, 2.4, '#8C6B3F'),
    us: () => stripes('#B22234', '#FFFFFF', 7) + R(0, 0, 13, 10.8, '#3C3B6E'),
    en: () => R(0, 0, 30, 20, '#FFFFFF') + R(13, 0, 4, 20, '#CE1124') + R(0, 8, 30, 4, '#CE1124'),
    sc: () => R(0, 0, 30, 20, '#0065BD') + '<path d="M0 0 30 20M30 0 0 20" stroke="#fff" stroke-width="3"/>',
    es: () => H(['#AA151B', '#F1BF00', '#AA151B'], [1, 2, 1]),
    de: () => H(['#000000', '#DD0000', '#FFCE00']),
    it: () => V(['#009246', '#FFFFFF', '#CE2B37']),
    fr: () => V(['#0055A4', '#FFFFFF', '#EF4135']),
    pt: () => R(0, 0, 12, 20, '#006600') + R(12, 0, 18, 20, '#FF0000') + C(12, 10, 3.3, '#FFE000') + C(12, 10, 1.7, '#FF0000'),
    nl: () => H(['#AE1C28', '#FFFFFF', '#21468B']),
    be: () => V(['#000000', '#FAE042', '#ED2939']),
    ro: () => V(['#002B7F', '#FCD116', '#CE1126']),
    rs: () => H(['#C6363C', '#0C4076', '#FFFFFF']),
    tr: () => R(0, 0, 30, 20, '#E30A17') + C(11, 10, 5, '#FFFFFF') + C(12.4, 10, 4, '#E30A17') + star(16.5, 10, 2.2, '#FFFFFF'),
    ru: () => H(['#FFFFFF', '#0039A6', '#D52B1E']),
    ua: () => H(['#0057B7', '#FFD700']),
    se: () => R(0, 0, 30, 20, '#006AA7') + R(9, 0, 4, 20, '#FECC00') + R(0, 8, 30, 4, '#FECC00'),
    dk: () => R(0, 0, 30, 20, '#C8102E') + R(9, 0, 3, 20, '#FFFFFF') + R(0, 8.5, 30, 3, '#FFFFFF'),
    hr: () => H(['#FF0000', '#FFFFFF', '#171796']) + R(12, 6.5, 6, 6.5, '#FF0000') + R(12, 6.5, 2, 2, '#FFFFFF') + R(16, 6.5, 2, 2, '#FFFFFF') + R(14, 8.5, 2, 2, '#FFFFFF') + R(12, 10.5, 2, 2, '#FFFFFF') + R(16, 10.5, 2, 2, '#FFFFFF'),
    cs: () => R(0, 0, 30, 10, '#FFFFFF') + R(0, 10, 30, 10, '#D7141A') + P('0,0 15,10 0,20', '#11457E'),
    hu: () => H(['#CE2939', '#FFFFFF', '#477050']),
    at: () => H(['#ED2939', '#FFFFFF', '#ED2939']),
    pl: () => H(['#FFFFFF', '#DC143C']),
    gr: () => stripes('#0D5EAF', '#FFFFFF', 9).replace(/fill="#FFFFFF"/g, 'fill="#FFFFFF"') + R(0, 0, 11, 11, '#0D5EAF') + R(4.5, 0, 2, 11, '#FFFFFF') + R(0, 4.5, 11, 2, '#FFFFFF'),
    ch: () => R(0, 0, 30, 20, '#DA291C') + R(12.5, 4, 5, 12, '#FFFFFF') + R(9, 7.5, 12, 5, '#FFFFFF'),
    su: () => R(0, 0, 30, 20, '#CC0000') + star(7, 6, 3.2, '#FFD700'),
    yu: () => H(['#0C4076', '#FFFFFF', '#C6363C']) + star(15, 10, 3.4, '#C6363C'),
    ma: () => R(0, 0, 30, 20, '#C1272D') + star(15, 10.4, 5.5, 'none', '#006233'),
    kr: () => R(0, 0, 30, 20, '#FFFFFF') + '<path d="M9.5 10a5.5 5.5 0 0 1 11 0z" fill="#CD2E3A"/><path d="M9.5 10a5.5 5.5 0 0 0 11 0z" fill="#0047A0"/>',
    jp: () => R(0, 0, 30, 20, '#FFFFFF') + C(15, 10, 6, '#BC002D'),
    za: () => R(0, 0, 30, 10, '#E03C31') + R(0, 10, 30, 10, '#001489') + P('0,0 11,10 0,20', '#000000') + P('0,1.6 9.2,10 0,18.4', '#FFB81C') + P('0,3.2 7.4,10 0,16.8', '#007749'),
    qa: () => R(0, 0, 30, 20, '#8A1538') + '<polygon points="0,0 10,0 13,1.8 10,3.6 13,5.4 10,7.2 13,9 10,10.8 13,12.6 10,14.4 13,16.2 10,18 13,19.8 10,20 0,20" fill="#FFFFFF"/>',
    ca: () => R(0, 0, 30, 20, '#FFFFFF') + R(0, 0, 7.5, 20, '#D80621') + R(22.5, 0, 7.5, 20, '#D80621') + P('15,4 17,8 21,8 18,11 19.5,15.5 15,13 10.5,15.5 12,11 9,8 13,8', '#D80621')
  };

  function flag(countryId, opts) {
    opts = opts || {};
    const c = FN.db ? FN.db.country(countryId) : null;
    const name = c ? c.name : (countryId || '');
    const draw = FLAGS[countryId];
    const h = opts.h || 16, w = Math.round(h * 1.5);
    const inner = draw ? draw() : R(0, 0, 30, 20, '#475569') + '<text x="15" y="13.5" font-size="9" text-anchor="middle" fill="#E2E8F0" font-family="sans-serif">' + u.esc(String(name).slice(0, 2).toUpperCase()) + '</text>';
    return u.raw('<span class="flag" style="--fh:' + h + 'px" role="img" aria-label="Bandeira: ' + u.esc(name) + '"><svg width="' + w + '" height="' + h + '" viewBox="0 0 30 20" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">' + inner + '</svg></span>');
  }

  /* ======================= Escudos (monogramas) ======================= */
  let uid = 0;
  function lum(hex) {
    const m = /^#?([0-9a-f]{6})$/i.exec(hex || ''); if (!m) return 0.5;
    const n = parseInt(m[1], 16); const r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
    return (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
  }
  function fallbackColors(id) { const h = u.hash(id || 'x') % 360; return ['hsl(' + h + ',55%,38%)', 'hsl(' + ((h + 40) % 360) + ',60%,70%)']; }
  const SHIELD = 'M6 5h52v31c0 17-12 27-26 33C18 63 6 53 6 36z';

  function crestSvg(entity, size) {
    const cols = entity.colors || fallbackColors(entity.id);
    const c1 = cols[0], c2 = cols[1] || '#FFFFFF';
    const id = 'cr' + (++uid);
    const kind = u.hash(entity.id || 'x') % 4;
    const label = String(entity.short || entity.name || '?').slice(0, 4).toUpperCase();
    const fs = label.length <= 2 ? 24 : label.length === 3 ? 19 : 15;
    const light1 = lum(c1) > 0.58;
    let body, textFill, pill = '';
    if (kind === 0) { body = '<rect width="64" height="76" fill="' + c1 + '"/>'; textFill = light1 ? '#0B1120' : '#FFFFFF'; }
    else if (kind === 1) { body = '<rect width="64" height="76" fill="' + c1 + '"/><rect width="64" height="17" fill="' + c2 + '"/>'; textFill = light1 ? '#0B1120' : '#FFFFFF'; }
    else if (kind === 2) { body = '<rect width="32" height="76" fill="' + c1 + '"/><rect x="32" width="32" height="76" fill="' + c2 + '"/>'; pill = '<rect x="10" y="29" width="44" height="25" rx="5" fill="rgba(11,17,32,.72)"/>'; textFill = '#FFFFFF'; }
    else { body = '<rect width="64" height="76" fill="' + c1 + '"/>' + [14, 30, 46, 62].map(y => '<rect y="' + y + '" width="64" height="8" fill="' + c2 + '"/>').join(''); pill = '<rect x="10" y="29" width="44" height="25" rx="5" fill="rgba(11,17,32,.72)"/>'; textFill = '#FFFFFF'; }
    const ty = kind === 1 ? 47 : 47;
    return '<svg class="crest" width="' + size + '" height="' + Math.round(size * 76 / 64) + '" viewBox="0 0 64 76" role="img" aria-label="Escudo estilizado de ' + u.esc(entity.name) + '"><defs><clipPath id="' + id + '"><path d="' + SHIELD + '"/></clipPath></defs>' +
      '<g clip-path="url(#' + id + ')">' + body + '</g><path d="' + SHIELD + '" fill="none" stroke="' + (light1 && kind < 2 ? '#0B1120' : c2) + '" stroke-opacity=".55" stroke-width="2.2"/>' + pill +
      '<text x="32" y="' + ty + '" text-anchor="middle" font-family="Barlow Condensed, Impact, sans-serif" font-weight="800" font-size="' + fs + '" letter-spacing=".5" fill="' + textFill + '">' + u.esc(label) + '</text></svg>';
  }

  /** Escudo de clube (objeto de FN.data.clubs) como HTML. */
  function crest(club, size) { return u.raw('<span class="crest-wrap">' + crestSvg(club, size || 40) + '</span>'); }

  /** Distintivo de seleção/clube/entidade desconhecida (somente nome). */
  function badge(ref, size) {
    size = size || 28;
    if (!ref) return u.raw('');
    if (ref.kind === 'team') return flag(ref.country, { h: Math.round(size * 0.7) });
    if (ref.colors) return crest(ref, size);
    const label = String(ref.name || '?').slice(0, 3).toUpperCase();
    return u.raw('<span class="ini-badge" style="--sz:' + size + 'px" aria-hidden="true">' + u.esc(label) + '</span>');
  }

  /* ======================= Avatar neutro ======================= */
  function avatar(size) {
    size = size || 40;
    return u.raw('<span class="avatar" style="--sz:' + size + 'px" role="img" aria-label="Avatar neutro"><svg viewBox="0 0 40 40" width="' + size + '" height="' + size + '" aria-hidden="true"><circle cx="20" cy="20" r="20" fill="currentColor" opacity=".14"/><circle cx="20" cy="15" r="6.5" fill="currentColor" opacity=".45"/><path d="M7 35c1.6-7 6.8-10 13-10s11.4 3 13 10" fill="currentColor" opacity=".45"/></svg></span>');
  }

  /* ======================= Troféu ======================= */
  function trophy(color, size) {
    size = size || 56;
    const c = color || '#FACC15';
    return u.raw('<svg class="trophy-svg" width="' + size + '" height="' + size + '" viewBox="0 0 64 64" aria-hidden="true" focusable="false"><path d="M18 8h28v14a14 14 0 0 1-28 0z" fill="' + c + '"/><path d="M18 12H8v4a10 10 0 0 0 10 10M46 12h10v4a10 10 0 0 1-10 10" fill="none" stroke="' + c + '" stroke-width="3.5" stroke-linecap="round"/><rect x="28" y="36" width="8" height="10" fill="' + c + '"/><path d="M20 52h24l-2-6H22z" fill="' + c + '"/><rect x="18" y="52" width="28" height="5" rx="1.5" fill="' + c + '" opacity=".75"/><path d="M24 12v12" stroke="#fff" stroke-opacity=".45" stroke-width="3" stroke-linecap="round"/></svg>');
  }

  /* ======================= Logotipo FutNotícias ======================= */
  function logo(opts) {
    opts = opts || {};
    const size = opts.size || 34;
    const mark = '<svg class="logo-mark" width="' + size + '" height="' + size + '" viewBox="0 0 48 48" aria-hidden="true" focusable="false">' +
      '<polygon points="24,2 43,13 43,35 24,46 5,35 5,13" fill="var(--logo-bg, #0B1120)" stroke="var(--green-hi)" stroke-width="2.5" stroke-linejoin="round"/>' +
      '<polygon points="24,13 31,18.2 28.4,26.4 19.6,26.4 17,18.2" fill="none" stroke="var(--green)" stroke-width="2" stroke-linejoin="round"/>' +
      '<path d="M7 33h9l3-6 5 11 4-8 3 3h10" fill="none" stroke="var(--green-hi)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    if (opts.markOnly) return u.raw(mark);
    return u.raw('<span class="logo">' + mark + '<span class="logo-word"><span class="logo-fut">FUT</span><span class="logo-not">NOTÍCIAS</span></span></span>');
  }

  /* ======================= Ilustrações de notícias (data URI) ======================= */
  const newsCache = {};
  function pseudo(seed) { let a = seed * 9301 + 49297; return () => { a = (a * 9301 + 49297) % 233280; return a / 233280; }; }
  function newsArt(art, w, h) {
    art = art || {}; w = w || 800; h = h || 450;
    const key = [art.motif, art.c1, art.c2, art.seed, w, h].join('|');
    if (newsCache[key]) return newsCache[key];
    const r = pseudo(art.seed || 1);
    const c1 = art.c1 || '#22C55E', c2 = art.c2 || '#0B1120';
    let m = '';
    const motif = art.motif || 'ball';
    if (motif === 'ball') {
      const cx = 560 + r() * 80, cy = 230 + r() * 50, rad = 150;
      m = '<g transform="translate(' + cx + ' ' + cy + ')"><circle r="' + rad + '" fill="rgba(255,255,255,.10)" stroke="rgba(255,255,255,.55)" stroke-width="4"/><polygon points="0,-48 46,-15 28,40 -28,40 -46,-15" fill="rgba(255,255,255,.35)"/><path d="M0 -48V-148M46 -15 138 -45M28 40 82 118M-28 40-82 118M-46 -15-138 -45" stroke="rgba(255,255,255,.5)" stroke-width="4"/></g>';
    } else if (motif === 'trophy') {
      const cx = 590;
      m = '<g transform="translate(' + cx + ' 70)" fill="rgba(255,255,255,.88)"><path d="M-70 0h140v110a70 70 0 0 1-140 0z"/><path d="M-70 24h-50v26a52 52 0 0 0 52 52M70 24h50v26a52 52 0 0 1-52 52" fill="none" stroke="rgba(255,255,255,.88)" stroke-width="16" stroke-linecap="round"/><rect x="-18" y="170" width="36" height="70"/><path d="M-70 300h140l-14-60h-112z"/><rect x="-80" y="300" width="160" height="28" rx="6" opacity=".7"/></g>';
    } else if (motif === 'stadium') {
      m = '<g fill="none" stroke="rgba(255,255,255,.5)" stroke-width="5">' + [0, 1, 2, 3].map(i => '<ellipse cx="560" cy="360" rx="' + (190 + i * 55) + '" ry="' + (70 + i * 28) + '"/>').join('') + '</g>' +
        [0, 1, 2].map(i => '<g transform="translate(' + (470 + i * 120) + ' 70)"><rect x="-3" y="0" width="6" height="120" fill="rgba(255,255,255,.55)"/><circle cx="0" cy="0" r="26" fill="rgba(255,255,255,.35)"/></g>').join('');
    } else if (motif === 'net') {
      m = '<g stroke="rgba(255,255,255,.4)" stroke-width="3">' + Array.from({ length: 14 }, (_, i) => '<path d="M' + (380 + i * 32) + ' 0L' + (320 + i * 40) + ' 450"/>').join('') + Array.from({ length: 9 }, (_, i) => '<path d="M300 ' + (i * 54) + 'Q580 ' + (i * 54 + 30) + ' 800 ' + (i * 54) + '"/>').join('') + '</g><circle cx="610" cy="320" r="46" fill="rgba(255,255,255,.7)"/>';
    } else if (motif === 'chart') {
      m = '<g fill="rgba(255,255,255,.55)">' + Array.from({ length: 7 }, (_, i) => { const hh = 70 + r() * 220; return '<rect x="' + (430 + i * 50) + '" y="' + (400 - hh) + '" width="34" height="' + hh + '" rx="3"/>'; }).join('') + '</g><path d="M420 330 520 260 600 290 700 150 780 110" fill="none" stroke="rgba(255,255,255,.9)" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>';
    } else if (motif === 'globe') {
      m = '<g transform="translate(580 225)" fill="none" stroke="rgba(255,255,255,.6)" stroke-width="4"><circle r="160"/><ellipse rx="70" ry="160"/><ellipse rx="130" ry="160"/><path d="M-160 0h320M-140 -80h280M-140 80h280"/></g>';
    }
    const pitch = '<g fill="none" stroke="rgba(255,255,255,.14)" stroke-width="3"><rect x="30" y="30" width="740" height="390"/><path d="M400 30V420"/><circle cx="400" cy="225" r="60"/><rect x="30" y="125" width="110" height="200"/><rect x="660" y="125" width="110" height="200"/></g>';
    const svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450" width="' + w + '" height="' + h + '" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="' + c1 + '"/><stop offset="1" stop-color="' + c2 + '"/></linearGradient><linearGradient id="v" x1="0" y1="0" x2="0" y2="1"><stop offset=".4" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".55"/></linearGradient></defs><rect width="800" height="450" fill="url(#g)"/>' + pitch + m + '<rect width="800" height="450" fill="url(#v)"/></svg>';
    const uri = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
    newsCache[key] = uri;
    return uri;
  }

  return { icon, flag, crest, badge, avatar, trophy, logo, newsArt, crestSvg };
})();
