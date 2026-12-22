/* ТУ6: смена вещей на главной, просмотр фото, карта, подгрузка соседних страниц, цели Метрики */
(function () {
  var $ = function (s, r) { return (r || document).querySelector(s); }, all = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var calm = matchMedia('(prefers-reduced-motion: reduce)').matches, first = Promise.resolve();

  // подложка у вкладок появляется, когда верх страницы уехал
  var top = $('.top'); if (top && window.IntersectionObserver) new IntersectionObserver(function (e) { document.documentElement.classList.toggle('stuck', !e[0].isIntersecting); }, { rootMargin: '-66px 0px 0px 0px' }).observe(top);

  // цели
  document.addEventListener('click', function (e) { var a = e.target.closest && e.target.closest('[data-goal]'); if (a && window.TU6_METRIKA && window.ym) ym(window.TU6_METRIKA, 'reachGoal', a.dataset.goal); });

  // главная: предмет «печатается» снизу вверх, вместе с ним меняется цвет страницы, потом следующий
  var box = $('.made__box');
  if (box) {
    var it = all('.made__i', box), dot = all('.dots button'), cap = $('#madeName'), bar = $('meta[name=theme-color]'), nav = $('.nav'), i = 0, turn = 0, timer = 0, done = null, late = 0;
    var wash = document.createElement('div'); wash.className = 'wash'; document.body.insertBefore(wash, document.body.firstChild);
    var ready = function (m) { var g = $('img', m); if (g.dataset.src) { g.src = g.dataset.src; g.removeAttribute('data-src'); } return g.decode ? g.decode().catch(function () {}) : Promise.resolve(); };
    var paint = function (n) { // новый цвет проявляется отдельным слоем, сама страница перекрашивается один раз в конце
      var m = it[n], c = m.dataset.c; if (done) done(); cap.textContent = m.dataset.name; if (bar) bar.content = c; nav.style.setProperty('--page', c);
      dot.forEach(function (d, k) { if (k === n) d.setAttribute('aria-current', 'true'); else d.removeAttribute('aria-current'); });
      done = function () { clearTimeout(late); done = null; document.body.className = document.body.className.replace(/\bt-\w+/, 't-' + m.dataset.tone); wash.className = 'wash'; };
      if (calm) return done(); wash.style.background = c; wash.offsetWidth; wash.className = 'wash on'; late = setTimeout(done, 380);
    };
    var leave = function (n) { // прежняя вещь уходит, цвет и подпись меняются
      var old = it[i], was = old.classList.contains('on'); i = n; it.forEach(function (m) { m.classList.remove('bye', 'on', 'go'); }); if (was && !calm) { old.classList.add('bye'); setTimeout(function () { old.classList.remove('bye'); }, 200); } paint(n);
    };
    var enter = function (n) { it[n].classList.add('on'); if (!calm) it[n].classList.add('go'); };
    var show = function (n, now) { // now: человек нажал, отвечаем сразу, даже если картинка ещё едет. Сама по себе вещь меняется, только когда следующая готова
      var my = ++turn, t = Date.now(), come = function () { setTimeout(function () { if (my === turn) enter(n); }, calm ? 0 : Math.max(0, 190 - (Date.now() - t))); }; if (now) leave(n);
      ready(it[n]).then(function () { if (my !== turn) return; if (!now) { t = Date.now(); leave(n); } come(); });
    };
    var next = function (now) { show((i + 1) % it.length, now); }, wait = function (ms) { clearInterval(timer); if (!calm) timer = setInterval(function () { var b = box.getBoundingClientRect(); if (!document.hidden && b.bottom > 40 && b.top < innerHeight) next(); }, ms); };
    dot.forEach(function (d, k) { d.addEventListener('click', function () { if (k !== i) show(k, true); wait(9000); }); });
    box.addEventListener('click', function () { next(true); wait(9000); });
    var go1 = function () { if (!calm) { it[0].classList.remove('on'); var my = turn; setTimeout(function () { ready(it[0]).then(function () { if (my === turn) enter(0); }); }, document.documentElement.classList.contains('intro') ? 700 : 40); } wait(5600); };
    first = new Promise(function (ok) { var all1 = function () { var k = 0; (function more() { if (++k < it.length) ready(it[k]).then(more); else ok(); })(); }; if (document.readyState === 'complete') all1(); else addEventListener('load', all1); }); // остальные вещи подгружаем сразу после открытия страницы
    if (document.prerendering) document.addEventListener('prerenderingchange', go1, { once: true }); else go1();
  }

  // работы: просмотр фото
  var g = $('#gal');
  if (g) {
    var row = $('.gal__row', g), arrows = $('.gal__n', g), go = function (d) { row.scrollBy({ left: d * row.clientWidth, behavior: calm ? 'auto' : 'smooth' }); };
    var open = function (b) {
      row.innerHTML = ''; b.dataset.pics.split('|').forEach(function (s, k) { var m = new Image(); m.src = s; m.alt = b.dataset.name + (k ? ', фото ' + (k + 1) : ''); if (k > 1) m.loading = 'lazy'; row.appendChild(m); });
      $('#galName').textContent = b.dataset.name; $('#galText').textContent = b.dataset.text; arrows.hidden = row.children.length < 2; g.showModal(); row.scrollLeft = 0;
    };
    all('.work').forEach(function (b) { b.addEventListener('click', function () { open(b); }); });
    $('[data-prev]', g).onclick = function () { go(-1); }; $('[data-next]', g).onclick = function () { go(1); };
    g.addEventListener('click', function (e) { if (e.target === g || e.target.closest('[data-close]')) g.close(); });
    g.addEventListener('keydown', function (e) { if (e.key === 'ArrowLeft') go(-1); if (e.key === 'ArrowRight') go(1); });
    if (location.hash.length > 1) { var w = document.getElementById(location.hash.slice(1)); if (w && w.classList.contains('work')) open(w); }
  }

  // контакты: живая карта Яндекса включается нажатием, до этого лёгкая своя
  var map = $('#map');
  if (map) map.addEventListener('click', function () { var f = document.createElement('iframe'); f.src = map.dataset.src; f.title = 'Яндекс Карты: ' + map.dataset.name; f.allowFullscreen = true; f.className = 'map__live'; $('.map__go', map).textContent = 'Включаем…'; map.disabled = true; f.addEventListener('load', function () { f.classList.add('on'); map.parentNode.classList.add('off'); f.focus(); }); map.parentNode.appendChild(f); });

  // соседние страницы и конструктор подгружаем, когда эта уже показана: переход получается без ожидания
  var warm = function () {
    var net = navigator.connection || {}, a = $('.nav [data-warm]'), rules = window.HTMLScriptElement && HTMLScriptElement.supports && HTMLScriptElement.supports('speculationrules'), list = [];
    if (!window.fetch || net.saveData || /2g/.test(net.effectiveType || '')) return; if (a && !a.hasAttribute('aria-current')) list = a.dataset.warm.split(' ');
    if (!rules) all('.nav a:not([aria-current])').forEach(function (l) { list.push(l.href); });
    (function next() { var u = list.shift(); if (u) fetch(u, { priority: 'low' }).then(function (r) { return r.arrayBuffer(); }).catch(function () {}).then(function () { setTimeout(next, 60); }); })();
  };
  var calmly = function () { setTimeout(function () { first.then(function () { (window.requestIdleCallback || setTimeout)(warm); }); }, 1200); };
  if (document.prerendering) document.addEventListener('prerenderingchange', calmly, { once: true }); else if (document.readyState === 'complete') calmly(); else addEventListener('load', calmly);
})();
