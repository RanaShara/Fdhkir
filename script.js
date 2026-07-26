// ---------- Data: عدّل هنا ----------
const DHIKR_PRESETS = [
  { id: "d1", text: "سُبْحَانَ اللَّهِ" },
  { id: "d2", text: "الْحَمْدُ لِلَّهِ" },
  { id: "d3", text: "اللَّهُ أَكْبَرُ" },
  { id: "d4", text: "لَا إِلَهَ إِلَّا اللَّهُ" },
  { id: "d5", text: "أَسْتَغْفِرُ اللَّهَ" },
  { id: "d6", text: "لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ" },
  { id: "d7", text: "سُبْحَانَ اللَّهِ وَبِحَمْدِهِ سُبْحَانَ اللَّهِ الْعَظِيمِ" },
  { id: "d8", text: "لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ" },
  { id: "d9", text: "اللَّهُمَّ صَلِّ وَسَلِّمْ عَلَى سَيِّدِنَا مُحَمَّدٍ" },
  { id: "d10", text: "رَضِيتُ بِاللَّهِ رَبًّا وَبِالْإِسْلَامِ دِينًا وَبِمُحَمَّدٍ نَبِيًّا وَرَسُولًا" },
];

// كل خلفية: id, name (يظهر بالقائمة), swatch (تدرج شكل المربع الصغير),
// accent (لون الإطار), text (لون النص), draw (كيف ترسم الخلفية فعليًا على الكانفاس)
const BACKGROUNDS = [
  {
    id: "night", name: "ليل الحرم",
    swatch: "linear-gradient(160deg,#123430,#04110F)",
    accent: "#d2d2d2", text: "#FBF6EA",
    draw: (ctx, w, h) => {
      const g = ctx.createLinearGradient(0, 0, w * 0.3, h);
      g.addColorStop(0, "#000000"); g.addColorStop(1, "#000000");
      ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
      let seed = 7;
      const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
      for (let i = 0; i < 90; i++) {
        const x = rnd() * w, y = rnd() * h, r = rnd() * 1.6 + 0.3;
        ctx.globalAlpha = rnd() * 0.5 + 0.15;
        ctx.fillStyle = "#F3E7C4";
        ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
      }
      ctx.globalAlpha = 1;
    },
  },
  {
  id: "blush", name: "وردي هادئ",
  swatch: "linear-gradient(160deg,#F4DCD6,#E8B9AE)",
  accent: "#8C5A4E", text: "#4A2F28",
  draw: (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, w, h);
    g.addColorStop(0, "#F7E4DE"); g.addColorStop(0.5, "#EFC9BE"); g.addColorStop(1, "#DCA79A");
    ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
    const v = ctx.createRadialGradient(w/2, h*0.4, h*0.1, w/2, h*0.4, h*0.8);
    v.addColorStop(0, "rgba(255,255,255,0.25)"); v.addColorStop(1, "rgba(0,0,0,0.05)");
    ctx.fillStyle = v; ctx.fillRect(0, 0, w, h);
  },
},
{
  id: "sage", name: "أخضر نعناعي",
  swatch: "linear-gradient(160deg,#D7E4D6,#A9C2A3)",
  accent: "#3E5A45", text: "#28352A",
  draw: (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, "#E3EEDF"); g.addColorStop(1, "#AFC7A6");
    ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
  },
},
{
  id: "mist_lavender", name: "بنفسجي غيمي",
  swatch: "linear-gradient(160deg,#E4DEF2,#C3B6DE)",
  accent: "#5C4A7A", text: "#332942",
  draw: (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, w, h);
    g.addColorStop(0, "#ECE7F6"); g.addColorStop(1, "#C4B7DF");
    ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
    ctx.globalAlpha = 0.06;
    let seed = 3;
    const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    for (let i = 0; i < 40; i++) {
      const x = rnd() * w, y = rnd() * h, r = rnd() * 30 + 10;
      ctx.fillStyle = "#FFFFFF";
      ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
    }
    ctx.globalAlpha = 1;
  },
},
{
  id: "clay", name: "طيني دافئ",
  swatch: "linear-gradient(160deg,#E8C9A8,#C98B5E)",
  accent: "#5A3A20", text: "#3A2414",
  draw: (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, w, h);
    g.addColorStop(0, "#EFD3B4"); g.addColorStop(0.6, "#D9A377"); g.addColorStop(1, "#B97A4E");
    ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
  },
},
{
  id: "cream_dot", name: "كريمي فاتح",
  swatch: "linear-gradient(160deg,#FBF6EC,#EEE2C8)",
  accent: "#A88A4A", text: "#4A3E24",
  draw: (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, "#FDFAF3"); g.addColorStop(1, "#EFE3C9");
    ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
    ctx.globalAlpha = 0.15;
    const step = w / 14;
    for (let y = step/2; y < h; y += step) {
      for (let x = step/2; x < w; x += step) {
        ctx.fillStyle = "#C9B27C";
        ctx.beginPath(); ctx.arc(x, y, 1.4, 0, Math.PI * 2); ctx.fill();
      }
    }
    ctx.globalAlpha = 1;
  },
},
{
  id: "fog_teal", name: "أزرق ضبابي",
  swatch: "linear-gradient(160deg,#C9DEDD,#7FA6A3)",
  accent: "#2E4A48", text: "#1B2F2E",
  draw: (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, w, h);
    g.addColorStop(0, "#D6E7E5"); g.addColorStop(1, "#82A9A6");
    ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
    const v = ctx.createRadialGradient(w*0.3, h*0.3, 0, w*0.3, h*0.3, h);
    v.addColorStop(0, "rgba(255,255,255,0.2)"); v.addColorStop(1, "rgba(0,0,0,0.08)");
    ctx.fillStyle = v; ctx.fillRect(0, 0, w, h);
  },
},
{
  id: "sunny_yellow", name: "أصفر مشرق",
  swatch: "linear-gradient(160deg,#FCD91A,#F5E9A8)",
  accent: "#3A2E00", text: "#3A2E00",
  draw: (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, "#FCD91A"); g.addColorStop(1, "#F5E9A8");
    ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
  },
},
{
  id: "teal_pop", name: "تركواز نابض",
  swatch: "linear-gradient(160deg,#24CBC7,#0E8A87)",
  accent: "#FFFFFF", text: "#04302E",
  draw: (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, "#3DDAD6"); g.addColorStop(1, "#0E8A87");
    ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
  },
},

{
  id: "cloud_white", name: "أبيض سحابي",
  swatch: "linear-gradient(160deg,#FFFFFF,#EDEBF5)",
  accent: "#6B42EF", text: "#2A2A2A",
  draw: (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, "#FFFFFF"); g.addColorStop(1, "#ECEAF6");
    ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
    const v = ctx.createRadialGradient(w/2, h*0.3, 0, w/2, h*0.3, h*0.9);
    v.addColorStop(0, "rgba(107,66,239,0.05)"); v.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = v; ctx.fillRect(0, 0, w, h);
  },
},

{
  id: "soft_glow_yellow", name: "توهج أصفر ناعم",
  swatch: "radial-gradient(circle,#FDE9A0,#FCD91A)",
  accent: "#5A3A00", text: "#3A2E00",
  draw: (ctx, w, h) => {
    ctx.fillStyle = "#FDE9A0"; ctx.fillRect(0, 0, w, h);
    const v = ctx.createRadialGradient(w/2, h/2, 0, w/2, h/2, h*0.8);
    v.addColorStop(0, "rgba(252,217,26,0.9)"); v.addColorStop(1, "rgba(253,233,160,0)");
    ctx.fillStyle = v; ctx.fillRect(0, 0, w, h);
  },
},
{
  id: "violet_glow", name: "توهج بنفسجي",
  swatch: "radial-gradient(circle,#A78BFA,#6B42EF)",
  accent: "#FFFFFF", text: "#FFFFFF",
  draw: (ctx, w, h) => {
    ctx.fillStyle = "#4C2AC7"; ctx.fillRect(0, 0, w, h);
    const v = ctx.createRadialGradient(w/2, h*0.4, 0, w/2, h*0.4, h*0.9);
    v.addColorStop(0, "rgba(167,139,250,0.9)"); v.addColorStop(1, "rgba(76,42,199,0)");
    ctx.fillStyle = v; ctx.fillRect(0, 0, w, h);
  },
},
];

const SIZES = {
  square: { id: "square", name: "منشور مربّع", w: 1080, h: 1080 },
  story:  { id: "story",  name: "ستوري",       w: 1080, h: 1920 },
};

// ---------- Canvas helpers ----------
function starPath(ctx, cx, cy, spikes, outerR, innerR, rotation = 0) {
  let rot = (Math.PI / 2) * 3 + rotation;
  const step = Math.PI / spikes;
  ctx.beginPath();
  ctx.moveTo(cx, cy - outerR);
  for (let i = 0; i < spikes; i++) {
    let x = cx + Math.cos(rot) * outerR, y = cy + Math.sin(rot) * outerR;
    ctx.lineTo(x, y); rot += step;
    x = cx + Math.cos(rot) * innerR; y = cy + Math.sin(rot) * innerR;
    ctx.lineTo(x, y); rot += step;
  }
  ctx.closePath();
}

 function drawFrame(ctx, w, h, color) {
  const margin = w * 0.055;
  ctx.strokeStyle = color; ctx.lineWidth = w * 0.0035;
  ctx.strokeRect(margin, margin, w - margin*2, h - margin*2);
  ctx.lineWidth = w * 0.0012;
  ctx.strokeRect(margin + w*0.014, margin + w*0.014, w - (margin+w*0.014)*2, h - (margin+w*0.014)*2);
  [[margin,margin],[w-margin,margin],[margin,h-margin],[w-margin,h-margin]].forEach(([cx,cy]) => {
    ctx.fillStyle = color;
    starPath(ctx, cx, cy, 8, w*0.024, w*0.01, Math.PI/8);
    ctx.fill();
  });
}

function drawDivider(ctx, cx, cy, halfWidth, color) {
  ctx.strokeStyle = color; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(cx - halfWidth, cy); ctx.lineTo(cx - halfWidth*0.18, cy); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(cx + halfWidth*0.18, cy); ctx.lineTo(cx + halfWidth, cy); ctx.stroke();
  ctx.fillStyle = color;
  starPath(ctx, cx, cy, 8, halfWidth*0.09, halfWidth*0.035);
  ctx.fill();
}

function wrapText(ctx, text, maxWidth) {
  const words = text.split(" ");
  const lines = []; let current = "";
  words.forEach((word) => {
    const test = current ? current + " " + word : word;
    if (ctx.measureText(test).width > maxWidth && current) {
      lines.push(current); current = word;
    } else { current = test; }
  });
  if (current) lines.push(current);
  return lines;
}

function fitText(ctx, text, maxWidth, maxHeight, fontWeight, fontFamily) {
  let fontSize = 140; const minFontSize = 30;
  let lines = [], lineHeight = 0;
  while (fontSize >= minFontSize) {
    ctx.font = `${fontWeight} ${fontSize}px ${fontFamily}`;
    lines = wrapText(ctx, text, maxWidth);
    lineHeight = fontSize * 1.5;
    const totalHeight = lines.length * lineHeight;
    const widestLine = Math.max(...lines.map(l => ctx.measureText(l).width));
    if (totalHeight <= maxHeight && widestLine <= maxWidth) break;
    fontSize -= 3;
  }
  ctx.font = `${fontWeight} ${fontSize}px ${fontFamily}`;
  return { fontSize, lines, lineHeight };
}

// ---------- App state ----------
let state = {
  activeDhikr: DHIKR_PRESETS[0].id,
  customText: "",
  useCustom: false,
  bgId: BACKGROUNDS[0].id,
  sizeId: "square",
};

const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

function getText() {
  if (state.useCustom && state.customText.trim()) return state.customText.trim();
  const preset = DHIKR_PRESETS.find(d => d.id === state.activeDhikr);
  return preset ? preset.text : DHIKR_PRESETS[0].text;
}

function render() {
  const size = SIZES[state.sizeId];
  const bg = BACKGROUNDS.find(b => b.id === state.bgId) || BACKGROUNDS[0];
  canvas.width = size.w;
  canvas.height = size.h;
  canvas.className = state.sizeId === "story" ? "story" : "";

  bg.draw(ctx, size.w, size.h);
  //drawFrame(ctx, size.w, size.h, bg.accent);

  ctx.direction = "rtl";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillStyle = bg.text;

  const maxWidth = size.w * 0.72;
  const maxHeight = size.h * 0.42;
  const text = getText();
  const { lines, lineHeight } = fitText(ctx, text, maxWidth, maxHeight, "700", "'Aref Ruqaa', serif");

  const totalHeight = lines.length * lineHeight;
  const startY = size.h / 2 - totalHeight / 2 + lineHeight / 2;

 // drawDivider(ctx, size.w/2, startY - lineHeight*0.85, size.w*0.16, bg.accent);
  lines.forEach((line, i) => ctx.fillText(line, size.w/2, startY + i*lineHeight));
  //drawDivider(ctx, size.w/2, startY + (lines.length-1)*lineHeight + lineHeight*0.85, size.w*0.16, bg.accent);
}

// ---------- Build UI ----------
const dhikrChips = document.getElementById("dhikrChips");
DHIKR_PRESETS.forEach(d => {
  const btn = document.createElement("button");
  btn.className = "chip dhikr" + (state.activeDhikr === d.id && !state.useCustom ? " active" : "");
  btn.textContent = d.text;
  btn.onclick = () => {
    state.activeDhikr = d.id;
    state.useCustom = false;
    document.getElementById("customText").style.display = "none";
    refreshChips();
    render();
  };
  btn.dataset.id = d.id;
  dhikrChips.appendChild(btn);
});
const customBtn = document.createElement("button");
customBtn.className = "chip";
customBtn.textContent = "✎ ذكر مخصّص";
customBtn.onclick = () => {
  state.useCustom = true;
  document.getElementById("customText").style.display = "block";
  refreshChips();
  render();
};
customBtn.dataset.id = "custom";
dhikrChips.appendChild(customBtn);

function refreshChips() {
  [...dhikrChips.children].forEach(c => {
    const isCustom = c.dataset.id === "custom";
    const active = isCustom ? state.useCustom : (!state.useCustom && c.dataset.id === state.activeDhikr);
    c.classList.toggle("active", active);
  });
}

const customText = document.getElementById("customText");
customText.addEventListener("input", (e) => {
  state.customText = e.target.value;
  render();
});

const bgGrid = document.getElementById("bgGrid");
BACKGROUNDS.forEach(b => {
  const div = document.createElement("div");
  div.className = "swatch" + (state.bgId === b.id ? " active" : "");
  div.dataset.id = b.id;
  div.innerHTML = `<div class="color" style="background:${b.swatch}"></div><div class="label">${b.name}</div>`;
  div.onclick = () => {
    state.bgId = b.id;
    [...bgGrid.children].forEach(c => c.classList.toggle("active", c.dataset.id === b.id));
    render();
  };
  bgGrid.appendChild(div);
});

const sizeChips = document.getElementById("sizeChips");
Object.values(SIZES).forEach(s => {
  const btn = document.createElement("button");
  btn.className = "chip" + (state.sizeId === s.id ? " active" : "");
  btn.textContent = s.name;
  btn.dataset.id = s.id;
  btn.onclick = () => {
    state.sizeId = s.id;
    [...sizeChips.children].forEach(c => c.classList.toggle("active", c.dataset.id === s.id));
    render();
  };
  sizeChips.appendChild(btn);
});

document.getElementById("downloadBtn").onclick = () => {
  const link = document.createElement("a");
  link.download = "ذكر.png";
  link.href = canvas.toDataURL("image/png");
  link.click();
};

// انتظر تحميل الخطوط ثم ارسم
if (document.fonts && document.fonts.ready) {
  document.fonts.ready.then(render).catch(render);
  setTimeout(render, 900); // احتياط
} else {
  setTimeout(render, 300);
}