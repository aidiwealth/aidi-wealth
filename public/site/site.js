// Shared behaviour for the Aidi marketing pages (copied from business.joinaidi.com, without its AI messenger): mobile menu, product screens, live graphics, copy buttons, year.
(function () {
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var still = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  function ready(fn) { document.readyState !== 'loading' ? fn() : document.addEventListener('DOMContentLoaded', fn); }

  ready(function () {
    $$('.yr').forEach(function (e) { e.textContent = new Date().getFullYear(); });

    // Mobile menu
    var mb = $('.f-mb'), mm = $('#f-mm');
    if (mb && mm) mb.addEventListener('click', function () {
      var open = mm.hasAttribute('hidden');
      open ? mm.removeAttribute('hidden') : mm.setAttribute('hidden', '');
      mb.setAttribute('aria-expanded', open ? 'true' : 'false');
    });

    // Product menu: hover on desktop, tap to open on touch screens
    $$('.f-dd').forEach(function (d) {
      var b = $('.f-ddb', d);
      var set = function (o) { d.classList.toggle('open', o); b.setAttribute('aria-expanded', o ? 'true' : 'false'); };
      b.addEventListener('click', function (e) { e.stopPropagation(); set(!d.classList.contains('open')); });
      document.addEventListener('click', function (e) { if (!d.contains(e.target)) set(false); });
      document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { set(false); b.blur(); } });
    });

    // Header shadow on scroll
    var hd = $('.f-hd');
    if (hd) { var on = function () { hd.classList.toggle('sc', scrollY > 8); }; on(); addEventListener('scroll', on, { passive: true }); }

    // Hero AI demo (sample company)
    var ai = $('[data-ai]');
    if (ai) {
      var ASK = [
        { ask: 'How long is our runway?', src: 'QuickBooks · last 6 months', answer: 'At your average burn, cash lasts about 21 months.', kpis: [['Cash', '$1.4M'], ['Burn / mo', '$66k'], ['Runway', '21 months']] },
        { ask: 'Draft the September update.', src: 'Books · last update', answer: 'Drafted: strong quarter, two key hires, raising next. Ready for your edit.', kpis: [['Q3 revenue', '$84,210'], ['New hires', '2'], ['Recipients', '42']] },
        { ask: 'Where is the seed round?', src: 'Pipeline · SAFEs', answer: '$1.9M committed of $2.5M. Three investors opened the data room this week.', kpis: [['Committed', '$1.9M'], ['Target', '$2.5M'], ['Progress', '76%']] },
        { ask: 'What do we owe this quarter?', src: 'Compliance calendar', answer: 'Delaware franchise tax and the Q4 investor report are next. Reminders are set.', kpis: [['Due soon', '2'], ['Overdue', 'None'], ['Filed', '5']] },
        { ask: 'Pay the team this month.', src: 'Aidi Money · USDC and ACH', answer: '12 payments ready: USDC to the team abroad, ACH for payroll. One more approval to go.', kpis: [['Balance', '$482k'], ['Payments', '12'], ['Approvals', '1 of 2']] }
      ];
      var cur = 0, timer, btns = $$('.tabs button', ai), box = $('[data-cur]', ai);
      var show = function (i) {
        var p = ASK[cur]; cur = i; var a = ASK[i];
        $('[data-pq]', ai).textContent = p.ask; $('[data-pa]', ai).textContent = p.answer;
        $('[data-q]', ai).textContent = a.ask; $('[data-src]', ai).textContent = a.src; $('[data-a]', ai).textContent = a.answer;
        $('[data-kp]', ai).innerHTML = a.kpis.map(function (k) { return '<span>' + k[0] + ' <b>' + k[1] + '</b></span>'; }).join('');
        btns.forEach(function (b, j) { b.classList.toggle('on', j === i); });
        if (box) { box.classList.remove('f-fade'); void box.offsetWidth; box.classList.add('f-fade'); }
      };
      var loop = function () { clearInterval(timer); if (!still) timer = setInterval(function () { show((cur + 1) % ASK.length); }, 4200); };
      btns.forEach(function (b, j) { b.addEventListener('click', function () { if (j !== cur) show(j); loop(); }); });
      loop();
    }

    // "See it work": one video at a time
    $$('[data-show]').forEach(function (wrap) {
      var sec = wrap.closest('section'), vid = $('[data-sv]', sec), tabs = $$('.f-tab', wrap);
      tabs.forEach(function (t) {
        $('button', t).addEventListener('click', function () {
          if (t.classList.contains('on')) return;
          tabs.forEach(function (x) { x.classList.remove('on'); $('button', x).setAttribute('aria-expanded', 'false'); });
          t.classList.add('on'); $('button', t).setAttribute('aria-expanded', 'true');
          $('[data-sk]', sec).textContent = t.dataset.k; $('[data-sl]', sec).textContent = t.dataset.l; $('[data-sc]', sec).textContent = t.dataset.v;
          if (vid) { vid.innerHTML = '<source src="' + t.dataset.video + '" type="video/mp4">'; vid.load(); var pr = vid.play(); if (pr && pr.catch) pr.catch(function () {}); }
        });
      });
    });

    // API code sample
    var code = $('[data-code]');
    if (code) {
      var K = 'Authorization: Bearer $AIDI_BUSINESS_KEY';
      var S = [
        'curl /api/v1/metrics \\\n  -H "' + K + '"',
        "const res = await fetch('/api/v1/metrics', {\n  headers: { Authorization: `Bearer ${process.env.AIDI_BUSINESS_KEY}` }\n});\nconst { runway_months, burn, cash } = await res.json();",
        "import os, requests\n\nr = requests.get('/api/v1/metrics',\n    headers={'Authorization': f\"Bearer {os.environ['AIDI_BUSINESS_KEY']}\"})\nprint(r.json()['runway_months'])"
      ];
      var pre = $('[data-pre]', code), cb = $$('.bar button', code);
      var set = function (i) { pre.textContent = S[i]; cb.forEach(function (b, j) { b.classList.toggle('on', j === i); }); };
      cb.forEach(function (b, j) { b.addEventListener('click', function () { set(j); }); });
      set(0);
    }

    // Only play videos while they are on screen
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (es) {
        es.forEach(function (e) {
          var v = e.target;
          if (e.isIntersecting) { if (v.preload === 'none') v.preload = 'auto'; if (!still) { var p = v.play(); if (p && p.catch) p.catch(function () {}); } }
          else v.pause();
        });
      }, { rootMargin: '200px' });
      $$('video.f-vid').forEach(function (v) { io.observe(v); });
    }
  });
})();

// Product screens: the app is drawn at full size and scaled to fit its laptop or tablet frame.
(function () {
  var fit = function (s) { var w = +s.dataset.w; if (!s.clientWidth) return; Array.prototype.forEach.call(s.children, function (i) { i.style.transform = 'scale(' + (s.clientWidth / w) + ')'; }); };
  // Screens with more than one layer show them in turn while on screen (charts redraw each time a layer comes in).
  var still = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var cycle = function (s, delay) {
    var layers = s.children; if (layers.length < 2 || still) return;
    var i = 0, t = null, seen = false;
    var step = function () { layers[i].classList.remove('on'); i = (i + 1) % layers.length; layers[i].classList.add('on'); };
    var go = function (on) { clearInterval(t); t = null; if (on) t = setInterval(step, 6000); };
    if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting && !seen) { seen = true; setTimeout(function () { go(true); }, delay); } else if (seen) go(e.isIntersecting); }); }, { threshold: .3 }).observe(s);
    else setTimeout(function () { go(true); }, delay);
  };
  var run = function () {
    var all = document.querySelectorAll('.dv-scr');
    all.forEach(fit);
    all.forEach(function (s, k) { cycle(s, (k % 2) * 3000); });
    if ('ResizeObserver' in window) { var ro = new ResizeObserver(function (es) { es.forEach(function (e) { fit(e.target); }); }); all.forEach(function (s) { ro.observe(s); }); }
    else addEventListener('resize', function () { all.forEach(fit); });
  };
  document.readyState !== 'loading' ? run() : document.addEventListener('DOMContentLoaded', run);
})();
// Live graphics on the marketing pages (sample data): bars shift, a highlight moves down a list, a status line changes,
// counters tick and the cap table flips between today and after the round. Only while on screen; off with reduced motion.
(function () {
  if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var timers = [];
  var every = function (el, ms, fn) {
    var t = null;
    var on = function (yes) { clearInterval(t); t = yes ? setInterval(fn, ms) : null; };
    if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { on(es[0].isIntersecting); }, { threshold: .2 }).observe(el); else on(true);
  };
  var start = function () {
    document.querySelectorAll('[data-live="bars"]').forEach(function (box) {
      var bars = box.querySelectorAll('.f-bar'), base = [].map.call(bars, function (b) { return parseFloat(b.style.height); });
      var low = +box.dataset.low || 0, hiLast = box.dataset.hi === 'last';
      every(box, 2600, function () {
        bars.forEach(function (b, i) {
          var v = hiLast && i === bars.length - 1 ? Math.min(100, base[i] * (0.94 + Math.random() * 0.12)) : Math.max(8, Math.min(100, base[i] * (0.7 + Math.random() * 0.6)));
          if (hiLast && i === bars.length - 1) v = Math.max(v, Math.max.apply(null, [].map.call(bars, function (x, k) { return k < bars.length - 1 ? parseFloat(x.style.height) : 0; })) + 4);
          b.style.animation = 'none'; b.style.height = Math.min(100, v).toFixed(0) + '%';
          if (low) b.style.background = v < low ? '#9aa4b2' : (box.closest('.f-navy') ? '#6fb0ff' : '#2f6fb3');
        });
      });
    });
    document.querySelectorAll('[data-cycle]').forEach(function (box) {
      var kids = box.children, i = 0;
      every(box, +box.dataset.cycle || 2500, function () { kids[i].classList.remove('on'); i = (i + 1) % kids.length; kids[i].classList.add('on'); });
    });
    document.querySelectorAll('[data-rotate]').forEach(function (el) {
      if (el.dataset.sync) return;
      var items = []; try { items = JSON.parse(el.dataset.rotate); } catch (e) {} if (items.length < 2) return;
      var i = 0;
      every(el, 3400, function () { el.classList.add('out'); setTimeout(function () { i = (i + 1) % items.length; el.textContent = items[i]; el.classList.remove('out'); }, 350); });
    });
    document.querySelectorAll('[data-count]').forEach(function (el) {
      var n = +el.dataset.count, st = +el.dataset.step || 1;
      every(el, 4000, function () { n += 1 + Math.floor(Math.random() * st); el.textContent = n.toLocaleString('en-US'); });
    });
    document.querySelectorAll('[data-swap]').forEach(function (bar) {
      var key = bar.dataset.swap, A = bar.dataset.a.split(','), B = bar.dataset.b.split(','), segs = bar.children, b = false;
      var label = document.querySelector('[data-sync="' + key + '"]'), tile = bar.closest('.f-bt');
      // a: founders, seed, safes, pool -> segments 0,1,2,4 (3 is the new round, empty today)
      var widths = function (useB) { return useB ? B : [A[0], A[1], A[2], '0', A[3]]; };
      every(bar, 4200, function () {
        b = !b; var w = widths(b);
        [].forEach.call(segs, function (s, k) { s.style.width = w[k] + '%'; });
        if (label) { var items = JSON.parse(label.dataset.rotate); label.textContent = items[b ? 1 : 0]; }
        if (tile) tile.querySelectorAll('.f-capleg b').forEach(function (x) { x.textContent = b ? x.dataset.b : x.dataset.a; });
      });
    });
  };
  document.readyState !== 'loading' ? start() : document.addEventListener('DOMContentLoaded', start);
})();

// Copy buttons (e.g. the MCP command): copy the text, say "Copied", and don't follow the card's link.
(function () {
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-copy]'); if (!b) return
    e.preventDefault(); e.stopPropagation()
    var done = function () { var t = b.textContent; b.textContent = 'Copied'; setTimeout(function () { b.textContent = t }, 1600) }
    if (navigator.clipboard) navigator.clipboard.writeText(b.dataset.copy).then(done, function () {}); else done()
  }, true)
})();
