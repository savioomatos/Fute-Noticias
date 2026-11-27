/*
 * Persistência em LocalStorage (somente preferências; nenhum dado sensível).
 * Chaves (prefixo "fn:"): theme, favs, prefs, lastComp, filters:<página>, quiz:best
 * Se o LocalStorage estiver indisponível (modo privado/bloqueado), usa memória durante a sessão.
 */
window.FN = window.FN || {};

FN.storage = (function () {
  const PREFIX = 'fn:';
  const memory = {};
  let ok = true;
  try { const k = PREFIX + '_t'; localStorage.setItem(k, '1'); localStorage.removeItem(k); } catch (e) { ok = false; }

  function get(key, def) {
    try {
      const v = ok ? localStorage.getItem(PREFIX + key) : memory[key];
      if (v == null) return def;
      return JSON.parse(v);
    } catch (e) { return def; }
  }
  function set(key, val) {
    try {
      const s = JSON.stringify(val);
      if (ok) localStorage.setItem(PREFIX + key, s); else memory[key] = s;
      return true;
    } catch (e) { return false; }
  }
  function remove(key) { try { if (ok) localStorage.removeItem(PREFIX + key); else delete memory[key]; } catch (e) { /* noop */ } }

  /* ---------------- Favoritos ---------------- */
  const FAV_TYPES = ['clubs', 'teams', 'comps', 'news'];
  function readFavs() {
    const f = get('favs', {}) || {};
    FAV_TYPES.forEach(t => { if (!Array.isArray(f[t])) f[t] = []; });
    return f;
  }
  const favs = {
    has(type, id) { return readFavs()[type].indexOf(id) >= 0; },
    list(type) { return readFavs()[type].slice(); },
    count() { const f = readFavs(); return FAV_TYPES.reduce((n, t) => n + f[t].length, 0); },
    toggle(type, id) {
      const f = readFavs(); const i = f[type].indexOf(id); let added;
      if (i >= 0) { f[type].splice(i, 1); added = false; } else { f[type].push(id); added = true; }
      set('favs', f);
      document.dispatchEvent(new CustomEvent('fn:favs', { detail: { type, id, added } }));
      return added;
    }
  };

  return { get, set, remove, favs, available: ok };
})();
