/* Букет из фотографий магазина: головки цветов и упаковки вырезаны из снимков «Цветочника».
   Вид сверху под углом, как на их фото: головки уложены куполом, сзади бумага, спереди край упаковки. */
(function (G) {
  'use strict';
  var BASE = 'assets/photo/';
  var CELL = 256;
  /* сколько разных головок в файле каждого цветка */
  var HEADS = { 'rose-white': 10, 'rose-pink': 7, 'rose-red': 8, 'peony-blush': 8, 'peony-fuchsia': 8, 'reflex-white': 8, 'reflex-pink': 4, 'french-red': 3, carnation: 8, sprayrose: 6, spraychrys: 5, hydrangea: 5, spider: 6 };
  /* упаковки: размер картинки и овал, куда вставляются цветы */
  var WRAPS = {
    pink: { w: 1000, h: 1232, cx: 469.4, cy: 346.5, rx: 334.5, ry: 243.2, vis: 0.93, inner: '#a9737c' },
    white: { w: 1000, h: 1211, cx: 471.2, cy: 296.7, rx: 362.8, ry: 275.5, vis: 0.95, inner: '#b3aba3', openTop: true }
  };
  var ELEV = 47 * Math.PI / 180, SE = Math.sin(ELEV), CE = Math.cos(ELEV);
  var TILT = 36 * Math.PI / 180, SIN_T = Math.sin(TILT), COS_T = Math.cos(TILT);
  var HOLE = 0.96;      /* край бумаги чуть заходит на крайние цветы */
  var OVER = 0.9;       /* соседние головки немного перекрываются */
  var DRAW = 1.38;      /* у вырезанной головки мягкий край, рисуем чуть крупнее */
  var LIFT = 0.45;      /* насколько середина купола поднимается над краем бумаги */

  /* ---------- картинки ---------- */
  var cache = {}, listeners = [];
  function img(name) {
    var c = cache[name];
    if (!c) {
      c = cache[name] = { el: new Image(), ok: false, failed: false, wait: [] };
      c.el.decoding = 'async';
      c.el.onload = function () {
        c.ok = true;
        c.wait.forEach(function (fn) { fn(); }); c.wait = [];
        listeners.forEach(function (fn) { fn(name); });
      };
      c.el.onerror = function () { c.failed = true; c.wait.forEach(function (fn) { fn(); }); c.wait = []; };
      c.el.src = BASE + name;
    }
    return c;
  }
  function headFile(type) { return 'h-' + type + '.webp'; }
  function preload(names, timeout) {
    return Promise.race([
      Promise.all(names.map(function (n) {
        var c = img(n);
        if (c.ok || c.failed) return Promise.resolve();
        return new Promise(function (res) { c.wait.push(res); });
      })),
      new Promise(function (res) { setTimeout(res, timeout || 6000); })
    ]);
  }
  function filesFor(types, wrap) {
    var list = types.filter(function (t) { return HEADS[t]; }).map(headFile);
    if (WRAPS[wrap]) list.push('wrap-' + wrap + '-back.webp', 'wrap-' + wrap + '-front.webp');
    return list;
  }

  /* ---------- случайность с повтором ---------- */
  function hash(s) { var h = 2166136261; for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  function rng(seed) {
    var t = seed >>> 0;
    return function () { t = (t + 0x6D2B79F5) >>> 0; var r = Math.imul(t ^ (t >>> 15), 1 | t); r ^= r + Math.imul(r ^ (r >>> 7), 61 | r); return ((r ^ (r >>> 14)) >>> 0) / 4294967296; };
  }

  /* мягкая тень под головкой */
  var shadowSprite = null;
  function shadow() {
    if (shadowSprite) return shadowSprite;
    var c = document.createElement('canvas'); c.width = c.height = 64;
    var x = c.getContext('2d'), g = x.createRadialGradient(32, 32, 4, 32, 32, 32);
    g.addColorStop(0, 'rgba(12,16,10,.5)'); g.addColorStop(0.55, 'rgba(12,16,10,.24)'); g.addColorStop(1, 'rgba(12,16,10,0)');
    x.fillStyle = g; x.fillRect(0, 0, 64, 64);
    return (shadowSprite = c);
  }

  /* ---------- сцена ---------- */
  function Scene(cat) {
    this.cat = cat;           /* id → { cm } */
    this.heads = [];
    this.seed = 7;
    this.wrap = 'white';
    this.Rd = 0;
    this.kd = 0;
    this._last = 0;
  }

  Scene.prototype.alive = function () { return this.heads.filter(function (h) { return !h.dying; }); };

  Scene.prototype.radius = function (list) {
    var R = 0;
    (list || this.alive()).forEach(function (h) { R = Math.max(R, Math.sqrt(h.tx * h.tx + h.ty * h.ty) + h.r); });
    return R;
  };

  Scene.prototype.makeHead = function (key, type, i, now) {
    var cm = (this.cat[type] && this.cat[type].cm) || 7;
    var r = rng(hash(key) ^ (this.seed * 2654435761));
    var n = HEADS[type] || 1;
    return {
      key: key, type: type, i: i,
      r: cm / 2,
      cell: (i + (hash(type) + this.seed) % n) % n,
      spin: r() * Math.PI * 2,
      size: 0.94 + r() * 0.12,
      tx: 0, ty: 0, x: 0, y: 0,
      born: now, dying: 0
    };
  };

  /* counts: { id: число }. full: разложить заново, иначе добавить к тому, что есть */
  Scene.prototype.set = function (counts, full) {
    var now = full ? 0 : (G.performance ? performance.now() : Date.now());
    var want = {}, self = this;
    Object.keys(counts).forEach(function (id) { for (var i = 0; i < (counts[id] || 0); i++) want[id + '#' + i] = id; });
    var have = {};
    this.heads.forEach(function (h) {
      have[h.key] = h;
      if (!want[h.key]) { if (!h.dying) h.dying = full ? -1 : now; }
      else if (h.dying) h.dying = 0;
    });
    if (full) this.heads = this.heads.filter(function (h) { return !h.dying; });
    var R = this.radius();
    var added = 0;
    Object.keys(want).forEach(function (key) {
      if (have[key] && !have[key].dying) return;
      if (have[key]) return;
      var type = want[key], i = +key.split('#')[1];
      var h = self.makeHead(key, type, i, now);
      var r = rng(hash(key) ^ (self.seed * 97 + self.heads.length));
      var a = r() * Math.PI * 2, rr = Math.sqrt(r()) * Math.max(0, R - h.r * 0.5);
      h.tx = h.x = Math.cos(a) * rr;
      h.ty = h.y = Math.sin(a) * rr;
      self.heads.push(h);
      added++;
    });
    if (full) this.layout();
    else this.relax(added || this.heads.some(function (h) { return h.dying; }) ? 70 : 0);
  };

  /* разложить по спирали: типы равномерно перемешаны */
  Scene.prototype.layout = function () {
    var A = this.alive(), r = rng(this.seed * 7919 + 13);
    var byType = {};
    A.forEach(function (h) { (byType[h.type] = byType[h.type] || []).push(h); });
    A.forEach(function (h) { var L = byType[h.type]; h._p = (L.indexOf(h) + 0.15 + 0.7 * r()) / L.length; });
    A.sort(function (a, b) { return a._p - b._p; });
    var acc = 0, GA = 2.39996323, a0 = r() * 6.283;
    A.forEach(function (h, i) {
      var rho = Math.sqrt(acc + h.r * h.r * 0.5) * 1.02;
      acc += h.r * h.r;
      h.tx = Math.cos(a0 + i * GA) * rho;
      h.ty = Math.sin(a0 + i * GA) * rho;
    });
    this.relax(140);
    A.forEach(function (h) { h.x = h.tx; h.y = h.ty; });
  };

  Scene.prototype.relax = function (iters) {
    var A = this.alive(), n = A.length, i, j;
    if (!n) return;
    for (var it = 0; it < iters; it++) {
      var pull = it < iters * 0.7 ? 0.982 : 0.995;
      for (i = 0; i < n; i++) { A[i].tx *= pull; A[i].ty *= pull; }
      for (i = 0; i < n; i++) {
        var a = A[i];
        for (j = i + 1; j < n; j++) {
          var b = A[j], dx = b.tx - a.tx, dy = b.ty - a.ty, d2 = dx * dx + dy * dy, min = (a.r + b.r) * OVER;
          if (d2 >= min * min) continue;
          var d = Math.sqrt(d2);
          if (d < 1e-4) { dx = (hash(a.key + b.key) % 2 ? 1 : -1) * 0.01; dy = 0.007; d = 0.0122; }
          var push = (min - d) / d, wa = b.r / (a.r + b.r), wb = a.r / (a.r + b.r);
          a.tx -= dx * push * wa; a.ty -= dy * push * wa;
          b.tx += dx * push * wb; b.ty += dy * push * wb;
        }
      }
    }
    var cx = 0, cy = 0;
    A.forEach(function (h) { cx += h.tx; cy += h.ty; });
    cx /= n; cy /= n;
    A.forEach(function (h) { h.tx -= cx; h.ty -= cy; });
  };

  Scene.prototype.shuffle = function () {
    this.seed = (this.seed * 48271 + 11) % 2147483647;
    var self = this;
    this.heads.forEach(function (h) {
      var n = HEADS[h.type] || 1, r = rng(hash(h.key) ^ self.seed);
      h.cell = (h.i + (hash(h.type) + self.seed) % n) % n;
      h.spin = r() * Math.PI * 2;
    });
    var keep = this.heads.map(function (h) { return [h.x, h.y]; });
    this.layout();
    this.heads.forEach(function (h, i) { h.x = keep[i][0]; h.y = keep[i][1]; });
  };

  Scene.prototype.metrics = function () {
    var R = this.radius();
    return { diameter: Math.max(1, Math.round(R * 2)), count: this.alive().length };
  };

  Scene.prototype.clone = function () {
    var s = new Scene(this.cat);
    s.seed = this.seed; s.wrap = this.wrap;
    s.heads = this.alive().map(function (h) { var c = Object.assign({}, h); c.x = c.tx; c.y = c.ty; c.born = 0; return c; });
    return s;
  };

  Scene.prototype.files = function () {
    var seen = {};
    this.alive().forEach(function (h) { seen[h.type] = 1; });
    return filesFor(Object.keys(seen), this.wrap);
  };

  function easeBack(t) { var c = 1.5; return 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2); }

  /* o: { w, h, now, static, fill (доля ширины), top (отступ сверху, px), maxScale } */
  Scene.prototype.draw = function (ctx, o) {
    var W = o.w, H = o.h, st = !!o.static, now = o.now || 0;
    var dt = this._last && !st ? Math.min(64, Math.max(0, now - this._last)) : 16;
    this._last = now;
    var ease = st ? 1 : 1 - Math.exp(-dt / 75);
    var busy = false;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, W, H);

    this.heads = this.heads.filter(function (h) { return !(h.dying && (h.dying < 0 || st || now - h.dying > 240)); });
    this.heads.forEach(function (h) {
      if (st) { h.x = h.tx; h.y = h.ty; return; }
      var dx = h.tx - h.x, dy = h.ty - h.y;
      h.x += dx * ease; h.y += dy * ease;
      if (Math.abs(dx) + Math.abs(dy) > 0.02) busy = true;
      if (h.dying || (h.born && now - h.born < 420)) busy = true;
    });
    var alive = this.alive();
    var Rt = alive.length ? this.radius(alive) : 0;
    if (!this.Rd || st) this.Rd = Rt;
    else { this.Rd += (Rt - this.Rd) * ease; if (Math.abs(Rt - this.Rd) > 0.01) busy = true; }
    if (!this.heads.length) { this.Rd = 0; return { busy: busy }; }
    var R = Math.max(this.Rd, 3.2);
    /* отверстие в бумаге: по площади головок, чтобы бумага обнимала букет */
    var area = 0;
    alive.forEach(function (h) { area += h.r * h.r; });
    var Rh = Math.max(3.2, Math.min(R, Math.sqrt(area) * 1.0));
    if (!this.Rhd || st) this.Rhd = Rh; else { this.Rhd += (Rh - this.Rhd) * ease; if (Math.abs(Rh - this.Rhd) > 0.01) busy = true; }
    Rh = this.Rhd;

    var wrap = WRAPS[this.wrap], wb = wrap && img('wrap-' + this.wrap + '-back.webp'), wf = wrap && img('wrap-' + this.wrap + '-front.webp');
    /* масштаб: см → пиксели */
    /* букет целиком, как на фото товара: от верха бумаги до лент, вписан в кадр */
    var fill = o.fill || 0.94, k, Y0, sxw = 0, syw = 0, topU, botU;
    var padT = o.top == null ? 12 : o.top, padB = o.bottom || 0, avail = Math.max(10, H - padT - padB);
    if (wrap) {
      var sx1 = Rh * HOLE / wrap.rx, sy1 = Rh * SE * HOLE / wrap.ry;
      var half = Math.max(wrap.cx, wrap.w - wrap.cx) * sx1;
      topU = Math.max(wrap.cy * sy1, R * SE + R * 0.22);
      botU = (wrap.h * (wrap.vis || 0.94) - wrap.cy) * sy1;
      k = Math.min(avail / (topU + botU), W * fill / (2 * half), W / (o.minSpan || 26));
    } else {
      topU = R * SE + R * 0.24; botU = R * SE + R * 0.5;
      k = Math.min(avail / (topU + botU), W * (o.fillNone || 0.74) / (2 * R * 1.06), W / (o.minSpanNone || 22));
    }
    if (!st && this.kd) { this.kd += (k - this.kd) * ease; if (Math.abs(k - this.kd) / k > 0.003) busy = true; k = this.kd; }
    else this.kd = k;
    Y0 = padT + topU * k + Math.max(0, avail - (topU + botU) * k) * (o.anchor == null ? 0.5 : o.anchor);
    var X0 = W / 2;
    if (wrap) { sxw = Rh * HOLE / wrap.rx * k; syw = Rh * SE * HOLE / wrap.ry * k; }

    /* тёмная середина: зелень между головками */
    ctx.save();
    ctx.translate(X0, Y0);
    ctx.scale(1, SE);
    var g = ctx.createRadialGradient(0, -R * 0.2 * k, R * 0.1 * k, 0, 0, R * k * 1.02);
    /* в глубине тень между стеблями, ближе к краю видна изнанка бумаги в тени */
    g.addColorStop(0, '#29271f'); g.addColorStop(0.6, '#1d1b16');
    if (wrap) { g.addColorStop(0.84, '#4a3c37'); g.addColorStop(1, wrap.inner); }
    else g.addColorStop(1, 'rgba(29,27,22,0)');
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.arc(0, 0, (wrap ? Rh * 1.02 : R * 0.8) * k, 0, Math.PI * 2); ctx.fill();
    if (wrap && wrap.openTop) {
      /* у белой упаковки сзади нет бумаги: верх середины не затемняем */
      ctx.globalCompositeOperation = 'destination-out';
      var gt = ctx.createLinearGradient(0, -Rh * 1.02 * k, 0, -Rh * 0.45 * k);
      gt.addColorStop(0, 'rgba(0,0,0,1)'); gt.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = gt;
      ctx.fillRect(-Rh * 1.1 * k, -Rh * 1.1 * k, Rh * 2.2 * k, Rh * 0.66 * k);
      ctx.globalCompositeOperation = 'source-over';
    }
    ctx.restore();
    if (!wrap) {
      /* тень букета на фоне */
      ctx.save();
      ctx.translate(X0, Y0 + R * k * 0.62);
      ctx.scale(1, 0.32);
      var gs = ctx.createRadialGradient(0, 0, 0, 0, 0, R * k * 1.1);
      gs.addColorStop(0, 'rgba(60,40,44,.22)'); gs.addColorStop(1, 'rgba(60,40,44,0)');
      ctx.fillStyle = gs; ctx.beginPath(); ctx.arc(0, 0, R * k * 1.1, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }
    if (wrap && wb.ok) ctx.drawImage(wb.el, X0 - wrap.cx * sxw, Y0 - wrap.cy * syw, wrap.w * sxw, wrap.h * syw);

    /* головки: дальние раньше ближних */
    var Rdome = R / SIN_T, list = [];
    for (var i = 0; i < this.heads.length; i++) {
      var h = this.heads[i], rho = Math.sqrt(h.x * h.x + h.y * h.y);
      var s = Math.min(1, rho / R), phi = s * TILT, al = Math.atan2(h.y, h.x);
      var nx = Math.sin(phi) * Math.cos(al), ny = Math.sin(phi) * Math.sin(al), nz = Math.cos(phi);
      var z = Rdome * (Math.cos(phi) - COS_T);
      /* h.y: от зрителя вглубь. Камера спереди сверху под углом ELEV */
      var sxp = h.x, syp = -(h.y * SE + z * CE * LIFT) + R * 0.05, depth = h.y * CE - z * SE;
      var p = 1 / (1 + depth / (R * 7));
      var ndotv = -ny * CE + nz * SE;
      var f = 0.62 + 0.38 * Math.max(0, Math.min(1, ndotv / 0.9));
      var nsx = nx, nsy = -(ny * SE + nz * CE);
      list.push({ h: h, X: X0 + sxp * k * p, Y: Y0 + syp * k * p, d: h.r * 2 * DRAW * h.size * k * p, f: f, ang: Math.atan2(nsy, nsx), depth: depth, s: s });
    }
    list.sort(function (a, b) { return b.depth - a.depth; });
    var sh = shadow();
    /* головки рисуем на отдельный слой, чтобы затенить край букета только по цветам */
    var L = this._layer || (this._layer = document.createElement('canvas'));
    if (L.width !== W || L.height !== H) { L.width = W; L.height = H; }
    var main = ctx;
    ctx = L.getContext('2d');
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, W, H);
    for (i = 0; i < list.length; i++) {
      var it = list[i], hd = it.h, im = img(headFile(hd.type));
      if (!im.ok) continue;
      var sc = 1, dropY = 0;
      if (hd.dying) sc = Math.max(0, 1 - (now - hd.dying) / 220);
      else if (hd.born && !st) {
        var t = Math.min(1, (now - hd.born) / 400);
        sc = t <= 0 ? 0 : easeBack(t);
        dropY = -(1 - t) * (1 - t) * it.d * 0.6;
      }
      if (sc <= 0.01) continue;
      var d = it.d * sc;
      ctx.globalAlpha = Math.min(1, sc * 1.4);
      ctx.drawImage(sh, it.X - d * 0.42, it.Y + dropY - d * 0.36 + d * 0.16, d * 0.84, d * 0.76);
      ctx.save();
      ctx.translate(it.X, it.Y + dropY);
      ctx.rotate(it.ang);
      ctx.scale(it.f, 1);
      ctx.rotate(hd.spin - it.ang);
      ctx.drawImage(im.el, hd.cell * CELL, 0, CELL, CELL, -d / 2, -d / 2, d, d);
      ctx.restore();
    }
    ctx.globalAlpha = 1;
    /* край букета в тени бумаги и соседних цветов, середина светлее */
    ctx.save();
    ctx.globalCompositeOperation = 'source-atop';
    ctx.translate(X0, Y0 - R * 0.04 * k);
    ctx.scale(1, SE);
    var ga = ctx.createRadialGradient(-R * 0.12 * k, -R * 0.2 * k, 0, 0, 0, R * k);
    var dark = wrap ? 0.42 : 0.26;
    ga.addColorStop(0, 'rgba(255,250,246,0.10)');
    ga.addColorStop(0.45, 'rgba(255,250,246,0)');
    ga.addColorStop(0.78, 'rgba(34,14,20,' + (dark * 0.45) + ')');
    ga.addColorStop(1, 'rgba(34,14,20,' + dark + ')');
    ctx.fillStyle = ga;
    ctx.fillRect(-W, -H * 2, W * 2, H * 4);
    ctx.restore();
    if (wrap && wb.ok) {
      /* цветы не вылезают за бумагу по бокам: оставляем их только внутри упаковки */
      var M = this._mask || (this._mask = document.createElement('canvas'));
      if (M.width !== W || M.height !== H) { M.width = W; M.height = H; }
      var mx = M.getContext('2d');
      mx.setTransform(1, 0, 0, 1, 0, 0);
      mx.clearRect(0, 0, W, H);
      mx.drawImage(wb.el, X0 - wrap.cx * sxw, Y0 - wrap.cy * syw, wrap.w * sxw, wrap.h * syw);
      mx.fillStyle = '#000';
      mx.beginPath();
      mx.ellipse(X0, Y0, Rh * HOLE * 1.05 * k, Rh * SE * HOLE * 1.05 * k, 0, 0, Math.PI * 2);
      if (wrap.openTop) mx.ellipse(X0, Y0 - Rh * SE * k * 0.6, Rh * 0.82 * k, Rh * SE * 1.1 * k, 0, 0, Math.PI * 2);
      mx.fill();
      ctx.globalCompositeOperation = 'destination-in';
      ctx.drawImage(M, 0, 0);
      ctx.globalCompositeOperation = 'source-over';
    }
    ctx = main;
    ctx.drawImage(L, 0, 0);

    if (wrap && wf.ok) ctx.drawImage(wf.el, X0 - wrap.cx * sxw, Y0 - wrap.cy * syw, wrap.w * sxw, wrap.h * syw);
    return { busy: busy, k: k, R: R, Y0: Y0 };
  };

  G.PhotoBouquet = { Scene: Scene, HEADS: HEADS, WRAPS: WRAPS, img: img, preload: preload, filesFor: filesFor, onLoad: function (fn) { listeners.push(fn); }, CELL: CELL };
})(window);
