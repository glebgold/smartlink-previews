/* Цветочник: логика страницы. Без заказов и оплаты: букет собирают, показывают флористу, платят на кассе. */
(function () {
  'use strict';
  var S = window.SHOP, F = window.Flowers, B = window.Bouquet;
  var NB = ' ';
  var DPR = Math.min(2, window.devicePixelRatio || 1);
  var reduceMotion = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  function $(s, r) { return (r || document).querySelector(s); }
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  function money(n) { return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, NB) + NB + '₽'; }
  function plural(n, f) { var a = Math.abs(n) % 100, b = a % 10; if (a > 10 && a < 20) return f[2]; if (b > 1 && b < 5) return f[1]; if (b === 1) return f[0]; return f[2]; }
  function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }

  var byId = {}, CAT = {};
  S.flowers.forEach(function (f) {
    f.inStock = true;
    byId[f.id] = f;
    CAT[f.id] = { type: f.type, pal: f.pal, cm: f.cm, accent: !!f.accent };
  });

  /* ---------- состояние ---------- */
  var KEY = 'cvetochnik.bouquet.v1';
  var state = { counts: {}, wrap: 'film', ribbon: 'blush', len: 50, card: { occasion: null, text: '' } };
  try {
    var saved = JSON.parse(localStorage.getItem(KEY) || 'null');
    if (saved && Date.now() - saved.t < 6 * 3600 * 1000) {
      state.counts = saved.counts || {};
      state.wrap = saved.wrap || state.wrap;
      state.ribbon = saved.ribbon || state.ribbon;
      state.len = saved.len === 60 ? 60 : 50;
      state.card = saved.card || state.card;
      Object.keys(state.counts).forEach(function (id) { if (!byId[id] || !(state.counts[id] > 0)) delete state.counts[id]; });
    }
  } catch (e) { /* хранилище недоступно */ }
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify({ t: Date.now(), counts: state.counts, wrap: state.wrap, ribbon: state.ribbon, len: state.len, card: state.card })); } catch (e) { /* нет места */ }
  }

  function unitPrice(f) { if (f.price == null) return null; return f.price60 && state.len === 60 ? f.price60 : f.price; }
  function summary(counts) {
    var sum = 0, stems = 0, sprigs = 0, unknown = [], heads = 0, top = null;
    Object.keys(counts).forEach(function (id) {
      var n = counts[id], f = byId[id];
      if (!n || !f) return;
      heads += n;
      if (f.accent) sprigs += n; else { stems += n; if (!top || n > counts[top]) top = id; }
      var p = unitPrice(f);
      if (p == null) unknown.push(f); else sum += p * n;
    });
    return { sum: sum, stems: stems, sprigs: sprigs, unknown: unknown, heads: heads, top: top };
  }
  function hasRoses(counts) { return Object.keys(counts).some(function (id) { return counts[id] > 0 && byId[id].price60; }); }

  /* состав словами: «3 вишнёвые хризантемы, 2 гортензии» */
  function compText(counts) {
    return Object.keys(counts).filter(function (id) { return counts[id] > 0; }).map(function (id) {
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
  function warmSprites(done) {
    var jobs = S.flowers.map(function (f) { return f; }), i = 0;
    (function step() {
      var tEnd = performance.now() + 12;
      while (i < jobs.length && performance.now() < tEnd) {
        var f = jobs[i++];
        F.sprite(f.type, f.pal, 0, 100);
      }
      progress(0.2 + 0.75 * i / jobs.length);
      if (i < jobs.length) setTimeout(step, 0); else done();
    })();
  }
  function hideLoader() {
    var wait = Math.max(0, (reduceMotion ? 300 : 1400) - (performance.now() - t0));
    setTimeout(function () {
      progress(1);
      loader.classList.add('is-done');
      setTimeout(function () { loader.remove(); }, 600);
    }, wait);
  }

  /* ---------- сцена ---------- */
  var scene = new B.Scene(CAT);
  var cv = $('#stage'), ctx = cv.getContext('2d'), stageWrap = $('#stageWrap');
  var W = 0, H = 0, kCur = 0, raf = 0;
  function resize() {
    var r = cv.getBoundingClientRect();
    W = Math.round(r.width * DPR); H = Math.round(r.height * DPR);
    if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; }
    kCur = 0;
    redraw();
  }
  function redraw() { if (!raf) raf = requestAnimationFrame(frame); }
  function frame(now) {
    raf = 0;
    if (!W) return;
    scene.draw(ctx, { w: W, h: H, dpr: DPR, k: kCur || undefined, padB: 54 * DPR, ruler: true, now: reduceMotion ? 1e12 : now, labelBg: '#fcf4f5' });
    var target = scene.kFit || kCur;
    if (!kCur) kCur = target;
    var moving = Math.abs(target - kCur) / target > 0.004;
    if (moving) kCur += (target - kCur) * (reduceMotion ? 1 : 0.16);
    if (scene.busy(now) || moving) redraw();
  }

  function syncScene(full) {
    scene.wrap = state.wrap;
    scene.ribbon = state.ribbon;
    scene.stemLen = hasRoses(state.counts) && state.len === 60 ? 19 : 14;
    scene.set(state.counts, full);
    redraw();
  }

  /* ---------- лента цветов ---------- */
  var rail = $('#rail'), cards = {};
  function thumb(f) {
    var box = el('div', 'fl__img'), c = document.createElement('canvas');
    var size = Math.round(112 * DPR);
    c.width = c.height = size;
    box.appendChild(c);
    var spr = F.sprite(f.type, f.pal, 0, size * 0.4);
    var x = c.getContext('2d'), sc = size * 0.4 / spr.R;
    x.imageSmoothingQuality = 'high';
    x.drawImage(spr, size / 2 - spr.width * sc / 2, size / 2 - spr.height * sc / 2 + size * 0.02, spr.width * sc, spr.height * sc);
    return box;
  }
  function buildRail() {
    rail.textContent = '';
    var group = null;
    S.flowers.forEach(function (f) {
      if (f.group !== group) {
        group = f.group;
        var g = el('div', 'rail__group', group);
        g.setAttribute('aria-hidden', 'true');
        rail.appendChild(g);
      }
      var card = el('div', 'fl');
      card.setAttribute('role', 'listitem');
      var pick = el('button', 'fl__pick');
      pick.type = 'button';
      pick.appendChild(thumb(f));
      pick.appendChild(el('span', 'fl__name', f.name));
      var price = el('span', 'fl__price');
      pick.appendChild(price);
      card.appendChild(pick);
      if (f.tag) card.appendChild(el('span', 'fl__tag', f.tag));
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
      cards[f.id] = { card: card, num: num, minus: minus, plus: plus, price: price, pick: pick, step: step, out: out };
      rail.appendChild(card);
    });
    $('#stockNote').textContent = S.stock && S.stock.updated ? 'на ' + S.stock.updated : '';
  }
  function renderRail() {
    S.flowers.forEach(function (f) {
      var c = cards[f.id], n = state.counts[f.id] || 0, p = unitPrice(f);
      c.num.textContent = n;
      c.minus.disabled = n === 0;
      c.card.classList.toggle('is-on', n > 0);
      c.card.classList.toggle('is-out', !f.inStock);
      c.plus.disabled = !f.inStock;
      c.pick.disabled = !f.inStock;
      c.out.hidden = f.inStock;
      c.step.hidden = !f.inStock && n === 0;
      c.price.innerHTML = '';
      if (p == null) c.price.appendChild(el('small', null, 'цену назовёт флорист'));
      else {
        c.price.appendChild(document.createTextNode(money(p) + ' '));
        c.price.appendChild(el('small', null, f.price60 ? state.len + NB + 'см' : 'за ветку'));
      }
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
  function radio(btn, on) { btn.setAttribute('role', 'radio'); btn.setAttribute('aria-checked', on ? 'true' : 'false'); }
  function buildOptions() {
    var seg = $('#lengthSeg');
    [50, 60].forEach(function (L) {
      var b = el('button', null, L + NB + 'см'); b.type = 'button';
      b.dataset.len = L;
      b.addEventListener('click', function () { state.len = L; update(); });
      seg.appendChild(b);
    });
    var wc = $('#wrapChips');
    S.wraps.forEach(function (w) {
      var b = el('button', 'chip'); b.type = 'button';
      var sw = el('span', 'chip__sw');
      var pal = B.WRAPS[w.id];
      sw.style.background = pal ? pal.base : 'repeating-linear-gradient(45deg,#fff 0 3px,#e5d3d6 3px 4px)';
      b.appendChild(sw);
      b.appendChild(document.createTextNode(w.name));
      b.dataset.wrap = w.id;
      b.addEventListener('click', function () { state.wrap = w.id; update(); });
      wc.appendChild(b);
    });
    var rd = $('#ribbonDots');
    S.ribbons.forEach(function (r) {
      var b = el('button', 'dot'); b.type = 'button';
      b.style.background = 'linear-gradient(135deg,' + F.tone(r.color, 0.35) + ',' + r.color + ' 55%,' + F.tone(r.color, -0.2) + ')';
      b.setAttribute('aria-label', 'Лента: ' + r.name.toLowerCase());
      b.dataset.ribbon = r.id;
      b.addEventListener('click', function () { state.ribbon = r.id; update(); });
      rd.appendChild(b);
    });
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
    Array.prototype.forEach.call($('#lengthSeg').children, function (b) { radio(b, +b.dataset.len === state.len); });
    Array.prototype.forEach.call($('#wrapChips').children, function (b) { radio(b, b.dataset.wrap === state.wrap); });
    Array.prototype.forEach.call($('#ribbonDots').children, function (b) { radio(b, b.dataset.ribbon === state.ribbon); });
  }
  function renderCard() {
    Array.prototype.forEach.call($('#occasionChips').children, function (b) { radio(b, b.dataset.occ === state.card.occasion); });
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
    Array.prototype.forEach.call($('#wishList').children, function (b) { radio(b, b.textContent === t); });
  }

  /* ---------- сводка, подсказки, панель ---------- */
  function wrapName(id) { var w = S.wraps.filter(function (x) { return x.id === id; })[0]; return w ? w.name : ''; }
  function ribbonName(id) { var r = S.ribbons.filter(function (x) { return x.id === id; })[0]; return r ? r.name : ''; }

  function renderMeta() {
    var s = summary(state.counts), meta = $('#stageMeta');
    stageWrap.classList.toggle('has-flowers', s.heads > 0);
    $('#stageEmpty').hidden = s.heads > 0;
    $('#stageTools').hidden = s.heads === 0;
    meta.textContent = '';
    if (s.heads) {
      var m = scene.metrics();
      var b1 = el('b', null, s.stems + NB + plural(s.stems, ['цветок', 'цветка', 'цветов']));
      meta.appendChild(b1);
      if (s.sprigs) meta.appendChild(document.createTextNode(' и ' + s.sprigs + NB + plural(s.sprigs, ['веточка', 'веточки', 'веточек']) + ' зелени'));
      meta.appendChild(document.createTextNode(', диаметр около '));
      meta.appendChild(el('b', null, m.diameter + NB + 'см'));
    }
    /* нечётное число */
    var odd = $('#oddHint');
    if (s.stems >= 2 && s.stems <= 20 && s.stems % 2 === 0 && s.top) {
      var f = byId[s.top];
      $('#oddText').textContent = 'Сейчас ' + s.stems + NB + plural(s.stems, ['цветок', 'цветка', 'цветов']) + '. Для подарка принято нечётное число, чётное приносят на памятные даты.';
      $('#oddAdd').textContent = 'Добавить ' + f.acc;
      $('#oddAdd').disabled = !f.inStock;
      odd.hidden = false;
    } else odd.hidden = true;

    /* нижняя панель */
    $('#barCount').textContent = s.heads ? s.stems + NB + plural(s.stems, ['цветок', 'цветка', 'цветов']) + (state.wrap !== 'none' ? ', ' + wrapName(state.wrap).toLowerCase() : ', без упаковки') : 'Букет пока пустой';
    var tot = $('#barTotal');
    tot.textContent = '';
    if (s.heads) {
      tot.appendChild(document.createTextNode(money(s.sum)));
      if (s.unknown.length || state.wrap !== 'none') tot.appendChild(el('small', null, ' + ' + (s.unknown.length ? 'акценты' : 'упаковка')));
    }
    $('#btnFlorist').disabled = !s.heads;
  }

  function update(full) {
    syncScene(full);
    renderRail();
    renderOptions();
    renderMeta();
    renderCare($('#careBox'), $('#careLead'));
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

  /* ---------- уход ---------- */
  function careKinds(counts) {
    var seen = {}, list = [];
    Object.keys(counts).forEach(function (id) {
      if (!(counts[id] > 0)) return;
      var key = byId[id].care, c = S.care[key];
      if (c && !seen[key]) { seen[key] = 1; list.push(c); }
    });
    return list;
  }
  function renderCare(box, lead) {
    box.textContent = '';
    var kinds = careKinds(state.counts);
    if (!kinds.length) {
      if (lead) lead.textContent = 'Добавьте цветы, и здесь появятся советы именно для вашего букета.';
      var ul0 = el('ul', 'tips');
      S.care.common.forEach(function (t) { ul0.appendChild(el('li', null, t)); });
      box.appendChild(ul0);
      return;
    }
    var minD = Math.min.apply(0, kinds.map(function (k) { return k.days[0]; }));
    var maxD = Math.min.apply(0, kinds.map(function (k) { return k.days[1]; }));
    if (lead) lead.textContent = 'При обычном уходе букет простоит ' + minD + '–' + maxD + ' ' + plural(maxD, ['день', 'дня', 'дней']) + '. Полоска показывает, сколько держится каждый цветок.';
    var life = el('div', 'life');
    var MAXD = 21;
    kinds.forEach(function (k) {
      var row = el('div', 'life__row');
      row.appendChild(el('span', null, k.name));
      var barEl = el('span', 'life__bar');
      var fill = el('i');
      fill.style.left = '0';
      fill.style.width = (k.days[1] / MAXD * 100) + '%';
      fill.style.background = 'linear-gradient(90deg, #56704b ' + (k.days[0] / k.days[1] * 100) + '%, #a9bc98 100%)';
      barEl.appendChild(fill);
      row.appendChild(barEl);
      row.appendChild(el('span', 'life__days', k.days[0] + '–' + k.days[1] + NB + 'дн.'));
      life.appendChild(row);
    });
    box.appendChild(life);
    var ul = el('ul', 'tips');
    kinds.forEach(function (k) { k.tips.forEach(function (t) { ul.appendChild(el('li', null, t)); }); });
    S.care.common.forEach(function (t) { ul.appendChild(el('li', null, t)); });
    box.appendChild(ul);
  }

  /* ---------- экран для флориста ---------- */
  var florist = $('#florist'), fCanvas = $('#floristCanvas'), wakeLock = null, fScene = null;
  function renderFloristStage() {
    var r = fCanvas.getBoundingClientRect();
    var w = Math.round(r.width * DPR), h = Math.round(r.height * DPR);
    fCanvas.width = w; fCanvas.height = h;
    fScene = new B.Scene(CAT);
    fScene.seed = scene.seed;
    fScene.wrap = state.wrap; fScene.ribbon = state.ribbon; fScene.stemLen = scene.stemLen;
    fScene.heads = scene.heads.map(function (hd) { return Object.assign({}, hd, { fx: null, fy: null, born: 0, t0: 0 }); });
    fScene.draw(fCanvas.getContext('2d'), { w: w, h: h, dpr: DPR, ruler: true, static: true, labelBg: '#fcf4f5' });
  }
  function openFlorist() {
    var s = summary(state.counts);
    if (!s.heads) return;
    florist.hidden = false;
    document.body.style.overflow = 'hidden';
    renderFloristStage();
    var spec = $('#spec');
    spec.textContent = '';
    Object.keys(state.counts).forEach(function (id) {
      var n = state.counts[id], f = byId[id];
      if (!n) return;
      var tr = el('tr');
      tr.appendChild(el('td', null, n + NB + 'шт'));
      var name = el('td', null, cap(n === 1 ? f.forms[0] : f.forms[1]));
      if (f.price60) name.appendChild(el('small', null, 'длина ' + state.len + NB + 'см'));
      tr.appendChild(name);
      var p = unitPrice(f);
      tr.appendChild(el('td', null, p == null ? 'по прайсу' : money(p * n)));
      spec.appendChild(tr);
    });
    var tr2 = el('tr');
    tr2.appendChild(el('td', null, ''));
    var wr = el('td', null, state.wrap === 'none' ? 'Без упаковки' : 'Упаковка: ' + wrapName(state.wrap).toLowerCase());
    wr.appendChild(el('small', null, 'Лента: ' + ribbonName(state.ribbon).toLowerCase()));
    tr2.appendChild(wr);
    tr2.appendChild(el('td', null, state.wrap === 'none' ? '' : 'по прайсу'));
    spec.appendChild(tr2);
    var t = (state.card.text || '').trim(), cardEl = $('#floristCard');
    cardEl.hidden = !t;
    cardEl.textContent = '';
    if (t) { cardEl.appendChild(el('small', null, 'Текст для открытки')); cardEl.appendChild(document.createTextNode(t)); }
    var total = $('#floristTotal');
    total.textContent = '';
    total.appendChild(el('span', null, 'Цветы'));
    total.appendChild(el('span', null, money(s.sum)));
    var notes = [];
    if (s.unknown.length) notes.push(cap(s.unknown.map(function (f) { return f.name.toLowerCase(); }).join(', ')) + ': цену назовёт флорист.');
    if (state.wrap !== 'none') notes.push('Упаковку и ленту флорист добавит к сумме.');
    notes.push('Цены за ветку по прайсу магазина, оплата на кассе.');
    $('#floristNote').textContent = notes.join(' ');
    var care = $('#floristCare');
    care.textContent = '';
    care.appendChild(el('h3', null, 'Дома'));
    var box = el('div', 'care');
    renderCare(box, null);
    care.appendChild(box);
    florist.scrollTop = 0;
    if (navigator.wakeLock && navigator.wakeLock.request) navigator.wakeLock.request('screen').then(function (l) { wakeLock = l; }).catch(function () {});
    if (!history.state || !history.state.florist) history.pushState({ florist: 1 }, '');
    $('#floristBack').focus({ preventScroll: true });
  }
  function closeFlorist(fromPop) {
    if (florist.hidden) return;
    florist.hidden = true;
    document.body.style.overflow = '';
    if (wakeLock) { wakeLock.release().catch(function () {}); wakeLock = null; }
    if (!fromPop && history.state && history.state.florist) history.back();
  }
  $('#btnFlorist').addEventListener('click', openFlorist);
  $('#floristBack').addEventListener('click', function () { closeFlorist(); });
  $('#btnBack2').addEventListener('click', function () { closeFlorist(); });
  window.addEventListener('popstate', function () { closeFlorist(true); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeFlorist(); });

  /* картинка букета, чтобы отправить близким */
  function shareImage() {
    var s = summary(state.counts);
    var Wc = 1080, Hc = 1440, c = document.createElement('canvas');
    c.width = Wc; c.height = Hc;
    var x = c.getContext('2d');
    var g = x.createRadialGradient(Wc / 2, 520, 60, Wc / 2, 560, 900);
    g.addColorStop(0, '#fffdfd'); g.addColorStop(0.6, '#fbf1f2'); g.addColorStop(1, '#f1dfe2');
    x.fillStyle = g; x.fillRect(0, 0, Wc, Hc);
    x.fillStyle = '#3a2a2e';
    x.textAlign = 'center';
    x.font = '300 44px Onest, system-ui, sans-serif';
    x.fillText('ц в е т о ч н и к', Wc / 2, 88);
    var sc = new B.Scene(CAT);
    sc.seed = scene.seed; sc.wrap = state.wrap; sc.ribbon = state.ribbon; sc.stemLen = scene.stemLen;
    sc.heads = scene.heads.map(function (hd) { return Object.assign({}, hd, { fx: null, fy: null, born: 0, t0: 0 }); });
    var layer = document.createElement('canvas');
    layer.width = Wc; layer.height = 960;
    sc.draw(layer.getContext('2d'), { w: Wc, h: 960, dpr: 2.2, ruler: true, static: true, labelBg: '#fcf3f4' });
    x.drawImage(layer, 0, 120);
    x.textAlign = 'left';
    x.fillStyle = '#3a2a2e';
    x.font = '600 64px Onest, system-ui, sans-serif';
    x.fillText(money(s.sum), 80, 1160);
    var pw = x.measureText(money(s.sum)).width;
    x.font = '400 32px Onest, system-ui, sans-serif';
    x.fillStyle = '#6f5a60';
    x.fillText(s.unknown.length || state.wrap !== 'none' ? 'за цветы, упаковка отдельно' : 'за цветы', 80 + pw + 20, 1160);
    x.fillStyle = '#3a2a2e';
    x.font = '400 38px Onest, system-ui, sans-serif';
    var lines = wrapText(x, cap(compText(state.counts)), Wc - 160);
    var y = 1232;
    lines.slice(0, 3).forEach(function (l) { x.fillText(l, 80, y); y += 50; });
    x.font = '400 32px Onest, system-ui, sans-serif';
    x.fillStyle = '#6f5a60';
    x.fillText((state.wrap === 'none' ? 'Без упаковки' : wrapName(state.wrap)) + ', лента ' + ribbonName(state.ribbon).toLowerCase(), 80, y + 2);
    x.textAlign = 'center';
    x.font = '400 28px Onest, system-ui, sans-serif';
    x.fillText('Цветочник, Калининград, ' + S.address, Wc / 2, Hc - 48);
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

  /* ---------- маленькие букеты для идей и бюджета ---------- */
  function miniBouquet(canvas, parts, wrap, ribbon, seed) {
    var r = canvas.getBoundingClientRect();
    var w = Math.round((r.width || 200) * DPR), h = Math.round((r.height || 240) * DPR);
    canvas.width = w; canvas.height = h;
    var sc = new B.Scene(CAT);
    sc.seed = seed || 11; sc.wrap = wrap; sc.ribbon = ribbon; sc.hand = false;
    sc.set(parts, true);
    sc.draw(canvas.getContext('2d'), { w: w, h: h, dpr: DPR, static: true, hand: false });
    return sc.metrics();
  }
  var io = 'IntersectionObserver' in window ? new IntersectionObserver(function (entries) {
    entries.forEach(function (e) { if (e.isIntersecting && e.target.__draw) { e.target.__draw(); e.target.__draw = null; io.unobserve(e.target); } });
  }, { rootMargin: '200px 300px' }) : null;
  function lazyDraw(canvas, fn) { if (io) { canvas.__draw = fn; io.observe(canvas); } else fn(); }

  function loadParts(parts, wrap, ribbon, label) {
    state.counts = {};
    Object.keys(parts).forEach(function (id) { if (byId[id]) state.counts[id] = parts[id]; });
    if (wrap) state.wrap = wrap;
    if (ribbon) state.ribbon = ribbon;
    update(true);
    document.getElementById('builder').scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' });
    if (label) toast(label);
  }

  function partsPrice(parts) {
    var sum = 0, unknown = [];
    Object.keys(parts).forEach(function (id) { var p = unitPrice(byId[id]); if (p == null) unknown.push(byId[id]); else sum += p * parts[id]; });
    return { sum: sum, unknown: unknown };
  }

  function buildIdeas() {
    var list = $('#ideaList');
    S.ideas.forEach(function (idea, i) {
      var card = el('article', 'idea');
      card.setAttribute('role', 'listitem');
      var img = el('div', 'idea__img'), c = document.createElement('canvas');
      c.setAttribute('role', 'img');
      c.setAttribute('aria-label', idea.name);
      img.appendChild(c);
      card.appendChild(img);
      var body = el('div', 'idea__body');
      body.appendChild(el('h3', 'idea__name', idea.name));
      body.appendChild(el('p', 'idea__comp', cap(compText(idea.parts)) + (idea.note ? ' (' + idea.note + ')' : '')));
      var pp = partsPrice(idea.parts), price = el('div', 'idea__price', money(pp.sum) + ' ');
      price.appendChild(el('small', null, 'за цветы' + (pp.unknown.length ? ', ' + pp.unknown.map(function (f) { return f.name.toLowerCase(); }).join(', ') + ' отдельно' : '')));
      body.appendChild(price);
      var missing = Object.keys(idea.parts).filter(function (id) { return !byId[id].inStock; });
      if (missing.length) body.appendChild(el('p', 'idea__comp', 'Сегодня нет: ' + missing.map(function (id) { return byId[id].name.toLowerCase(); }).join(', ') + '. Флорист предложит замену.'));
      var go = el('button', 'btn btn--soft btn--small', 'Собрать такой');
      go.type = 'button';
      go.addEventListener('click', function () { loadParts(idea.parts, idea.wrap, idea.ribbon, 'Открыли «' + idea.name + '», можно менять'); });
      body.appendChild(go);
      card.appendChild(body);
      list.appendChild(card);
      lazyDraw(c, function () { miniBouquet(c, idea.parts, idea.wrap, idea.ribbon, 101 + i); });
    });
  }

  /* ---------- подбор под бюджет ---------- */
  var budgetValue = 0;
  function pickAvail(part) {
    var ids = [part.id].concat(part.alt || []);
    for (var i = 0; i < ids.length; i++) { var f = byId[ids[i]]; if (f && f.inStock && unitPrice(f) != null) return f; }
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
    return { name: recipe.name, counts: counts, cost: cost(), wrap: recipe.wrap, ribbon: recipe.ribbon };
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
    Array.prototype.forEach.call($('#budgetChips').children, function (b) { radio(b, +b.dataset.v === v); });
    var list = $('#budgetList');
    list.textContent = '';
    var vs = S.budget.recipes.map(function (r) { return variantFor(r, v); }).filter(Boolean);
    if (!vs.length) {
      var cheapest = S.flowers.filter(function (f) { return f.inStock && unitPrice(f) != null; }).sort(function (a, b) { return unitPrice(a) - unitPrice(b); })[0];
      var n = cheapest ? Math.floor(v / unitPrice(cheapest)) : 0;
      list.appendChild(el('p', 'variants__empty', n >= 1 ? 'На эту сумму получится ' + n + NB + plural(n, cheapest.forms) + '. Добавьте их в конструкторе выше.' : 'Сумма меньше цены одного цветка. Попробуйте больше.'));
      return;
    }
    vs.forEach(function (vr, i) {
      var card = el('article', 'variant');
      card.setAttribute('role', 'listitem');
      var img = el('div', 'variant__img'), c = document.createElement('canvas');
      c.setAttribute('role', 'img');
      c.setAttribute('aria-label', vr.name);
      img.appendChild(c);
      card.appendChild(img);
      var body = el('div', 'variant__body');
      body.appendChild(el('h3', 'variant__name', vr.name));
      body.appendChild(el('p', 'variant__comp', cap(compText(vr.counts))));
      var pr = el('div', 'variant__price', money(vr.cost));
      body.appendChild(pr);
      var dia = el('p', 'variant__comp', '');
      body.appendChild(dia);
      var go = el('button', 'btn btn--soft btn--small', 'Собрать такой');
      go.type = 'button';
      go.addEventListener('click', function () { loadParts(vr.counts, vr.wrap, vr.ribbon, 'Вариант «' + vr.name + '» в конструкторе'); });
      body.appendChild(go);
      card.appendChild(body);
      list.appendChild(card);
      requestAnimationFrame(function () {
        var m = miniBouquet(c, vr.counts, vr.wrap, vr.ribbon, 300 + i);
        dia.textContent = 'Диаметр около ' + m.diameter + NB + 'см, упаковка не входит';
      });
    });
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
    var t = 'Отзыв со страницы в магазине. Оценка: ' + rating + ' из 5.';
    if (reasons.length) t += ' Что не так: ' + reasons.join(', ').toLowerCase() + '.';
    var c = $('#rateText').value.trim();
    if (c) t += ' ' + c;
    return t;
  }
  function updateSend() {
    var text = encodeURIComponent(feedbackText());
    $('#sendWa').href = 'https://wa.me/' + S.manager.whatsapp + '?text=' + text;
    $('#sendTg').href = 'https://t.me/' + S.manager.telegram;
  }
  function setRating(v) {
    rating = v;
    Array.prototype.forEach.call($('#stars').children, function (b, i) { b.classList.toggle('is-on', i < v); b.setAttribute('aria-pressed', i < v ? 'true' : 'false'); });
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
        return h * 60 + m;
      } catch (e) { var d = new Date(); return d.getHours() * 60 + d.getMinutes(); }
    }
    function mins(s) { var a = s.split(':'); return +a[0] * 60 + +a[1]; }
    var t = nowThere(), open = t >= mins(S.hours.open) && t < mins(S.hours.close);
    var st = $('#openStatus');
    st.textContent = open ? 'Открыто до ' + S.hours.close : 'Закрыто';
    st.classList.toggle('is-closed', !open);
    $('#hoursText').textContent = S.hours.text;
    $('#addrText').textContent = S.address + ', ' + S.place;
    $('#addrLink').href = S.links.route;
    $('#phoneText').textContent = S.phone.text;
    $('#phoneLink').href = S.phone.href;
    var facts = $('#facts');
    S.facts.forEach(function (f) { facts.appendChild(el('li', null, f)); });
    var so = $('#socials');
    [['Telegram', S.links.telegram], ['WhatsApp', S.links.whatsapp], ['MAX', S.links.max], ['Сайт', S.links.site]].forEach(function (x) {
      if (!x[1]) return;
      var a = el('a', 'social', x[0]);
      a.href = x[1]; a.target = '_blank'; a.rel = 'noopener';
      so.appendChild(a);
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
      b.style.cssText = 'margin-left:12px;border:0;background:none;color:#f2c5cc;font-weight:600;cursor:pointer;padding:0';
      b.addEventListener('click', function () { t.hidden = true; fn(); });
      t.appendChild(b);
    }
    t.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.hidden = true; }, action ? 5000 : 2600);
  }

  /* ---------- запуск ---------- */
  progress(0.1);
  var fontsReady = document.fonts && document.fonts.load ? Promise.race([document.fonts.load('300 20px Onest'), new Promise(function (r) { setTimeout(r, 700); })]) : Promise.resolve();
  Promise.all([loadStock(), fontsReady]).then(function () {
    warmSprites(function () {
      buildRail();
      buildOptions();
      renderCard();
      buildIdeas();
      buildBudget();
      buildRate();
      buildAbout();
      resize();
      update(true);
      hideLoader();
      /* остальные варианты головок дорисуем в простое */
      var rest = [];
      S.flowers.forEach(function (f) { for (var v = 1; v < 4; v++) rest.push([f, v]); });
      (function idle() {
        var job = rest.shift();
        if (!job) return;
        F.sprite(job[0].type, job[0].pal, job[1], 100);
        (window.requestIdleCallback || function (fn) { return setTimeout(fn, 30); })(idle);
      })();
    });
  });
  window.CVET = { shareImage: shareImage, state: state, scene: scene };
  var rt;
  window.addEventListener('resize', function () { clearTimeout(rt); rt = setTimeout(resize, 120); });
})();
