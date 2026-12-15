/* ТУ6: меню, цели Метрики, принтер на первом экране */
(function () {
  'use strict';

  // ---------- меню на телефоне
  var burger = document.querySelector('.burger');
  if (burger) {
    var setMenu = function (open) {
      document.body.classList.toggle('menu-open', open);
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
      burger.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню');
    };
    burger.addEventListener('click', function () { setMenu(!document.body.classList.contains('menu-open')); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });
    document.querySelectorAll('.nav a').forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });
  }

  // ---------- цели Яндекс Метрики (если счётчик подключён в _src/config.json)
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('[data-goal]');
    if (a && window.TU6_METRIKA && typeof window.ym === 'function') window.ym(window.TU6_METRIKA, 'reachGoal', a.getAttribute('data-goal'));
  });

  // ---------- принтер: шестигранная ваза печатается слой за слоем
  var box = document.querySelector('.printer');
  if (box) printer(box);

  function printer(box) {
    var cv = box.querySelector('canvas'), st = box.querySelector('.printer__status');
    var ctx = cv.getContext('2d');
    var still = window.matchMedia('(prefers-reduced-motion: reduce)').matches || box.hasAttribute('data-still');
    var N = 110, H = 1.22, R0 = 0.40, TW = Math.PI / 3, EL = 0.55;
    var sinE = Math.sin(EL), cosE = Math.cos(EL);
    var W = 0, Hh = 0, dpr = 1, S = 1, cx = 0, by = 0;
    var phi = -0.38, done = still ? N : 0, prog = 0, t0 = 0, last = 0, running = false, visible = true, finishedAt = 0;
    var drag = null;

    function rad(t) { return R0 * (1 + 0.24 * Math.sin(Math.PI * t * 1.05) - 0.16 * t); }
    function ring(i) {               // вершины слоя i (i = 0..N)
      var t = i / N, r = rad(t), a0 = TW * t, z = H * t, pts = [];
      for (var k = 0; k < 6; k++) { var a = a0 + k * Math.PI / 3; pts.push([Math.cos(a) * r, Math.sin(a) * r, z]); }
      return pts;
    }
    var R = []; for (var i = 0; i <= N; i++) R.push(ring(i));

    function proj(p) {
      var c = Math.cos(phi), s = Math.sin(phi);
      var x = p[0] * c - p[1] * s, y = p[0] * s + p[1] * c;
      return [cx + x * S, by - p[2] * cosE * S + y * sinE * S];
    }
    function rot(x, y) { var c = Math.cos(phi), s = Math.sin(phi); return [x * c - y * s, x * s + y * c]; }
    function mix(a, b, t) { return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]; }
    function rgb(c) { return 'rgb(' + (c[0] | 0) + ',' + (c[1] | 0) + ',' + (c[2] | 0) + ')'; }
    var DARK = [74, 79, 85], LIGHT = [228, 225, 218], L = [-0.47, 0.52, 0.71];

    function resize() {
      var r = cv.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = Math.max(1, Math.round(r.width * dpr)); Hh = Math.max(1, Math.round(r.height * dpr));
      cv.width = W; cv.height = Hh;
      S = Math.min(W * 0.47, Hh * 0.54); cx = W / 2; by = (Hh - 1.8 * S) / 2 + 1.27 * S;
      draw();
    }

    function plate() {
      var a = 0.72, corners = [[-a, -a, 0], [a, -a, 0], [a, a, 0], [-a, a, 0]].map(proj);
      var low = [[-a, -a, -0.05], [a, -a, -0.05], [a, a, -0.05], [-a, a, -0.05]].map(proj);
      // боковые грани плиты (видимые)
      for (var k = 0; k < 4; k++) {
        var k2 = (k + 1) % 4, mx = ([-a, a, a, -a][k] + [-a, a, a, -a][k2]) / 2, my = ([-a, -a, a, a][k] + [-a, -a, a, a][k2]) / 2;
        if (rot(mx, my)[1] <= 0) continue;
        ctx.beginPath(); ctx.moveTo(corners[k][0], corners[k][1]); ctx.lineTo(corners[k2][0], corners[k2][1]);
        ctx.lineTo(low[k2][0], low[k2][1]); ctx.lineTo(low[k][0], low[k][1]); ctx.closePath();
        ctx.fillStyle = '#17191B'; ctx.fill();
      }
      ctx.beginPath(); corners.forEach(function (p, i) { i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); }); ctx.closePath();
      ctx.fillStyle = '#272A2E'; ctx.fill();
      // сетка на плите
      ctx.save(); ctx.clip(); ctx.strokeStyle = 'rgba(255,255,255,.06)'; ctx.lineWidth = 1 * dpr;
      for (var g = -a; g <= a + 1e-6; g += a / 6) {
        var p1 = proj([g, -a, 0]), p2 = proj([g, a, 0]), p3 = proj([-a, g, 0]), p4 = proj([a, g, 0]);
        ctx.beginPath(); ctx.moveTo(p1[0], p1[1]); ctx.lineTo(p2[0], p2[1]); ctx.moveTo(p3[0], p3[1]); ctx.lineTo(p4[0], p4[1]); ctx.stroke();
      }
      // тень под предметом
      var c0 = proj([0, 0, 0]), sh = ctx.createRadialGradient(c0[0], c0[1], 0, c0[0], c0[1], S * 0.55);
      sh.addColorStop(0, 'rgba(0,0,0,.42)'); sh.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = sh; ctx.fillRect(0, 0, W, Hh);
      ctx.restore();
      // юбка (первая линия вокруг детали)
      ctx.beginPath();
      for (var j = 0; j <= 6; j++) { var an = j * Math.PI / 3, p = proj([Math.cos(an) * R0 * 1.32, Math.sin(an) * R0 * 1.32, 0]); j ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); }
      ctx.strokeStyle = 'rgba(255,116,0,.55)'; ctx.lineWidth = 1.4 * dpr; ctx.stroke();
    }

    function layer(i) {               // боковые грани между слоями i и i+1
      var A = R[i], B = R[i + 1], band = (i % 2 ? 0.035 : -0.035);
      for (var k = 0; k < 6; k++) {
        var k2 = (k + 1) % 6, nx = (A[k][0] + A[k2][0] + B[k][0] + B[k2][0]) / 4, ny = (A[k][1] + A[k2][1] + B[k][1] + B[k2][1]) / 4;
        var n = rot(nx, ny), len = Math.hypot(n[0], n[1]) || 1; n = [n[0] / len, n[1] / len];
        if (n[1] <= -0.02) continue;
        var d = Math.max(0, n[0] * L[0] + n[1] * L[1]), b = Math.min(1, Math.max(0, 0.18 + 0.95 * d + band));
        var p1 = proj(A[k]), p2 = proj(A[k2]), p3 = proj(B[k2]), p4 = proj(B[k]);
        ctx.beginPath(); ctx.moveTo(p1[0], p1[1]); ctx.lineTo(p2[0], p2[1]); ctx.lineTo(p3[0], p3[1]); ctx.lineTo(p4[0], p4[1]); ctx.closePath();
        ctx.fillStyle = rgb(mix(DARK, LIGHT, b)); ctx.fill();
        ctx.strokeStyle = ctx.fillStyle; ctx.lineWidth = 0.6 * dpr; ctx.stroke();
      }
    }

    function top(i) {                 // верх напечатанной части с заполнением
      if (i <= 0) return;
      var P = R[i].map(proj);
      ctx.beginPath(); P.forEach(function (p, j) { j ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); }); ctx.closePath();
      ctx.fillStyle = rgb(mix(DARK, LIGHT, 0.83)); ctx.fill();
      if (i < N) {
        ctx.save(); ctx.clip(); ctx.strokeStyle = 'rgba(74,79,85,.28)'; ctx.lineWidth = 1 * dpr;
        var z = R[i][0][2], dir = i % 2 ? 1 : -1, r = rad(i / N) * 1.1;
        for (var g = -r; g <= r; g += 0.045) {
          var a1 = proj([g - dir * r, -r, z]), a2 = proj([g + dir * r, r, z]);
          ctx.beginPath(); ctx.moveTo(a1[0], a1[1]); ctx.lineTo(a2[0], a2[1]); ctx.stroke();
        }
        ctx.restore();
      }
      // контур верха (путь строим заново: после штриховки в нём осталась последняя линия)
      ctx.beginPath(); P.forEach(function (p, j) { j ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); }); ctx.closePath();
      ctx.strokeStyle = 'rgba(74,79,85,.45)'; ctx.lineWidth = 1 * dpr; ctx.stroke();
    }

    function nozzle(p) {
      var x = p[0], y = p[1], u = S * 0.05;
      // сопло и нагревательный блок
      ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - u * 0.55, y - u * 1.1); ctx.lineTo(x + u * 0.55, y - u * 1.1); ctx.closePath();
      ctx.fillStyle = '#C9A15A'; ctx.fill();
      ctx.fillStyle = '#2A2D31'; ctx.fillRect(x - u * 1.3, y - u * 2.6, u * 2.6, u * 1.5);
      ctx.fillStyle = '#3A3E43'; ctx.fillRect(x - u * 0.9, y - u * 5.2, u * 1.8, u * 2.6);
      ctx.fillStyle = '#1D2023'; for (var f = 0; f < 4; f++) ctx.fillRect(x - u * 1.25, y - u * (3.0 + f * 0.6), u * 2.5, u * 0.22);
      var gl = ctx.createRadialGradient(x, y, 0, x, y, u * 1.6);
      gl.addColorStop(0, 'rgba(255,140,40,.95)'); gl.addColorStop(1, 'rgba(255,116,0,0)');
      ctx.fillStyle = gl; ctx.beginPath(); ctx.arc(x, y, u * 1.6, 0, Math.PI * 2); ctx.fill();
    }

    function draw() {
      if (!W) return;
      ctx.clearRect(0, 0, W, Hh);
      plate();
      var n = Math.min(done, N);
      for (var i = 0; i < n; i++) layer(i);
      top(n);
      if (n < N) {                    // текущий слой: оранжевая линия до сопла
        var Rn = R[n + 1], per = prog * 6, full = Math.floor(per), part = per - full;
        ctx.beginPath(); var s0 = proj(Rn[0]); ctx.moveTo(s0[0], s0[1]);
        for (var k = 1; k <= full; k++) { var q = proj(Rn[k % 6]); ctx.lineTo(q[0], q[1]); }
        var a = Rn[full % 6], b = Rn[(full + 1) % 6], cur = proj([a[0] + (b[0] - a[0]) * part, a[1] + (b[1] - a[1]) * part, a[2]]);
        ctx.lineTo(cur[0], cur[1]);
        ctx.strokeStyle = '#FF7400'; ctx.lineWidth = 2.4 * dpr; ctx.lineJoin = 'round'; ctx.stroke();
        nozzle(cur);
      }
    }

    function status() {
      if (!st) return;
      st.innerHTML = done < N ? 'Печать: слой <b>' + (done + 1) + '</b> из ' + N : 'Готово. Потяните, чтобы повернуть';
    }

    function frame(ts) {
      if (!running) return;
      if (!last) last = ts;
      var dt = Math.min(64, ts - last); last = ts;
      if (done < N) {
        var dur = done < 8 ? 420 - done * 30 : Math.max(38, 150 - done * 2.2);   // первые слои видно, дальше быстрее
        prog += dt / dur;
        while (prog >= 1 && done < N) { prog -= 1; done++; if (done < N) { dur = Math.max(38, 150 - done * 2.2); } }
        if (done >= N) { prog = 0; finishedAt = ts; }
        status();
      } else if (!drag) {
        phi += dt * 0.00018;
      }
      draw();
      requestAnimationFrame(frame);
    }
    function start() { if (running || still) return; running = true; last = 0; requestAnimationFrame(frame); }
    function stop() { running = false; }

    // поворот мышью и пальцем
    cv.addEventListener('pointerdown', function (e) { drag = { x: e.clientX, p: phi }; cv.setPointerCapture(e.pointerId); });
    cv.addEventListener('pointermove', function (e) { if (!drag) return; phi = drag.p + (e.clientX - drag.x) * 0.012; if (!running) draw(); });
    var endDrag = function () { drag = null; };
    cv.addEventListener('pointerup', endDrag); cv.addEventListener('pointercancel', endDrag);

    if ('ResizeObserver' in window) new ResizeObserver(resize).observe(cv); else window.addEventListener('resize', resize);
    resize(); status();
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (es) { visible = es[0].isIntersecting; visible ? start() : stop(); }, { threshold: 0.05 }).observe(cv);
    } else start();
    document.addEventListener('visibilitychange', function () { document.hidden ? stop() : (visible && start()); });
  }
})();
