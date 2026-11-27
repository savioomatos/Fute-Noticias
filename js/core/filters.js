/*
 * Filtros, ordenação e paginação genéricos. Namespace: FN.filters
 * Os filtros são funções puras: dados + estado → resultados (a tela só renderiza o resultado).
 */
window.FN = window.FN || {};

FN.filters = (function () {
  const u = FN.u;

  /** true se todas as palavras da busca aparecem (sem acento, sem caixa) em algum dos campos. */
  function matchText(fields, query) {
    const q = u.norm(query);
    if (!q) return true;
    const hay = u.norm(fields.filter(Boolean).join(' '));
    return q.split(' ').every(t => hay.indexOf(t) >= 0);
  }

  /** Aplica uma lista de predicados (ignora os nulos). */
  function apply(items, preds) {
    const ps = preds.filter(Boolean);
    return ps.length ? items.filter(x => ps.every(p => p(x))) : items.slice();
  }

  /** Paginação por "carregar mais": retorna { items, total, shown, hasMore }. */
  function slice(items, page, size) {
    const shown = Math.min(items.length, page * size);
    return { items: items.slice(0, shown), total: items.length, shown, hasMore: shown < items.length };
  }

  /** Persistência de filtros por página (apenas valores simples). */
  function save(pageKey, state) { FN.storage.set('filters:' + pageKey, state); }
  function load(pageKey, defaults) {
    const s = FN.storage.get('filters:' + pageKey, null);
    return Object.assign({}, defaults, s && typeof s === 'object' ? s : {});
  }

  /** Lê o valor de um campo de formulário de forma segura. */
  function val(root, name) {
    const el = root.querySelector('[name="' + name + '"]');
    if (!el) return '';
    if (el.type === 'checkbox') return el.checked;
    return el.value;
  }

  return { matchText, apply, slice, save, load, val };
})();
