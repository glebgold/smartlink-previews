/* Цветочник: сборка букета на холсте.
   Головки раскладываются куполом в реальных сантиметрах, вид спереди-сверху,
   вокруг упаковка, внизу лента с бантом, стебли и рука для масштаба. */
(function (G) {
  'use strict';
  var F = G.Flowers, TAU = Math.PI * 2, GOLD = 2.399963229728653;
  var ALPHA = 50 * Math.PI / 180, SA = Math.sin(ALPHA), CA = Math.cos(ALPHA);
  var LIGHT = norm([-0.45, -0.3, 0.84]);
  var OVER = 0.86;      /* головки чуть заходят друг на друга, как в живом букете */
  var COLLAR = 5.5;     /* насколько упаковка выступает за купол, см */
  var HEAD_SCALE = 1.1; /* видимый цветок в спрайте чуть меньше радиуса, добираем */

  function norm(v) { var l = Math.hypot(v[0], v[1], v[2]) || 1; return [v[0] / l, v[1] / l, v[2] / l]; }
  function ease(t) { return t < 0 ? 0 : t > 1 ? 1 : 1 - Math.pow(1 - t, 3); }

  var WRAPS = {
    none:  null,
    film:  { kind: 'film',  base: '#f3f1f3', light: '#ffffff', dark: '#b9b3b8', edge: '#ffffff', alpha: 0.8 },
    kraft: { kind: 'kraft', base: '#c49c74', light: '#dcbd98', dark: '#8f6943', edge: '#e8d2b4', alpha: 1 },
    blush: { kind: 'paper', base: '#e4b4bb', light: '#f3d4d8', dark: '#bb858d', edge: '#fbe8ea', alpha: 1 },
    graphite: { kind: 'paper', base: '#4a4446', light: '#6c6567', dark: '#252122', edge: '#8a8284', alpha: 1 }
  };
  var RIBBONS = {
    blush: { base: '#e7b3bc', light: '#fbe3e7', dark: '#b97884' },
    white: { base: '#f1eeea', light: '#ffffff', dark: '#bdb6ae' },
    wine:  { base: '#7a1529', light: '#b4475b', dark: '#3f0713' },
    sage:  { base: '#a3b49a', light: '#d3dfcc', dark: '#6d8064' }
  };

  /* ---------- раскладка ---------- */
  function relax(heads, iters) {
    var n = heads.length, i, j;
    for (var it = 0; it < iters; it++) {
      for (i = 0; i < n; i++) {
        var a = heads[i];
        for (j = i + 1; j < n; j++) {
          var b = heads[j];
          var dx = b.x - a.x, dy = b.y - a.y, min = (a.r + b.r) * OVER, d2 = dx * dx + dy * dy;
          if (d2 < min * min) {
            var d = Math.sqrt(d2) || 0.01, push = (min - d) / d * 0.5;
            var wa = b.r / (a.r + b.r), wb = a.r / (a.r + b.r);
            a.x -= dx * push * wa * 1.6; a.y -= dy * push * wa * 1.6;
            b.x += dx * push * wb * 1.6; b.y += dy * push * wb * 1.6;
          }
        }
      }
      var g = it < iters * 0.7 ? 0.035 : 0.012;
      for (i = 0; i < n; i++) { heads[i].x *= 1 - g; heads[i].y *= 1 - g; }
    }
  }
  function flatRadius(heads) {
    var fr = 0;
    for (var i = 0; i < heads.length; i++) fr = Math.max(fr, Math.hypot(heads[i].x, heads[i].y) + heads[i].r * 0.92);
    return Math.max(fr, 3);
  }
  function domeOf(fr) {
    var Rs = Math.max(15, fr * 1.02), th = fr / Rs;
    var rho = Rs * Math.sin(th), zr = Rs * (Math.cos(th) - 1);
    return { fr: fr, Rs: Rs, th: th, rho: rho, zRim: zr, tieZ: zr - (7 + rho * 0.75) };
  }

  /* ---------- сцена ---------- */
  function Scene(catalog) {
    this.cat = catalog;
    this.heads = [];
    this.seed = 7;
    this.wrap = 'film';
    this.ribbon = 'blush';
    this.hand = true;
    this.stemLen = 14;
  }

  Scene.prototype.rand = function (key) { return F.rng(F.hash(key + '|' + this.seed)); };

  /* counts: { id: число } */
  Scene.prototype.set = function (counts, full) {
    var self = this, keep = [], byId = {}, i;
    this.heads.forEach(function (h) { (byId[h.id] = byId[h.id] || []).push(h); });
    Object.keys(counts).forEach(function (id) {
      var want = counts[id] | 0, have = byId[id] || [];
      have.sort(function (a, b) { return a.idx - b.idx; });
      for (i = 0; i < Math.min(want, have.length); i++) keep.push(have[i]);
    });
    var fr = keep.length ? flatRadius(keep) : 0, added = [];
    Object.keys(counts).forEach(function (id) {
      var want = counts[id] | 0, have = (byId[id] || []).length, info = self.cat[id];
      if (!info) return;
      for (i = have; i < want; i++) {
        var r = self.rand(id + ':' + i), ang = r() * TAU, rad = info.cm / 2;
        var h = { id: id, idx: i, key: id + ':' + i, r: rad, variant: Math.floor(r() * 4), rot: (r() - 0.5) * 0.7, accent: !!info.accent,
          x: Math.cos(ang) * (fr + rad * 0.6), y: Math.sin(ang) * (fr + rad * 0.6), born: 0 };
        added.push(h);
      }
    });
    if (full) { this.heads = keep.concat(added); this.reseat(); return; }
    var all = keep.concat(added);
    all.forEach(function (h) { h.fx = h.x; h.fy = h.y; });
    relax(all, added.length || keep.length < this.heads.length ? 40 : 0);
    var now = performance.now();
    all.forEach(function (h) { if (h.born === 0) { h.born = now; h.fx = h.x * 1.25; h.fy = h.y * 1.25; } h.t0 = now; });
    this.heads = all;
  };

  /* полная раскладка заново: спираль по площади и расталкивание */
  Scene.prototype.reseat = function () {
    var r = F.rng(F.hash('order|' + this.seed));
    var hs = this.heads.slice();
    hs.forEach(function (h) { h.k = r(); });
    hs.sort(function (a, b) { return a.k - b.k; });
    var acc = 0, now = performance.now();
    hs.forEach(function (h, i) {
      acc += Math.PI * h.r * h.r;
      var rad = Math.sqrt(acc / Math.PI) * 0.95, ang = i * GOLD;
      h.fx = h.x; h.fy = h.y;
      h.x = Math.cos(ang) * rad; h.y = Math.sin(ang) * rad;
      h.t0 = now;
      if (!h.born) h.born = now - 1000;
    });
    relax(hs, 90);
    this.heads = hs;
  };

  /* цвет глубины между головками: от самого частого цветка, с зелёной тенью стеблей */
  Scene.prototype.gapColor = function (pos) {
    var cnt = {}, best = null, self = this;
    pos.forEach(function (p) { if (!p.h.accent) { cnt[p.h.id] = (cnt[p.h.id] || 0) + 1; if (!best || cnt[p.h.id] > cnt[best]) best = p.h.id; } });
    var pal = best ? F.PAL[self.cat[best].pal] : null;
    var base = pal ? (pal.deep || pal.gap || '#4b343a') : '#4b343a';
    return F.mix(F.tone(base, -0.45), '#26301f', 0.35);
  };

  Scene.prototype.shuffle = function () { this.seed = (this.seed * 48271) % 2147483647 || 3; this.reseat(); };

  Scene.prototype.metrics = function () {
    var d = domeOf(flatRadius(this.heads.length ? this.heads : [{ x: 0, y: 0, r: 3 }]));
    var stems = 0;
    var self = this;
    this.heads.forEach(function (h) { if (!self.cat[h.id].accent) stems++; });
    return { diameter: Math.round(2 * d.rho + (this.wrap !== 'none' ? 4 : 0)), heads: this.heads.length, stems: stems };
  };

  /* текущее положение головки с учётом анимации */
  function cur(h, now, dur) {
    var t = ease((now - (h.t0 || 0)) / dur);
    return { x: h.fx == null ? h.x : h.fx + (h.x - h.fx) * t, y: h.fy == null ? h.y : h.fy + (h.y - h.fy) * t, t: t,
      grow: h.born ? ease((now - h.born) / (dur * 1.1)) : 1 };
  }

  Scene.prototype.busy = function (now) {
    var dur = 460;
    for (var i = 0; i < this.heads.length; i++) {
      var h = this.heads[i];
      if (now - (h.t0 || 0) < dur || (h.born && now - h.born < dur * 1.1)) return true;
    }
    return false;
  };

  /* ---------- отрисовка ----------
     opts: { w, h (px), dpr, k (px/см, иначе подбирается), cx, cy, padB (px снизу под кнопки), ruler, now, static, bg } */
  Scene.prototype.draw = function (ctx, o) {
    var now = o.static ? 1e12 : (o.now || performance.now()), dur = 460;
    var self = this, W = o.w, H = o.h;
    var pos = this.heads.map(function (h) { var c = cur(h, now, dur); return { h: h, x: c.x, y: c.y, g: c.grow }; });
    var fr = pos.length ? 0 : 3;
    pos.forEach(function (p) { fr = Math.max(fr, Math.hypot(p.x, p.y) + p.h.r * 0.92); });
    var D = domeOf(Math.max(fr, 3));
    var wrap = WRAPS[this.wrap], collar = wrap ? COLLAR : 0;
    var stemLen = this.stemLen || 14;

    /* кадр: сколько см по вертикали и горизонтали */
    var topY = -(D.Rs * (D.th >= ALPHA ? (1 - CA) : (Math.sin(D.th) * SA + (Math.cos(D.th) - 1) * CA))) - 3 - (wrap ? 4 : 0);
    var tieY = -D.tieZ * CA;
    var botY = tieY + stemLen + 2;
    var halfW = D.rho + collar + 3;
    var padB = o.padB || 0, Hh = H - padB;
    var kFit = Math.min(W * 0.9 / (2 * halfW), Hh * 0.94 / (botY - topY + (o.ruler ? 5 : 0)), W / 34);
    this.kFit = kFit;
    var k = o.k || kFit;
    var cx = o.cx != null ? o.cx : W / 2;
    var cy = o.cy != null ? o.cy : (Hh - (botY - topY) * k) / 2 - topY * k + (o.ruler ? 2.5 * k : 0);
    function P(x, y, z) { return [cx + x * k, cy + (y * SA - z * CA) * k]; }
    this.lastFrame = { k: k, cx: cx, cy: cy, D: D, topY: topY, botY: botY };

    ctx.save();
    ctx.clearRect(0, 0, W, H);
    if (o.bg) { ctx.fillStyle = o.bg; ctx.fillRect(0, 0, W, H); }

    if (!pos.length) { ctx.restore(); return; }

    var tie = P(0, 0, D.tieZ);
    var neck = 1.6 + Math.min(2.6, pos.length * 0.05);

    /* стебли ниже ленты */
    drawStems(ctx, tie, k, Math.min(pos.length, 26), neck, stemLen, this.seed);

    /* задняя часть упаковки */
    var sheets = wrap ? paperSheets(D, this.seed, collar) : [];
    sheets.filter(function (s) { return s.back; }).forEach(function (s) { drawSheet(ctx, s, wrap, P, k, true); });

    /* стебли от купола к ленте (видны без упаковки и сквозь плёнку) */
    drawUpperStems(ctx, pos, D, P, k, tie);

    /* глубина между головками: тёмное тело купола под цветами */
    var mapped = pos.map(function (p) { return mapHead(p, D); });
    ctx.fillStyle = this.gapColor(pos);
    ctx.globalAlpha = Math.min(1, 0.45 + pos.length * 0.035);
    var avgR = 0;
    pos.forEach(function (p) { avgR += p.h.r; });
    avgR /= pos.length;
    for (var q = 0; q <= 10; q++) {
      var thq = D.th * q / 10, rq = D.Rs * Math.sin(thq) - avgR * 1.05;
      if (rq <= 0) continue;
      var cq = P(0, 0, D.Rs * (Math.cos(thq) - 1));
      ctx.beginPath();
      ctx.ellipse(cq[0], cq[1], rq * k, rq * k * SA, 0, 0, TAU);
      ctx.fill();
    }
    mapped.forEach(function (m) {
      var s = P(m.X, m.Y, m.Z);
      ctx.beginPath();
      ctx.ellipse(s[0], s[1], m.h.r * k * 0.72 * m.g, m.h.r * k * 0.72 * Math.max(0.3, m.f) * m.g, 0, 0, TAU);
      ctx.fill();
    });
    ctx.globalAlpha = 1;

    /* головки: от дальних к ближним, веточки зелени чуть ниже цветов */
    mapped.sort(function (a, b) { return (a.depth - (a.h.accent ? 2.5 : 0)) - (b.depth - (b.h.accent ? 2.5 : 0)); });
    var dpr = o.dpr || 1;
    mapped.forEach(function (m) { drawHead(ctx, m, self.cat[m.h.id], P, k, dpr); });

    /* передняя часть упаковки */
    sheets.filter(function (s) { return !s.back; }).forEach(function (s) { drawSheet(ctx, s, wrap, P, k, false); });

    /* рука держит стебли под бантом */
    if (this.hand && o.hand !== false) drawHand(ctx, tie[0], tie[1] + 5.2 * k, k, neck);

    /* лента и бант */
    drawRibbon(ctx, tie, k, neck, RIBBONS[this.ribbon] || RIBBONS.blush, !!wrap);

    /* линейка диаметра */
    if (o.ruler) {
      var dia = 2 * D.rho + (wrap ? 4 : 0);
      var ry = cy + topY * k - 1.2 * k, x0 = cx - dia / 2 * k, x1 = cx + dia / 2 * k;
      ctx.strokeStyle = 'rgba(58,42,46,0.55)';
      ctx.lineWidth = Math.max(1, dpr);
      ctx.beginPath();
      ctx.moveTo(x0, ry); ctx.lineTo(x1, ry);
      ctx.moveTo(x0, ry - 0.6 * k); ctx.lineTo(x0, ry + 0.6 * k);
      ctx.moveTo(x1, ry - 0.6 * k); ctx.lineTo(x1, ry + 0.6 * k);
      ctx.stroke();
      var label = '⌀ ' + Math.round(dia) + ' см';
      ctx.font = '500 ' + Math.round(13 * dpr) + 'px Onest, system-ui, sans-serif';
      var tw = ctx.measureText(label).width + 12 * dpr;
      ctx.fillStyle = o.labelBg || '#fbf6f6';
      ctx.fillRect(cx - tw / 2, ry - 9 * dpr, tw, 18 * dpr);
      ctx.fillStyle = '#3a2a2e';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(label, cx, ry + 0.5 * dpr);
    }
    ctx.restore();
  };

  function mapHead(p, D) {
    var s = Math.hypot(p.x, p.y), th = s / D.Rs, ph = Math.atan2(p.y, p.x);
    var rho = D.Rs * Math.sin(th), z = D.Rs * (Math.cos(th) - 1);
    var X = Math.cos(ph) * rho, Y = Math.sin(ph) * rho;
    var nx = Math.sin(th) * Math.cos(ph), ny = Math.sin(th) * Math.sin(ph), nz = Math.cos(th);
    var lift = p.h.r * 0.1;
    X += nx * lift; Y += ny * lift; z += nz * lift;
    var f = ny * CA + nz * SA;
    var lum = nx * LIGHT[0] + ny * LIGHT[1] + nz * LIGHT[2];
    return { h: p.h, g: p.g, X: X, Y: Y, Z: z, nx: nx, ny: ny, nz: nz, f: f, lum: lum, th: th, depth: Y * CA + z * SA };
  }

  function drawHead(ctx, m, info, P, k, dpr) {
    var s = P(m.X, m.Y, m.Z), rpx = m.h.r * k * m.g * (info.scale || HEAD_SCALE);
    if (rpx < 0.5) return;
    var spr = F.sprite(info.type, info.pal, m.h.variant, rpx);
    var sc = rpx / spr.R;
    /* сплющивание по направлению нормали на экране */
    var sx = m.nx, sy = m.ny * SA - m.nz * CA, sl = Math.hypot(sx, sy);
    var f = Math.max(0.22, Math.min(1, m.f));
    var c = sl > 1e-3 ? sx / sl : 1, sn = sl > 1e-3 ? sy / sl : 0;
    var a11 = c * c * f + sn * sn, a12 = c * sn * (f - 1), a22 = sn * sn * f + c * c;
    var cr = Math.cos(m.h.rot), sr = Math.sin(m.h.rot);
    var A = (a11 * cr + a12 * sr) * sc, B = (a12 * cr + a22 * sr) * sc;
    var C = (-a11 * sr + a12 * cr) * sc, Dd = (-a12 * sr + a22 * cr) * sc;
    ctx.save();
    ctx.globalAlpha = Math.min(1, m.g * 1.4);
    ctx.transform(A, B, C, Dd, s[0], s[1]);
    var half = spr.width / 2;
    ctx.drawImage(spr, -half, -half);
    /* свет: дальние и нижние головки темнее */
    var dark = Math.max(0, Math.min(0.85, (0.9 - m.lum) * 1.25 + m.th * 0.18));
    if (dark > 0.04) {
      ctx.globalAlpha = dark * Math.min(1, m.g * 1.4);
      ctx.drawImage(F.sprite(info.type, info.pal, m.h.variant, rpx, true), -half, -half);
    }
    ctx.restore();
  }

  /* ---------- стебли ---------- */
  function drawStems(ctx, tie, k, n, neck, len, seed) {
    var r = F.rng(F.hash('stems' + seed));
    var list = [];
    for (var i = 0; i < n; i++) list.push({ o: (r() - 0.5) * 2, w: 0.42 + r() * 0.22, c: r(), l: len * (0.92 + r() * 0.08) });
    list.sort(function (a, b) { return Math.abs(b.o) - Math.abs(a.o); });
    ctx.save();
    ctx.lineCap = 'butt';
    list.forEach(function (s) {
      var x0 = tie[0] + s.o * neck * 0.8 * k, y0 = tie[1];
      var x1 = tie[0] + s.o * neck * 1.55 * k, y1 = tie[1] + s.l * k;
      var g = ctx.createLinearGradient(x0 - s.w * k, 0, x0 + s.w * k, 0);
      var base = F.mix('#4d6a36', '#6f8a46', s.c);
      g.addColorStop(0, F.tone(base, -0.3));
      g.addColorStop(0.45, F.tone(base, 0.12));
      g.addColorStop(1, F.tone(base, -0.35));
      ctx.strokeStyle = g;
      ctx.lineWidth = s.w * k;
      ctx.beginPath();
      ctx.moveTo(x0, y0);
      ctx.lineTo(x1, y1);
      ctx.stroke();
      /* косой срез */
      ctx.fillStyle = '#c9d6a3';
      ctx.beginPath();
      ctx.ellipse(x1, y1, s.w * k * 0.5, s.w * k * 0.3, 0.5, 0, TAU);
      ctx.fill();
    });
    ctx.restore();
  }

  function drawUpperStems(ctx, pos, D, P, k, tie) {
    ctx.save();
    ctx.lineCap = 'round';
    var step = Math.max(1, Math.floor(pos.length / 30));
    for (var i = 0; i < pos.length; i += step) {
      var p = pos[i], m = mapHead(p, D);
      var a = P(m.X * 0.85, m.Y * 0.85, m.Z - p.h.r);
      ctx.strokeStyle = F.mix('#3f5a2c', '#5f7d3d', (i * 0.37) % 1);
      ctx.lineWidth = 0.5 * k;
      ctx.beginPath();
      ctx.moveTo(a[0], a[1]);
      ctx.quadraticCurveTo((a[0] + tie[0]) / 2, (a[1] + tie[1]) / 2 + 1.5 * k, tie[0] + (a[0] - tie[0]) * 0.08, tie[1]);
      ctx.stroke();
    }
    ctx.restore();
  }

  /* ---------- упаковка ---------- */
  function paperSheets(D, seed, collar) {
    var r = F.rng(F.hash('paper' + seed)), N = 10, out = [];
    var base = r() * TAU;
    for (var i = 0; i < N; i++) {
      var phc = base + i / N * TAU + (r() - 0.5) * 0.2;
      var w = TAU / N * (0.72 + r() * 0.2);
      var back = Math.sin(phc) < 0.05;
      var pts = [], M = 14, ph1 = r() * TAU, amp = 0.9 + r() * 0.8;
      for (var j = 0; j <= M; j++) {
        var u = j / M * 2 - 1, ph = phc + u * w;
        var bulge = Math.cos(u * Math.PI / 2);
        var rho = D.rho + collar * (0.55 + 0.45 * bulge) + amp * Math.sin(u * Math.PI * 2.2 + ph1) * 0.5;
        var lift = back ? 3.2 + 1.8 * bulge : -1.2 + 1.2 * bulge;
        var z = D.zRim + lift - Math.sin(ph) * 1.2 + amp * 0.4 * Math.cos(u * Math.PI * 3 + ph1);
        pts.push([Math.cos(ph) * rho, Math.sin(ph) * rho, z]);
      }
      var depth = Math.sin(phc) * CA;
      out.push({ phc: phc, w: w, back: back, top: pts, depth: depth, tz: D.tieZ });
    }
    out.sort(function (a, b) { return a.depth - b.depth; });
    return out;
  }

  var kraftPattern = null;
  function kraftTexture(ctx) {
    if (kraftPattern) return kraftPattern;
    var c = document.createElement('canvas');
    c.width = c.height = 160;
    var x = c.getContext('2d'), r = F.rng(99);
    for (var i = 0; i < 700; i++) {
      var px = r() * 160, py = r() * 160, l = 2 + r() * 8, a = r() * TAU;
      x.strokeStyle = r() > 0.5 ? 'rgba(90,60,30,0.16)' : 'rgba(255,240,220,0.18)';
      x.lineWidth = 0.6 + r() * 0.6;
      x.beginPath();
      x.moveTo(px, py);
      x.lineTo(px + Math.cos(a) * l, py + Math.sin(a) * l);
      x.stroke();
    }
    kraftPattern = ctx.createPattern(c, 'repeat');
    return kraftPattern;
  }

  function drawSheet(ctx, s, wrap, P, k, back) {
    var top = s.top.map(function (p) { return P(p[0], p[1], p[2]); });
    /* низ листа сходится к перевязи */
    var neckR = 2.2, tz = s.tz;
    var b1 = P(Math.cos(s.phc + s.w) * neckR, Math.sin(s.phc + s.w) * neckR, tz);
    var b0 = P(Math.cos(s.phc - s.w) * neckR, Math.sin(s.phc - s.w) * neckR, tz);
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(b0[0], b0[1]);
    ctx.lineTo(top[0][0], top[0][1]);
    for (var i = 1; i < top.length - 1; i++) {
      var mx = (top[i][0] + top[i + 1][0]) / 2, my = (top[i][1] + top[i + 1][1]) / 2;
      ctx.quadraticCurveTo(top[i][0], top[i][1], mx, my);
    }
    ctx.lineTo(top[top.length - 1][0], top[top.length - 1][1]);
    ctx.lineTo(b1[0], b1[1]);
    ctx.closePath();
    /* освещённость листа: нормаль наружу */
    var nx = Math.cos(s.phc), ny = Math.sin(s.phc);
    var lum = nx * LIGHT[0] + ny * LIGHT[1] + 0.45 * LIGHT[2];
    if (back) lum = -lum * 0.6 + 0.25;
    var mid = top[Math.floor(top.length / 2)];
    var bot = [(b0[0] + b1[0]) / 2, (b0[1] + b1[1]) / 2];
    var g = ctx.createLinearGradient(mid[0], mid[1], bot[0], bot[1]);
    var lit = F.mix(wrap.base, wrap.light, Math.max(0, Math.min(1, 0.3 + lum)));
    var shd = F.mix(wrap.base, wrap.dark, Math.max(0, Math.min(1, 0.55 - lum * 0.5)));
    g.addColorStop(0, back ? F.mix(lit, wrap.dark, 0.25) : lit);
    g.addColorStop(0.55, F.mix(lit, shd, 0.6));
    g.addColorStop(1, shd);
    ctx.globalAlpha = wrap.alpha * (back ? 0.96 : 1);
    ctx.fillStyle = g;
    ctx.shadowColor = 'rgba(40,20,26,0.22)';
    ctx.shadowBlur = 1.2 * k;
    ctx.shadowOffsetY = 0.3 * k;
    ctx.fill();
    ctx.shadowColor = 'transparent';
    if (wrap.kind === 'kraft') {
      ctx.globalAlpha = 0.9;
      ctx.fillStyle = kraftTexture(ctx);
      ctx.fill();
    }
    ctx.globalAlpha = wrap.alpha;
    /* складки от кромки к перевязи */
    ctx.clip();
    ctx.lineWidth = Math.max(0.6, 0.12 * k);
    var r = F.rng(F.hash('crease' + s.phc.toFixed(3)));
    for (var c = 0; c < 4; c++) {
      var t = 0.15 + r() * 0.7, idx = Math.floor(t * (top.length - 1)), p = top[idx];
      var bx = b0[0] + (b1[0] - b0[0]) * t, by = b0[1] + (b1[1] - b0[1]) * t;
      ctx.strokeStyle = F.rgba(wrap.dark, wrap.kind === 'film' ? 0.35 : 0.3);
      ctx.beginPath();
      ctx.moveTo(p[0], p[1]);
      ctx.quadraticCurveTo((p[0] + bx) / 2 + (r() - 0.5) * k, (p[1] + by) / 2, bx, by);
      ctx.stroke();
      ctx.strokeStyle = F.rgba(wrap.light, 0.45);
      ctx.beginPath();
      ctx.moveTo(p[0] + 0.25 * k, p[1]);
      ctx.quadraticCurveTo((p[0] + bx) / 2 + 0.25 * k, (p[1] + by) / 2, bx + 0.1 * k, by);
      ctx.stroke();
    }
    ctx.restore();
    /* кромка */
    ctx.save();
    ctx.globalAlpha = wrap.kind === 'film' ? 0.95 : 0.8;
    ctx.strokeStyle = wrap.edge;
    ctx.lineWidth = Math.max(0.8, 0.16 * k);
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(top[0][0], top[0][1]);
    for (var q = 1; q < top.length - 1; q++) {
      var qx = (top[q][0] + top[q + 1][0]) / 2, qy = (top[q][1] + top[q + 1][1]) / 2;
      ctx.quadraticCurveTo(top[q][0], top[q][1], qx, qy);
    }
    ctx.stroke();
    ctx.restore();
  }

  /* ---------- лента ---------- */
  function satin(ctx, x0, y0, x1, y1, R) {
    var g = ctx.createLinearGradient(x0, y0, x1, y1);
    g.addColorStop(0, R.dark);
    g.addColorStop(0.35, R.base);
    g.addColorStop(0.55, R.light);
    g.addColorStop(0.75, R.base);
    g.addColorStop(1, R.dark);
    return g;
  }
  function drawRibbon(ctx, tie, k, neck, R, wrapped) {
    var x = tie[0], y = tie[1], rw = (wrapped ? neck + 0.9 : neck + 0.3) * k, bh = 1.5 * k;
    ctx.save();
    /* поясок вокруг шейки */
    ctx.beginPath();
    ctx.ellipse(x, y - bh / 2, rw, rw * SA * 0.5, 0, 0, Math.PI);
    ctx.lineTo(x - rw, y + bh / 2);
    ctx.ellipse(x, y + bh / 2, rw, rw * SA * 0.5, 0, Math.PI, 0, true);
    ctx.closePath();
    ctx.fillStyle = satin(ctx, x - rw, 0, x + rw, 0, R);
    ctx.shadowColor = 'rgba(30,10,16,0.3)';
    ctx.shadowBlur = 0.6 * k;
    ctx.fill();
    ctx.shadowColor = 'transparent';
    /* хвосты */
    var tails = [[-1, 7.5, -0.35], [1, 8.8, 0.3]];
    tails.forEach(function (t) {
      var sx = x + t[0] * 0.4 * k, sy = y + 0.6 * k, ex = x + t[0] * 2.6 * k + t[2] * k, ey = y + t[1] * k;
      ctx.beginPath();
      ctx.moveTo(sx - 0.55 * k, sy);
      ctx.quadraticCurveTo(sx + t[0] * 1.6 * k, sy + t[1] * 0.45 * k, ex - 0.6 * k, ey);
      ctx.lineTo(ex, ey - 0.7 * k);
      ctx.lineTo(ex + 0.6 * k, ey + 0.1 * k);
      ctx.quadraticCurveTo(sx + t[0] * 1.9 * k + 0.9 * k, sy + t[1] * 0.45 * k, sx + 0.55 * k, sy);
      ctx.closePath();
      ctx.fillStyle = satin(ctx, sx - k, sy, ex + k, ey, R);
      ctx.fill();
    });
    /* петли банта */
    [-1, 1].forEach(function (sd) {
      var lx = x + sd * 3.4 * k, ly = y - 0.5 * k;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.bezierCurveTo(x + sd * 1.2 * k, y - 2.6 * k, lx + sd * 0.9 * k, ly - 2.4 * k, lx + sd * 0.3 * k, ly);
      ctx.bezierCurveTo(lx, ly + 1.7 * k, x + sd * 1.4 * k, y + 1.4 * k, x, y);
      ctx.fillStyle = satin(ctx, x, y - 2 * k, lx, ly + 1.5 * k, R);
      ctx.shadowColor = 'rgba(30,10,16,0.28)';
      ctx.shadowBlur = 0.8 * k;
      ctx.shadowOffsetY = 0.25 * k;
      ctx.fill();
      ctx.shadowColor = 'transparent';
      /* внутренняя тень петли */
      ctx.beginPath();
      ctx.moveTo(x + sd * 0.4 * k, y - 0.2 * k);
      ctx.bezierCurveTo(x + sd * 1.3 * k, y - 1.6 * k, lx - sd * 0.2 * k, ly - 1.3 * k, lx - sd * 0.3 * k, ly - 0.1 * k);
      ctx.strokeStyle = F.rgba(R.dark, 0.5);
      ctx.lineWidth = 0.35 * k;
      ctx.stroke();
    });
    /* узел */
    ctx.beginPath();
    ctx.ellipse(x, y, 0.95 * k, 0.75 * k, 0, 0, TAU);
    ctx.fillStyle = satin(ctx, x - k, y - k, x + k, y + k, R);
    ctx.fill();
    ctx.restore();
  }

  /* ---------- рука для масштаба: держит стебли под бантом, реальный размер ладони ---------- */
  function drawHand(ctx, x, y, k, neck) {
    var u = k;
    function X(v) { return x + v * u; }
    function Y(v) { return y + v * u; }
    var skin = '#f0d3c4', skinLit = '#f8e4d8', skinShd = '#dcb19f', line = 'rgba(150,104,88,0.75)';
    var xr = neck * 0.55 + 1.3;            /* костяшки справа от пучка */
    var tops = [-3.75, -1.85, 0.02, 1.8], hs = [1.9, 1.87, 1.78, 1.5];
    var tips = [-(neck + 0.55), -(neck + 0.6), -(neck + 0.4), -(neck - 0.05)];
    ctx.save();
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    ctx.lineWidth = Math.max(0.8, 0.09 * u);
    ctx.strokeStyle = line;
    /* тыльная сторона ладони и запястье */
    ctx.beginPath();
    ctx.moveTo(X(xr - 0.3), Y(-3.7));
    ctx.bezierCurveTo(X(xr + 1.8), Y(-4.0), X(xr + 3.6), Y(-2.6), X(xr + 4.3), Y(0.2));
    ctx.bezierCurveTo(X(xr + 4.8), Y(2.4), X(xr + 5.2), Y(4.2), X(xr + 5.6), Y(6.2));
    ctx.lineTo(X(xr + 1.4), Y(7.6));
    ctx.bezierCurveTo(X(xr + 1.0), Y(5.6), X(xr + 0.4), Y(4.4), X(xr - 0.2), Y(3.3));
    ctx.closePath();
    var g = ctx.createLinearGradient(X(xr), Y(-3.5), X(xr + 5), Y(6));
    g.addColorStop(0, skinLit);
    g.addColorStop(0.5, skin);
    g.addColorStop(1, skinShd);
    ctx.fillStyle = g;
    ctx.shadowColor = 'rgba(60,30,25,0.18)';
    ctx.shadowBlur = 0.8 * u;
    ctx.fill();
    ctx.shadowColor = 'transparent';
    ctx.stroke();
    /* сухожилия на тыльной стороне */
    ctx.globalAlpha = 0.35;
    for (var t = 0; t < 3; t++) {
      ctx.beginPath();
      ctx.moveTo(X(xr + 0.6), Y(-2.6 + t * 1.9));
      ctx.quadraticCurveTo(X(xr + 2.2), Y(-0.6 + t * 1.6), X(xr + 3.0 + t * 0.2), Y(3.6 + t * 0.7));
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
    /* пальцы обхватывают пучок спереди, от мизинца к указательному */
    for (var i = 3; i >= 0; i--) {
      var t0 = tops[i], h = hs[i], l = tips[i];
      ctx.beginPath();
      ctx.moveTo(X(xr + 0.4), Y(t0 + 0.05));
      ctx.bezierCurveTo(X(xr - 1.0), Y(t0 - 0.12), X(l + 1.6), Y(t0 - 0.05), X(l + h * 0.55), Y(t0 + 0.02));
      ctx.bezierCurveTo(X(l - 0.05), Y(t0 + 0.1), X(l - 0.05), Y(t0 + h - 0.1), X(l + h * 0.55), Y(t0 + h));
      ctx.bezierCurveTo(X(l + 1.6), Y(t0 + h + 0.05), X(xr - 1.0), Y(t0 + h + 0.1), X(xr + 0.4), Y(t0 + h - 0.05));
      ctx.closePath();
      var fg = ctx.createLinearGradient(0, Y(t0), 0, Y(t0 + h));
      fg.addColorStop(0, skinLit);
      fg.addColorStop(0.55, skin);
      fg.addColorStop(1, skinShd);
      ctx.fillStyle = fg;
      ctx.fill();
      ctx.stroke();
      /* сгибы фаланг */
      ctx.globalAlpha = 0.55;
      [l + 1.6, l + 3.2].forEach(function (cxv) {
        if (cxv > xr - 0.6) return;
        ctx.beginPath();
        ctx.moveTo(X(cxv), Y(t0 + h * 0.3));
        ctx.quadraticCurveTo(X(cxv + 0.22), Y(t0 + h * 0.5), X(cxv), Y(t0 + h * 0.7));
        ctx.stroke();
      });
      /* костяшка */
      ctx.beginPath();
      ctx.arc(X(xr + 0.15), Y(t0 + h * 0.5), h * 0.28 * u, -1.2, 1.2);
      ctx.stroke();
      ctx.globalAlpha = 1;
    }
    /* большой палец лежит поверх указательного */
    ctx.beginPath();
    ctx.moveTo(X(xr + 2.4), Y(-3.3));
    ctx.bezierCurveTo(X(xr + 0.6), Y(-5.0), X(-neck * 0.3 + 0.8), Y(-5.1), X(-neck * 0.3 - 0.4), Y(-4.55));
    ctx.bezierCurveTo(X(-neck * 0.3 - 1.0), Y(-4.2), X(-neck * 0.3 - 0.6), Y(-3.55), X(-neck * 0.3 + 0.3), Y(-3.55));
    ctx.bezierCurveTo(X(xr - 1.0), Y(-3.5), X(xr + 0.6), Y(-3.1), X(xr + 1.4), Y(-2.5));
    ctx.closePath();
    var tg = ctx.createLinearGradient(0, Y(-5), 0, Y(-3.3));
    tg.addColorStop(0, skinLit);
    tg.addColorStop(1, skinShd);
    ctx.fillStyle = tg;
    ctx.shadowColor = 'rgba(60,30,25,0.22)';
    ctx.shadowBlur = 0.6 * u;
    ctx.shadowOffsetY = 0.2 * u;
    ctx.fill();
    ctx.shadowColor = 'transparent';
    ctx.stroke();
    /* ноготь большого пальца */
    ctx.beginPath();
    ctx.ellipse(X(-neck * 0.3 + 0.15), Y(-4.38), 0.62 * u, 0.36 * u, -0.15, 0, TAU);
    ctx.fillStyle = 'rgba(250,226,222,0.95)';
    ctx.fill();
    ctx.globalAlpha = 0.6;
    ctx.stroke();
    ctx.globalAlpha = 1;
    /* манжета свитера в цвет магазина */
    ctx.save();
    ctx.translate(X(xr + 3.5), Y(7.2));
    ctx.rotate(-0.33);
    var cw = 5.4 * u, chh = 2.6 * u;
    ctx.beginPath();
    ctx.moveTo(-cw / 2, -chh * 0.2);
    ctx.quadraticCurveTo(0, -chh * 0.55, cw / 2, -chh * 0.2);
    ctx.lineTo(cw / 2 + 0.3 * u, chh);
    ctx.lineTo(-cw / 2 - 0.3 * u, chh);
    ctx.closePath();
    var cg = ctx.createLinearGradient(-cw / 2, 0, cw / 2, 0);
    cg.addColorStop(0, '#e2b2b9');
    cg.addColorStop(0.5, '#d9a6ad');
    cg.addColorStop(1, '#b98089');
    ctx.fillStyle = cg;
    ctx.fill();
    ctx.strokeStyle = 'rgba(150,90,100,0.45)';
    ctx.lineWidth = Math.max(0.7, 0.08 * u);
    for (var rb = -4; rb <= 4; rb++) {
      ctx.beginPath();
      ctx.moveTo(rb * cw / 9.5, -chh * 0.3 + Math.abs(rb) * 0.02 * u);
      ctx.lineTo(rb * cw / 9.2, chh);
      ctx.stroke();
    }
    ctx.restore();
    ctx.restore();
  }

  G.Bouquet = { Scene: Scene, WRAPS: WRAPS, RIBBONS: RIBBONS, domeOf: domeOf };
})(window);
