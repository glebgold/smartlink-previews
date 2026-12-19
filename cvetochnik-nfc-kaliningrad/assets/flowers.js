/* Цветочник: цветы для конструктора букета.
   Каждая головка рисуется кодом по лепесткам на отдельном холсте (спрайт, вид сверху).
   Свет сверху слева. Мастер рисуется один раз в размере 100 (или 200 для картинки на отправку),
   меньшие размеры получаются уменьшением мастера. */
(function (G) {
  'use strict';
  var TAU = Math.PI * 2, GOLD = 2.399963229728653, DEG = Math.PI / 180;

  function rng(seed) {
    var a = (seed >>> 0) || 1;
    return function () {
      a = (a + 0x6D2B79F5) >>> 0;
      var t = a;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function hash(s) { var h = 2166136261; for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  function lerp(a, b, t) { return a + (b - a) * t; }
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function hx(c) { c = c.replace('#', ''); return [parseInt(c.slice(0, 2), 16), parseInt(c.slice(2, 4), 16), parseInt(c.slice(4, 6), 16)]; }
  function toHex(r, g, b) { return '#' + [r, g, b].map(function (v) { return clamp(Math.round(v), 0, 255).toString(16).padStart(2, '0'); }).join(''); }
  function mix(a, b, t) { var x = hx(a), y = hx(b); return toHex(lerp(x[0], y[0], t), lerp(x[1], y[1], t), lerp(x[2], y[2], t)); }
  function rgba(c, al) { var x = hx(c); return 'rgba(' + x[0] + ',' + x[1] + ',' + x[2] + ',' + al + ')'; }
  function tone(c, amt) { return amt >= 0 ? mix(c, '#ffffff', amt) : mix(c, '#000000', -amt); }

  /* Палитры сверены с фото на cvetochnik39.ru.
     deep — тень внутри цветка, base — основной цвет, light — освещённая часть, edge — кромка,
     core — сердцевина, shadow — самая глубокая тень между лепестками. */
  var PAL = {
    'rose-white':    { shadow: '#5f6750', deep: '#9aa384', base: '#e9e7d8', light: '#f7f5ec', edge: '#ffffff', core: '#a8b383' },
    'rose-coral':    { shadow: '#560d21', deep: '#9a2c46', base: '#dc6c82', light: '#ee98aa', edge: '#fbc8d2', core: '#761830' },
    'rose-red':      { shadow: '#160003', deep: '#3a010a', base: '#8f0a20', light: '#bb1a34', edge: '#dc4258', core: '#230005' },
    'peony-blush':   { shadow: '#7a3550', deep: '#c26f89', base: '#efb3c4', light: '#f8d2dd', edge: '#fff0f4', core: '#ac5875' },
    'peony-fuchsia': { shadow: '#38031b', deep: '#6c0a34', base: '#c02a69', light: '#df5890', edge: '#f39abd', core: '#530629' },
    'reflex-white':  { shadow: '#6a6e56', deep: '#a3a689', base: '#edece0', light: '#faf9f3', edge: '#ffffff', core: '#c4cf9e' },
    'reflex-pink':   { shadow: '#6b1b37', deep: '#b33a5b', base: '#ec829d', light: '#f7afc1', edge: '#ffdae4', core: '#992a4f' },
    'french-red':    { shadow: '#120002', deep: '#2e0007', base: '#760615', light: '#a81128', edge: '#cb3247', core: '#1e0004' },
    'carnation':     { shadow: '#7b4440', deep: '#c07a74', base: '#efb7af', light: '#f8d6d0', edge: '#fff1ee', core: '#ad6861' },
    'sprayrose':     { shadow: '#6a2140', deep: '#b5466b', base: '#e889a4', light: '#f4b6c8', edge: '#ffe0e8', core: '#9b3459' },
    'spraychrys':    { shadow: '#6c7058', deep: '#a8ab8f', base: '#efeee3', light: '#fbfbf5', edge: '#ffffff', core: '#b5c468' },
    'hydrangea':     { pink: '#f1b5c3', pink2: '#dc8aa0', green: '#cedcad', green2: '#b0c78a', cream: '#f6f0e2', core: '#bfa96a', gap: '#4b343a' },
    'spider':        { shadow: '#150207', deep: '#380a1b', base: '#6b1639', light: '#9e436a', edge: '#d698b3', core: '#22040e' },
    'eustoma':       { shadow: '#70775a', deep: '#b3bc96', base: '#efefe2', light: '#fafaf4', edge: '#ffffff', core: '#8ca05a', bud: '#cddaa9' },
    'oxy':           { base: '#7aa9dc', light: '#b3d1f0', edge: '#e4effb', core: '#f4f8fd', leaf: '#8aa186', leaf2: '#b3c3ab' },
    'berries':       { base: '#ebe7df', light: '#ffffff', deep: '#a59a8b', leaf: '#6f8e5a', twig: '#76573f' }
  };
  var LEAF = { deep: '#1e3319', base: '#324f2b', light: '#58794a', vein: '#80a06a' };
  var SEPAL = { base: '#4a6839', light: '#6c8c53' };

  /* ---------- контуры ---------- */
  function trace(ctx, pts) {
    ctx.moveTo(pts[0][0], pts[0][1]);
    for (var k = 1; k < pts.length - 1; k++) {
      var mx = (pts[k][0] + pts[k + 1][0]) / 2, my = (pts[k][1] + pts[k + 1][1]) / 2;
      ctx.quadraticCurveTo(pts[k][0], pts[k][1], mx, my);
    }
    ctx.lineTo(pts[pts.length - 1][0], pts[pts.length - 1][1]);
  }
  function poly(ctx, pts) {
    ctx.moveTo(pts[0][0], pts[0][1]);
    for (var k = 1; k < pts.length; k++) ctx.lineTo(pts[k][0], pts[k][1]);
  }

  /* Лепесток, видимый сверху: полумесяц вокруг центра цветка.
     a0 — направление, span — половина угла, r0/r1 — внутренний и внешний радиусы. */
  function crescentPts(a0, span, r0, r1, o, rr) {
    var n = o.n || 26, pts = [], wav = o.wave || 0, wn = o.waveN || 3, ph = rr() * TAU, pt = o.point || 0, rnd = o.round || 0.6;
    var skew = (rr() - 0.5) * 0.3;
    for (var k = 0; k <= n; k++) {
      var t = k / n, a = a0 - span + 2 * span * t, s = Math.sin(Math.PI * clamp(t + skew * Math.sin(Math.PI * t), 0, 1));
      var r = r0 + (r1 - r0) * Math.pow(s, rnd);
      if (pt) r += (r1 - r0) * pt * Math.pow(Math.max(0, 1 - Math.abs(t - 0.5) * 2), 3);
      if (wav) r += r1 * wav * Math.sin(t * Math.PI * wn + ph) * Math.pow(s, 0.6);
      pts.push([Math.cos(a) * r, Math.sin(a) * r]);
    }
    return pts;
  }
  function crescentPath(ctx, pts, a0, span, r0, smooth) {
    ctx.beginPath();
    if (smooth === false) poly(ctx, pts); else trace(ctx, pts);
    ctx.arc(0, 0, r0 * 0.9, a0 + span, a0 - span, true);
    ctx.closePath();
  }

  /* Отрисовка лепестка: тело с тенью на нижний слой, объём «чашкой»,
     тонкие жилки и мягкий свет по завёрнутой кромке. */
  function shade(ctx, P, pts, a0, span, r0, r1, t, o, rr, R) {
    var cIn = mix(P.deep, P.base, clamp(0.05 + t * 0.55, 0, 1));
    var cMid = mix(P.base, P.light, 0.1 + 0.35 * t);
    var cOut = mix(P.base, P.light, clamp(0.4 + t * 0.6, 0, 1));
    if (o.dim) { cIn = mix(cIn, P.deep, o.dim); cMid = mix(cMid, P.deep, o.dim * 0.6); }
    var smooth = o.smooth;
    ctx.save();
    ctx.shadowColor = rgba(P.shadow || P.deep, o.shadowA != null ? o.shadowA : 0.6);
    ctx.shadowBlur = R * (o.shadowB || 0.055);
    ctx.shadowOffsetX = R * 0.012;
    ctx.shadowOffsetY = R * 0.024;
    crescentPath(ctx, pts, a0, span, r0, smooth);
    var g = ctx.createRadialGradient(0, 0, Math.max(0.5, r0 * 0.9), 0, 0, Math.max(r1 * 1.03, r0 + 1));
    g.addColorStop(0, cIn);
    g.addColorStop(0.55, cMid);
    g.addColorStop(1, cOut);
    ctx.fillStyle = g;
    ctx.fill();
    ctx.restore();

    ctx.save();
    crescentPath(ctx, pts, a0, span, r0, smooth);
    ctx.clip();
    /* боковые затемнения: лепесток изогнут, края уходят в тень */
    var rm = (r0 + r1) * 0.5, sa = o.sideA != null ? o.sideA : 0.3;
    var sg = ctx.createLinearGradient(Math.cos(a0 - span) * rm, Math.sin(a0 - span) * rm, Math.cos(a0 + span) * rm, Math.sin(a0 + span) * rm);
    sg.addColorStop(0, rgba(P.deep, sa));
    sg.addColorStop(0.3, rgba(P.deep, 0));
    sg.addColorStop(0.7, rgba(P.deep, 0));
    sg.addColorStop(1, rgba(P.deep, sa * 0.75));
    ctx.fillStyle = sg;
    ctx.fillRect(-r1 * 1.4, -r1 * 1.4, r1 * 2.8, r1 * 2.8);
    /* жилки */
    if (t > 0.3 && o.veins !== 0) {
      var nv = o.veins || 5;
      ctx.lineCap = 'round';
      for (var v = 0; v < nv; v++) {
        var va = a0 + (v / (nv - 1) - 0.5) * span * 1.3 + (rr() - 0.5) * 0.08;
        var bend = (rr() - 0.5) * 0.12;
        ctx.strokeStyle = rgba(v % 2 ? P.edge : P.deep, 0.1);
        ctx.lineWidth = Math.max(0.4, R * 0.006);
        ctx.beginPath();
        ctx.moveTo(Math.cos(va) * r0 * 1.1, Math.sin(va) * r0 * 1.1);
        ctx.quadraticCurveTo(Math.cos(va + bend) * rm, Math.sin(va + bend) * rm, Math.cos(va) * r1 * 0.95, Math.sin(va) * r1 * 0.95);
        ctx.stroke();
      }
    }
    /* мягкий свет по кромке: широкая и узкая линии внутри маски */
    var w = R * (o.rimW || 0.05) * (0.45 + 0.65 * t), ra = o.rimA != null ? o.rimA : 0.5;
    ctx.beginPath();
    if (smooth === false) poly(ctx, pts); else trace(ctx, pts);
    ctx.lineJoin = 'round';
    ctx.strokeStyle = rgba(P.edge, ra * 0.45);
    ctx.lineWidth = w * 2.2;
    ctx.stroke();
    ctx.strokeStyle = rgba(P.edge, ra);
    ctx.lineWidth = w * 0.8;
    ctx.stroke();
    /* завёрнутая кромка: тень под валиком чуть внутри края */
    if (o.roll) {
      var sc = 1 - (w * 1.6) / Math.max(r1, 1);
      var inner = pts.map(function (q) { return [q[0] * sc, q[1] * sc]; });
      ctx.beginPath();
      trace(ctx, inner);
      ctx.strokeStyle = rgba(P.deep, 0.13);
      ctx.lineWidth = w * 0.6;
      ctx.stroke();
    }
    ctx.restore();
  }

  function petal(ctx, P, a0, span, r0, r1, t, o, rr, R) {
    var pts = crescentPts(a0, span, r0, r1, o, rr);
    shade(ctx, P, pts, a0, span, r0, r1, t, o, rr, R);
    return pts;
  }

  /* Отогнутый кончик у вывернутых роз: видна светлая изнанка и залом */
  function fold(ctx, P, a0, span, r1, pt, R, rr) {
    var tip = r1 * (1 + pt * 0.42) * (0.95 + rr() * 0.1);
    var off = (rr() - 0.5) * span * 0.3, ac = a0 + off;
    var ax = Math.cos(ac), ay = Math.sin(ac);
    var wl = span * (0.32 + rr() * 0.16), l = ac - wl, r = ac + wl, rb = r1 * (0.82 + rr() * 0.06);
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(ax * tip, ay * tip);
    ctx.quadraticCurveTo(Math.cos(l) * r1 * 1.02, Math.sin(l) * r1 * 1.02, Math.cos(l) * rb, Math.sin(l) * rb);
    ctx.quadraticCurveTo(ax * r1 * 0.9, ay * r1 * 0.9, Math.cos(r) * rb, Math.sin(r) * rb);
    ctx.quadraticCurveTo(Math.cos(r) * r1 * 1.02, Math.sin(r) * r1 * 1.02, ax * tip, ay * tip);
    var g = ctx.createLinearGradient(ax * rb, ay * rb, ax * tip, ay * tip);
    g.addColorStop(0, mix(P.base, P.light, 0.7));
    g.addColorStop(0.5, P.light);
    g.addColorStop(1, mix(P.light, P.edge, 0.6));
    ctx.fillStyle = g;
    ctx.shadowColor = rgba(P.shadow || P.deep, 0.45);
    ctx.shadowBlur = R * 0.035;
    ctx.shadowOffsetY = R * 0.012;
    ctx.fill();
    ctx.shadowColor = 'transparent';
    /* залом */
    ctx.beginPath();
    ctx.moveTo(Math.cos(l) * rb, Math.sin(l) * rb);
    ctx.quadraticCurveTo(ax * r1 * 0.9, ay * r1 * 0.9, Math.cos(r) * rb, Math.sin(r) * rb);
    ctx.strokeStyle = rgba(P.deep, 0.45);
    ctx.lineWidth = Math.max(0.5, R * 0.01);
    ctx.stroke();
    /* продольная складка к кончику */
    ctx.beginPath();
    ctx.moveTo(ax * r1 * 0.92, ay * r1 * 0.92);
    ctx.lineTo(ax * tip * 0.97, ay * tip * 0.97);
    ctx.strokeStyle = rgba(P.deep, 0.18);
    ctx.stroke();
    ctx.restore();
  }

  function baseDisc(ctx, R, inner, outer, f) {
    var g = ctx.createRadialGradient(0, 0, 0, 0, 0, R * f);
    g.addColorStop(0, inner);
    g.addColorStop(0.85, outer);
    g.addColorStop(1, rgba(outer, 0));
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(0, 0, R * f, 0, TAU);
    ctx.fill();
  }

  /* ---------- листья ---------- */
  function leafShape(ctx, len, wid) {
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.bezierCurveTo(wid * 0.9, -len * 0.25, wid * 0.7, -len * 0.75, 0, -len);
    ctx.bezierCurveTo(-wid * 0.7, -len * 0.75, -wid * 0.9, -len * 0.25, 0, 0);
  }
  /* лист розы: зубчатый край, центральная жилка */
  function roseLeaf(ctx, x, y, len, ang, rr, R) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(ang);
    var n = 22, pts = [], wid = len * 0.34;
    for (var side = -1; side <= 1; side += 2) {
      for (var k = 0; k <= n; k++) {
        var u = side < 0 ? k / n : 1 - k / n;
        var w = wid * Math.sin(Math.PI * Math.pow(u, 0.85)) * (k % 2 ? 0.9 : 1);
        pts.push([side * w, -len * u]);
      }
    }
    ctx.beginPath();
    poly(ctx, pts);
    ctx.closePath();
    var g = ctx.createLinearGradient(-wid, 0, wid, -len);
    g.addColorStop(0, LEAF.light);
    g.addColorStop(0.5, LEAF.base);
    g.addColorStop(1, LEAF.deep);
    ctx.fillStyle = g;
    ctx.shadowColor = 'rgba(10,20,8,0.45)';
    ctx.shadowBlur = R * 0.04;
    ctx.shadowOffsetY = R * 0.012;
    ctx.fill();
    ctx.shadowColor = 'transparent';
    ctx.strokeStyle = rgba(LEAF.vein, 0.75);
    ctx.lineWidth = Math.max(0.5, len * 0.025);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(0, -len * 0.93);
    ctx.stroke();
    ctx.lineWidth = Math.max(0.4, len * 0.012);
    for (var v = 1; v < 6; v++) {
      var yy = -len * v / 6.5;
      ctx.beginPath();
      ctx.moveTo(0, yy);
      ctx.lineTo(wid * 0.7, yy - len * 0.1);
      ctx.moveTo(0, yy);
      ctx.lineTo(-wid * 0.7, yy - len * 0.1);
      ctx.stroke();
    }
    ctx.restore();
  }

  /* ---------- розы ----------
     Строение как у живой розы сверху: крупные наружные лепестки с завёрнутой кромкой,
     чашка средних лепестков и тугая спираль бутона в центре. */
  function rose(ctx, R, P, rr, o) {
    o = o || {};
    baseDisc(ctx, R, P.core, P.shadow, 0.72);
    var list = [], i, a = rr() * TAU;
    var nG = o.guard || 6, nM = o.mid || 9, nC = o.core || 7;
    for (i = 0; i < nG; i++) {
      a += TAU / nG * (0.82 + rr() * 0.36);
      list.push({ a0: a, span: (60 + rr() * 18) * DEG, r0: R * (0.4 + rr() * 0.1), r1: R * (0.88 + rr() * 0.14), t: 1, point: 0.05 + rr() * 0.07, ring: 0 });
    }
    for (i = 0; i < nM; i++) {
      var tm = i / Math.max(1, nM - 1);
      a += GOLD + (rr() - 0.5) * 0.35;
      list.push({ a0: a, span: (lerp(64, 92, tm) + rr() * 14) * DEG, r0: R * lerp(0.32, 0.14, tm), r1: R * lerp(0.8, 0.46, tm) * (0.92 + rr() * 0.14), t: lerp(0.85, 0.5, tm), point: 0.05, ring: 1 });
    }
    for (i = 0; i < nC; i++) {
      var tc = i / Math.max(1, nC - 1);
      a += GOLD * 0.92;
      list.push({ a0: a, span: lerp(118, 172, tc) * DEG, r0: R * lerp(0.07, 0.015, tc), r1: R * lerp(0.4, 0.1, tc) * (0.92 + rr() * 0.14), t: lerp(0.42, 0.12, tc), point: 0, ring: 2 });
    }
    for (var j = 0; j < list.length; j++) {
      var p = list[j];
      var po = {
        sideA: p.ring === 2 ? 0.45 : p.ring === 1 ? 0.34 : 0.26,
        shadowA: p.ring === 0 ? 0.6 : 0.85,
        shadowB: p.ring === 2 ? 0.028 : p.ring === 1 ? 0.04 : 0.06,
        rimA: o.rimA || (p.ring === 2 ? 0.42 : 0.55),
        rimW: p.ring === 0 ? 0.055 : 0.045,
        wave: o.ruffle ? o.ruffle * (p.ring === 2 ? 0.3 : 1) : 0.012,
        waveN: 2 + Math.floor(rr() * 3),
        point: o.reflex && p.ring < 2 ? o.reflex * 0.6 : p.point,
        roll: p.ring === 0,
        dim: p.ring === 2 ? 0.25 : 0
      };
      petal(ctx, P, p.a0, p.span, p.r0, p.r1, p.t, po, rr, R);
      if (o.reflex && p.ring < 2 && rr() > (p.ring ? 0.55 : 0.1)) fold(ctx, P, p.a0, p.span, p.r1, o.reflex, R, rr);
    }
    /* сердцевина: тугая спираль бутона */
    ctx.save();
    ctx.lineCap = 'round';
    for (var k = 0; k < 4; k++) {
      var ak = rr() * TAU, rad = R * (0.025 + k * 0.024);
      ctx.strokeStyle = rgba(P.shadow || P.core, 0.7 - k * 0.12);
      ctx.lineWidth = Math.max(0.6, R * (0.016 - k * 0.003));
      ctx.beginPath();
      ctx.arc(Math.cos(ak) * R * 0.01, Math.sin(ak) * R * 0.01, rad, ak, ak + 2.3 + rr());
      ctx.stroke();
      ctx.strokeStyle = rgba(P.edge, 0.4 - k * 0.07);
      ctx.lineWidth = Math.max(0.4, R * 0.006);
      ctx.beginPath();
      ctx.arc(Math.cos(ak) * R * 0.01 - R * 0.006, Math.sin(ak) * R * 0.01 - R * 0.008, rad, ak + 0.2, ak + 1.8);
      ctx.stroke();
    }
    ctx.restore();
  }
  function reflexRose(ctx, R, P, rr) {
    rose(ctx, R, P, rr, { guard: 8, mid: 10, core: 6, reflex: 0.36 });
  }
  function frenchRose(ctx, R, P, rr) {
    rose(ctx, R, P, rr, { guard: 8, mid: 14, core: 8, ruffle: 0.05, rimA: 0.42 });
  }

  /* Пионовидная роза: наружная чаша и розетки мелких лепестков внутри */
  function peony(ctx, R, P, rr) {
    baseDisc(ctx, R, P.core, P.shadow, 0.9);
    var i, a0;
    for (i = 0; i < 8; i++) {
      a0 = i * TAU / 8 + rr() * 0.3;
      petal(ctx, P, a0, (36 + rr() * 10) * DEG, R * 0.48, R * (0.95 + rr() * 0.06), 1, { round: 0.5, wave: 0.025, waveN: 2, sideA: 0.3 }, rr, R);
    }
    for (i = 0; i < 9; i++) {
      a0 = i * TAU / 9 + 0.4 + rr() * 0.3;
      petal(ctx, P, a0, (38 + rr() * 10) * DEG, R * 0.34, R * (0.8 + rr() * 0.06), 0.85, { round: 0.5, wave: 0.03, waveN: 3, sideA: 0.32 }, rr, R);
    }
    var centers = [], q;
    for (q = 0; q < 4; q++) {
      var a = q * TAU / 4 + 0.5 + rr() * 0.35;
      centers.push([Math.cos(a) * R * 0.22, Math.sin(a) * R * 0.22]);
    }
    var M = 15;
    for (var j = M - 1; j >= 0; j--) {
      for (q = 0; q < 4; q++) {
        var t = (j + 1) / M, c = centers[q];
        ctx.save();
        ctx.translate(c[0] * (0.35 + 0.65 * t), c[1] * (0.35 + 0.65 * t));
        var r1 = R * (0.05 + 0.3 * t) * (0.9 + rr() * 0.2);
        petal(ctx, P, j * GOLD + q * 1.7, lerp(120, 74, t) * DEG, r1 * 0.28, r1, 0.2 + 0.6 * t,
          { round: 0.5, wave: 0.06, waveN: 3, shadowA: 0.5, shadowB: 0.035, rimW: 0.035, sideA: 0.35, veins: 0 }, rr, R);
        ctx.restore();
      }
    }
    /* затенение глубины в середине */
    ctx.save();
    ctx.globalCompositeOperation = 'source-atop';
    var g = ctx.createRadialGradient(0, 0, 0, 0, 0, R * 0.32);
    g.addColorStop(0, rgba(P.core, 0.4));
    g.addColorStop(1, rgba(P.core, 0));
    ctx.fillStyle = g;
    ctx.fillRect(-R, -R, 2 * R, 2 * R);
    ctx.restore();
  }

  /* Гвоздика: слои веерных лепестков с зубчатой гофрированной кромкой */
  function carnationPetal(ctx, P, a0, span, r0, r1, t, rr, R) {
    var teeth = 9 + Math.floor(rr() * 6), n = teeth * 4, pts = [];
    var ph = rr() * TAU, wn = 2 + Math.floor(rr() * 3);
    for (var k = 0; k <= n; k++) {
      var u = k / n, a = a0 - span + 2 * span * u, s = Math.sin(Math.PI * u);
      var r = r0 + (r1 - r0) * Math.pow(s, 0.22);
      r += r1 * 0.05 * Math.sin(u * Math.PI * wn + ph) * Math.pow(s, 0.5);
      var tw = Math.abs(((u * teeth) % 1) - 0.5) * 2;
      r -= r1 * (0.03 + rr() * 0.02) * tw * Math.pow(s, 0.3);
      pts.push([Math.cos(a) * r, Math.sin(a) * r]);
    }
    shade(ctx, P, pts, a0, span, r0, r1, t, { smooth: false, sideA: 0.35, shadowA: 0.6, shadowB: 0.045, rimW: 0.03, rimA: 0.55, veins: 6 }, rr, R);
  }
  function carnation(ctx, R, P, rr) {
    baseDisc(ctx, R, P.core, P.shadow, 0.62);
    var layers = [[11, 1.0, 0.42], [10, 0.88, 0.45], [9, 0.74, 0.5], [8, 0.58, 0.56], [7, 0.42, 0.66], [5, 0.26, 0.85], [4, 0.14, 1.1]];
    for (var li = 0; li < layers.length; li++) {
      var L = layers[li], t = 1 - li / layers.length * 0.8;
      for (var i = 0; i < L[0]; i++) {
        var a0 = i / L[0] * TAU + rr() * 0.5 + li * 0.7;
        carnationPetal(ctx, P, a0, L[2] * (0.85 + rr() * 0.3), R * 0.03, R * L[1] * (0.9 + rr() * 0.12), t, rr, R);
      }
    }
  }

  /* Бутон розы, вид сверху-сбоку */
  function bud(ctx, x, y, r, a, P, rr) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(a);
    ctx.fillStyle = SEPAL.base;
    for (var s = 0; s < 3; s++) {
      ctx.save();
      ctx.rotate((s - 1) * 0.7 + (rr() - 0.5) * 0.3);
      ctx.beginPath();
      ctx.moveTo(0, r * 0.2);
      ctx.quadraticCurveTo(r * 0.35, -r * 0.6, 0, -r * 1.45);
      ctx.quadraticCurveTo(-r * 0.35, -r * 0.6, 0, r * 0.2);
      ctx.fill();
      ctx.restore();
    }
    var g = ctx.createRadialGradient(-r * 0.25, -r * 0.35, r * 0.05, 0, 0, r * 1.05);
    g.addColorStop(0, P.light);
    g.addColorStop(0.6, P.base);
    g.addColorStop(1, P.deep);
    ctx.fillStyle = g;
    ctx.shadowColor = 'rgba(20,10,10,0.35)';
    ctx.shadowBlur = r * 0.3;
    ctx.beginPath();
    ctx.ellipse(0, -r * 0.1, r * 0.62, r * 0.95, 0, 0, TAU);
    ctx.fill();
    ctx.shadowColor = 'transparent';
    ctx.strokeStyle = rgba(P.deep, 0.5);
    ctx.lineWidth = Math.max(0.5, r * 0.08);
    ctx.beginPath();
    ctx.moveTo(-r * 0.15, -r * 0.95);
    ctx.quadraticCurveTo(r * 0.45, -r * 0.3, -r * 0.05, r * 0.6);
    ctx.stroke();
    ctx.restore();
  }

  /* Кустовая роза: на одном стебле 3–5 головок, бутоны и листья */
  function sprayRose(ctx, R, P, rr) {
    var i, a;
    for (i = 0; i < 2; i++) {
      a = i * Math.PI + rr() * 0.8;
      roseLeaf(ctx, Math.cos(a) * R * 0.35, Math.sin(a) * R * 0.35, R * 0.55, a + Math.PI / 2, rr, R);
    }
    var nb = 1 + Math.floor(rr() * 2);
    for (i = 0; i < nb; i++) {
      a = rr() * TAU;
      bud(ctx, Math.cos(a) * R * 0.78, Math.sin(a) * R * 0.78, R * 0.15, a + Math.PI / 2, P, rr);
    }
    var heads = 5 + Math.floor(rr() * 2), pos = [];
    for (var h = 0; h < heads; h++) {
      a = (h - 1) / (heads - 1) * TAU + rr() * 0.5;
      var d = h === 0 ? R * 0.04 : R * (0.5 + rr() * 0.08);
      pos.push([Math.cos(a) * d, Math.sin(a) * d, h === 0 ? 0.46 : 0.38 + rr() * 0.06]);
    }
    pos.sort(function (p, q) { return (q[0] * q[0] + q[1] * q[1]) - (p[0] * p[0] + p[1] * p[1]); });
    for (var k = 0; k < pos.length; k++) {
      ctx.save();
      ctx.translate(pos[k][0], pos[k][1]);
      rose(ctx, R * pos[k][2], P, rr, { guard: 5, mid: 6, core: 5 });
      ctx.restore();
    }
  }

  /* Хризантема-помпон: кольца ложковидных лепестков */
  function pompon(ctx, R, P, rr) {
    baseDisc(ctx, R, mix(P.deep, P.core, 0.4), P.shadow, 0.95);
    var rings = 6;
    for (var k = rings; k >= 1; k--) {
      var rr0 = R * k / rings;
      var len = R * 0.3 * (0.7 + 0.45 * k / rings), w = len * 0.62;
      var n = Math.max(5, Math.round(TAU * rr0 / (w * 0.95)));
      for (var i = 0; i < n; i++) {
        var a = i / n * TAU + k * 0.37 + rr() * 0.15;
        ctx.save();
        ctx.rotate(a);
        ctx.translate(rr0 - len * 0.45, 0);
        var g = ctx.createLinearGradient(-len / 2, 0, len / 2, 0);
        g.addColorStop(0, mix(P.deep, P.base, 0.35 + 0.15 * k / rings));
        g.addColorStop(0.65, P.base);
        g.addColorStop(1, P.light);
        ctx.shadowColor = rgba(P.shadow, 0.6);
        ctx.shadowBlur = R * 0.05;
        ctx.shadowOffsetX = R * 0.006;
        ctx.shadowOffsetY = R * 0.014;
        ctx.beginPath();
        ctx.ellipse(0, 0, len / 2, w / 2, 0, 0, TAU);
        ctx.fillStyle = g;
        ctx.fill();
        ctx.shadowColor = 'transparent';
        /* ложечка: тень внутри и светлый бортик */
        ctx.fillStyle = rgba(P.deep, 0.22);
        ctx.beginPath();
        ctx.ellipse(-len * 0.06, 0, len * 0.3, w * 0.26, 0, 0, TAU);
        ctx.fill();
        ctx.strokeStyle = rgba(P.edge, 0.75);
        ctx.lineWidth = Math.max(0.4, R * 0.014);
        ctx.beginPath();
        ctx.ellipse(len * 0.04, 0, len * 0.42, w * 0.4, 0, -1.25, 1.25);
        ctx.stroke();
        ctx.restore();
      }
    }
    var gc = ctx.createRadialGradient(-R * 0.03, -R * 0.03, 0, 0, 0, R * 0.17);
    gc.addColorStop(0, tone(P.core, 0.4));
    gc.addColorStop(1, tone(P.core, -0.1));
    ctx.fillStyle = gc;
    ctx.beginPath();
    ctx.arc(0, 0, R * 0.13, 0, TAU);
    ctx.fill();
  }
  function sprayChrys(ctx, R, P, rr) {
    var i, a;
    for (i = 0; i < 3; i++) {
      a = i / 3 * TAU + rr();
      ctx.save();
      ctx.translate(Math.cos(a) * R * 0.45, Math.sin(a) * R * 0.45);
      ctx.rotate(a + Math.PI / 2);
      leafShape(ctx, R * 0.5, R * 0.3);
      ctx.fillStyle = mix(LEAF.base, LEAF.light, rr() * 0.5);
      ctx.fill();
      ctx.restore();
    }
    var n = 4 + Math.floor(rr() * 2), pos = [];
    for (var h = 0; h < n; h++) {
      a = h / n * TAU + rr() * 0.5;
      var d = h === 0 ? 0 : R * (0.5 + rr() * 0.08);
      pos.push([Math.cos(a) * d, Math.sin(a) * d, h === 0 ? 0.44 : 0.38 + rr() * 0.05]);
    }
    pos.sort(function (p, q) { return (q[0] * q[0] + q[1] * q[1]) - (p[0] * p[0] + p[1] * p[1]); });
    for (var k = 0; k < pos.length; k++) {
      ctx.save();
      ctx.translate(pos[k][0], pos[k][1]);
      pompon(ctx, R * pos[k][2], P, rr);
      ctx.restore();
    }
  }

  /* Вишнёвая хризантема-паучок: длинные трубчатые лепестки с крючком на конце */
  function tube(ctx, a, r0, r1, w, bend, P, R) {
    ctx.save();
    ctx.rotate(a);
    var L = r1 - r0, bY = bend * L * 0.35;
    ctx.beginPath();
    ctx.moveTo(r0, -w * 0.4);
    ctx.quadraticCurveTo(r0 + L * 0.55, -w * 0.55 + bY, r1 - w * 0.6, bY - w * 0.45);
    ctx.quadraticCurveTo(r1 + w * 0.7, bY, r1 - w * 0.3, bY + w * 0.8);
    ctx.quadraticCurveTo(r1 - w * 0.75, bY + w * 0.35, r1 - w * 1.0, bY + w * 0.4);
    ctx.quadraticCurveTo(r0 + L * 0.55, w * 0.55 + bY, r0, w * 0.4);
    ctx.closePath();
    var g = ctx.createLinearGradient(r0, 0, r1, 0);
    g.addColorStop(0, P.deep);
    g.addColorStop(0.4, P.base);
    g.addColorStop(0.85, P.light);
    g.addColorStop(1, P.edge);
    ctx.fillStyle = g;
    ctx.shadowColor = rgba(P.shadow, 0.7);
    ctx.shadowBlur = R * 0.03;
    ctx.shadowOffsetY = R * 0.01;
    ctx.fill();
    ctx.shadowColor = 'transparent';
    /* блик вдоль трубочки */
    ctx.strokeStyle = rgba(P.edge, 0.4);
    ctx.lineWidth = Math.max(0.4, w * 0.2);
    ctx.beginPath();
    ctx.moveTo(r0 + L * 0.25, -w * 0.12 + bY * 0.25);
    ctx.quadraticCurveTo(r0 + L * 0.6, -w * 0.2 + bY * 0.9, r1 - w * 0.7, bY - w * 0.15);
    ctx.stroke();
    ctx.restore();
  }
  function spider(ctx, R, P, rr) {
    baseDisc(ctx, R, P.core, P.shadow, 0.6);
    var i, t, N = 110;
    for (i = 0; i < N; i++) {
      t = i / N;
      var len = R * lerp(1.0, 0.62, t) * (0.85 + rr() * 0.18);
      tube(ctx, i * GOLD + rr() * 0.2, R * 0.12, len, R * 0.062 * (1 - 0.3 * t), rr() * 1.1 - 0.55, P, R);
    }
    var inner = { shadow: P.shadow, deep: P.core, base: P.deep, light: P.base, edge: P.light };
    for (i = 0; i < 70; i++) {
      t = i / 70;
      tube(ctx, i * GOLD + 0.5, R * 0.02, R * lerp(0.5, 0.14, t), R * 0.05, rr() * 1.4 - 0.7, t > 0.6 ? inner : P, R);
    }
  }

  /* Гортензия: шапка из мелких четырёхлепестковых цветков */
  function floret(ctx, x, y, rf, c, rot, R) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    ctx.shadowColor = 'rgba(45,22,30,0.42)';
    ctx.shadowBlur = R * 0.028;
    ctx.shadowOffsetY = R * 0.009;
    var p;
    for (p = 0; p < 4; p++) {
      ctx.rotate(TAU / 4);
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.bezierCurveTo(rf * 0.25, -rf * 0.55, rf * 0.95, -rf * 0.45, rf, 0);
      ctx.bezierCurveTo(rf * 0.95, rf * 0.45, rf * 0.25, rf * 0.55, 0, 0);
      var g = ctx.createLinearGradient(0, 0, rf, 0);
      g.addColorStop(0, tone(c, -0.16));
      g.addColorStop(0.55, c);
      g.addColorStop(1, tone(c, 0.18));
      ctx.fillStyle = g;
      ctx.fill();
    }
    ctx.shadowColor = 'transparent';
    ctx.strokeStyle = rgba(tone(c, -0.32), 0.35);
    ctx.lineWidth = Math.max(0.4, rf * 0.05);
    for (p = 0; p < 4; p++) {
      ctx.rotate(TAU / 4);
      ctx.beginPath();
      ctx.moveTo(rf * 0.15, 0);
      ctx.lineTo(rf * 0.7, 0);
      ctx.stroke();
    }
    ctx.fillStyle = '#b9a466';
    ctx.beginPath();
    ctx.arc(0, 0, Math.max(0.6, rf * 0.12), 0, TAU);
    ctx.fill();
    ctx.restore();
  }
  function hydrangea(ctx, R, P, rr, o) {
    var bias = [0.15, 0.7, 0.42, 0.28][(o && o.variant || 0) % 4];
    var g = ctx.createRadialGradient(0, 0, 0, 0, 0, R * 0.9);
    g.addColorStop(0, P.gap);
    g.addColorStop(0.8, P.gap);
    g.addColorStop(1, rgba(P.gap, 0));
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(0, 0, R * 0.9, 0, TAU);
    ctx.fill();
    var M = 128, fl = [], k;
    for (k = 0; k < M; k++) {
      var rad = R * 0.86 * Math.sqrt((k + 0.5) / M), a = k * GOLD + rr() * 0.35;
      fl.push([Math.cos(a) * rad, Math.sin(a) * rad, rad / R]);
    }
    fl.sort(function (p, q) { return q[2] - p[2]; });
    var ph1 = rr() * 6, ph2 = rr() * 6;
    for (k = 0; k < fl.length; k++) {
      var x = fl[k][0], y = fl[k][1], d = fl[k][2];
      var m = clamp(bias + 0.42 * Math.sin(x * 3.1 / R + ph1) * Math.cos(y * 2.6 / R + ph2), 0, 1);
      var c = mix(mix(P.pink, P.pink2, rr() * 0.6), mix(P.green, P.green2, rr() * 0.6), m);
      c = mix(c, P.cream, 0.15 * rr());
      var lit = clamp(0.5 - (x + y * 1.2) / (2.6 * R), 0, 1);
      c = tone(c, (lit - 0.45) * 0.3 - d * d * 0.14);
      floret(ctx, x, y, R * 0.165 * (0.82 + 0.34 * rr()) * (1 - d * 0.18), c, rr() * TAU, R);
    }
  }

  /* Эустома: чаша из волнистых атласных лепестков, тычинки и закрученные бутоны */
  function eustomaBloom(ctx, R, P, rr) {
    baseDisc(ctx, R, P.core, P.shadow, 0.7);
    var i;
    for (i = 0; i < 5; i++) petal(ctx, P, i * TAU / 5 + rr() * 0.3, 44 * DEG, R * 0.26, R * (0.95 + rr() * 0.05), 0.95, { wave: 0.035, waveN: 4, round: 0.45, sideA: 0.32, rimA: 0.6 }, rr, R);
    for (i = 0; i < 5; i++) petal(ctx, P, i * TAU / 5 + 0.62 + rr() * 0.3, 48 * DEG, R * 0.14, R * 0.68, 0.7, { wave: 0.04, waveN: 3, round: 0.45, sideA: 0.36 }, rr, R);
    /* тычинки */
    ctx.save();
    ctx.lineCap = 'round';
    for (i = 0; i < 5; i++) {
      var a = i * TAU / 5 + rr() * 0.4;
      ctx.strokeStyle = rgba(P.core, 0.9);
      ctx.lineWidth = Math.max(0.5, R * 0.025);
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(Math.cos(a) * R * 0.2, Math.sin(a) * R * 0.2);
      ctx.stroke();
      ctx.fillStyle = '#e6c45a';
      ctx.beginPath();
      ctx.ellipse(Math.cos(a) * R * 0.21, Math.sin(a) * R * 0.21, R * 0.04, R * 0.022, a, 0, TAU);
      ctx.fill();
    }
    ctx.fillStyle = tone(P.core, -0.1);
    ctx.beginPath();
    ctx.arc(0, 0, R * 0.05, 0, TAU);
    ctx.fill();
    ctx.restore();
  }
  function spiralBud(ctx, x, y, r, a, P) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(a);
    var g = ctx.createLinearGradient(-r * 0.4, 0, r * 0.4, 0);
    g.addColorStop(0, tone(P.bud, -0.15));
    g.addColorStop(0.5, P.bud);
    g.addColorStop(1, tone(P.bud, 0.25));
    ctx.fillStyle = g;
    ctx.shadowColor = 'rgba(30,40,20,0.35)';
    ctx.shadowBlur = r * 0.35;
    ctx.beginPath();
    ctx.moveTo(0, -r * 1.3);
    ctx.bezierCurveTo(r * 0.55, -r * 0.6, r * 0.5, r * 0.6, 0, r);
    ctx.bezierCurveTo(-r * 0.5, r * 0.6, -r * 0.55, -r * 0.6, 0, -r * 1.3);
    ctx.fill();
    ctx.shadowColor = 'transparent';
    ctx.strokeStyle = rgba(tone(P.bud, -0.35), 0.5);
    ctx.lineWidth = Math.max(0.5, r * 0.07);
    for (var s = 0; s < 3; s++) {
      ctx.beginPath();
      ctx.moveTo(-r * 0.4, -r * 0.5 + s * r * 0.45);
      ctx.quadraticCurveTo(0, -r * 0.8 + s * r * 0.45, r * 0.38, -r * 0.3 + s * r * 0.45);
      ctx.stroke();
    }
    ctx.restore();
  }
  function eustoma(ctx, R, P, rr) {
    var a = rr() * TAU;
    spiralBud(ctx, Math.cos(a) * R * 0.7, Math.sin(a) * R * 0.7, R * 0.24, a + Math.PI / 2, P);
    var a2 = a + 1.9 + rr() * 0.8;
    spiralBud(ctx, Math.cos(a2) * R * 0.68, Math.sin(a2) * R * 0.68, R * 0.2, a2 + Math.PI / 2, P);
    ctx.save();
    ctx.translate(-Math.cos(a) * R * 0.08, -Math.sin(a) * R * 0.08);
    eustomaBloom(ctx, R * 0.78, P, rr);
    ctx.restore();
  }

  /* Оксипеталум: голубые звёздочки на пушистых листьях */
  function star5(ctx, x, y, r, P, rot) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    ctx.shadowColor = 'rgba(30,50,80,0.35)';
    ctx.shadowBlur = r * 0.35;
    for (var p = 0; p < 5; p++) {
      ctx.rotate(TAU / 5);
      var g = ctx.createLinearGradient(0, 0, 0, -r);
      g.addColorStop(0, P.base);
      g.addColorStop(0.75, P.light);
      g.addColorStop(1, P.edge);
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.bezierCurveTo(r * 0.42, -r * 0.3, r * 0.32, -r * 0.85, 0, -r);
      ctx.bezierCurveTo(-r * 0.32, -r * 0.85, -r * 0.42, -r * 0.3, 0, 0);
      ctx.fill();
    }
    ctx.shadowColor = 'transparent';
    ctx.fillStyle = P.core;
    ctx.beginPath();
    ctx.arc(0, 0, r * 0.2, 0, TAU);
    ctx.fill();
    ctx.restore();
  }
  function oxy(ctx, R, P, rr) {
    var i, a;
    for (i = 0; i < 6; i++) {
      a = i / 6 * TAU + rr() * 0.5;
      ctx.save();
      ctx.rotate(a);
      leafShape(ctx, R * (0.8 + rr() * 0.2), R * 0.3);
      var g = ctx.createLinearGradient(0, 0, 0, -R);
      g.addColorStop(0, P.leaf);
      g.addColorStop(1, P.leaf2);
      ctx.fillStyle = g;
      ctx.shadowColor = 'rgba(20,30,20,0.3)';
      ctx.shadowBlur = R * 0.04;
      ctx.fill();
      ctx.shadowColor = 'transparent';
      ctx.strokeStyle = rgba(P.leaf2, 0.85);
      ctx.lineWidth = Math.max(0.5, R * 0.02);
      ctx.stroke();
      ctx.restore();
    }
    var n = 6 + Math.floor(rr() * 3);
    for (i = 0; i < n; i++) {
      a = i / n * TAU + rr() * 0.5;
      var d = i === 0 ? 0 : R * (0.4 + rr() * 0.2);
      star5(ctx, Math.cos(a) * d, Math.sin(a) * d, R * (0.24 + rr() * 0.06), P, rr() * TAU);
    }
  }

  /* Симфорикарпус: белые ягоды на веточках */
  function berries(ctx, R, P, rr) {
    var i, a;
    ctx.strokeStyle = P.twig;
    ctx.lineCap = 'round';
    for (i = 0; i < 3; i++) {
      a = i / 3 * TAU + rr() * 0.6;
      ctx.lineWidth = Math.max(0.6, R * 0.035);
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.quadraticCurveTo(Math.cos(a + 0.4) * R * 0.5, Math.sin(a + 0.4) * R * 0.5, Math.cos(a) * R * 0.85, Math.sin(a) * R * 0.85);
      ctx.stroke();
    }
    for (i = 0; i < 7; i++) {
      a = rr() * TAU;
      ctx.save();
      ctx.translate(Math.cos(a) * R * 0.45, Math.sin(a) * R * 0.45);
      ctx.rotate(a + Math.PI / 2 + (rr() - 0.5));
      leafShape(ctx, R * 0.42, R * 0.24);
      ctx.fillStyle = mix(P.leaf, '#9fb38a', rr() * 0.4);
      ctx.fill();
      ctx.restore();
    }
    var n = 12 + Math.floor(rr() * 5), bs = [];
    for (i = 0; i < n; i++) {
      var cl = Math.floor(rr() * 3), ca = cl / 3 * TAU + 0.5;
      a = rr() * TAU;
      var dd = R * 0.22 * Math.sqrt(rr());
      bs.push([Math.cos(ca) * R * 0.4 + Math.cos(a) * dd, Math.sin(ca) * R * 0.4 + Math.sin(a) * dd, R * (0.13 + rr() * 0.05)]);
    }
    bs.sort(function (p, q) { return p[1] - q[1]; });
    for (i = 0; i < bs.length; i++) {
      var b = bs[i];
      ctx.save();
      ctx.shadowColor = 'rgba(40,30,20,0.35)';
      ctx.shadowBlur = b[2] * 0.6;
      ctx.shadowOffsetY = b[2] * 0.25;
      var g = ctx.createRadialGradient(b[0] - b[2] * 0.35, b[1] - b[2] * 0.4, b[2] * 0.05, b[0], b[1], b[2]);
      g.addColorStop(0, P.light);
      g.addColorStop(0.55, P.base);
      g.addColorStop(1, P.deep);
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(b[0], b[1], b[2], 0, TAU);
      ctx.fill();
      ctx.restore();
    }
  }

  /* ---------- общий свет ---------- */
  function bakeLight(ctx, R) {
    ctx.save();
    ctx.globalCompositeOperation = 'source-atop';
    var g = ctx.createRadialGradient(-R * 0.45, -R * 0.55, R * 0.05, -R * 0.1, -R * 0.12, R * 1.45);
    g.addColorStop(0, 'rgba(255,255,255,0.16)');
    g.addColorStop(0.42, 'rgba(255,255,255,0)');
    g.addColorStop(0.72, 'rgba(25,8,16,0)');
    g.addColorStop(1, 'rgba(25,8,16,0.28)');
    ctx.fillStyle = g;
    ctx.fillRect(-R * 1.8, -R * 1.8, R * 3.6, R * 3.6);
    ctx.restore();
  }

  var TYPES = {
    rose:       { draw: function (c, R, P, r) { rose(c, R, P, r, {}); } },
    reflex:     { draw: reflexRose },
    french:     { draw: frenchRose },
    peony:      { draw: peony },
    carnation:  { draw: carnation },
    sprayrose:  { draw: sprayRose },
    spraychrys: { draw: sprayChrys },
    hydrangea:  { draw: hydrangea },
    spider:     { draw: spider },
    eustoma:    { draw: eustoma },
    oxy:        { draw: oxy },
    berries:    { draw: berries }
  };

  var cache = new Map();
  var SMALL = [24, 36, 52, 72];
  var SIDE = 2.6; /* холст спрайта: SIDE × R */

  function master(type, palKey, variant, R) {
    var key = 'm|' + type + '|' + palKey + '|' + variant + '|' + R;
    var c = cache.get(key);
    if (c) return c;
    c = document.createElement('canvas');
    var S = Math.ceil(R * SIDE);
    c.width = c.height = S;
    var ctx = c.getContext('2d');
    ctx.translate(S / 2, S / 2);
    var rr = rng(hash(type + palKey + variant));
    TYPES[type].draw(ctx, R, PAL[palKey], rr, { variant: variant });
    bakeLight(ctx, R);
    c.R = R;
    cache.set(key, c);
    return c;
  }

  /* Спрайт головки: px — нужный радиус в пикселях устройства.
     Возвращает холст, у которого c.R — радиус цветка, центр — середина холста. */
  function sprite(type, palKey, variant, px, dark) {
    var R;
    if (px > 100) R = 200;
    else { R = 100; for (var i = 0; i < SMALL.length; i++) if (SMALL[i] >= px) { R = SMALL[i]; break; } }
    var key = type + '|' + palKey + '|' + variant + '|' + R + (dark ? '|d' : '');
    var c = cache.get(key);
    if (c) return c;
    if (R >= 100 && !dark) return master(type, palKey, variant, R);
    var src = dark ? sprite(type, palKey, variant, px, false) : master(type, palKey, variant, 100);
    c = document.createElement('canvas');
    var S = Math.ceil(R * SIDE);
    c.width = c.height = S;
    var dc = c.getContext('2d');
    dc.imageSmoothingQuality = 'high';
    dc.drawImage(src, 0, 0, S, S);
    if (dark) {
      dc.globalCompositeOperation = 'source-atop';
      dc.fillStyle = 'rgba(26,8,16,0.3)';
      dc.fillRect(0, 0, S, S);
    }
    c.R = R;
    cache.set(key, c);
    return c;
  }

  G.Flowers = { sprite: sprite, master: master, PAL: PAL, TYPES: TYPES, SIDE: SIDE, rng: rng, hash: hash, mix: mix, rgba: rgba, tone: tone, lerp: lerp, clamp: clamp, leafShape: leafShape, roseLeaf: roseLeaf, LEAF: LEAF };
})(window);
