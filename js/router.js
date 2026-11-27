/*
 * Roteador por hash (SPA simples). Namespace: FN.router
 *
 *   FN.router.add('/clube/:id', ctx => { ctx.title('Real Madrid'); ctx.root.innerHTML = '...'; }, 'clubes');
 *
 * ctx: { params, query, path, root, title(t), onCleanup(fn), setQuery(obj), go(url) }
 * - Suporta voltar/avançar do navegador, acesso direto por URL, rota inexistente, título da página e rolagem.
 * - Mudanças de filtros usam ctx.setQuery (replaceState): atualizam a URL compartilhável sem recarregar a página.
 */
window.FN = window.FN || {};

FN.router = (function () {
  const routes = [];
  let notFound = null, cleanups = [], currentPath = null, rootEl = null, lastNav = null;

  function add(pattern, handler, navKey) {
    const keys = [];
    const re = new RegExp('^' + pattern.replace(/:([a-zA-Z]+)/g, (m, k) => { keys.push(k); return '([^/]+)'; }) + '/?$');
    routes.push({ pattern, re, keys, handler, navKey: navKey || null });
  }
  function setNotFound(handler) { notFound = handler; }

  function parseHash() {
    let h = location.hash || '';
    if (h.charAt(0) === '#') h = h.slice(1);
    const qi = h.indexOf('?');
    const path = (qi >= 0 ? h.slice(0, qi) : h) || '/';
    const query = FN.u.parseQuery(qi >= 0 ? h.slice(qi + 1) : '');
    return { path: path.charAt(0) === '/' ? path : '/' + path, query };
  }

  function go(url) {
    const target = url.charAt(0) === '#' ? url : '#' + url;
    if (location.hash === target) resolve(); else location.hash = target;
  }

  function runCleanups() { const c = cleanups; cleanups = []; c.forEach(fn => { try { fn(); } catch (e) { console.error(e); } }); }

  function resolve() {
    const { path, query } = parseHash();
    if (path === '/') { history.replaceState(null, '', '#/inicio'); return resolve(); }
    const samePath = path === currentPath;
    runCleanups();
    currentPath = path;
    let matched = null, params = {};
    for (const r of routes) {
      const m = r.re.exec(path);
      if (m) { matched = r; r.keys.forEach((k, i) => { params[k] = decodeURIComponent(m[i + 1]); }); break; }
    }
    const ctx = {
      params, query, path, root: rootEl,
      title(t) { document.title = (t ? t + ' — ' : '') + 'FutNotícias'; announce(t || 'FutNotícias'); },
      onCleanup(fn) { cleanups.push(fn); },
      setQuery(obj) {
        const merged = Object.assign({}, ctx.query, obj);
        Object.keys(merged).forEach(k => { if (merged[k] == null || merged[k] === '') delete merged[k]; });
        ctx.query = merged;
        const qs = FN.u.buildQuery(merged);
        history.replaceState(null, '', '#' + path + (qs ? '?' + qs : ''));
      },
      go
    };
    rootEl.classList.remove('is-entering');
    rootEl.innerHTML = '';
    try {
      if (matched) { matched.handler(ctx); lastNav = matched.navKey; }
      else { lastNav = null; (notFound || (() => {}))(ctx); }
    } catch (err) {
      console.error('[FN] erro ao renderizar rota', path, err);
      rootEl.innerHTML = '<div class="container page"><div class="empty"><h3>Não foi possível carregar esta página</h3><p>Ocorreu um erro inesperado ao montar o conteúdo. Você pode voltar ao início e tentar novamente.</p><div class="row-wrap"><a class="btn btn-primary" href="#/inicio">Voltar ao início</a></div></div></div>';
      document.title = 'Erro — FutNotícias';
    }
    void rootEl.offsetWidth;
    rootEl.classList.add('is-entering');
    document.dispatchEvent(new CustomEvent('fn:route', { detail: { path, navKey: lastNav, query } }));
    if (!samePath) { window.scrollTo(0, 0); try { rootEl.focus({ preventScroll: true }); } catch (e) { /* noop */ } }
    if (matched && ctx.query && query.selecao == null) { /* sem efeito adicional */ }
  }

  function announce(text) {
    const el = document.getElementById('route-announcer');
    if (el) el.textContent = 'Página: ' + text;
  }

  function start(root) {
    rootEl = root;
    window.addEventListener('hashchange', resolve);
    resolve();
  }

  return { add, setNotFound, start, go, parseHash, current: () => currentPath };
})();
