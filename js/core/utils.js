/*
 * Utilitários gerais: normalização de texto, escape de HTML, template seguro, datas, números, debounce, agrupamento.
 * Namespace: FN.u
 */
window.FN = window.FN || {};

FN.u = (function () {
  const NA = '—';

  /** Texto sem acentos, minúsculo e com espaços normalizados (para buscas). */
  function norm(s) {
    return String(s == null ? '' : s).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/\s+/g, ' ').trim();
  }

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }

  /* ---- Template tag que escapa interpolações por padrão; use raw() para HTML já seguro. ---- */
  function Raw(s) { this.s = s; }
  Raw.prototype.toString = function () { return this.s; };
  const raw = s => new Raw(String(s == null ? '' : s));
  function renderVal(v) {
    if (v == null || v === false) return '';
    if (v === true) return 'true';
    if (v instanceof Raw) return v.s;
    if (Array.isArray(v)) return v.map(renderVal).join('');
    return esc(v);
  }
  function html(strings) {
    let out = strings[0];
    for (let i = 1; i < strings.length; i++) out += renderVal(arguments[i]) + strings[i];
    return new Raw(out);
  }

  /** Valor para exibição: nunca mostra null/undefined/NaN. */
  function show(v, fallback) {
    if (v == null || (typeof v === 'number' && !isFinite(v)) || v === '') return fallback == null ? NA : fallback;
    return v;
  }

  const nfInt = new Intl.NumberFormat('pt-BR');
  function fmtInt(n) { return (n == null || !isFinite(n)) ? NA : nfInt.format(n); }
  function fmtNum(n, d) {
    if (n == null || !isFinite(n)) return NA;
    return new Intl.NumberFormat('pt-BR', { minimumFractionDigits: d == null ? 1 : d, maximumFractionDigits: d == null ? 1 : d }).format(n);
  }
  function fmtSigned(n) { return (n == null || !isFinite(n)) ? NA : (n > 0 ? '+' + n : String(n)); }
  function pct(n, total) { return total ? (n / total) * 100 : null; }

  function parseISO(iso) { return new Date(iso + 'T12:00:00'); }
  function fmtDate(iso, style) {
    if (!iso) return NA;
    const d = parseISO(iso);
    if (isNaN(d)) return NA;
    const opts = {
      short: { day: '2-digit', month: 'short', year: 'numeric' },
      long: { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' },
      dm: { day: '2-digit', month: '2-digit' },
      day: { weekday: 'short', day: '2-digit', month: 'short' },
      month: { month: 'long', year: 'numeric' }
    }[style || 'short'];
    return new Intl.DateTimeFormat('pt-BR', opts).format(d).replace(/\.$/, '');
  }
  function todayISO() {
    const d = new Date();
    const p = n => String(n).padStart(2, '0');
    return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate());
  }
  function addDays(iso, n) {
    const d = parseISO(iso); d.setDate(d.getDate() + n);
    const p = x => String(x).padStart(2, '0');
    return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate());
  }

  function debounce(fn, ms) {
    let t;
    const wrapped = function () { const a = arguments, c = this; clearTimeout(t); t = setTimeout(() => fn.apply(c, a), ms); };
    wrapped.cancel = () => clearTimeout(t);
    return wrapped;
  }

  function groupBy(arr, keyFn) {
    const m = {};
    arr.forEach(x => { const k = keyFn(x); (m[k] = m[k] || []).push(x); });
    return m;
  }
  function uniq(arr) { return Array.from(new Set(arr)); }
  function clamp(n, a, b) { return Math.min(b, Math.max(a, n)); }
  function sum(arr, fn) { return arr.reduce((s, x) => s + (fn ? fn(x) : x), 0); }
  function slugify(s) { return norm(s).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); }

  /** Ordena com comparador por chaves; valores null/undefined sempre ao final. */
  function sortBy(arr, keyFn, dir) {
    const m = dir === 'asc' ? 1 : -1;
    return arr.slice().sort((a, b) => {
      const x = keyFn(a), y = keyFn(b);
      const xn = x == null || (typeof x === 'number' && !isFinite(x)), yn = y == null || (typeof y === 'number' && !isFinite(y));
      if (xn && yn) return 0; if (xn) return 1; if (yn) return -1;
      if (typeof x === 'string' && typeof y === 'string') return m * x.localeCompare(y, 'pt-BR');
      return m * (x - y);
    });
  }

  function hash(s) { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }

  /** Lê/escreve parâmetros na parte "?a=b" do hash atual sem disparar uma navegação. */
  function parseQuery(str) {
    const o = {}; if (!str) return o;
    str.split('&').forEach(p => { if (!p) return; const i = p.indexOf('='); const k = decodeURIComponent(i < 0 ? p : p.slice(0, i)); o[k] = i < 0 ? '' : decodeURIComponent(p.slice(i + 1).replace(/\+/g, ' ')); });
    return o;
  }
  function buildQuery(o) {
    return Object.keys(o).filter(k => o[k] != null && o[k] !== '').map(k => encodeURIComponent(k) + '=' + encodeURIComponent(o[k])).join('&');
  }

  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.from((root || document).querySelectorAll(sel)); }

  function plural(n, one, many) { return n === 1 ? one : many; }

  return { NA, norm, esc, raw, html, Raw, show, fmtInt, fmtNum, fmtSigned, pct, fmtDate, todayISO, addDays, parseISO, debounce, groupBy, uniq, clamp, sum, slugify, sortBy, hash, parseQuery, buildQuery, $, $$, plural };
})();
