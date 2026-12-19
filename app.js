const $ = (s, r = document) => r.querySelector(s);
const ALL = {};
PACKS.sort((a, b) => a.order - b.order).forEach(p => p.bgs.forEach((d, i) => { const id = p.id + "-" + i; ALL[id] = { id, d, pack: p.id, seed: 7 + i * 131 + p.order * 977, v: !!p.v }; }));

/* ---------- رسم الخلفيات (Canvas) ---------- */
const rnd = s => () => (s = s * 16807 % 2147483647) / 2147483647;
const hx = h => { const n = parseInt(h.slice(1), 16); return [n >> 16, n >> 8 & 255, n & 255]; };
const rgba = (h, a) => { const [r, g, b] = hx(h); return `rgba(${r},${g},${b},${a})`; };
const lum = h => { const [r, g, b] = hx(h); return (.299 * r + .587 * g + .114 * b) / 255; };
const textColor = b => (lum(b.d[0]) + lum(b.d[1])) / 2 < .5 ? "#FFFFFF" : "#30352D";
function lin(x, w, h, a, b, v) { const g = v ? x.createLinearGradient(0, 0, 0, h) : x.createLinearGradient(0, 0, w * .5, h); g.addColorStop(0, a); g.addColorStop(1, b); x.fillStyle = g; x.fillRect(0, 0, w, h); }
function glow(x, cx, cy, rad, col, a) { const g = x.createRadialGradient(cx, cy, 0, cx, cy, rad); g.addColorStop(0, rgba(col, a)); g.addColorStop(1, rgba(col, 0)); x.fillStyle = g; x.fillRect(cx - rad, cy - rad, rad * 2, rad * 2); }
function leaf(x, X, Y, L, W, a, col, al) { x.save(); x.translate(X, Y); x.rotate(a); x.globalAlpha = al; x.fillStyle = col; x.beginPath(); x.moveTo(0, 0); x.quadraticCurveTo(L * .4, -W, L, 0); x.quadraticCurveTo(L * .4, W, 0, 0); x.fill(); x.restore(); x.globalAlpha = 1; }
const POS = { tl: [0, 0, .8], tr: [1, 0, 2.34], bl: [0, 1, -.8], br: [1, 1, -2.34], t: [.5, 0, 1.57], b: [.5, 1, -1.57], l: [0, .5, 0], r: [1, .5, 3.14] };
const KD = { olive: [.085, .02, .6, 1, 14], broad: [.13, .05, .95, 0, 10], fern: [.07, .014, 1.15, 1, 20], round: [.07, .05, .8, 1, 12] };
function branch(x, w, h, [pos, kind, col, al, sc, seed], soft) {
  const [px, py, a0] = POS[pos], [L, W, sp, pair, N] = KD[kind], m = Math.min(w, h);
  for (let k = 0; k < (soft ? 3 : 1); k++) {
    const r = rnd(seed * 97 + 3), g = soft ? 1 + k * .4 : 1, A = soft ? al / 2.5 : al;
    let X = px * w, Y = py * h, a = a0 + (r() - .5) * .5; const cv = (r() - .5) * .09, step = m * .46 * sc / N;
    x.strokeStyle = rgba(col, A); x.lineWidth = m * .004 * g; x.lineCap = "round";
    for (let i = 0; i < N; i++) {
      const X2 = X + Math.cos(a) * step, Y2 = Y + Math.sin(a) * step;
      x.beginPath(); x.moveTo(X, Y); x.lineTo(X2, Y2); x.stroke();
      if (i > 1) { const s = sc * (1 - i / N * .55), l = L * m * s * g * (1 + r() * .2), ww = W * m * s * g;
        if (pair) { leaf(x, X2, Y2, l, ww, a + sp, col, A); leaf(x, X2, Y2, l, ww, a - sp, col, A); } else leaf(x, X2, Y2, l, ww, a + (i % 2 ? sp : -sp), col, A); }
      X = X2; Y = Y2; a += cv + (r() - .5) * .06;
    }
  }
}
function flower(x, X, Y, s, col, rot, al) {
  x.fillStyle = col; x.globalAlpha = .92 * al;
  for (let p = 0; p < 5; p++) { const t = rot + p * 1.2566; x.beginPath(); x.ellipse(X + Math.cos(t) * s * .8, Y + Math.sin(t) * s * .8, s * .85, s * .6, t, 0, 7); x.fill(); }
  x.fillStyle = "#E3A24F"; x.globalAlpha = al; x.beginPath(); x.arc(X, Y, s * .28, 0, 7); x.fill(); x.globalAlpha = 1;
}
function bloom(x, w, h, [pos, col, sc, seed, al = 1]) {
  const [px, py, a0] = POS[pos], m = Math.min(w, h), r = rnd(seed * 89 + 5), N = 12, step = m * .45 * sc / N, cv = (r() - .5) * .1, pts = [];
  let X = px * w, Y = py * h, a = a0 + (r() - .5) * .4;
  x.strokeStyle = "#8B6B5C"; x.globalAlpha = .75 * al; x.lineWidth = m * .006; x.lineCap = "round"; x.beginPath(); x.moveTo(X, Y);
  for (let i = 0; i < N; i++) { X += Math.cos(a) * step; Y += Math.sin(a) * step; a += cv + (r() - .5) * .15; x.lineTo(X, Y); pts.push([X, Y, a]); }
  x.stroke(); x.globalAlpha = 1;
  pts.forEach(([X, Y, a], i) => { if (i < 2) return; for (const sd of [-1, 1]) if (r() < .75) flower(x, X + Math.cos(a + sd * 1.2) * m * .075 * sc, Y + Math.sin(a + sd * 1.2) * m * .075 * sc, m * (.02 + r() * .018) * sc, col, r() * 6, al); });
  flower(x, X, Y, m * .04 * sc, col, 1, al);
}
function drawBg(x, w, h, b) {
  const [c1, c2, ...fx] = b.d, r = rnd(b.seed), m = Math.min(w, h);
  const ops = {
    grain(col, a) { x.fillStyle = col; for (let i = 0; i < w * h / 450; i++) { x.globalAlpha = a * r(); x.fillRect(r() * w, r() * h, 1 + r() * 2, 1 + r() * 2); } x.globalAlpha = 1; },
    linen(col) { x.strokeStyle = col; x.lineWidth = 1; for (let i = 0; i < w / 2; i++) { x.globalAlpha = .02 + r() * .05; const p = r() * w; x.beginPath(); x.moveTo(p, 0); x.lineTo(p, h); x.stroke(); }
      for (let i = 0; i < h / 2; i++) { x.globalAlpha = .02 + r() * .05; const p = r() * h; x.beginPath(); x.moveTo(0, p); x.lineTo(w, p); x.stroke(); } x.globalAlpha = 1; },
    marble(col) { for (let v = 0; v < 7; v++) for (const [lw, al] of [[m * .012, .025], [m * .003, .07]]) { const rr = rnd(b.seed + v * 17); let X = rr() * w, Y = 0, a = 1.4 + (rr() - .5);
      x.strokeStyle = rgba(col, al); x.lineWidth = lw * (.5 + rr()); x.beginPath(); x.moveTo(X, Y); for (let i = 0; i < 40; i++) { a += (rr() - .5) * .7; X += Math.cos(a) * h / 40; Y += Math.sin(a) * h / 40; x.lineTo(X, Y); } x.stroke(); } },
    win() { x.save(); x.translate(w * .58, -h * .03); x.transform(1, 0, -.35, 1, 0, 0); const pw = w * .2, ph = h * .26;
      for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) { x.fillStyle = "rgba(255,252,238,.4)"; x.fillRect(i * (pw + w * .02), j * (ph + h * .02), pw, ph); } x.restore(); glow(x, w * .7, h * .2, w * .6, "#FFF6DC", .3); },
    glow: (fx, fy, rf, col, a) => glow(x, fx * w, fy * h, rf * w, col, a),
    shade: (...a) => branch(x, w, h, a, true), branch: (...a) => branch(x, w, h, a, false), bloom: (...a) => bloom(x, w, h, a),
    petals(n, col, a) { x.fillStyle = col; for (let i = 0; i < n; i++) { let X, Y; do { X = r() * w; Y = r() * h; } while (X > w * .22 && X < w * .78 && Y > h * .28 && Y < h * .72);
      x.globalAlpha = a * (.5 + r() * .5); x.beginPath(); x.ellipse(X, Y, m * .016, m * .01, r() * 6, 0, 7); x.fill(); } x.globalAlpha = 1; },
    cloud(fx, fy, sf, col, a) { for (let i = 0; i < 8; i++) glow(x, fx * w + (r() - .5) * sf * w * 1.8, fy * h + (r() - .5) * sf * w * .45, sf * w * (.3 + r() * .3), col, a); },
    sun(fx, fy, rf, col) { glow(x, fx * w, fy * h, w * .6, col, .3); glow(x, fx * w, fy * h, w * .16, col, .6); x.fillStyle = rgba(col, .95); x.beginPath(); x.arc(fx * w, fy * h, rf * w, 0, 7); x.fill(); },
    moon(fx, fy, rf) { const cx = fx * w, cy = fy * h, R = rf * w; glow(x, cx, cy, R * 4, "#FFF3D0", .25); x.save(); x.beginPath(); x.arc(cx, cy, R, 0, 7); x.clip(); x.beginPath(); x.rect(0, 0, w, h); x.arc(cx + R * .45, cy - R * .15, R * .9, 0, 7); x.fillStyle = "#FFF3D0"; x.fill("evenodd"); x.restore(); },
    stars(n) { x.fillStyle = "#FFF6DC"; for (let i = 0; i < n; i++) { x.globalAlpha = .25 + r() * .6; x.beginPath(); x.arc(r() * w, r() * h * .8, m * (.0013 + r() * .0022), 0, 7); x.fill(); } x.globalAlpha = 1; },
    sea(yf, a, c, sx) { const y = yf * h, g = x.createLinearGradient(0, y, 0, h); g.addColorStop(0, a); g.addColorStop(1, c); x.fillStyle = g; x.fillRect(0, y, w, h - y);
      for (let i = 0; i < 18; i++) { x.fillStyle = `rgba(255,242,208,${.45 - i * .022})`; const lw = w * (.12 - i * .004) * (.6 + r() * .5); x.fillRect(sx * w - lw / 2, y + i * (h - y) / 22, lw, 3); } },
    ridge(bf, af, col, fog, fa) { const base = bf * h, amp = af * h, p = [r() * 6, r() * 6, r() * 6]; x.beginPath(); x.moveTo(0, h);
      for (let i = 0; i <= 60; i++) { const u = i / 60; x.lineTo(u * w, base - amp * (.5 + .3 * Math.sin(u * 5 + p[0]) + .2 * Math.sin(u * 11 + p[1]) + .1 * Math.sin(u * 23 + p[2]))); }
      x.lineTo(w, h); x.closePath(); x.fillStyle = col; x.fill(); const g = x.createLinearGradient(0, base - amp, 0, base + amp * .8); g.addColorStop(0, rgba(fog, 0)); g.addColorStop(1, rgba(fog, fa)); x.fillStyle = g; x.fill(); },
    hills(bf, col, fl) { const base = bf * h, ph = bf * 9 + r() * 3; x.beginPath(); x.moveTo(0, h); for (let i = 0; i <= 40; i++) { const u = i / 40; x.lineTo(u * w, base - h * .05 * (.5 + .5 * Math.sin(u * 3.2 + ph))); }
      x.lineTo(w, h); x.closePath(); x.fillStyle = col; x.fill(); if (fl) { x.fillStyle = fl; for (let i = 0; i < 40; i++) { x.globalAlpha = .6 + r() * .4; x.beginPath(); x.arc(r() * w, base + r() * (h - base) * .8, m * .004, 0, 7); x.fill(); } x.globalAlpha = 1; } },
    pines(bf, col, n, sz, fog) { const y0 = bf * h; x.fillStyle = col; for (let i = 0; i < n; i++) { const px = (i + r() * .7) / n * w, py = y0 + r() * h * .05, s = sz * h * (.7 + r() * .6);
      for (let t = 0; t < 3; t++) { const by = py - t * s * .28, hw = s * .2 * (1 - t * .22); x.beginPath(); x.moveTo(px - hw, by); x.lineTo(px + hw, by); x.lineTo(px, by - s * .5); x.fill(); } x.fillRect(px - 2, py, 4, h); }
      const g = x.createLinearGradient(0, y0 - sz * h, 0, h); g.addColorStop(0, rgba(fog, 0)); g.addColorStop(1, rgba(fog, .55)); x.fillStyle = g; x.fillRect(0, y0 - sz * h, w, h); }
  };
  lin(x, w, h, c1, c2, b.v);
  fx.forEach(([n, ...a]) => ops[n](...a));
}
/* ---------- رسم النص ---------- */
function wrap(x, t, mw) {
  const out = [];
  t.split("\n").forEach(par => { let cur = ""; par.split(/\s+/).filter(Boolean).forEach(wd => { const tr = cur ? cur + " " + wd : wd; if (cur && x.measureText(tr).width > mw) { out.push(cur); cur = wd; } else cur = tr; }); out.push(cur); });
  return out;
}
function drawCard(x, w, h, cfg) {
  const b = ALL[cfg.bg] || ALL["calm-0"], f = FONTS.find(f => f.id === cfg.font) || FONTS[0], s = w / 1080;
  drawBg(x, w, h, b);
  let fs = cfg.size * s, L; const mw = w * .78, mh = h * .55;
  x.direction = "rtl"; x.textAlign = "center"; x.textBaseline = "middle"; x.fillStyle = textColor(b);
  for (;;) { x.font = `700 ${fs}px ${f.css}, serif`; L = wrap(x, cfg.text || " ", mw);
    if ((L.length * fs * 1.75 <= mh && Math.max(...L.map(l => x.measureText(l).width)) <= mw) || fs < 14 * s) break; fs -= 2 * s; }
  const lh = fs * 1.75, y0 = h / 2 - L.length * lh / 2 + lh / 2;
  L.forEach((l, i) => x.fillText(l, w / 2, y0 + i * lh));
}
const fontReady = (cfg) => { const f = FONTS.find(f => f.id === cfg.font) || FONTS[0]; return document.fonts ? document.fonts.load(`700 40px ${f.css}`, cfg.text).catch(() => {}) : Promise.resolve(); };
function toast(m) { const t = $("#toast"); t.textContent = m; t.classList.add("on"); clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove("on"), 2600); }

/* ---------- المصغرات (تحميل كسول) ---------- */
const io = "IntersectionObserver" in window ? new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { io.unobserve(e.target); thumb(e.target); } }), { rootMargin: "200px" }) : null;
function thumb(c) {
  const w = +c.width, h = +c.height, x = c.getContext("2d");
  if (c.dataset.tpl) { const t = TEMPLATES.find(t => t.id === c.dataset.tpl); fontReady(t).then(() => drawCard(x, w, h, t)); }
  else drawBg(x, w, h, ALL[c.dataset.bg]);
}
const lazy = root => root.querySelectorAll("canvas[data-bg],canvas[data-tpl]").forEach(c => io ? io.observe(c) : thumb(c));

/* ---------- الحالة ---------- */
const DEF = { text: ADHKAR[0], custom: false, bg: "calm-2", font: "amiri", size: 100, sz: "sq", pack: "calm" };
let S = { ...DEF };
try { Object.assign(S, JSON.parse(localStorage.getItem("fadhkir") || "{}")); } catch (e) {}
if (!ALL[S.bg]) S = { ...DEF };
const save = () => { try { localStorage.setItem("fadhkir", JSON.stringify(S)); } catch (e) {} };

/* ---------- الصفحات ---------- */
const app = $("#app");
const packCard = p => `<article class="card pack"><div class="covers">${[0, 1, 2].map(i => `<canvas width="120" height="160" data-bg="${p.id}-${i * 4}"></canvas>`).join("")}</div>
  <h3>حزمة ${p.name}</h3><p>${p.desc}</p><small>${p.bgs.length} خلفيات</small><a class="btn ghost" href="#/studio?pack=${p.id}">عرض الحزمة</a></article>`;
const tplCard = t => `<article class="card tpl"><canvas width="360" height="360" data-tpl="${t.id}"></canvas><h3>${t.name}</h3><a class="btn ghost" href="#/studio?tpl=${t.id}">استخدم القالب</a></article>`;

const pages = {
  home() {
    app.innerHTML = `<section class="hero"><canvas id="heroBg" width="900" height="500"></canvas><div class="heroTxt"><h1>اجعل ذكرك جميلاً وشاركه</h1>
      <p>صمّم بطاقة ذكر بخط جميل وخلفية هادئة، وشاركها مع من تحب.</p><a class="btn" href="#/studio">ابدأ التصميم</a></div></section>
      <section class="sec"><div class="shead"><h2>قوالب جاهزة</h2><a href="#/templates">عرض الكل ‹</a></div><div class="grid">${TEMPLATES.slice(0, 4).map(tplCard).join("")}</div></section>
      <section class="sec"><div class="shead"><h2>حزم الخلفيات</h2><a href="#/packs">عرض الكل ‹</a></div><div class="grid">${PACKS.slice(0, 3).map(packCard).join("")}</div></section>`;
    drawBg($("#heroBg").getContext("2d"), 900, 500, ALL["nature-3"]); lazy(app);
  },
  packs() { app.innerHTML = `<section class="sec"><h1 class="pt">حزم الخلفيات</h1><div class="grid">${PACKS.map(packCard).join("")}</div></section>`; lazy(app); },
  templates() { app.innerHTML = `<section class="sec"><h1 class="pt">القوالب الجاهزة</h1><div class="grid">${TEMPLATES.map(tplCard).join("")}</div></section>`; lazy(app); },
  about() { app.innerHTML = `<section class="sec narrow"><h1 class="pt">عن فَذْكِر</h1><p>فَذْكِر منصة عربية بسيطة تتيح لك إنشاء بطاقة ذكر جميلة خلال ثوانٍ: اختر الذكر، ثم الخلفية، ثم الخط، وحمّل بطاقتك بصيغة PNG بجودة عالية ودون علامة مائية.</p><p>الموقع يعمل بالكامل داخل متصفحك، ولا يحتاج إلى حساب ولا يحفظ بياناتك على أي خادم.</p><a class="btn" href="#/studio">ابدأ التصميم</a></section>`; },
  studio(q) {
    if (q.get("tpl")) { const t = TEMPLATES.find(t => t.id === q.get("tpl")); if (t) { S = { ...S, text: t.text, custom: !ADHKAR.includes(t.text), bg: t.bg, font: t.font, size: t.size, sz: t.sz, pack: t.bg.split("-")[0] }; save(); } }
    if (q.get("pack") && PACKS.some(p => p.id === q.get("pack"))) S.pack = q.get("pack");
    app.innerHTML = `<section class="sec"><h1 class="pt">صمّم بطاقتك</h1><div class="studio">
      <div class="stage"><canvas id="cv"></canvas></div>
      <div class="opts">
        <div class="box"><h2>الذكر</h2><div class="chips scroll" id="dk"></div><textarea id="ct" rows="3" placeholder="اكتب ذكرك هنا…"></textarea></div>
        <div class="box"><h2>الخلفية</h2><div class="chips" id="pk"></div><div class="bgs" id="bg"></div></div>
        <div class="box"><h2>الخط</h2><div class="chips" id="ft"></div></div>
        <div class="box"><h2>حجم النص</h2><input type="range" id="fs" min="40" max="180" aria-label="حجم النص"></div>
        <div class="box"><h2>المقاس</h2><div class="chips" id="sz"></div></div>
        <button class="btn big" id="dl">تحميل الصورة</button>
      </div></div></section>`;
    const chip = (t, on, fn, st = "") => { const b = document.createElement("button"); b.className = "chip" + (on ? " on" : ""); b.textContent = t; b.style.cssText = st; b.onclick = fn; return b; };
    const cv = $("#cv"), ct = $("#ct"), fs = $("#fs");
    let raf;
    const draw = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(() => { const z = SIZES.find(z => z.id === S.sz); cv.width = z.w / 2; cv.height = z.h / 2; cv.style.aspectRatio = z.w + "/" + z.h; drawCard(cv.getContext("2d"), cv.width, cv.height, S); }); };
    const upd = () => { save(); fontReady(S).then(draw); draw(); };
    const build = () => {
      const dk = $("#dk"); dk.innerHTML = "";
      ADHKAR.forEach(t => dk.append(chip(t, !S.custom && S.text === t, () => { S.text = t; S.custom = false; build(); upd(); }, "font-family:Amiri")));
      dk.append(chip("✎ ذكر مخصص", S.custom, () => { S.custom = true; if (ADHKAR.includes(S.text)) S.text = ""; build(); upd(); ct.focus(); }));
      ct.style.display = S.custom ? "block" : "none"; if (ct.value !== S.text) ct.value = S.text;
      const pk = $("#pk"); pk.innerHTML = ""; PACKS.forEach(p => pk.append(chip(p.name, p.id === S.pack, () => { S.pack = p.id; build(); })));
      const bg = $("#bg"); bg.innerHTML = "";
      Object.values(ALL).filter(b => b.pack === S.pack).forEach(b => { const btn = document.createElement("button"); btn.className = "sw" + (b.id === S.bg ? " on" : ""); btn.setAttribute("aria-label", "خلفية");
        btn.innerHTML = `<canvas width="90" height="120" data-bg="${b.id}"></canvas>`; btn.onclick = () => { S.bg = b.id; build(); upd(); }; bg.append(btn); });
      lazy(bg);
      const ft = $("#ft"); ft.innerHTML = ""; FONTS.forEach(f => ft.append(chip(f.name + " — سُبْحَانَ", f.id === S.font, () => { S.font = f.id; build(); upd(); }, `font-family:${f.css}`)));
      const sz = $("#sz"); sz.innerHTML = ""; SIZES.forEach(z => sz.append(chip(z.name, z.id === S.sz, () => { S.sz = z.id; build(); upd(); })));
      fs.value = S.size;
    };
    ct.oninput = () => { S.text = ct.value; upd(); };
    fs.oninput = () => { S.size = +fs.value; upd(); };
    $("#dl").onclick = async () => {
      const btn = $("#dl"); btn.disabled = true; btn.textContent = "جارٍ التجهيز…";
      try {
        if (!S.text.trim()) throw new Error("empty");
        await fontReady(S); if (document.fonts) await document.fonts.ready;
        const z = SIZES.find(z => z.id === S.sz), c = document.createElement("canvas"); c.width = z.w; c.height = z.h; drawCard(c.getContext("2d"), z.w, z.h, S);
        const blob = await new Promise((ok, no) => c.toBlob(b => b ? ok(b) : no(new Error("blob")), "image/png"));
        const file = new File([blob], "fadhkir.png", { type: "image/png" });
        const mobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
        if (mobile && navigator.canShare && navigator.canShare({ files: [file] })) { try { await navigator.share({ files: [file], title: "فَذْكِر" }); toast("تم تجهيز الصورة"); return; } catch (e) { if (e.name === "AbortError") return; } }
        const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = "fadhkir.png"; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1500); toast("تم تحميل الصورة");
      } catch (e) { toast(e.message === "empty" ? "اكتب ذكراً أولاً" : "تعذّر تحميل الصورة، حاول مرة أخرى"); }
      finally { btn.disabled = false; btn.textContent = "تحميل الصورة"; }
    };
    build(); upd(); if (document.fonts) document.fonts.ready.then(draw);
  }
};
function route() {
  const [p, q] = (location.hash.slice(2) || "home").split("?"), name = pages[p] ? p : "home";
  pages[name](new URLSearchParams(q || ""));
  document.querySelectorAll("[data-p]").forEach(a => a.classList.toggle("on", a.dataset.p === name));
  scrollTo(0, 0);
}
addEventListener("hashchange", route); route();
