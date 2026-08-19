// ---------- Data ----------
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

const BACKGROUNDS = [
  {
    id: "night",
    name: "ليل الحرم",
    swatch: "linear-gradient(160deg,#123430,#04110F)",
    accent: "#d2d2d2",
    text: "#FBF6EA",
    draw: (ctx, w, h) => {
      const gradient = ctx.createLinearGradient(0, 0, w * 0.3, h);
      gradient.addColorStop(0, "#000000");
      gradient.addColorStop(1, "#000000");
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, w, h);

      let seed = 7;
      const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

      for (let i = 0; i < 90; i++) {
        const x = random() * w;
        const y = random() * h;
        const radius = random() * 1.6 + 0.3;
        ctx.globalAlpha = random() * 0.5 + 0.15;
        ctx.fillStyle = "#F3E7C4";
        ctx.beginPath();
        ctx.arc(x, y, radius, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.globalAlpha = 1;
    },
  },
  {
    id: "blush",
    name: "وردي هادئ",
    swatch: "linear-gradient(160deg,#F4DCD6,#E8B9AE)",
    accent: "#8C5A4E",
    text: "#4A2F28",
    draw: (ctx, w, h) => {
      const gradient = ctx.createLinearGradient(0, 0, w, h);
      gradient.addColorStop(0, "#F7E4DE");
      gradient.addColorStop(0.5, "#EFC9BE");
      gradient.addColorStop(1, "#DCA79A");
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, w, h);

      const glow = ctx.createRadialGradient(w / 2, h * 0.4, h * 0.1, w / 2, h * 0.4, h * 0.8);
      glow.addColorStop(0, "rgba(255,255,255,0.25)");
      glow.addColorStop(1, "rgba(0,0,0,0.05)");
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, w, h);
    },
  },
  {
    id: "sage",
    name: "أخضر نعناعي",
    swatch: "linear-gradient(160deg,#D7E4D6,#A9C2A3)",
    accent: "#3E5A45",
    text: "#28352A",
    draw: (ctx, w, h) => {
      const gradient = ctx.createLinearGradient(0, 0, 0, h);
      gradient.addColorStop(0, "#E3EEDF");
      gradient.addColorStop(1, "#AFC7A6");
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, w, h);
    },
  },
  {
    id: "mist_lavender",
    name: "بنفسجي غيمي",
    swatch: "linear-gradient(160deg,#E4DEF2,#C3B6DE)",
    accent: "#5C4A7A",
    text: "#332942",
    draw: (ctx, w, h) => {
      const gradient = ctx.createLinearGradient(0, 0, w, h);
      gradient.addColorStop(0, "#ECE7F6");
      gradient.addColorStop(1, "#C4B7DF");
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, w, h);

      ctx.globalAlpha = 0.06;
      let seed = 3;
      const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

      for (let i = 0; i < 40; i++) {
        const x = random() * w;
        const y = random() * h;
        const radius = random() * 30 + 10;
        ctx.fillStyle = "#FFFFFF";
        ctx.beginPath();
        ctx.arc(x, y, radius, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.globalAlpha = 1;
    },
  },
  {
    id: "clay",
    name: "طيني دافئ",
    swatch: "linear-gradient(160deg,#E8C9A8,#C98B5E)",
    accent: "#5A3A20",
    text: "#3A2414",
    draw: (ctx, w, h) => {
      const gradient = ctx.createLinearGradient(0, 0, w, h);
      gradient.addColorStop(0, "#EFD3B4");
      gradient.addColorStop(0.6, "#D9A377");
      gradient.addColorStop(1, "#B97A4E");
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, w, h);
    },
  },
  {
    id: "coffee_brown",
    name: "بني قهوة هادئ",
    swatch: "linear-gradient(145deg,#705848,#3F3026)",
    accent: "#D8C3A5",
    text: "#FAF8F3",
    draw: (ctx, w, h) => {
      const gradient = ctx.createLinearGradient(0, 0, w, h);
      gradient.addColorStop(0, "#705848");
      gradient.addColorStop(1, "#3F3026");
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, w, h);
    },
  },
  {
    id: "olive_deep",
    name: "أخضر زيتوني عميق",
    swatch: "linear-gradient(145deg,#6F7F5C,#3F4D35)",
    accent: "#D8C28D",
    text: "#FAF8F3",
    draw: (ctx, w, h) => {
      const gradient = ctx.createLinearGradient(0, 0, w, h);
      gradient.addColorStop(0, "#6F7F5C");
      gradient.addColorStop(1, "#3F4D35");
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, w, h);
    },
  },
  {
    id: "pine_green",
    name: "أخضر صنوبر",
    swatch: "linear-gradient(145deg,#27463D,#102B25)",
    accent: "#B79A6B",
    text: "#FAF8F3",
    draw: (ctx, w, h) => {
      const gradient = ctx.createLinearGradient(0, 0, w, h);
      gradient.addColorStop(0, "#27463D");
      gradient.addColorStop(1, "#102B25");
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, w, h);
    },
  },
  {
    id: "cream_dot",
    name: "كريمي فاتح",
    swatch: "linear-gradient(160deg,#FBF6EC,#EEE2C8)",
    accent: "#A88A4A",
    text: "#4A3E24",
    draw: (ctx, w, h) => {
      const gradient = ctx.createLinearGradient(0, 0, 0, h);
      gradient.addColorStop(0, "#FDFAF3");
      gradient.addColorStop(1, "#EFE3C9");
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, w, h);

      ctx.globalAlpha = 0.15;
      const step = w / 14;
      for (let y = step / 2; y < h; y += step) {
        for (let x = step / 2; x < w; x += step) {
          ctx.fillStyle = "#C9B27C";
          ctx.beginPath();
          ctx.arc(x, y, 1.4, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;
    },
  },
  {
    id: "fog_teal",
    name: "أزرق ضبابي",
    swatch: "linear-gradient(160deg,#C9DEDD,#7FA6A3)",
    accent: "#2E4A48",
    text: "#1B2F2E",
    draw: (ctx, w, h) => {
      const gradient = ctx.createLinearGradient(0, 0, w, h);
      gradient.addColorStop(0, "#D6E7E5");
      gradient.addColorStop(1, "#82A9A6");
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, w, h);

      const glow = ctx.createRadialGradient(w * 0.3, h * 0.3, 0, w * 0.3, h * 0.3, h);
      glow.addColorStop(0, "rgba(255,255,255,0.2)");
      glow.addColorStop(1, "rgba(0,0,0,0.08)");
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, w, h);
    },
  },
  {
    id: "cloud_white",
    name: "أبيض سحابي",
    swatch: "linear-gradient(160deg,#FFFFFF,#EDEBF5)",
    accent: "#6B42EF",
    text: "#2A2A2A",
    draw: (ctx, w, h) => {
      const gradient = ctx.createLinearGradient(0, 0, 0, h);
      gradient.addColorStop(0, "#FFFFFF");
      gradient.addColorStop(1, "#ECEAF6");
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, w, h);

      const glow = ctx.createRadialGradient(w / 2, h * 0.3, 0, w / 2, h * 0.3, h * 0.9);
      glow.addColorStop(0, "rgba(107,66,239,0.05)");
      glow.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, w, h);
    },
  },
  {
    id: "soft_glow_yellow",
    name: "توهج أصفر ناعم",
    swatch: "radial-gradient(circle,#FDE9A0,#FCD91A)",
    accent: "#5A3A00",
    text: "#3A2E00",
    draw: (ctx, w, h) => {
      ctx.fillStyle = "#FDE9A0";
      ctx.fillRect(0, 0, w, h);

      const glow = ctx.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, h * 0.8);
      glow.addColorStop(0, "rgba(252,217,26,0.9)");
      glow.addColorStop(1, "rgba(253,233,160,0)");
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, w, h);
    },
  },
  {
    id: "violet_glow",
    name: "توهج بنفسجي",
    swatch: "radial-gradient(circle,#A78BFA,#6B42EF)",
    accent: "#FFFFFF",
    text: "#FFFFFF",
    draw: (ctx, w, h) => {
      ctx.fillStyle = "#4C2AC7";
      ctx.fillRect(0, 0, w, h);

      const glow = ctx.createRadialGradient(w / 2, h * 0.4, 0, w / 2, h * 0.4, h * 0.9);
      glow.addColorStop(0, "rgba(167,139,250,0.9)");
      glow.addColorStop(1, "rgba(76,42,199,0)");
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, w, h);
    },
  },
];

const SIZES = {
  square: { id: "square", name: "منشور مربّع", w: 1080, h: 1080 },
  story: { id: "story", name: "ستوري", w: 1080, h: 1920 },
};

const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");
const dhikrChips = document.getElementById("dhikrChips");
const customText = document.getElementById("customText");
const customFontWrap = document.getElementById("customFontWrap");
const fontSizeControl = document.getElementById("fontSizeControl");
const bgGrid = document.getElementById("bgGrid");
const sizeChips = document.getElementById("sizeChips");

const state = {
  activeDhikr: DHIKR_PRESETS[0].id,
  customText: "",
  useCustom: false,
  bgId: BACKGROUNDS[0].id,
  sizeId: "square",
  customFontSize: 52,
};

function wrapText(ctx, text, maxWidth) {
  const blocks = text.split(/\n/);
  const lines = [];

  blocks.forEach((block) => {
    if (!block.trim()) {
      lines.push("");
      return;
    }

    const words = block.trim().split(/\s+/);
    let currentLine = "";

    words.forEach((word) => {
      const candidate = currentLine ? `${currentLine} ${word}` : word;
      if (ctx.measureText(candidate).width > maxWidth && currentLine) {
        lines.push(currentLine);
        currentLine = word;
      } else {
        currentLine = candidate;
      }
    });

    if (currentLine) {
      lines.push(currentLine);
    }
  });

  return lines;
}

function fitText(ctx, text, maxWidth, maxHeight, fontWeight, fontFamily, preferredSize = null) {
  let fontSize = preferredSize || 140;
  const minFontSize = 24;
  let lines = [];
  let lineHeight = 0;

  while (fontSize >= minFontSize) {
    ctx.font = `${fontWeight} ${fontSize}px ${fontFamily}`;
    lines = wrapText(ctx, text, maxWidth);
    lineHeight = fontSize * 1.45;

    const totalHeight = lines.length * lineHeight;
    const widestLine = Math.max(0, ...lines.map((line) => ctx.measureText(line).width));

    if (totalHeight <= maxHeight && widestLine <= maxWidth) {
      break;
    }

    fontSize -= 2;
  }

  ctx.font = `${fontWeight} ${fontSize}px ${fontFamily}`;
  return { fontSize, lines, lineHeight };
}

function getText() {
  if (state.useCustom && state.customText.trim()) {
    return state.customText.trim();
  }

  const preset = DHIKR_PRESETS.find((dhikr) => dhikr.id === state.activeDhikr);
  return preset ? preset.text : DHIKR_PRESETS[0].text;
}

function getBackground() {
  return BACKGROUNDS.find((background) => background.id === state.bgId) || BACKGROUNDS[0];
}

function refreshChips() {
  [...dhikrChips.children].forEach((chip) => {
    const isCustomChip = chip.dataset.id === "custom";
    const isActive = isCustomChip
      ? state.useCustom
      : !state.useCustom && chip.dataset.id === state.activeDhikr;

    chip.classList.toggle("active", isActive);
  });
}

function syncCustomControls() {
  const isCustomActive = state.useCustom;
  customText.style.display = isCustomActive ? "block" : "none";
  customFontWrap.classList.toggle("disabled", false);
  fontSizeControl.disabled = false;
}

function setCustomMode(isCustom) {
  state.useCustom = isCustom;
  syncCustomControls();
  refreshChips();
  render();
}

function render() {
  const size = SIZES[state.sizeId];
  const background = getBackground();

  canvas.width = size.w;
  canvas.height = size.h;
  canvas.className = state.sizeId === "story" ? "story" : "";

  background.draw(ctx, size.w, size.h);

  ctx.direction = "rtl";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillStyle = background.text;

  const maxWidth = size.w * 0.72;
  const maxHeight = size.h * 0.42;
  const text = getText();
  const preferredSize = state.customFontSize;

  const { lines, lineHeight } = fitText(
    ctx,
    text,
    maxWidth,
    maxHeight,
    "700",
    "'Aref Ruqaa', serif",
    preferredSize
  );

  const totalHeight = lines.length * lineHeight;
  const startY = size.h / 2 - totalHeight / 2 + lineHeight / 2;

  lines.forEach((line, index) => {
    ctx.fillText(line, size.w / 2, startY + index * lineHeight);
  });
}

function buildDhikrButtons() {
  DHIKR_PRESETS.forEach((dhikr) => {
    const button = document.createElement("button");
    button.className = "chip dhikr" + (state.activeDhikr === dhikr.id && !state.useCustom ? " active" : "");
    button.textContent = dhikr.text;
    button.dataset.id = dhikr.id;

    button.onclick = () => {
      state.activeDhikr = dhikr.id;
      state.useCustom = false;
      syncCustomControls();
      refreshChips();
      render();
    };

    dhikrChips.appendChild(button);
  });

  const customButton = document.createElement("button");
  customButton.className = "chip";
  customButton.textContent = "✎ ذكر مخصّص";
  customButton.dataset.id = "custom";

  customButton.onclick = () => {
    setCustomMode(true);
  };

  dhikrChips.appendChild(customButton);
}

function buildBackgroundOptions() {
  BACKGROUNDS.forEach((background) => {
    const item = document.createElement("div");
    item.className = "swatch" + (state.bgId === background.id ? " active" : "");
    item.dataset.id = background.id;
    item.innerHTML = `<div class="color" style="background:${background.swatch}"></div><div class="label">${background.name}</div>`;

    item.onclick = () => {
      state.bgId = background.id;
      [...bgGrid.children].forEach((child) => {
        child.classList.toggle("active", child.dataset.id === background.id);
      });
      render();
    };

    bgGrid.appendChild(item);
  });
}

function buildSizeOptions() {
  Object.values(SIZES).forEach((size) => {
    const button = document.createElement("button");
    button.className = "chip" + (state.sizeId === size.id ? " active" : "");
    button.textContent = size.name;
    button.dataset.id = size.id;

    button.onclick = () => {
      state.sizeId = size.id;
      [...sizeChips.children].forEach((chip) => {
        chip.classList.toggle("active", chip.dataset.id === size.id);
      });
      render();
    };

    sizeChips.appendChild(button);
  });
}

function attachEvents() {
  customText.addEventListener("input", (event) => {
    state.customText = event.target.value;
    render();
  });

  fontSizeControl.addEventListener("input", (event) => {
    state.customFontSize = Number(event.target.value);
    render();
  });

  document.getElementById("downloadBtn").onclick = saveImage;
}

function isMobileDevice() {
  return /Android|iPhone|iPad|iPod/i.test(navigator.userAgent)
    || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
}

function canvasToBlob() {
  return new Promise((resolve, reject) => {
    if (canvas.toBlob) {
      canvas.toBlob((blob) => {
        if (blob) {
          resolve(blob);
        } else {
          reject(new Error("تعذر إنشاء ملف الصورة"));
        }
      }, "image/png");
      return;
    }

    try {
      const dataUrl = canvas.toDataURL("image/png");
      fetch(dataUrl).then((response) => response.blob()).then(resolve).catch(reject);
    } catch (error) {
      reject(error);
    }
  });
}

function downloadBlob(blob, filename) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.download = filename;
  link.href = url;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

async function saveImage() {
  const filename = "ذكر.png";

  try {
    const blob = await canvasToBlob();
    const file = new File([blob], filename, { type: "image/png" });
    const supportsFileShare = typeof navigator.share === "function"
      && typeof navigator.canShare === "function"
      && navigator.canShare({ files: [file] });

    if (isMobileDevice() && supportsFileShare) {
      try {
        await navigator.share({
          files: [file],
          title: "فذكر",
          text: "صورة ذكر من فذكر",
        });
        return;
      } catch (error) {
        if (error.name === "AbortError") {
          return;
        }
      }
    }

    downloadBlob(blob, filename);
  } catch (error) {
    window.alert("تعذر حفظ الصورة. يرجى المحاولة مرة أخرى أو استخدام متصفح مختلف.");
  }
}

buildDhikrButtons();
buildBackgroundOptions();
buildSizeOptions();
attachEvents();

if (document.fonts && document.fonts.ready) {
  document.fonts.ready.then(render).catch(render);
  setTimeout(render, 900);
} else {
  setTimeout(render, 300);
}