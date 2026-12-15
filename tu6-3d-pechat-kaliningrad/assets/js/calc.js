/* ТУ6: калькулятор стоимости. Цены берутся из prices.js (собирается из _src/config.json). */
(function () {
  'use strict';
  var T = window.TU6, F = document.getElementById('calc');
  if (!T || !F) return;
  var P = T.prices, PR = P.print, MD = P.model, SC = P.scan;

  // ---------- вспомогательное
  function byId(arr, id) { for (var i = 0; i < arr.length; i++) if (arr[i].id === id) return arr[i]; return arr[0]; }
  function grp(n) { return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ' '); }
  function rub(n) { return grp(n) + ' ₽'; }
  function r50(n) { return Math.round(n / 50) * 50; }
  function plural(n, a, b, c) { var m = n % 10, h = n % 100; return (m === 1 && h !== 11) ? a : (m >= 2 && m <= 4 && (h < 12 || h > 14)) ? b : c; }
  function num(v, d) { v = parseFloat(String(v).replace(',', '.')); return isFinite(v) && v > 0 ? v : d; }
  function fmtG(g) { return g >= 1000 ? (g / 1000).toFixed(1).replace('.', ',') + ' кг' : (g < 10 ? g.toFixed(1).replace('.', ',') : Math.round(g)) + ' г'; }
  function fmtH(h) { return (Math.round(h * 2) / 2).toString().replace('.', ','); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  // ---------- кнопки-варианты из настроек
  function chips(key, name, items, label) {
    var box = F.querySelector('[data-list="' + key + '"]'); if (!box) return;
    box.innerHTML = items.map(function (it, i) {
      return '<label><input type="radio" name="' + name + '" value="' + it.id + '"' + (i === 0 ? ' checked' : '') + '>' +
        '<span class="chip"><b><span>' + esc(it.name) + '</span>' + (label ? label(it) : '') + '</b>' + (it.hint ? '<small>' + esc(it.hint) + '</small>' : '') + '</span></label>';
    }).join('');
  }
  var priceTag = function (m) { return ' <em class="chip__p">' + m.price_g + ' ₽/г</em>'; };
  chips('mat-fdm', 'mat', PR.materials.filter(function (m) { return m.tech === 'fdm'; }), priceTag);
  chips('mat-resin', 'mat', PR.materials.filter(function (m) { return m.tech === 'resin'; }), priceTag);
  chips('fill', 'fill', PR.fill); chips('quality', 'q', PR.quality); chips('post', 'post', PR.post);
  chips('level', 'level', MD.levels, function (l) { return ' <em class="chip__p">' + fmtH(l.hours[0]) + '–' + fmtH(l.hours[1]) + ' ч</em>'; });
  chips('source', 'source', MD.source);
  chips('ssize', 'ssize', SC.sizes); chips('sout', 'sout', SC.output);
  // по умолчанию: обычное заполнение и качество
  function setRadio(name, val) { var el = F.querySelector('input[name="' + name + '"][value="' + val + '"]'); if (el) el.checked = true; }
  setRadio('mat', PR.materials[0].id); setRadio('fill', 'std'); setRadio('q', 'std');

  // подсказка о скидках
  var discTxt = PR.qty.filter(function (t) { return t[1] > 0; }).map(function (t) { return 'от ' + t[0] + ' шт. −' + Math.round(t[1] * 100) + ' %'; }).join(', ');
  var discEl = document.getElementById('disc'); if (discEl) discEl.textContent = discTxt;

  // ---------- значения из адреса страницы (?mode=scan&mat=petg&qty=20 …)
  var Q = new URLSearchParams(location.search);
  ['mode', 'mat', 'fill', 'q', 'post', 'level', 'source', 'ssize', 'sout'].forEach(function (k) { if (Q.get(k)) setRadio(k, Q.get(k)); });
  ['dl', 'dw', 'dh', 'qty'].forEach(function (k) { if (Q.get(k)) F.elements[k].value = Q.get(k); });
  ['urgent', 'noprint', 'scanprint'].forEach(function (k) { if (Q.get(k) === '1') F.elements[k].checked = true; });

  function val(name) { var el = F.querySelector('input[name="' + name + '"]:checked'); return el ? el.value : null; }
  function read() {
    return {
      mode: val('mode') || 'print', mat: val('mat') || 'pla', fill: val('fill'), q: val('q'), post: val('post'),
      level: val('level'), source: val('source'), ssize: val('ssize'), sout: val('sout'),
      dl: num(F.elements.dl.value, 80), dw: num(F.elements.dw.value, 40), dh: num(F.elements.dh.value, 30),
      qty: Math.min(5000, Math.max(1, Math.round(num(F.elements.qty.value, 1)))),
      urgent: F.elements.urgent.checked, noprint: F.elements.noprint.checked, scanprint: F.elements.scanprint.checked
    };
  }

  var el = {
    sum: document.getElementById('sum'), time: document.getElementById('time'), lines: document.getElementById('lines'),
    send: document.getElementById('send'), copy: document.getElementById('copy'), weight: document.getElementById('weight'),
    bar: document.getElementById('bar'), barsum: document.getElementById('barsum')
  };
  var message = '';

  function calc() {
    var s = read();
    var withPrint = s.mode === 'print' || (s.mode === 'model' && !s.noprint) || (s.mode === 'scan' && s.scanprint);
    F.querySelector('[data-part="model"]').hidden = s.mode !== 'model';
    F.querySelector('[data-part="scan"]').hidden = s.mode !== 'scan';
    F.querySelector('[data-part="print"]').hidden = !withPrint;
    F.querySelector('[data-combo]').hidden = s.mode === 'print';

    var lo = 0, hi = 0, d0 = 0, d1 = 0, lines = [], text = [];
    var modeName = { print: 'напечатать по готовой модели', model: 'сделать модель и напечатать', scan: 'отсканировать предмет' }[s.mode];
    if (s.mode === 'model' && s.noprint) modeName = 'сделать 3D-модель';
    text.push('Задача: ' + modeName);

    if (s.mode === 'model') {
      var lv = byId(MD.levels, s.level), src = byId(MD.source, s.source);
      var h0 = lv.hours[0] * src.k, h1 = lv.hours[1] * src.k;
      lo += h0 * MD.rate; hi += h1 * MD.rate; d0 += Math.ceil(h0 / 6); d1 += Math.ceil(h1 / 6);
      lines.push(['Модель, ' + lv.name.toLowerCase(), fmtH(h0) + '–' + fmtH(h1) + ' ч по ' + rub(MD.rate)]);
      text.push('Модель: ' + lv.name.toLowerCase() + ', есть: ' + src.name.toLowerCase());
    }
    if (s.mode === 'scan') {
      var sz = byId(SC.sizes, s.ssize), out = byId(SC.output, s.sout), a = sz.price[0], b = sz.price[1];
      lines.push(['Сканирование', sz.name.toLowerCase()]);
      if (out.id === 'cad') {
        a += sz.cad_hours[0] * MD.rate; b += sz.cad_hours[1] * MD.rate;
        lines.push(['Модель по скану', sz.cad_hours[0] + '–' + sz.cad_hours[1] + ' ч']);
        d1 += Math.ceil(sz.cad_hours[1] / 6); d0 += Math.ceil(sz.cad_hours[0] / 6);
      }
      lo += a; hi += b; d0 += 1; d1 += 1;
      text.push('Предмет: ' + sz.name.toLowerCase() + ', нужно: ' + out.name.toLowerCase());
    }

    if (withPrint) {
      var m = byId(PR.materials, s.mat), resin = m.tech === 'resin';
      var vol = s.dl * s.dw * s.dh / 1000;                                   // см³ по габаритам
      var fillK = resin ? 0.8 : byId(PR.fill, s.fill).k;
      var g = Math.max(0.5, vol * PR.shape * fillK * m.density);              // вес одной детали
      var qk = resin ? 1 : byId(PR.quality, s.q).k;
      var disc = 0; PR.qty.forEach(function (t) { if (s.qty >= t[0]) disc = t[1]; });
      var sub = g * m.price_g * qk * s.qty * (1 - disc);
      var post = byId(PR.post, s.post), postC = post.k ? Math.max(post.min, sub * post.k) : 0;
      var tot = sub + postC, minO = PR.min_order[m.tech], minHit = tot < minO;
      if (minHit) tot = minO;
      if (s.urgent) tot *= PR.urgent;
      var pl = minHit ? tot : tot * 0.85, ph = minHit ? tot : tot * 1.2;
      lo += pl; hi += ph;

      lines.push(['Материал', m.name + ', около ' + fmtG(g) + (s.qty > 1 ? ' за штуку' : '')]);
      lines.push(['Количество', s.qty + ' шт.' + (disc ? ', скидка ' + Math.round(disc * 100) + ' %' : '')]);
      if (postC) lines.push(['Обработка', post.name.toLowerCase()]);
      if (minHit) lines.push(['Минимальный заказ', rub(minO)]);
      if (s.urgent) lines.push(['Срочно', '+' + Math.round((PR.urgent - 1) * 100) + ' %']);

      var hrs = g * s.qty / PR.speed_g_per_h[m.tech] * (resin ? 1 : qk > 1 ? 1.4 : qk < 1 ? 0.8 : 1);
      var p0 = Math.max(1, Math.ceil(hrs / 16)), p1 = p0 + 1 + (postC ? 1 : 0);
      if (s.urgent) p1 = Math.max(p0, p1 - 1);
      d0 += p0; d1 += p1;

      var big = Math.max(s.dl, s.dw, s.dh) > PR.big_mm;
      el.weight.className = 'note' + (big ? ' note--warn' : '');
      el.weight.textContent = big
        ? 'Деталь больше ' + PR.big_mm / 10 + ' см: уточним, печатать целиком или частями. Вес около ' + fmtG(g) + '.'
        : 'Вес детали около ' + fmtG(g) + ': считаем по размерам и заполнению.';

      var dims = grp(s.dl) + '×' + grp(s.dw) + '×' + grp(s.dh) + ' мм';
      text.push('Печать: ' + m.name + ', ' + dims + ', ' + s.qty + ' шт.');
      var opts = [];
      if (!resin) opts.push('заполнение ' + byId(PR.fill, s.fill).name.toLowerCase(), 'качество ' + byId(PR.quality, s.q).name.toLowerCase());
      opts.push(post.name.toLowerCase());
      if (s.urgent) opts.push('срочно');
      text.push(opts.join(', ').replace(/^./, function (c) { return c.toUpperCase(); }));
    }

    lo = r50(lo); hi = Math.max(lo, r50(hi));
    var sumTxt = lo === hi ? rub(lo) : grp(lo) + ' – ' + rub(hi);
    el.sum.innerHTML = lo === hi ? esc(rub(lo)) : esc(grp(lo)) + '<span> – </span>' + esc(rub(hi));
    if (el.barsum) el.barsum.textContent = sumTxt;
    var dTxt = (d0 === d1 ? d1 : d0 + '–' + d1) + ' ' + plural(d1, 'рабочий день', 'рабочих дня', 'рабочих дней');
    if (d1 > 10) dTxt = 'срок обсудим';   // большой объём: срок зависит от загрузки, цифрой не пугаем
    el.time.textContent = d1 > 10 ? 'Срок назовём после расчёта: объём большой' : 'Срок: ' + dTxt + ', ориентировочно';
    el.lines.innerHTML = lines.map(function (l) { return '<li><span>' + esc(l[0]) + '</span><span>' + esc(l[1]) + '</span></li>'; }).join('');

    // ссылка на этот расчёт
    var q = new URLSearchParams();
    q.set('mode', s.mode);
    if (withPrint) { q.set('mat', s.mat); q.set('dl', s.dl); q.set('dw', s.dw); q.set('dh', s.dh); q.set('qty', s.qty); q.set('post', s.post);
      if (byId(PR.materials, s.mat).tech === 'fdm') { q.set('fill', s.fill); q.set('q', s.q); } if (s.urgent) q.set('urgent', '1'); }
    if (s.mode === 'model') { q.set('level', s.level); q.set('source', s.source); if (s.noprint) q.set('noprint', '1'); }
    if (s.mode === 'scan') { q.set('ssize', s.ssize); q.set('sout', s.sout); if (s.scanprint) q.set('scanprint', '1'); }
    try { history.replaceState(null, '', '?' + q.toString()); } catch (e) {}
    var link = location.href.split('#')[0];

    message = 'Здравствуйте! Расчёт с сайта ту6.рф\n' + text.join('\n') + '\nПримерно: ' + sumTxt + ', ' + dTxt +
              '\nРасчёт: ' + link + '\nМодель или фото пришлю следом.';
    el.send.href = T.tg + '?text=' + encodeURIComponent(message);
  }

  // ---------- события
  F.addEventListener('change', calc);
  F.addEventListener('input', function (e) { if (e.target.type === 'number') calc(); });
  F.addEventListener('submit', function (e) { e.preventDefault(); });
  F.querySelectorAll('[data-size]').forEach(function (b) {
    b.addEventListener('click', function () {
      var v = b.getAttribute('data-size').split(','); F.elements.dl.value = v[0]; F.elements.dw.value = v[1]; F.elements.dh.value = v[2]; calc();
    });
  });
  F.querySelectorAll('[data-step]').forEach(function (b) {
    b.addEventListener('click', function () {
      var i = F.elements.qty, v = Math.round(num(i.value, 1)) + parseInt(b.getAttribute('data-step'), 10);
      i.value = Math.min(5000, Math.max(1, v)); calc();
    });
  });
  F.elements.qty.addEventListener('blur', function () { F.elements.qty.value = read().qty; });
  el.copy.addEventListener('click', function () {
    var done = function () { el.copy.textContent = 'Скопировано'; el.copy.classList.add('copied'); setTimeout(function () { el.copy.textContent = 'Скопировать расчёт'; el.copy.classList.remove('copied'); }, 2200); };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(message).then(done, fallback); else fallback();
    function fallback() { var t = document.createElement('textarea'); t.value = message; t.style.position = 'fixed'; t.style.opacity = '0'; document.body.appendChild(t); t.select(); try { document.execCommand('copy'); done(); } catch (e) {} document.body.removeChild(t); }
  });

  // плашка с суммой внизу экрана на телефоне
  if (el.bar && 'IntersectionObserver' in window) {
    var res = document.getElementById('result'), formVisible = false, resVisible = false;
    var upd = function () { el.bar.classList.toggle('show', formVisible && !resVisible); };
    new IntersectionObserver(function (es) { resVisible = es[0].isIntersecting; upd(); }).observe(res);
    new IntersectionObserver(function (es) { formVisible = es[0].isIntersecting; upd(); }, { rootMargin: '-30% 0px 0px 0px' }).observe(F.querySelector('.calc__form'));
  }

  calc();
})();
