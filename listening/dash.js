// A small stand-in for the dashboard runtime: loads static JSON, works out the
// derived figures and runs each drawing when its section is on screen.
(function () {
  var FILES = {
    listening: 'data/listening.json', lessons: 'data/lessons.json', tree: 'data/tree.json',
    notes: 'data/notes.json', world: 'data/world.json', collection: 'data/collection.json', vinyl: 'data/vinyl.json'
  };
  var raw = { collection_settings: [] }, status = { collection_settings: 'ok' };
  var calcs = {}, cache = {}, draws = {}, onData = [];
  Object.keys(FILES).forEach(function (k) { status[k] = 'loading'; });

  function rowsOf(x) { return x && Array.isArray(x.rows) ? x.rows : x; }

  function data(id) {
    if (calcs[id]) {
      if (id in cache) return { status: 'ok', data: cache[id] };
      var c = calcs[id], args = [];
      for (var i = 0; i < c.inputs.length; i++) {
        var d = data(c.inputs[i]);
        if (d.status !== 'ok') return { status: d.status, data: null };
        args.push(d.data);
      }
      try { cache[id] = c.fn.apply(null, args); } catch (e) { console.error(id, e); return { status: 'error', data: null }; }
      return { status: 'ok', data: cache[id] };
    }
    var st = status[id] || 'missing';
    return { status: st, data: st === 'ok' ? raw[id] : [] };
  }

  function hiddenUp(el) { return !!(el.closest && el.closest('[hidden]')); }
  function run(name) {
    var fn = draws[name]; if (!fn) return;
    document.querySelectorAll('[data-draw="' + name + '"]').forEach(function (el) {
      if (hiddenUp(el)) return;
      try { fn(el); } catch (e) { console.error('draw ' + name, e); }
    });
  }
  function runAll(root) {
    Object.keys(draws).forEach(function (name) {
      if (!root) { run(name); return; }
      if (root.querySelector('[data-draw="' + name + '"]')) run(name);
    });
  }

  window.dash = {
    data: data,
    calc: function (id, spec) { calcs[id] = spec; },
    loader: function () {},
    draw: function (name, fn) {
      if (typeof fn === 'function') { draws[name] = fn; if (ready) run(name); }
      else run(name);
    },
    onData: function (fn) { onData.push(fn); if (ready) fn(); },
    setLink: function (id) { try { history.replaceState(null, '', '#' + id); } catch (e) {} },
    params: function () { return {}; }, setParams: function () {}, resetParams: function () {},
    refresh: function () {}
  };
  window.claude = { use: function () { return Promise.resolve(null); } };

  var ready = false;
  Promise.all(Object.keys(FILES).map(function (k) {
    return fetch(FILES[k]).then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
      .then(function (j) { raw[k] = rowsOf(j); status[k] = 'ok'; })
      .catch(function () { status[k] = 'error'; });
  })).then(function () {
    ready = true;
    onData.forEach(function (fn) { try { fn(); } catch (e) { console.error(e); } });
    runAll();
    // Draw a section when it is shown
    new MutationObserver(function (list) {
      list.forEach(function (m) { if (m.attributeName === 'hidden' && !m.target.hidden) runAll(m.target); });
    }).observe(document.body, { attributes: true, subtree: true, attributeFilter: ['hidden'] });
    var w = window.innerWidth, t = null;
    window.addEventListener('resize', function () {
      if (window.innerWidth === w) return; w = window.innerWidth;
      clearTimeout(t); t = setTimeout(function () { runAll(); }, 200);
    });
  });
})();
