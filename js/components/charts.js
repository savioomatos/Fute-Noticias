/*
 * Gráficos construídos com HTML/CSS e SVG (sem bibliotecas). Cada função retorna HTML seguro.
 * Acessibilidade: valores sempre visíveis ou em tooltips (data-tt) e descrições em texto (aria-label / sr-only).
 * Namespace: FN.charts
 */
window.FN = window.FN || {};

FN.charts = (function () {
  const u = FN.u, html = u.html, raw = u.raw;
  const PALETTE = ['#22C55E', '#38BDF8', '#FACC15', '#F472B6', '#A78BFA', '#FB923C', '#2DD4BF', '#F87171', '#94A3B8', '#84CC16'];

  /**
   * Barras horizontais. items: [{ label, labelHtml?, value, display?, color?, href? }]
   * opts: max (padrão: maior valor), unit
   */
  function hbar(items, opts) {
    opts = opts || {};
    if (!items.length) return raw('');
    const max = opts.max || Math.max.apply(null, items.map(i => i.value || 0)) || 1;
    return html`<div class="hbar reveal-bars" role="list">${items.map((it, i) => {
      const w = Math.max(0, Math.min(100, ((it.value || 0) / max) * 100));
      return html`<div class="hbar-row" role="listitem">
        <span class="hb-label">${it.labelHtml ? it.labelHtml : html`<span>${it.label}</span>`}</span>
        <span class="hb-track" aria-hidden="true"><span class="hb-fill" style="--w:${w.toFixed(1)}%;--bc:${it.color || (opts.color || 'var(--green)')};transition-delay:${Math.min(i, 12) * 45}ms" data-tt="${(it.label || '') + ': ' + (it.display != null ? it.display : u.fmtInt(it.value)) + (opts.unit ? ' ' + opts.unit : '')}"></span></span>
        <span class="hb-val num">${it.display != null ? it.display : u.fmtInt(it.value)}</span>
      </div>`;
    })}</div>`;
  }

  /** Barras verticais. items: [{ label, value, tt? }] */
  function vbar(items, opts) {
    opts = opts || {};
    if (!items.length) return raw('');
    const max = opts.max || Math.max.apply(null, items.map(i => i.value || 0)) || 1;
    return html`<div class="vchart reveal-bars" role="list">${items.map((it, i) => {
      const h = Math.max(it.value ? 3 : 0, ((it.value || 0) / max) * 100);
      return html`<div class="vb" role="listitem"><div class="vb-col"><div class="vb-fill" style="--h:${h.toFixed(1)}%;transition-delay:${Math.min(i, 20) * 35}ms" data-tt="${it.tt || (it.label + ': ' + u.fmtInt(it.value))}" tabindex="0"><span>${it.value ? u.fmtInt(it.value) : ''}</span></div></div><span class="vb-label">${it.label}</span></div>`;
    })}</div>`;
  }

  /**
   * Linhas (SVG). series: [{ name, color, points:[{x,y}] }]. opts: w,h, xTicks (n)
   */
  function line(series, opts) {
    opts = opts || {};
    const W = opts.w || 720, H = opts.h || 300, m = { l: 40, r: 16, t: 14, b: 32 };
    const all = series.reduce((a, s) => a.concat(s.points), []);
    if (!all.length) return raw('');
    const xs = all.map(p => p.x), ys = all.map(p => p.y);
    const x0 = Math.min.apply(null, xs), x1 = Math.max.apply(null, xs), y1 = Math.max(1, Math.max.apply(null, ys));
    const sx = x => m.l + ((x - x0) / ((x1 - x0) || 1)) * (W - m.l - m.r), sy = y => H - m.b - (y / y1) * (H - m.t - m.b);
    const yTicks = []; const step = y1 <= 6 ? 1 : y1 <= 12 ? 2 : y1 <= 30 ? 5 : 10; for (let y = 0; y <= y1; y += step) yTicks.push(y);
    const nx = opts.xTicks || 6; const xTicks = []; for (let i = 0; i <= nx; i++) xTicks.push(Math.round(x0 + (i * (x1 - x0)) / nx));
    const grid = yTicks.map(y => '<line class="grid-line" x1="' + m.l + '" x2="' + (W - m.r) + '" y1="' + sy(y) + '" y2="' + sy(y) + '"/><text x="' + (m.l - 6) + '" y="' + (sy(y) + 4) + '" text-anchor="end">' + y + '</text>').join('') +
      xTicks.map(x => '<text x="' + sx(x) + '" y="' + (H - 10) + '" text-anchor="middle">' + x + '</text>').join('');
    const paths = series.map((s, si) => {
      const c = s.color || PALETTE[si % PALETTE.length];
      // série em degraus: mantém o valor até a próxima conquista (mais fiel a contagens acumuladas)
      let d = ''; s.points.forEach((p, i) => { d += (i === 0 ? 'M' : 'H' + sx(p.x).toFixed(1) + ' V') + (i === 0 ? sx(p.x).toFixed(1) + ' ' : '') + sy(p.y).toFixed(1) + ' '; });
      const last = s.points[s.points.length - 1];
      const dots = s.points.filter((p, i) => i === 0 || p.y !== s.points[i - 1].y).map(p => '<circle class="pt" r="4" cx="' + sx(p.x).toFixed(1) + '" cy="' + sy(p.y).toFixed(1) + '" fill="' + c + '" stroke="var(--card)" stroke-width="2" tabindex="0" data-tt="' + u.esc(s.name + ' — ' + p.x + ': ' + p.y + (p.y === 1 ? ' título' : ' títulos')) + '"/>').join('');
      return '<path d="' + d + 'H' + sx(last.x).toFixed(1) + '" fill="none" stroke="' + c + '" stroke-width="2.5" stroke-linejoin="round"/>' + dots;
    }).join('');
    const desc = series.map(s => s.name + ': ' + s.points[s.points.length - 1].y + ' títulos até ' + x1).join('; ');
    return raw('<svg class="svg-chart" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Gráfico de linhas. ' + u.esc(desc) + '" preserveAspectRatio="xMidYMid meet" style="width:100%;height:auto">' + grid + paths + '</svg>' +
      '<div class="legend">' + series.map((s, si) => '<span><i style="background:' + (s.color || PALETTE[si % PALETTE.length]) + '"></i>' + u.esc(s.name) + '</span>').join('') + '</div>');
  }

  /** Gráfico circular (rosca). items: [{label, value, color?}] */
  function donut(items, opts) {
    opts = opts || {};
    const total = items.reduce((s, i) => s + i.value, 0);
    if (!total) return raw('');
    const R = 70, C = 2 * Math.PI * R; let off = 0;
    const segs = items.map((it, i) => {
      const len = (it.value / total) * C;
      const s = '<circle class="donut-seg" cx="100" cy="100" r="' + R + '" fill="none" stroke="' + (it.color || PALETTE[i % PALETTE.length]) + '" stroke-width="22" stroke-dasharray="' + len.toFixed(2) + ' ' + (C - len).toFixed(2) + '" stroke-dashoffset="' + (-off).toFixed(2) + '" transform="rotate(-90 100 100)" tabindex="0" data-tt="' + u.esc(it.label + ': ' + it.value + ' (' + Math.round((it.value / total) * 100) + '%)') + '"/>';
      off += len; return s;
    }).join('');
    return html`<div class="donut-wrap"><svg class="svg-chart" width="200" height="200" viewBox="0 0 200 200" role="img" aria-label="${(opts.title || 'Distribuição') + ': ' + items.map(i => i.label + ' ' + i.value).join(', ')}">${raw(segs)}<text class="donut-center" x="100" y="106" text-anchor="middle">${total}</text><text x="100" y="124" text-anchor="middle" style="font-size:10px">${opts.centerLabel || 'total'}</text></svg>
      <ul class="legend" style="flex-direction:column;margin:0">${items.map((it, i) => html`<li style="list-style:none"><span><i style="background:${it.color || PALETTE[i % PALETTE.length]}"></i>${it.label} — <strong class="num">${it.value}</strong> (${Math.round((it.value / total) * 100)}%)</span></li>`)}</ul></div>`;
  }

  function progress(pct, color, label) {
    return html`<div class="progress reveal-bars" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${Math.round(pct)}" aria-label="${label || 'Progresso'}"><i style="--w:${u.clamp(pct, 0, 100).toFixed(1)}%;--bc:${color || 'var(--green)'}"></i></div>`;
  }

  /**
   * Linha comparativa entre dois lados.
   * a, b: número ou null (indisponível); fmt: formatador; higherIsBetter (padrão true)
   */
  function compareRow(label, a, b, o) {
    o = o || {}; const fmt = o.fmt || (v => u.fmtInt(v)); const hi = o.higherIsBetter !== false;
    const na = v => v == null || !isFinite(v);
    const max = Math.max(na(a) ? 0 : a, na(b) ? 0 : b) || 1;
    const lead = (o.noLead || na(a) || na(b) || a === b) ? 0 : ((hi ? a > b : a < b) ? 1 : 2);
    const side = (v, cls, color, isLead) => html`<div class="cmp-side ${cls}"><span class="cmp-val ${isLead ? 'is-lead' : ''} ${na(v) ? 'is-na' : ''} num">${na(v) ? 'Não disponível' : fmt(v)}</span>${o.noLead ? '' : html`<span class="cmp-track" aria-hidden="true"><span class="cmp-fill ${lead && !isLead ? 'dim' : ''}" style="--w:${na(v) ? 0 : ((v / max) * 100).toFixed(1)}%;--bc:${color}"></span></span>`}</div>`;
    return html`<div class="cmp-row reveal-bars">${side(a, '', o.colorA || 'var(--green)', lead === 1)}<span class="cmp-label">${label}</span>${side(b, 'right', o.colorB || 'var(--blue)', lead === 2)}</div>`;
  }

  /** Barra comparativa de estatística de partida: [casa, fora] */
  function matchStat(label, a, b, suffix) {
    const na = v => v == null;
    const tot = (a || 0) + (b || 0) || 1;
    return html`<div class="mstat reveal-bars"><span class="ms-label">${label}</span><span class="ms-val num">${na(a) ? '—' : a + (suffix || '')}</span><span class="ms-bars" aria-hidden="true"><div><i style="--w:${((a || 0) / tot * 100).toFixed(0)}%"></i></div><div><i style="--w:${((b || 0) / tot * 100).toFixed(0)}%"></i></div></span><span class="ms-val num">${na(b) ? '—' : b + (suffix || '')}</span></div>`;
  }

  /* ---- Tooltip global para elementos com data-tt ---- */
  let tipEl = null;
  function tip() {
    if (!tipEl) { tipEl = document.createElement('div'); tipEl.className = 'chart-tooltip'; tipEl.setAttribute('role', 'tooltip'); document.body.appendChild(tipEl); }
    return tipEl;
  }
  function showTip(target, ev) {
    const t = tip(); t.textContent = target.getAttribute('data-tt'); t.classList.add('is-on');
    const r = target.getBoundingClientRect();
    const x = ev && ev.clientX ? ev.clientX : r.left + r.width / 2, y = ev && ev.clientY ? ev.clientY : r.top;
    const w = t.offsetWidth, h = t.offsetHeight;
    t.style.left = u.clamp(x - w / 2, 8, window.innerWidth - w - 8) + 'px';
    t.style.top = (y - h - 12 < 8 ? y + 18 : y - h - 12) + 'px';
  }
  function hideTip() { if (tipEl) tipEl.classList.remove('is-on'); }
  function bindTooltips() {
    document.addEventListener('mouseover', ev => { const t = ev.target.closest && ev.target.closest('[data-tt]'); if (t) showTip(t, ev); });
    document.addEventListener('mousemove', ev => { const t = ev.target.closest && ev.target.closest('[data-tt]'); if (t && tipEl && tipEl.classList.contains('is-on')) showTip(t, ev); });
    document.addEventListener('mouseout', ev => { const t = ev.target.closest && ev.target.closest('[data-tt]'); if (t) hideTip(); });
    document.addEventListener('focusin', ev => { const t = ev.target.closest && ev.target.closest('[data-tt]'); if (t) showTip(t); });
    document.addEventListener('focusout', hideTip);
    document.addEventListener('fn:route', hideTip);
  }

  return { PALETTE, hbar, vbar, line, donut, progress, compareRow, matchStat, bindTooltips };
})();
