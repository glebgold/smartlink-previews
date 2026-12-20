/* Цветочник: логика страницы. Без заказов и оплаты: букет собирают или выбирают готовый, показывают флористу, платят на кассе. */
(function () {
  'use strict';
  var S = window.SHOP, CATALOG = window.CATALOG || { items: [] }, PB = window.PhotoBouquet;
  var NB = ' ';
  var DPR = Math.min(3, window.devicePixelRatio || 1), DPR_MINI = Math.min(2, DPR);
  var reduceMotion = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  function $(s, r) { return (r || document).querySelector(s); }
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  function money(n) { return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, NB) + NB + '₽'; }
  function plural(n, f) { var a = Math.abs(n) % 100, b = a % 10; if (a > 10 && a < 20) return f[2]; if (b > 1 && b < 5) return f[1]; if (b === 1) return f[0]; return f[2]; }
  function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
  function radio(btn, on) { btn.setAttribute('role', 'radio'); btn.setAttribute('aria-checked', on ? 'true' : 'false'); }
  function each(list, fn) { Array.prototype.forEach.call(list, fn); }
  var FLOWERS_WORD = ['цветок', 'цветка', 'цветов'];

  /* демо: пометка видна сразу из разметки, для настоящей метки её убираем */
  var DEMO = !!S.demo;
  if (!DEMO) {
    document.body.classList.remove('has-demo');
    ['demoNote', 'footDemo', 'floristDemo'].forEach(function (id) { var e = document.getElementById(id); if (e) e.hidden = true; });
    var fr = document.getElementById('footReal'); if (fr) fr.hidden = false;
  }
  /* внутри окна Claude и других встраиваний «Поделиться» и скачивание не работают */
  var FRAMED = (function () { try { return window.self !== window.top; } catch (e) { return true; } })();

  var byId = {}, CAT = {};
  S.flowers.forEach(function (f, i) {
    f.inStock = true;
    f.idx = i;
    byId[f.id] = f;
    CAT[f.id] = { cm: f.cm };
  });
  var wrapById = {};
  S.wraps.forEach(function (w) { wrapById[w.id] = w; });

  /* ---------- состояние ---------- */
  var KEY = 'cvetochnik.bouquet.v2';
  var state = { counts: {}, wrap: 'white', len: 50, card: { occasion: null, text: '' } };
  try {
    var saved = JSON.parse(localStorage.getItem(KEY) || 'null');
    if (saved && Date.now() - saved.t < 6 * 3600 * 1000) {
      state.counts = saved.counts || {};
      state.wrap = wrapById[saved.wrap] ? saved.wrap : state.wrap;
      state.len = saved.len === 60 ? 60 : 50;
      state.card = saved.card || state.card;
      Object.keys(state.counts).forEach(function (id) { if (!byId[id] || !(state.counts[id] > 0)) delete state.counts[id]; });
    }
  } catch (e) { /* хранилище недоступно */ }
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify({ t: Date.now(), counts: state.counts, wrap: state.wrap, len: state.len, card: state.card })); } catch (e) { /* нет места */ }
  }

  function unitPrice(f) { return f.price60 && state.len === 60 ? f.price60 : f.price; }
  function summary(counts) {
    var sum = 0, stems = 0, top = null;
    Object.keys(counts).forEach(function (id) {
      var n = counts[id], f = byId[id];
      if (!n || !f) return;
      stems += n;
      if (!top || n > counts[top]) top = id;
      sum += unitPrice(f) * n;
    });
    return { sum: sum, stems: stems, top: top };
  }
  function hasRoses(counts) { return Object.keys(counts).some(function (id) { return counts[id] > 0 && byId[id].price60; }); }
  function compText(counts) {
    return Object.keys(counts).filter(function (id) { return counts[id] > 0 && byId[id]; }).map(function (id) {
      return counts[id] + NB + plural(counts[id], byId[id].forms);
    }).join(', ');
  }

  /* ---------- наличие из таблицы ---------- */
  function parseCSV(text) {
    var rows = [], row = [], cur = '', q = false;
    for (var i = 0; i < text.length; i++) {
      var c = text[i];
      if (q) {
        if (c === '"' && text[i + 1] === '"') { cur += '"'; i++; }
        else if (c === '"') q = false;
        else cur += c;
      } else if (c === '"') q = true;
      else if (c === ',' || c === ';') { row.push(cur); cur = ''; }
      else if (c === '\n' || c === '\r') { if (c === '\r' && text[i + 1] === '\n') i++; row.push(cur); rows.push(row); row = []; cur = ''; }
      else cur += c;
    }
    if (cur || row.length) { row.push(cur); rows.push(row); }
    return rows;
  }
  function applyStock(text) {
    var rows = parseCSV(text), n = 0;
    rows.forEach(function (r, i) {
      if (i === 0 && /id|код/i.test(r[0])) return;
      var id = (r[0] || '').trim();
      if (id === '_updated') { S.stock.updated = (r[1] || '').trim() || S.stock.updated; return; }
      var f = byId[id];
      if (!f) return;
      var price = parseInt(String(r[2] || '').replace(/\D/g, ''), 10);
      if (price > 0) f.price = price;
      var p60 = parseInt(String(r[4] || '').replace(/\D/g, ''), 10);
      if (p60 > 0) f.price60 = p60;
      var avail = String(r[3] || '').trim().toLowerCase();
      if (avail) f.inStock = !/^(нет|no|0|false|-)$/.test(avail);
      n++;
    });
    return n;
  }
  function loadStock() {
    if (!S.stock || !S.stock.csvUrl) return Promise.resolve(false);
    var timer;
    return Promise.race([
      fetch(S.stock.csvUrl, { cache: 'no-store' }).then(function (r) { return r.ok ? r.text() : ''; }),
      new Promise(function (res) { timer = setTimeout(function () { res(''); }, 2500); })
    ]).then(function (t) { clearTimeout(timer); return t ? applyStock(t) > 0 : false; }).catch(function () { return false; });
  }

  /* ---------- заставка ---------- */
  var loader = $('#loader'), bar = $('#loaderBar'), t0 = performance.now();
  function progress(p) { if (bar) bar.style.width = Math.round(p * 100) + '%'; }
  function hideLoader() {
    var wait = Math.max(0, (reduceMotion ? 250 : 1300) - (performance.now() - t0));
    setTimeout(function () {
      progress(1);
      loader.classList.add('is-done');
      setTimeout(function () { loader.remove(); }, 500);
    }, wait);
  }

  /* ---------- вкладки ---------- */
  var TABS = { build: 'buket', ready: 'gotovye', shop: 'magazin' }, curTab = 'build';
  function setTab(name, keepScroll) {
    if (!TABS[name]) name = 'build';
    if (name !== curTab) $('#toast').hidden = true;
    curTab = name;
    each(document.querySelectorAll('.tabs__btn'), function (b) {
      var on = b.dataset.tab === name;
      b.setAttribute('aria-selected', on ? 'true' : 'false');
      b.tabIndex = on ? 0 : -1;
    });
    ['build', 'ready', 'shop'].forEach(function (t) { $('#panel-' + t).hidden = t !== name; });
    $('#bar').hidden = name !== 'build';
    try { history.replaceState(history.state, '', '#' + TABS[name]); } catch (e) { /* file:// */ }
    if (!keepScroll) window.scrollTo(0, 0);
    if (name === 'build') resize();
  }
  each(document.querySelectorAll('.tabs__btn'), function (b) {
    b.addEventListener('click', function () { setTab(b.dataset.tab); });
    b.addEventListener('keydown', function (e) {
      var order = ['build', 'ready', 'shop'], i = order.indexOf(curTab);
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        var n = order[(i + (e.key === 'ArrowRight' ? 1 : 2)) % 3];
        setTab(n);
        $('#tab-' + n).focus();
      }
    });
  });
  function tabFromHash() {
    var h = (location.hash || '').slice(1);
    for (var k in TABS) if (TABS[k] === h) return k;
    return 'build';
  }

  /* ---------- шторки и экраны поверх страницы (кнопка «назад» их закрывает) ---------- */
  var overlays = [];
  function pushOverlay(id, onClose, opener) {
    overlays.push({ id: id, close: onClose, opener: opener || document.activeElement });
    try { history.pushState({ ov: id, n: overlays.length }, ''); } catch (e) { /* без истории */ }
    document.body.classList.add('is-locked');
  }
  function closeTop() {
    var top = overlays.pop();
    if (!top) return;
    top.close();
    if (!overlays.length) document.body.classList.remove('is-locked');
    if (top.opener && top.opener.focus && document.contains(top.opener)) top.opener.focus({ preventScroll: true });
  }
  var pendingAfterClose = null;
  function popOverlay(then) {
    if (typeof then !== 'function') then = null;
    if (!overlays.length) { if (then) then(); return; }
    if (history.state && history.state.ov) { pendingAfterClose = then; history.back(); }
    else { closeTop(); if (then) then(); }
  }
  window.addEventListener('popstate', function () {
    if (overlays.length) closeTop();
    if (pendingAfterClose) { var f = pendingAfterClose; pendingAfterClose = null; f(); }
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') popOverlay(); });

  function openSheet(id, opener) {
    var sh = document.getElementById(id);
    sh.hidden = false;
    pushOverlay(id, function () { sh.hidden = true; }, opener);
    var body = $('.sheet__body', sh);
    if (body) body.scrollTop = 0;
    var c = $('.sheet__close', sh);
    if (c) c.focus({ preventScroll: true });
  }
  each(document.querySelectorAll('.sheet'), function (sh) {
    sh.addEventListener('click', function (e) { if (e.target === sh) popOverlay(); });
    each(sh.querySelectorAll('[data-close]'), function (b) { b.addEventListener('click', function () { popOverlay(); }); });
  });

  /* ---------- сцена ---------- */
  var scene = new PB.Scene(CAT);
  scene.wrap = state.wrap;
  var cv = $('#stage'), ctx = cv.getContext('2d'), stageWrap = $('#stageWrap');
  var W = 0, H = 0, raf = 0;
  function resize() {
    var r = cv.getBoundingClientRect();
    if (!r.width) return;
    W = Math.round(r.width * DPR); H = Math.round(r.height * DPR);
    if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; }
    redraw();
  }
  function redraw() { if (!raf) raf = requestAnimationFrame(frame); }
  function frame(now) {
    raf = 0;
    if (!W) return;
    var res = scene.draw(ctx, { w: W, h: H, now: reduceMotion ? 0 : now, static: reduceMotion, top: 10 * DPR, fill: 0.9 });
    if (res && res.busy) redraw();
  }
  PB.onLoad(function () { redraw(); redrawMinis(); });

  function syncScene(full) {
    scene.wrap = state.wrap;
    scene.set(state.counts, full);
    redraw();
  }

  /* ---------- лента цветов ---------- */
  var rail = $('#rail'), cards = {};
  function thumbPos(f) { return (f.idx / (S.flowers.length - 1) * 100) + '% 0'; }
  function buildRail() {
    rail.textContent = '';
    S.flowers.forEach(function (f) {
      var card = el('div', 'fl');
      card.setAttribute('role', 'listitem');
      var pick = el('button', 'fl__pick'); pick.type = 'button';
      var img = el('span', 'fl__img');
      img.style.backgroundPosition = thumbPos(f);
      pick.appendChild(img);
      pick.appendChild(el('span', 'fl__name', f.name));
      var price = el('span', 'fl__price');
      pick.appendChild(price);
      card.appendChild(pick);
      if (f.tag) card.appendChild(el('span', 'fl__tag', f.tag));
      var badge = el('span', 'fl__badge'); badge.setAttribute('aria-hidden', 'true');
      card.appendChild(badge);
      var step = el('div', 'fl__step');
      var minus = el('button', 'fl__btn', '−'); minus.type = 'button';
      var num = el('span', 'fl__num', '0');
      var plus = el('button', 'fl__btn fl__btn--add', '+'); plus.type = 'button';
      minus.setAttribute('aria-label', 'Убрать ' + f.acc);
      plus.setAttribute('aria-label', 'Добавить ' + f.acc);
      pick.setAttribute('aria-label', 'Добавить ' + f.acc);
      step.appendChild(minus); step.appendChild(num); step.appendChild(plus);
      var out = el('div', 'fl__out', 'Сегодня нет');
      card.appendChild(step);
      card.appendChild(out);
      pick.addEventListener('click', function () { change(f.id, 1); });
      plus.addEventListener('click', function () { change(f.id, 1); });
      minus.addEventListener('click', function () { change(f.id, -1); });
      cards[f.id] = { card: card, num: num, minus: minus, plus: plus, price: price, pick: pick, step: step, out: out, badge: badge };
      rail.appendChild(card);
    });
    $('#stockNote').textContent = S.stock && S.stock.updated ? 'на ' + S.stock.updated : '';
  }
  function renderRail() {
    S.flowers.forEach(function (f) {
      var c = cards[f.id], n = state.counts[f.id] || 0;
      c.num.textContent = n;
      c.badge.textContent = n;
      c.badge.hidden = n === 0;
      c.minus.disabled = n === 0;
      c.card.classList.toggle('is-on', n > 0);
      c.card.classList.toggle('is-out', !f.inStock);
      c.plus.disabled = !f.inStock;
      c.pick.disabled = !f.inStock;
      c.out.hidden = f.inStock || n > 0;
      c.step.hidden = !f.inStock && n === 0;
      c.price.textContent = money(unitPrice(f)) + (f.price60 ? ', ' + state.len + NB + 'см' : '');
    });
  }

  function change(id, d) {
    var f = byId[id], n = (state.counts[id] || 0) + d;
    if (d > 0 && !f.inStock) return;
    if (n > 101) { toast('Больше 101 цветка соберём по договорённости с флористом'); return; }
    if (n <= 0) delete state.counts[id]; else state.counts[id] = n;
    if (navigator.vibrate && d > 0) { try { navigator.vibrate(8); } catch (e) { /* нет вибрации */ } }
    update();
  }

  /* ---------- опции ---------- */
  function buildOptions() {
    var seg = $('#lengthSeg');
    [50, 60].forEach(function (L) {
      var b = el('button', null, L + NB + 'см'); b.type = 'button';
      b.dataset.len = L;
      b.addEventListener('click', function () { state.len = L; update(); });
      seg.appendChild(b);
    });
    var ws = $('#wrapSeg');
    S.wraps.forEach(function (w) {
      var b = el('button'); b.type = 'button';
      b.appendChild(el('span', 'sw sw--' + w.id));
      b.appendChild(document.createTextNode(w.name));
      b.dataset.wrap = w.id;
      b.setAttribute('aria-label', 'Упаковка: ' + w.full);
      b.addEventListener('click', function () { state.wrap = w.id; update(); });
      ws.appendChild(b);
    });
    $('#openCard').addEventListener('click', function () { renderCard(); openSheet('sheetCard', this); });
    $('#openBudget').addEventListener('click', function () { openSheet('sheetBudget', this); if (!budgetValue) setBudget(S.budget.presets[1]); });
    /* открытка */
    var oc = $('#occasionChips');
    S.wishes.forEach(function (w) {
      var b = el('button', 'chip', w.occasion); b.type = 'button';
      b.dataset.occ = w.occasion;
      b.addEventListener('click', function () { state.card.occasion = w.occasion; renderCard(); save(); });
      oc.appendChild(b);
    });
    var input = $('#cardInput');
    input.addEventListener('input', function () { state.card.text = input.value; renderCardValue(); save(); });
    $('#cardClear').addEventListener('click', function () { state.card = { occasion: null, text: '' }; input.value = ''; renderCard(); save(); });
  }
  function renderOptions() {
    $('#optLength').hidden = !hasRoses(state.counts);
    each($('#lengthSeg').children, function (b) { radio(b, +b.dataset.len === state.len); });
    each($('#wrapSeg').children, function (b) { radio(b, b.dataset.wrap === state.wrap); });
  }
  function renderCard() {
    each($('#occasionChips').children, function (b) { radio(b, b.dataset.occ === state.card.occasion); });
    var list = $('#wishList');
    list.textContent = '';
    var occ = S.wishes.filter(function (w) { return w.occasion === state.card.occasion; })[0];
    if (occ) occ.texts.forEach(function (t) {
      var b = el('button', 'wish', t); b.type = 'button';
      radio(b, state.card.text === t);
      b.addEventListener('click', function () { state.card.text = t; $('#cardInput').value = t; renderCard(); save(); });
      list.appendChild(b);
    });
    $('#cardInput').value = state.card.text || '';
    renderCardValue();
  }
  function renderCardValue() {
    var t = (state.card.text || '').trim();
    $('#cardValue').textContent = t ? '«' + t + '»' : 'Добавить текст';
    $('#cardClear').hidden = !t;
    each($('#wishList').children, function (b) { radio(b, b.textContent === t); });
  }

  /* ---------- сводка, подсказка, панель ---------- */
  function renderMeta() {
    var s = summary(state.counts);
    stageWrap.classList.toggle('has-flowers', s.stems > 0);
    $('#stageEmpty').hidden = s.stems > 0;
    $('#stageTools').hidden = s.stems === 0;
    var dia = $('#stageDia');
    dia.hidden = s.stems === 0;
    if (s.stems) dia.textContent = '⌀' + NB + scene.metrics().diameter + NB + 'см';

    var odd = $('#oddHint');
    if (s.stems >= 2 && s.stems <= 20 && s.stems % 2 === 0 && s.top) {
      var f = byId[s.top];
      $('#oddText').textContent = s.stems + NB + plural(s.stems, FLOWERS_WORD) + '. Для подарка принято нечётное число.';
      $('#oddAdd').disabled = !f.inStock;
      $('#oddAdd').setAttribute('aria-label', 'Добавить ' + f.acc);
      $('#oddRemove').setAttribute('aria-label', 'Убрать ' + f.acc);
      odd.hidden = false;
    } else odd.hidden = true;

    var w = wrapById[state.wrap];
    $('#barCount').textContent = s.stems ? s.stems + NB + plural(s.stems, FLOWERS_WORD) + ', ' + w.full : 'Букет пока пустой';
    var tot = $('#barTotal');
    tot.textContent = '';
    if (s.stems) {
      tot.appendChild(document.createTextNode(money(s.sum)));
      if (state.wrap !== 'none') tot.appendChild(el('small', null, ' + упаковка'));
    }
    $('#btnFlorist').disabled = !s.stems;
  }

  function update(full) {
    syncScene(full);
    renderRail();
    renderOptions();
    renderMeta();
    save();
  }

  $('#oddAdd').addEventListener('click', function () { var s = summary(state.counts); if (s.top) change(s.top, 1); });
  $('#oddRemove').addEventListener('click', function () { var s = summary(state.counts); if (s.top) change(s.top, -1); });
  $('#btnShuffle').addEventListener('click', function () { scene.shuffle(); redraw(); });
  $('#btnClear').addEventListener('click', function () {
    var keep = JSON.stringify(state.counts);
    state.counts = {};
    update();
    toast('Букет очищен', 'Вернуть', function () { state.counts = JSON.parse(keep); update(true); });
  });

  function loadParts(parts, wrap, label) {
    state.counts = {};
    Object.keys(parts).forEach(function (id) { if (byId[id]) state.counts[id] = parts[id]; });
    if (wrap && wrapById[wrap]) state.wrap = wrap;
    setTab('build');
    update(true);
    if (label) toast(label);
  }

  /* ---------- уход ---------- */
  function careKinds(ids) {
    var seen = {}, list = [];
    ids.forEach(function (id) {
      var f = byId[id]; if (!f) return;
      var c = S.care[f.care];
      if (c && !seen[f.care]) { seen[f.care] = 1; list.push(c); }
    });
    return list;
  }
  function renderCare(box, ids) {
    box.textContent = '';
    var kinds = careKinds(ids);
    if (kinds.length) {
      var minD = Math.min.apply(0, kinds.map(function (k) { return k.days[0]; }));
      var maxD = Math.min.apply(0, kinds.map(function (k) { return k.days[1]; }));
      box.appendChild(el('p', null, 'При обычном уходе букет простоит ' + minD + '–' + maxD + NB + plural(maxD, ['день', 'дня', 'дней']) + '.'));
      var life = el('div', 'life');
      kinds.forEach(function (k) {
        var row = el('div', 'life__row');
        row.appendChild(el('span', null, k.name));
        var b = el('span', 'life__bar'), fill = el('i');
        fill.style.left = '0';
        fill.style.width = (k.days[1] / 21 * 100) + '%';
        fill.style.background = 'linear-gradient(90deg, #56704b ' + (k.days[0] / k.days[1] * 100) + '%, #a9bc98 100%)';
        b.appendChild(fill);
        row.appendChild(b);
        row.appendChild(el('span', 'life__days', k.days[0] + '–' + k.days[1] + NB + 'дн.'));
        life.appendChild(row);
      });
      box.appendChild(life);
    }
    var ul = el('ul', 'tips');
    kinds.forEach(function (k) { k.tips.forEach(function (t) { ul.appendChild(el('li', null, t)); }); });
    S.care.common.forEach(function (t) { ul.appendChild(el('li', null, t)); });
    box.appendChild(ul);
  }

  /* ---------- экран для флориста ---------- */
  var florist = $('#florist'), fCanvas = $('#floristCanvas'), wakeLock = null;
  function showFlorist(opener) {
    florist.hidden = false;
    florist.scrollTop = 0;
    $('#floristCare').open = false;
    pushOverlay('florist', function () {
      florist.hidden = true;
      if (wakeLock) { wakeLock.release().catch(function () {}); wakeLock = null; }
    }, opener);
    try { if (!FRAMED && navigator.wakeLock && navigator.wakeLock.request) navigator.wakeLock.request('screen').then(function (l) { wakeLock = l; }).catch(function () {}); } catch (e) { /* экран может погаснуть, это не страшно */ }
    $('#floristBack').focus({ preventScroll: true });
  }
  function specRow(a, b, small, c) {
    var tr = el('tr');
    tr.appendChild(el('td', null, a));
    var td = el('td', null, b);
    if (small) td.appendChild(el('small', null, small));
    tr.appendChild(td);
    tr.appendChild(el('td', null, c));
    return tr;
  }
  var floristScene = null;
  function drawFloristStage() {
    if (!floristScene || florist.hidden || $('#floristStage').hidden) return;
    var r = fCanvas.getBoundingClientRect();
    fCanvas.width = Math.round(r.width * DPR); fCanvas.height = Math.round(r.height * DPR);
    floristScene.draw(fCanvas.getContext('2d'), { w: fCanvas.width, h: fCanvas.height, static: true, top: 14 * DPR, fill: 0.9 });
  }
  function openFlorist() {
    var s = summary(state.counts);
    if (!s.stems) return;
    $('#floristTitle').textContent = 'Соберите, пожалуйста, такой букет';
    $('#floristStage').hidden = false;
    $('#floristPhoto').hidden = true;
    var spec = $('#spec');
    spec.textContent = '';
    Object.keys(state.counts).forEach(function (id) {
      var n = state.counts[id], f = byId[id];
      if (!n || !f) return;
      spec.appendChild(specRow(n + NB + 'шт', cap(n === 1 ? f.forms[0] : f.forms[1]), f.price60 ? 'длина ' + state.len + NB + 'см' : '', money(unitPrice(f) * n)));
    });
    var w = wrapById[state.wrap];
    spec.appendChild(specRow('', state.wrap === 'none' ? 'Без упаковки' : 'Упаковка: ' + w.full, '', state.wrap === 'none' ? '' : 'по прайсу'));
    var t = (state.card.text || '').trim(), cardEl = $('#floristCard');
    cardEl.hidden = !t;
    cardEl.textContent = '';
    if (t) { cardEl.appendChild(el('small', null, 'Текст для открытки')); cardEl.appendChild(document.createTextNode(t)); }
    var total = $('#floristTotal');
    total.textContent = '';
    total.appendChild(el('span', null, 'Цветы'));
    total.appendChild(el('span', null, money(s.sum)));
    $('#floristNote').textContent = (state.wrap !== 'none' ? 'Упаковку флорист добавит к сумме. ' : '') + 'Цены за ветку по прайсу магазина, оплата на кассе.';
    $('#btnShare').hidden = FRAMED;
    renderCare($('#careBox'), Object.keys(state.counts));
    floristScene = scene.clone();
    showFlorist($('#btnFlorist'));
    drawFloristStage();
  }
  function openFloristItem(item, size, opener) {
    floristScene = null;
    $('#floristTitle').textContent = item.kind === 'stem' ? 'Соберите, пожалуйста, моно-букет' : 'Соберите, пожалуйста, такой букет';
    $('#floristStage').hidden = true;
    var ph = $('#floristPhoto');
    ph.hidden = false;
    ph.src = 'assets/cat/' + item.id + '-' + (item.card || 0) + '.webp';
    ph.alt = item.title;
    var spec = $('#spec');
    spec.textContent = '';
    var sizeTxt = size && size.s ? (/см$/.test(size.s) ? 'длина ' + size.s : 'размер ' + size.s) : '';
    spec.appendChild(specRow('', item.title, sizeTxt + (size && size.photo && item.kind !== 'stem' ? (sizeTxt ? ', ' : '') + 'как на фото' : ''), money(size ? size.p : item.from)));
    $('#floristCard').hidden = true;
    var total = $('#floristTotal');
    total.textContent = '';
    total.appendChild(el('span', null, 'Цена'));
    total.appendChild(el('span', null, money(size ? size.p : item.from)));
    $('#floristNote').textContent = 'Цена из каталога магазина. Если какого-то цветка сегодня нет, флорист предложит замену. Оплата на кассе.';
    $('#btnShare').hidden = true;
    renderCare($('#careBox'), item.parts ? Object.keys(item.parts) : (item.flower ? [item.flower] : []));
    showFlorist(opener);
  }
  $('#btnFlorist').addEventListener('click', openFlorist);
  $('#floristBack').addEventListener('click', function () { popOverlay(); });

  /* картинка букета, чтобы отправить близким */
  function shareImage() {
    var s = summary(state.counts);
    var Wc = 1080, Hc = 1440, c = document.createElement('canvas');
    c.width = Wc; c.height = Hc;
    var x = c.getContext('2d');
    var g = x.createRadialGradient(Wc / 2, 520, 60, Wc / 2, 560, 900);
    g.addColorStop(0, '#fffdfc'); g.addColorStop(0.6, '#f8eff0'); g.addColorStop(1, '#f0e2e4');
    x.fillStyle = g; x.fillRect(0, 0, Wc, Hc);
    x.fillStyle = '#2b2326';
    x.textAlign = 'center';
    x.font = '300 44px Onest, system-ui, sans-serif';
    x.fillText('ц в е т о ч н и к', Wc / 2, 92);
    var layer = document.createElement('canvas');
    layer.width = Wc; layer.height = 960;
    scene.clone().draw(layer.getContext('2d'), { w: Wc, h: 960, static: true, top: 20, fill: 0.86 });
    x.drawImage(layer, 0, 130);
    x.textAlign = 'left';
    x.fillStyle = '#2b2326';
    x.font = '600 64px Onest, system-ui, sans-serif';
    x.fillText(money(s.sum), 80, 1170);
    var pw = x.measureText(money(s.sum)).width;
    x.font = '400 32px Onest, system-ui, sans-serif';
    x.fillStyle = '#74656a';
    x.fillText(state.wrap !== 'none' ? 'за цветы, упаковка отдельно' : 'за цветы', 80 + pw + 20, 1170);
    x.fillStyle = '#2b2326';
    x.font = '400 38px Onest, system-ui, sans-serif';
    var lines = wrapText(x, cap(compText(state.counts)), Wc - 160);
    var y = 1240;
    lines.slice(0, 2).forEach(function (l) { x.fillText(l, 80, y); y += 50; });
    x.font = '400 32px Onest, system-ui, sans-serif';
    x.fillStyle = '#74656a';
    x.fillText(cap(wrapById[state.wrap].full) + ', диаметр около ' + scene.metrics().diameter + NB + 'см', 80, y + 2);
    x.textAlign = 'center';
    x.font = '400 28px Onest, system-ui, sans-serif';
    x.fillText((DEMO ? 'Демо SmartLink для «Цветочника», ' : 'Цветочник, ') + 'Калининград, ' + S.address, Wc / 2, Hc - 48);
    return new Promise(function (res) { c.toBlob(res, 'image/png'); });
  }
  function wrapText(x, text, maxW) {
    var words = text.split(' '), lines = [], cur = '';
    words.forEach(function (w) { var t = cur ? cur + ' ' + w : w; if (x.measureText(t).width > maxW && cur) { lines.push(cur); cur = w; } else cur = t; });
    if (cur) lines.push(cur);
    return lines;
  }
  $('#btnShare').addEventListener('click', function () {
    var btn = this;
    btn.disabled = true;
    shareImage().then(function (blob) {
      btn.disabled = false;
      if (!blob) return;
      var file = new File([blob], 'buket-cvetochnik.png', { type: 'image/png' });
      var data = { files: [file], title: 'Букет из «Цветочника»', text: 'Смотри, какой букет можно собрать в «Цветочнике». ' + cap(compText(state.counts)) + '.' };
      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        navigator.share(data).catch(function () {});
      } else {
        var url = URL.createObjectURL(blob), a = document.createElement('a');
        a.href = url; a.download = 'buket-cvetochnik.png';
        document.body.appendChild(a); a.click(); a.remove();
        setTimeout(function () { URL.revokeObjectURL(url); }, 4000);
        toast('Картинка сохранена, её можно отправить в мессенджер');
      }
    }).catch(function () { btn.disabled = false; toast('Не получилось сделать картинку, попробуйте ещё раз'); });
  });

  /* ---------- маленькие букеты (подбор под бюджет) ---------- */
  var minis = [];
  function drawMini(m) {
    var r = m.canvas.getBoundingClientRect();
    if (!r.width) return;
    m.canvas.width = Math.round(r.width * DPR_MINI); m.canvas.height = Math.round(r.height * DPR_MINI);
    m.scene.draw(m.canvas.getContext('2d'), { w: m.canvas.width, h: m.canvas.height, static: true, top: 4 * DPR_MINI, fill: 0.96, minSpan: 18, minSpanNone: 16, anchor: 0.44 });
  }
  function redrawMinis() { minis.forEach(drawMini); if (!florist.hidden) drawFloristStage(); }
  function miniBouquet(canvas, counts, wrap, seed) {
    var sc = new PB.Scene(CAT);
    sc.seed = seed; sc.wrap = wrap; sc.set(counts, true);
    var m = { canvas: canvas, scene: sc };
    minis.push(m);
    requestAnimationFrame(function () { drawMini(m); });
    return sc;
  }

  /* ---------- подбор под бюджет ---------- */
  var budgetValue = 0;
  function pickAvail(part) {
    var ids = [part.id].concat(part.alt || []);
    for (var i = 0; i < ids.length; i++) { var f = byId[ids[i]]; if (f && f.inStock) return f; }
    return null;
  }
  function variantFor(recipe, budget) {
    var parts = [];
    for (var i = 0; i < recipe.parts.length; i++) {
      var f = pickAvail(recipe.parts[i]);
      if (!f) return null;
      if (parts.some(function (p) { return p.f.id === f.id; })) return null;
      parts.push({ f: f, share: recipe.parts[i].share, n: 0 });
    }
    var cost = function () { return parts.reduce(function (a, p) { return a + p.n * unitPrice(p.f); }, 0); };
    parts.forEach(function (p) { p.n = Math.max(1, Math.floor(budget * p.share / unitPrice(p.f))); });
    var guard = 0;
    while (cost() > budget && guard++ < 300) {
      var big = parts.slice().sort(function (a, b) { return b.n * unitPrice(b.f) - a.n * unitPrice(a.f); })[0];
      if (big.n <= 1) return null;
      big.n--;
    }
    var cheap = parts.slice().sort(function (a, b) { return unitPrice(a.f) - unitPrice(b.f); })[0];
    while (cost() + unitPrice(cheap.f) <= budget && guard++ < 600) cheap.n++;
    var stems = parts.reduce(function (a, p) { return a + p.n; }, 0);
    if (stems % 2 === 0 && stems <= 21) {
      if (cheap.n > 1) cheap.n--;
      else { var other = parts.filter(function (p) { return p !== cheap && p.n > 1; })[0]; if (other) other.n--; }
    }
    if (parts.reduce(function (a, p) { return a + p.n; }, 0) < 3) return null;
    var counts = {};
    parts.forEach(function (p) { counts[p.f.id] = p.n; });
    return { name: recipe.name, counts: counts, cost: cost(), wrap: recipe.wrap };
  }
  function buildBudget() {
    var chips = $('#budgetChips'), input = $('#budgetInput');
    S.budget.presets.forEach(function (v) {
      var b = el('button', 'chip', money(v)); b.type = 'button';
      b.dataset.v = v;
      b.addEventListener('click', function () { input.value = ''; setBudget(v); });
      chips.appendChild(b);
    });
    var tmr;
    input.addEventListener('input', function () {
      var v = parseInt(input.value.replace(/\D/g, ''), 10) || 0;
      input.value = v ? String(v).replace(/\B(?=(\d{3})+(?!\d))/g, NB) : '';
      clearTimeout(tmr);
      tmr = setTimeout(function () { if (v >= 300) setBudget(v); }, 450);
    });
  }
  function setBudget(v) {
    budgetValue = v;
    each($('#budgetChips').children, function (b) { radio(b, +b.dataset.v === v); });
    var list = $('#budgetList');
    list.textContent = '';
    minis = [];
    var vs = S.budget.recipes.map(function (r) { return variantFor(r, v); }).filter(Boolean);
    if (!vs.length) {
      var cheapest = S.flowers.filter(function (f) { return f.inStock; }).sort(function (a, b) { return unitPrice(a) - unitPrice(b); })[0];
      var n = cheapest ? Math.floor(v / unitPrice(cheapest)) : 0;
      list.appendChild(el('p', 'variants__empty', n >= 1 ? 'На эту сумму получится ' + n + NB + plural(n, cheapest.forms) + '.' : 'Сумма меньше цены одного цветка. Попробуйте больше.'));
      return;
    }
    vs.forEach(function (vr, i) {
      var card = el('article', 'variant');
      card.setAttribute('role', 'listitem');
      var c = document.createElement('canvas');
      c.setAttribute('role', 'img');
      c.setAttribute('aria-label', vr.name);
      card.appendChild(c);
      var body = el('div');
      body.appendChild(el('h3', 'variant__name', vr.name));
      body.appendChild(el('p', 'variant__comp', cap(compText(vr.counts))));
      var dia = el('p', 'variant__comp', '');
      body.appendChild(dia);
      var row = el('div', 'variant__row');
      row.appendChild(el('span', 'variant__price', money(vr.cost)));
      var go = el('button', 'btn btn--soft btn--small', 'Собрать'); go.type = 'button';
      go.addEventListener('click', function () { popOverlay(function () { loadParts(vr.counts, vr.wrap, 'Вариант «' + vr.name + '» в конструкторе, можно менять'); }); });
      row.appendChild(go);
      body.appendChild(row);
      card.appendChild(body);
      list.appendChild(card);
      var sc = miniBouquet(c, vr.counts, vr.wrap, 300 + i);
      dia.textContent = 'Диаметр около ' + sc.metrics().diameter + NB + 'см';
    });
  }

  /* ---------- готовые букеты ---------- */
  var FILTERS = [
    { id: 'all', name: 'Все', test: function () { return true; } },
    { id: 'duo', name: 'Дуо букеты', test: function (it) { return it.kind === 'duo'; } },
    { id: 'mono', name: 'Моно букеты', test: function (it) { return it.kind === 'mono' || it.kind === 'stem'; } },
    { id: 'cheap', name: 'До 3' + NB + '000' + NB + '₽', test: function (it) { return it.kind !== 'stem' && it.from <= 3000; } }
  ];
  var catFilter = 'all';
  var ITEMS = CATALOG.items.slice().sort(function (a, b) {
    var o = { duo: 0, mono: 1, stem: 2 };
    return o[a.kind] - o[b.kind];
  });
  function itemPrice(it) {
    return (it.sizes.length > 1 ? 'от ' : '') + money(it.from);
  }
  function buildCatalog() {
    var fl = $('#catFilters');
    FILTERS.forEach(function (f) {
      var n = ITEMS.filter(f.test).length;
      var b = el('button', 'chip', f.name); b.type = 'button';
      b.appendChild(el('small', null, String(n)));
      b.dataset.f = f.id;
      b.addEventListener('click', function () { catFilter = f.id; renderCatalog(); });
      fl.appendChild(b);
    });
    var grid = $('#catGrid');
    ITEMS.forEach(function (it) {
      var b = el('button', 'card'); b.type = 'button';
      b.setAttribute('role', 'listitem');
      var box = el('span', 'card__img');
      var img = el('img');
      img.loading = 'lazy'; img.decoding = 'async';
      img.src = 'assets/cat/' + it.id + '-c.webp';
      img.alt = '';
      img.width = 600; img.height = 750;
      box.appendChild(img);
      if (it.badge) box.appendChild(el('span', 'badge', it.badge));
      b.appendChild(box);
      var body = el('span', 'card__body');
      body.appendChild(el('span', 'card__title', it.title));
      var pr = el('span', 'card__price', itemPrice(it));
      if (it.kind === 'stem') pr.appendChild(el('small', null, ' за ветку'));
      body.appendChild(pr);
      b.appendChild(body);
      b.addEventListener('click', function () { openItem(it, b); });
      b.dataset.id = it.id;
      grid.appendChild(b);
    });
    renderCatalog();
  }
  function renderCatalog() {
    var f = FILTERS.filter(function (x) { return x.id === catFilter; })[0];
    each($('#catFilters').children, function (b) { radio(b, b.dataset.f === catFilter); });
    var n = 0;
    each($('#catGrid').children, function (b) {
      var it = ITEMS.filter(function (x) { return x.id === b.dataset.id; })[0];
      var on = f.test(it);
      b.hidden = !on;
      if (on) n++;
    });
    $('#catCount').textContent = n + NB + plural(n, ['позиция', 'позиции', 'позиций']);
  }

  function itemText(it) {
    if (it.text) return it.text;
    if (it.kind === 'stem') {
      var t = 'Цена за одну ветку';
      if (it.sizes.length > 1) t += ': ' + it.sizes.map(function (s) { return s.s + ' за ' + money(s.p); }).join(', ');
      return t + '. Соберите моно-букет из нужного числа цветов.';
    }
    var ph = it.sizes.filter(function (s) { return s.photo && s.s; })[0];
    var t2 = 'Дуо букет.';
    if (ph) t2 += ' На фото размер ' + ph.s + '.';
    if (it.sizes.length > 1) t2 += ' Состав каждого размера подскажет флорист.';
    return t2;
  }
  var curItem = null, curSize = null;
  function openItem(it, opener) {
    curItem = it;
    var gal = $('#itemGallery');
    gal.textContent = '';
    var order = [];
    for (var i = 0; i < it.n; i++) order.push(i);
    if (it.card) { order.splice(order.indexOf(it.card), 1); order.unshift(it.card); }
    order.forEach(function (k, j) {
      var img = el('img');
      img.decoding = 'async';
      if (j > 0) img.loading = 'lazy';
      img.src = 'assets/cat/' + it.id + '-' + k + '.webp';
      img.alt = j === 0 ? it.title : '';
      gal.appendChild(img);
    });
    var old = $('#itemDots');
    if (old) old.remove();
    if (order.length > 1) {
      var dots = el('div', 'gallery__dots'); dots.id = 'itemDots';
      order.forEach(function (k, j) { var d = el('i'); if (!j) d.className = 'is-on'; dots.appendChild(d); });
      gal.parentNode.insertBefore(dots, gal.nextSibling);
      gal.onscroll = function () {
        var idx = Math.round(gal.scrollLeft / Math.max(1, gal.clientWidth));
        each(dots.children, function (d, j) { d.className = j === idx ? 'is-on' : ''; });
      };
    } else gal.onscroll = null;
    gal.scrollLeft = 0;
    var bd = $('#itemBadge');
    bd.hidden = !it.badge; bd.textContent = it.badge || '';
    $('#itemTitle').textContent = it.title;
    $('#itemText').textContent = itemText(it);
    var sz = $('#itemSizes');
    sz.textContent = '';
    curSize = it.sizes.filter(function (s) { return s.photo; })[0] || it.sizes[0];
    if (it.sizes.length > 1) {
      it.sizes.forEach(function (s) {
        var b = el('button', 'size'); b.type = 'button';
        b.appendChild(el('b', null, s.s));
        b.appendChild(el('span', null, money(s.p)));
        if (s.photo && it.kind !== 'stem') b.appendChild(el('small', null, 'на фото'));
        b.addEventListener('click', function () { curSize = s; renderSizes(); });
        b.__s = s;
        sz.appendChild(b);
      });
    }
    renderSizes();
    var act = $('#itemActions');
    act.textContent = '';
    if (it.kind === 'stem') {
      var go = el('button', 'btn btn--primary', 'Собрать из них букет'); go.type = 'button';
      go.addEventListener('click', function () {
        var parts = {}; parts[it.flower] = it.mono;
        if (/60/.test(curSize.s)) state.len = 60; else if (/50/.test(curSize.s)) state.len = 50;
        popOverlay(function () { loadParts(parts, 'white', it.mono + NB + plural(it.mono, byId[it.flower].forms) + ' в конструкторе, число можно менять'); });
      });
      act.appendChild(go);
    } else {
      var show = el('button', 'btn btn--primary', 'Показать флористу'); show.type = 'button';
      show.addEventListener('click', function () { openFloristItem(it, curSize, show); });
      act.appendChild(show);
      if (it.parts) {
        var like = el('button', 'btn btn--soft', 'Собрать похожий самому'); like.type = 'button';
        like.addEventListener('click', function () {
          popOverlay(function () { loadParts(it.parts, it.wrap, it.extra ? 'Состав примерный. ' + it.extra : 'Состав примерный, можно менять'); });
        });
        act.appendChild(like);
      }
    }
    var src = $('#itemSource');
    src.textContent = '';
    if (it.url) {
      src.appendChild(document.createTextNode('Фото и цена с сайта магазина. '));
      var a = el('a', null, 'Открыть на сайте'); a.href = it.url; a.target = '_blank'; a.rel = 'noopener';
      src.appendChild(a);
    } else src.textContent = 'Фото и цена из карточки магазина на Яндекс Картах.';
    openSheet('sheetItem', opener);
  }
  function renderSizes() {
    each($('#itemSizes').children, function (b) { radio(b, b.__s === curSize); });
    var it = curItem;
    $('#itemPrice').textContent = money(curSize ? curSize.p : it.from) + (it.kind === 'stem' ? ' за ветку' : '');
  }

  /* ---------- оценка ---------- */
  var rating = 0, reasons = [];
  var REASONS = ['Долгое ожидание', 'Букет не понравился', 'Цветы быстро завяли', 'Обслуживание', 'Цена'];
  function buildRate() {
    var stars = $('#stars');
    for (var i = 1; i <= 5; i++) (function (v) {
      var b = el('button', 'star-btn'); b.type = 'button';
      b.setAttribute('aria-label', v + ' из 5');
      b.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.2l2.6 5.4 5.9.8-4.3 4.1 1 5.9L12 16.6l-5.2 2.8 1-5.9-4.3-4.1 5.9-.8z"/></svg>';
      b.addEventListener('click', function () { setRating(v); });
      stars.appendChild(b);
    })(i);
    var links = $('#rateLinks'), small = $('#rateMapLinks');
    S.reviews.forEach(function (r, i) {
      var a = el('a', 'rate-link');
      a.href = r.href; a.target = '_blank'; a.rel = 'noopener';
      a.appendChild(el('span', null, 'Оценить на ' + (r.name === '2ГИС' ? '2ГИС' : 'Яндекс Картах')));
      a.appendChild(el('span', 'rate-link__val', '★ ' + r.value));
      links.appendChild(a);
      var s = el('a', null, r.name);
      s.href = r.href; s.target = '_blank'; s.rel = 'noopener';
      if (i) small.appendChild(document.createTextNode(' или '));
      small.appendChild(s);
    });
    var rc = $('#rateReasons');
    REASONS.forEach(function (t) {
      var b = el('button', 'chip', t); b.type = 'button';
      b.setAttribute('role', 'checkbox');
      b.setAttribute('aria-checked', 'false');
      b.addEventListener('click', function () {
        var k = reasons.indexOf(t);
        if (k > -1) reasons.splice(k, 1); else reasons.push(t);
        b.setAttribute('aria-checked', k > -1 ? 'false' : 'true');
        updateSend();
      });
      rc.appendChild(b);
    });
    $('#rateText').addEventListener('input', updateSend);
    $('#sendTg').addEventListener('click', function () {
      var text = feedbackText();
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(function () { $('#rateCopied').hidden = false; }).catch(function () {});
    });
  }
  function feedbackText() {
    var t = (DEMO ? 'Отзыв с демо-страницы SmartLink. ' : 'Отзыв со страницы в магазине. ') + 'Оценка: ' + rating + ' из 5.';
    if (reasons.length) t += ' Что не так: ' + reasons.join(', ').toLowerCase() + '.';
    var c = $('#rateText').value.trim();
    if (c) t += ' ' + c;
    return t;
  }
  function updateSend() {
    $('#sendWa').href = 'https://wa.me/' + S.manager.whatsapp + '?text=' + encodeURIComponent(feedbackText());
    $('#sendTg').href = 'https://t.me/' + S.manager.telegram;
  }
  function setRating(v) {
    rating = v;
    each($('#stars').children, function (b, i) { b.classList.toggle('is-on', i < v); b.setAttribute('aria-pressed', i < v ? 'true' : 'false'); });
    $('#rateGood').hidden = v < 5;
    $('#rateBad').hidden = v >= 5;
    updateSend();
  }

  /* ---------- о магазине ---------- */
  function buildAbout() {
    function nowThere() {
      try {
        var p = new Intl.DateTimeFormat('ru-RU', { timeZone: S.timezone, hour: '2-digit', minute: '2-digit', hour12: false }).formatToParts(new Date());
        var h = +p.filter(function (x) { return x.type === 'hour'; })[0].value, m = +p.filter(function (x) { return x.type === 'minute'; })[0].value;
        return (h % 24) * 60 + m;
      } catch (e) { var d = new Date(); return d.getHours() * 60 + d.getMinutes(); }
    }
    function mins(s) { var a = s.split(':'); return +a[0] * 60 + +a[1]; }
    var t = nowThere(), open = t >= mins(S.hours.open) && t < mins(S.hours.close);
    var txt = open ? 'Открыто до ' + S.hours.close : 'Закрыто, откроемся в ' + S.hours.open.replace(/^0/, '');
    var st = $('#openStatus');
    st.textContent = txt;
    st.classList.toggle('is-closed', !open);
    var top = $('#topStatus');
    top.textContent = open ? 'Открыто до ' + S.hours.close : 'Закрыто';
    top.classList.toggle('is-closed', !open);
    $('#hoursText').textContent = S.hours.text;
    $('#addrText').textContent = S.address + ', ' + S.place;
    $('#addrLink').href = S.links.route;
    $('#phoneText').textContent = S.phone.text;
    $('#phoneLink').href = S.phone.href;
    var so = $('#socials');
    [['Telegram', S.links.telegram], ['WhatsApp', S.links.whatsapp], ['MAX', S.links.max], ['Сайт', S.links.site]].forEach(function (x) {
      if (!x[1]) return;
      var a = el('a', 'social', x[0]);
      a.href = x[1]; a.target = '_blank'; a.rel = 'noopener';
      so.appendChild(a);
    });
    var dl = $('#services');
    S.services.forEach(function (s) {
      var d = el('div');
      d.appendChild(el('dt', null, s.title));
      d.appendChild(el('dd', null, s.text));
      dl.appendChild(d);
    });
    var mb = $('#madeBy');
    mb.textContent = S.madeBy.name; mb.href = S.madeBy.href;
  }

  /* ---------- уведомление ---------- */
  var toastTimer;
  function toast(text, action, fn) {
    var t = $('#toast');
    t.textContent = text;
    if (action) {
      var b = el('button', null, action);
      b.type = 'button';
      b.addEventListener('click', function () { t.hidden = true; fn(); });
      t.appendChild(b);
    }
    t.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.hidden = true; }, action ? 5000 : 3000);
  }

  /* ---------- состояние при обновлении страницы на Claude ---------- */
  var hot = window.claude && window.claude.hot, startTab = null, started = false, built = false;
  function applyHot(d) {
    if (!d || typeof d !== 'object') return false;
    var got = false;
    if (d.counts && typeof d.counts === 'object') {
      state.counts = {};
      Object.keys(d.counts).forEach(function (id) { var n = d.counts[id] | 0; if (byId[id] && n > 0) state.counts[id] = Math.min(101, n); });
      got = true;
    }
    if (wrapById[d.wrap]) state.wrap = d.wrap;
    if (d.len === 50 || d.len === 60) state.len = d.len;
    if (d.card && typeof d.card === 'object') state.card = { occasion: d.card.occasion || null, text: String(d.card.text || '') };
    if (TABS[d.tab]) startTab = d.tab;
    return got;
  }
  if (hot && hot.snapshot) {
    try { hot.snapshot(function () { return { counts: state.counts, wrap: state.wrap, len: state.len, card: state.card, tab: curTab }; }); } catch (e) { /* без снимка */ }
  }
  window.addEventListener('hashchange', function () { if (!built) return; var t = tabFromHash(); if (t !== curTab) setTab(t, true); });

  /* ---------- запуск ---------- */
  progress(0.1);
  var fontsReady = document.fonts && document.fonts.load ? Promise.race([document.fonts.load('300 20px Onest').catch(function () {}), new Promise(function (r) { setTimeout(r, 700); })]) : Promise.resolve();
  function start(d) {
    if (started) {
      /* снимок пришёл позже запуска: возвращаем букет и открытку */
      if (applyHot(d) && built) { renderCard(); update(true); }
      return;
    }
    started = true;
    applyHot(d);
    boot();
  }
  if (hot && hot.ready) { try { hot.ready(start); } catch (e) { start({}); } setTimeout(function () { start({}); }, 1500); }
  else start((hot && hot.data) || {});

  function boot() { Promise.all([loadStock(), fontsReady]).catch(function () {}).then(function () {
    progress(0.35);
    buildRail();
    buildOptions();
    buildCatalog();
    buildBudget();
    buildRate();
    buildAbout();
    renderCard();
    setTab(location.hash ? tabFromHash() : (startTab || 'build'), true);
    update(true);
    built = true;
    /* фото для текущего букета и упаковок, остальное догрузим в простое */
    var first = scene.files().concat(PB.filesFor([], 'white'), PB.filesFor([], 'pink'));
    var done = 0;
    first.forEach(function (n) { var c = PB.img(n); if (c.ok) done++; else c.wait.push(function () { done++; progress(0.35 + 0.6 * done / first.length); }); });
    PB.preload(first, 3500).then(function () {
      resize();
      hideLoader();
      var rest = ['rose-red', 'rose-pink', 'rose-white', 'peony-blush', 'sprayrose', 'hydrangea', 'peony-fuchsia', 'reflex-white', 'carnation', 'spraychrys', 'spider', 'reflex-pink', 'french-red'];
      (function idle() {
        var t = rest.shift();
        if (!t) return;
        PB.img('h-' + t + '.webp');
        (window.requestIdleCallback || function (fn) { return setTimeout(fn, 200); })(idle);
      })();
    });
  }); }
  window.CVET = { shareImage: shareImage, state: state, scene: scene, setTab: setTab, openItem: function (id) { var it = ITEMS.filter(function (x) { return x.id === id; })[0]; if (it) openItem(it); } };
  var rt;
  window.addEventListener('resize', function () { clearTimeout(rt); rt = setTimeout(function () { resize(); redrawMinis(); }, 120); });
})();
