import { CHAPTERS } from "./chapters.js?v=13";

/* Страница из двух частей.
   1. Видеочасть (первый экран): листается сценами — один свайп, щелчок колеса, пробел или свайп пальцем
      запускает видео от текущей главы до следующей. Тексты глав едут вместе с видео.
   2. Обычный сайт ниже: после последней сцены следующий свайп плавно уводит к разделам,
      дальше прокрутка обычная. Если вернуться в самый верх, снова включаются сцены. */

const TOTAL = CHAPTERS.length;
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
const root = document.documentElement;
if ("scrollRestoration" in history) history.scrollRestoration = "manual";
scrollTo(0, 0);

const header = document.querySelector(".top");
const intro = document.getElementById("top");
const loader = document.getElementById("loader");
const loaderFill = document.getElementById("loaderFill");
const loaderPct = document.getElementById("loaderPct");
const chaptersEl = document.getElementById("chapters");
const hexbar = document.getElementById("hexbar");
const [vA, vB] = document.querySelectorAll("#film video");

// На телефоне (узкий вертикальный экран) берём облегчённые вертикальные ролики, если они лежат рядом.
const small = matchMedia("(max-width: 860px) and (orientation: portrait)").matches;
let VIDEO_DIR = "video";
let manifest = null;
if (small) {
  try {
    const r = await fetch("video-m/manifest.json");
    if (r.ok) {
      manifest = await r.json();
      VIDEO_DIR = "video-m";
    }
  } catch {}
}
if (!manifest) manifest = await fetch("video/manifest.json").then((r) => r.json());
const { scenes } = manifest;
const N = Math.min(TOTAL, scenes.length + 1);
const chapters = CHAPTERS.slice(0, N).map((c, i) => ({ ...c, n: i + 1, r: 0 }));
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

/* ---------- Главы: заголовок, текст, тезисы; в последней — кнопки ---------- */
const hexPath = "M11 1.5 20 6.75v10.5L11 22.5 2 17.25V6.75Z";
chapters.forEach((c, i) => {
  const art = document.createElement("article");
  art.className = "chapter" + (i === 0 ? " is-hero" : "");
  art.inert = true;
  const Title = i === 0 ? "h1" : "h2";
  const facts = c.facts ? `<ul class="chapter-facts">${c.facts.map((f) => `<li>${f}</li>`).join("")}</ul>` : "";
  const cta = c.final
    ? `<div class="chapter-cta"><a class="btn btn-amber" href="#contacts">Записаться на диагностику</a><a class="btn btn-ghost" href="#services">Услуги и цены</a></div>`
    : "";
  art.innerHTML = `
    <p class="chapter-index"><b>${String(c.n).padStart(2, "0")}</b> / ${String(TOTAL).padStart(2, "0")}</p>
    <${Title} class="chapter-title">${c.title}</${Title}>
    <p class="chapter-text">${c.text}</p>${facts}${cta}`;
  chaptersEl.append(art);
  c.el = art;

  const b = document.createElement("button");
  b.className = "hex";
  b.type = "button";
  b.setAttribute("aria-label", `${c.n}. ${c.nav}`);
  b.innerHTML = `<span class="hex-label">${c.nav}</span><svg viewBox="0 0 22 24" aria-hidden="true"><path d="${hexPath}"/></svg>`;
  b.addEventListener("click", () => goTo(i));
  hexbar.append(b);
  c.hex = b;
});

// r — насколько глава видна (0…1), y — сдвиг по вертикали в пикселях.
function setChapter(c, r, y = 0) {
  c.r = r;
  c.el.style.setProperty("--r", r.toFixed(3));
  c.el.style.setProperty("--y", y.toFixed(1));
  const live = r > 0.9;
  if (c.el.inert === live) c.el.inert = !live;
  c.el.classList.toggle("is-live", live);
}

// Появление или уход главы по времени. При появлении текст поднимается с fromY,
// при уходе уезжает на toY. Новая анимация той же главы отменяет предыдущую.
function fadeChapter(c, to, ms = 700, fromY = 0, toY = 0, delay = 0) {
  const from = c.r;
  const token = (c.tween = (c.tween || 0) + 1);
  const t0 = performance.now() + delay;
  return new Promise((done) => {
    const tick = (t) => {
      if (c.tween !== token) return done();
      const k = Math.min(1, Math.max(0, (t - t0) / ms));
      const e = k * k * (3 - 2 * k);
      setChapter(c, from + (to - from) * e, to > from ? fromY * (1 - e) : toY * e);
      if (k < 1) requestAnimationFrame(tick);
      else done();
    };
    requestAnimationFrame(tick);
  });
}

function markHex(i) {
  chapters.forEach((c, k) => {
    c.hex.classList.toggle("is-active", k === i);
    c.hex.classList.toggle("is-passed", k < i);
    if (k === i) c.hex.setAttribute("aria-current", "step");
    else c.hex.removeAttribute("aria-current");
  });
}

/* ---------- Видео в памяти: только ближайшие сцены ----------
   Держим 2–3 файла вокруг текущей главы (сцена вперёд, следующая за ней и сцена назад),
   остальные освобождаем. На Маке с 8 ГБ это разница между плавной страницей и подкачкой с диска. */
const files = new Map(); // имя файла → { promise, url }

async function streamed(name, onProgress) {
  const r = await fetch(`${VIDEO_DIR}/${name}`);
  const total = Number(r.headers.get("content-length")) || 0;
  const reader = r.body.getReader();
  const parts = [];
  let got = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    parts.push(value);
    got += value.length;
    if (total) onProgress(got / total);
  }
  return URL.createObjectURL(new Blob(parts, { type: "video/mp4" }));
}

// Кусками с процентами читаем только первую сцену — для заставки. Остальное целиком через blob().
function load(name, onProgress) {
  const have = files.get(name);
  if (have) return have.promise;
  const rec = { url: null };
  const p = onProgress
    ? streamed(name, onProgress)
    : fetch(`${VIDEO_DIR}/${name}`).then((r) => r.blob()).then((b) => URL.createObjectURL(b));
  rec.promise = p.then((url) => (rec.url = url));
  files.set(name, rec);
  return rec.promise;
}

function keepAround() {
  const want = new Set();
  if (cur < N - 1) want.add(scenes[cur].forward);
  if (cur + 1 < N - 1) want.add(scenes[cur + 1].forward);
  if (cur > 0) want.add(scenes[cur - 1].reverse);
  for (const name of want) load(name);
  for (const [name, rec] of files) {
    if (want.has(name) || !rec.url) continue;
    if (vA.dataset.url === rec.url || vB.dataset.url === rec.url) continue; // ещё стоит в видеослое
    URL.revokeObjectURL(rec.url);
    files.delete(name);
  }
}

/* ---------- Два видеослоя: на экране один, второй готовит следующую сцену ---------- */
let front = vA;
let spare = vB;
const once = (el, ev) => new Promise((r) => el.addEventListener(ev, r, { once: true }));

// background = true: подготовка «про запас». Если слой за это время уже вывели на экран, его не трогаем.
async function cue(el, url, atEnd = false, background = false) {
  if (el.dataset.url !== url) {
    el.dataset.url = url;
    const loaded = once(el, "loadeddata");
    el.src = url;
    await loaded;
  } else if (el.readyState < 2) {
    await once(el, "loadeddata");
  }
  if (background && (el === front || busy)) return;
  const t = atEnd ? Math.max(0, el.duration - 0.03) : 0;
  if (Math.abs(el.currentTime - t) > 0.01) {
    const seeked = once(el, "seeked");
    el.currentTime = t;
    await seeked;
  }
}

// Обычная смена слоя — мгновенная: первый кадр новой сцены совпадает с тем, что уже на экране,
// поэтому движение начинается сразу. Плавная смена (slow) — только для прыжка к дальней главе.
function swap(slow = false) {
  const incoming = spare;
  const outgoing = front;
  incoming.style.zIndex = "2";
  outgoing.style.zIndex = "1";
  incoming.classList.toggle("slow", slow);
  incoming.classList.add("on");
  front = incoming;
  spare = outgoing;
  setTimeout(() => {
    if (spare === outgoing) outgoing.classList.remove("on");
  }, slow ? 700 : 80);
}

/* ---------- Сцены ---------- */
let cur = 0;
let busy = false;
let playingDir = 0;
let queued = 0;

async function step(dir) {
  const target = cur + dir;
  if (target < 0 || target >= N) return;
  if (reduced) return goTo(target);
  busy = true;
  playingDir = dir;
  const scene = dir > 0 ? cur : cur - 1;
  const url = await load(dir > 0 ? scenes[scene].forward : scenes[scene].reverse);
  await cue(spare, url);
  const v = spare;
  v.playbackRate = queued ? 3 : 1;
  const playing = v.play().catch(() => {});
  swap();
  markHex(target);

  const out = chapters[cur];
  const inc = chapters[target];
  const shift = 34 * dir; // вперёд тексты едут вверх, назад — вниз

  // Надпись новой главы появляется сразу, как стартует сцена: старая уходит за треть секунды,
  // новая въезжает следом и стоит всю сцену — читать можно, не дожидаясь, пока машина доедет.
  fadeChapter(out, 0, 320, 0, -shift);
  fadeChapter(inc, 1, 700, shift, 0, 140);

  await playing;
  await new Promise((resolve) => {
    if (v.ended || v.paused) return resolve();
    v.addEventListener("ended", resolve, { once: true });
    v.addEventListener("pause", resolve, { once: true });
  });

  cur = target;
  busy = false;
  playingDir = 0;
  keepAround();
  if (queued) {
    const d = queued;
    queued = 0;
    if (d > 0 && cur === N - 1) {
      prepareNext();
      return toPage("#services");
    }
    if (cur + d >= 0 && cur + d < N) return step(d);
  }
  prepareNext();
}

// Пока стоим на главе, на второй слой заранее ставим сцену «вперёд» — следующий свайп стартует мгновенно.
function prepareNext() {
  if (parked || cur >= N - 1) return;
  load(scenes[cur].forward).then((url) => !busy && !parked && cue(spare, url, false, true));
}

// Когда видеочасть далеко за экраном, видео выгружаем целиком: освобождаются декодеры и память.
// Возвращаем кадр текущей главы заранее, пока до видеочасти ещё несколько сотен пикселей.
let parked = false;
function park() {
  if (parked || !away) return;
  if (busy) return void setTimeout(park, 400);
  parked = true;
  for (const v of [vA, vB]) {
    v.pause();
    v.removeAttribute("src");
    delete v.dataset.url;
    v.load();
  }
  keepAround();
}

async function unpark() {
  if (!parked) return;
  parked = false;
  const f = front;
  const url = await load(cur === 0 ? scenes[0].forward : scenes[cur - 1].forward);
  if (parked || busy || front !== f) return;
  await cue(f, url, cur !== 0);
  f.classList.add("on");
  f.style.zIndex = "2";
  prepareNext();
}

// Переход к далёкой главе (индикатор справа): мягкая смена кадра без проигрывания.
async function goTo(target) {
  if (target === cur || busy) return;
  if (Math.abs(target - cur) === 1 && !reduced) return step(target - cur);
  busy = true;
  markHex(target);
  fadeChapter(chapters[cur], 0, 350);
  const url = target === 0 ? await load(scenes[0].forward) : await load(scenes[target - 1].forward);
  await cue(spare, url, target !== 0);
  swap(true);
  await sleep(650);
  cur = target;
  busy = false;
  keepAround();
  prepareNext();
  await fadeChapter(chapters[cur], 1, 800, 30);
}

// Свайп во время сцены ускоряет её втрое и ставит в очередь следующую.
// После последней главы свайп вниз уводит к разделам сайта.
function request(dir) {
  if (busy) {
    if (dir === playingDir && !queued) {
      queued = dir;
      front.playbackRate = 3;
    }
    return;
  }
  if (dir > 0 && cur === N - 1) return toPage("#services");
  step(dir);
}

/* ---------- Видеочасть ⇄ обычный сайт ---------- */
// Важно для плавности: перехватывать колесо и касания (preventDefault) можно только пока смотрим сцены.
// В обычной части сайта эти обработчики снимаются — тогда браузер прокручивает страницу сам,
// не дожидаясь скрипта, и прокрутка откликается мгновенно.
let mode = "film";
let scrollAnim = 0;
let scrollDone = null;
let grab = false;

function setGrab(on) {
  if (on === grab) return;
  grab = on;
  if (on) {
    addEventListener("wheel", onFilmWheel, { passive: false });
    addEventListener("touchmove", onFilmTouchMove, { passive: false });
  } else {
    removeEventListener("wheel", onFilmWheel, { passive: false });
    removeEventListener("touchmove", onFilmTouchMove, { passive: false });
  }
}

function setMode(m) {
  mode = m;
  root.classList.toggle("lock", m === "film");
  if (m === "film") setGrab(true);
}

function stopScrollAnim() {
  if (scrollAnim) cancelAnimationFrame(scrollAnim);
  scrollAnim = 0;
  if (mode === "page") setGrab(false);
  const done = scrollDone;
  scrollDone = null;
  done?.();
}

// target — число или функция: цель пересчитывается на каждом кадре, потому что разделы
// по пути дорисовываются и могут слегка поменять высоту.
function smoothScrollTo(target, ms) {
  stopScrollAnim();
  setGrab(true); // пока страница сама едет к разделу, инерция свайпа её не дёргает
  const goal = typeof target === "function" ? target : () => target;
  const from = scrollY;
  const dur = ms ?? Math.min(950, Math.max(550, Math.abs(goal() - from) * 0.35));
  const t0 = performance.now();
  return new Promise((done) => {
    scrollDone = done; // сработает и по окончании, и если прервали новым свайпом
    const tick = (t) => {
      const k = Math.min(1, (t - t0) / dur);
      const e = 1 - Math.pow(1 - k, 3); // сразу трогается и мягко тормозит
      scrollTo(0, from + (goal() - from) * e);
      if (k < 1) scrollAnim = requestAnimationFrame(tick);
      else stopScrollAnim();
    };
    scrollAnim = requestAnimationFrame(tick);
  });
}

// Верх раздела с поправкой на высокую шапку (на телефоне меню во второй строке).
const topOf = (sel) => {
  const el = document.querySelector(sel);
  return el ? el.getBoundingClientRect().top + scrollY - Math.max(0, header.offsetHeight - 70) : 0;
};

async function toPage(sel = "#services") {
  if (mode === "film") setMode("page");
  await smoothScrollTo(() => topOf(sel));
}

async function toFilm(chapter) {
  if (scrollY > 0) await smoothScrollTo(0, 700);
  setMode("film");
  wheel.fired = true; // инерция текущего жеста не должна листать сцены
  if (chapter !== undefined && chapter !== cur) goTo(chapter);
}

// Прокрутка: шапка, подсветка меню, возврат к сценам наверху. Размеры кешируем,
// чтобы на каждом шаге прокрутки не пересчитывать раскладку страницы.
const navLinks = [...document.querySelectorAll(".menu a")];
let introH = intro.offsetHeight;
let solid = false;
let away = false;
let lastScroll = 0;
addEventListener("resize", () => (introH = intro.offsetHeight), { passive: true });
addEventListener(
  "scroll",
  () => {
    const y = scrollY;
    lastScroll = performance.now();
    const s = y > introH - 90;
    if (s !== solid) {
      solid = s;
      header.classList.toggle("is-solid", s);
    }
    const a = y > introH + 300;
    if (a !== away) {
      away = a;
      intro.classList.toggle("is-away", a);
      if (a) park();
      else unpark();
    }
    if (y < introH / 2) navLinks.forEach((a) => a.classList.remove("is-current"));
    // Докрутили обратно до самого верха — снова включаем сцены.
    if (mode === "page" && y <= 0 && !scrollAnim) {
      setMode("film");
      wheel.fired = true;
    }
  },
  { passive: true }
);

// Подсветка пункта меню, у раздела которого мы сейчас.
const io = new IntersectionObserver(
  (entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      navLinks.forEach((a) => a.classList.toggle("is-current", a.getAttribute("href") === `#${en.target.id}`));
    });
  },
  { rootMargin: "-45% 0px -50% 0px" }
);
document.querySelectorAll(".site .sec").forEach((s) => io.observe(s));

// Все ссылки-якоря: меню, кнопки, подвал.
document.addEventListener("click", (e) => {
  const a = e.target.closest?.('a[href^="#"]');
  if (!a) return;
  const href = a.getAttribute("href");
  if (href === "#top") {
    e.preventDefault();
    toFilm(0);
  } else if (href.length > 1 && document.querySelector(href)) {
    e.preventDefault();
    toPage(href);
  }
});

/* ---------- Ввод ---------- */
// Учёт жестов колеса и тачпада. Этот обработчик пассивный: он ничего не блокирует, только следит,
// где начинается новый свайп. Инерция тачпада после свайпа — продолжение того же жеста;
// новый свайп поверх инерции распознаётся по резкому росту силы прокрутки.
const wheel = { last: 0, fired: false, acc: 0, recent: [], dy: 0, fresh: false };
addEventListener(
  "wheel",
  (e) => {
    const scale = e.deltaMode === 1 ? 32 : e.deltaMode === 2 ? innerHeight : 1;
    const dy = Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY * scale : 0;
    const now = performance.now();
    let fresh = now - wheel.last > 200;
    wheel.last = now;
    wheel.recent.push(Math.abs(dy));
    if (wheel.recent.length > 8) wheel.recent.shift();
    if (!fresh && wheel.fired && wheel.recent.length === 8) {
      const older = (wheel.recent[0] + wheel.recent[1] + wheel.recent[2]) / 3;
      const newer = (wheel.recent[5] + wheel.recent[6] + wheel.recent[7]) / 3;
      if (newer > older * 1.5 && newer > 15) fresh = true;
    }
    if (fresh) {
      wheel.fired = false;
      wheel.acc = 0;
      wheel.recent = [Math.abs(dy)];
    }
    wheel.dy = dy;
    wheel.fresh = fresh;
  },
  { passive: true }
);

// Видеочасть: один жест — одна сцена. Срабатывает с первых пикселей движения.
function onFilmWheel(e) {
  if (e.ctrlKey) return; // жест масштабирования оставляем браузеру
  if (scrollAnim) {
    // Страница сама едет к разделу. Новый свайп перехватывает управление, инерция старого — нет.
    if (mode === "page" && wheel.fresh) return stopScrollAnim();
    e.preventDefault();
    return;
  }
  if (mode !== "film") return;
  e.preventDefault();
  if (wheel.fired || !wheel.dy) return;
  wheel.acc += wheel.dy;
  if (Math.abs(wheel.acc) >= 6) {
    wheel.fired = true;
    request(Math.sign(wheel.acc));
  }
}

function onFilmTouchMove(e) {
  if ((mode === "film" || scrollAnim) && !e.target.closest?.("input, textarea")) e.preventDefault();
}

addEventListener("keydown", (e) => {
  if (mode !== "film" || e.metaKey || e.ctrlKey || e.altKey) return;
  const el = e.target;
  if (el.closest?.("input, textarea, select, [contenteditable]")) return;
  if (el.closest?.("button, a, summary") && (e.key === " " || e.key === "Enter")) return;
  const down = ["ArrowDown", "PageDown", "ArrowRight"].includes(e.key) || (e.key === " " && !e.shiftKey);
  const up = ["ArrowUp", "PageUp", "ArrowLeft"].includes(e.key) || (e.key === " " && e.shiftKey);
  if (e.key === "Home" || e.key === "End") {
    e.preventDefault();
    if (e.key === "Home") goTo(0);
    else toPage("#contacts");
    return;
  }
  if (!down && !up) return;
  e.preventDefault();
  if (!e.repeat) request(down ? 1 : -1);
});

// Телефон: в видеочасти свайп вверх — дальше, вниз — назад.
let touch = null;
addEventListener(
  "touchstart",
  (e) => {
    if (e.touches.length === 1) touch = { y: e.touches[0].clientY, x: e.touches[0].clientX };
  },
  { passive: true }
);
addEventListener(
  "touchend",
  (e) => {
    if (!touch) return;
    const t = e.changedTouches[0];
    const dy = touch.y - t.clientY;
    const dx = touch.x - t.clientX;
    touch = null;
    if (mode !== "film" || scrollAnim) return;
    if (Math.abs(dy) > 40 && Math.abs(dy) > Math.abs(dx)) request(dy > 0 ? 1 : -1);
  },
  { passive: true }
);

setGrab(true);

/* ---------- Услуги: фото справа меняется под строку прайса ---------- */
// Две картинки по очереди: новую грузим во вторую, ждём декодирования и проявляем поверх.
const rows = [...document.querySelectorAll(".price-row")];
const pv = [...document.querySelectorAll(".price-preview img")];
let pvKey = rows[0]?.dataset.img;
let pvToken = 0;
function showService(key) {
  rows.forEach((r) => r.classList.toggle("is-on", r.dataset.img === key));
  if (!key || key === pvKey || pv.length < 2) return;
  pvKey = key;
  const token = ++pvToken;
  const [shown, next] = pv[0].classList.contains("on") ? pv : [pv[1], pv[0]];
  next.src = `img/p_${key}.webp`;
  next.decode().catch(() => {}).then(() => {
    if (token !== pvToken) return;
    next.classList.add("on");
    shown.classList.remove("on");
  });
}
// Фото меняем только когда человек сам ведёт мышью. Если страница едет под неподвижным курсором,
// строки не должны по очереди «ловить» наведение и гонять смену фото во время прокрутки.
rows.forEach((r) => {
  r.addEventListener("pointermove", () => {
    if (performance.now() - lastScroll > 250 && !r.classList.contains("is-on")) showService(r.dataset.img);
  });
  r.addEventListener("focus", () => showService(r.dataset.img));
});
rows[0]?.classList.add("is-on");

/* ---------- Форма записи ---------- */
const form = document.getElementById("booking");
if (form) {
  const phone = form.elements.phone;
  const err = document.getElementById("formError");
  phone.addEventListener("input", () => {
    let d = phone.value.replace(/\D/g, "");
    if (d.startsWith("8")) d = "7" + d.slice(1);
    if (!d.startsWith("7")) d = "7" + d;
    d = d.slice(0, 11);
    const p = [d.slice(1, 4), d.slice(4, 7), d.slice(7, 9), d.slice(9, 11)];
    let out = "+7";
    if (p[0]) out += ` (${p[0]}`;
    if (p[0].length === 3) out += ")";
    if (p[1]) out += ` ${p[1]}`;
    if (p[2]) out += `-${p[2]}`;
    if (p[3]) out += `-${p[3]}`;
    phone.value = out;
    err.textContent = "";
  });
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (phone.value.replace(/\D/g, "").length < 11) {
      err.textContent = "Введите номер телефона, чтобы мы могли перезвонить.";
      phone.focus();
      return;
    }
    const done = document.createElement("div");
    done.className = "booking-done";
    done.setAttribute("role", "status");
    done.innerHTML = "<h3>Вы записаны на диагностику</h3><p>Перезвоним в течение 15 минут и подберём время.</p>";
    form.replaceWith(done);
  });
}

/* ---------- Старт ---------- */
const firstUrl = await load(scenes[0].forward, (p) => {
  loaderFill.style.strokeDashoffset = String(100 - p * 100);
  loaderPct.textContent = `${Math.round(p * 100)}%`;
});
await cue(front, firstUrl);
front.classList.add("on");
front.style.zIndex = "2";
loaderFill.style.strokeDashoffset = "0";
loaderPct.textContent = "100%";
loader.classList.add("is-done");
loader.setAttribute("aria-hidden", "true");
markHex(0);
fadeChapter(chapters[0], 1, 1000, 30);
keepAround();
prepareNext();

// Для проверки из консоли.
window.__film = {
  get cur() { return cur; },
  get busy() { return busy; },
  get mode() { return mode; },
  get grab() { return grab; },
  get parked() { return parked; },
  get filesInMemory() { return [...files.keys()]; },
  next: () => request(1),
  prev: () => request(-1),
  goTo,
  toPage,
  toFilm,
};
