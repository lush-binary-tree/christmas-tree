/* ==========================================================================
   Merry Christmas 2026 · 旋转 3D 动态粒子圣诞树引擎
   包含：
   - 3D 透视投影多层体积松枝粒子树 + 双螺旋香槟金流光丝带 + 底座星环光阵
   - 预渲染发光光斑贴图缓存（高帧率、移动端丝滑 60fps）
   - 随 3D 树同步公转与景深透视的 8 份可点击奢华礼盒
   - 桌面鼠标拖拽 / 手机单指滑动拨动 3D 树惯性旋转
   - 树顶 3D 伯利恒星脉冲瀑布 + 多层极光星雪 + Web Audio 八音盒
   ========================================================================== */

(() => {
  "use strict";

  /* ------------------------------------------------------------------------
     1. 8 份随 3D 树公转的奢华礼盒（3D 柱面坐标：h ∈ [0.14, 0.84], angle）
     ------------------------------------------------------------------------ */
  const GIFTS_DATA = [
    {
      id: "health",
      badge: "NO. 01 · HEALTH & VITALITY",
      title: "身体健康",
      subtitle: "MAY RADIANT HEALTH ALWAYS BE WITH YOU",
      emblem: "🌿",
      message:
        "愿你四季三餐烟火暖，昼夜作息皆安稳。远离疲惫与病痛，拥有充沛的精力与松弛的心境，在每一个晨昏里都神采奕奕、元气满满。",
      poem: "「岁岁常安康，日日有晴光，平安顺遂胜万金。」",
      h: 0.78,
      angle: 0.35,
      radiusMul: 1.04,
      boxColor: "#c21e3a",
      boxDark: "#7d0e23",
      lidColor: "#e13250",
      ribbon: "#fae29e",
      ribbonDark: "#c99632",
    },
    {
      id: "career",
      badge: "NO. 02 · CAREER & SUCCESS",
      title: "工作顺利",
      subtitle: "MAY EVERY ENDEAVOR SHINE BRIGHTLY",
      emblem: "💼",
      message:
        "愿你每一份投入都有笃定的回响，方案一遍通过，难题迎刃而解，合作默契顺心。步履从容而不内耗，在热爱的领域里稳步进阶、步步高升。",
      poem: "「轻舟已过万重山，所行之处皆坦途。」",
      h: 0.66,
      angle: 2.35,
      radiusMul: 1.04,
      boxColor: "#146148",
      boxDark: "#0b392a",
      lidColor: "#1f7d5f",
      ribbon: "#fae29e",
      ribbonDark: "#c79430",
    },
    {
      id: "wealth",
      badge: "NO. 03 · ABUNDANCE & FORTUNE",
      title: "财源广进",
      subtitle: "MAY PROSPERITY FLOW EFFORTLESSLY",
      emblem: "✨",
      message:
        "愿你付出配得上收获，口袋常满、底气常足。正财稳健增长，惊喜如期而至，拥有随时为热爱买单的从容与自由。",
      poem: "「金风玉露常相逢，富足安稳岁岁丰。」",
      h: 0.56,
      angle: 4.35,
      radiusMul: 1.05,
      boxColor: "#cc962d",
      boxDark: "#875c12",
      lidColor: "#ebb84f",
      ribbon: "#b81d38",
      ribbonDark: "#7d0e21",
    },
    {
      id: "family",
      badge: "NO. 04 · WARMTH & FAMILY",
      title: "阖家幸福",
      subtitle: "MAY HOME ALWAYS BE WARM AND BRIGHT",
      emblem: "🏡",
      message:
        "愿万家灯火里总有一盏为你留着，父母康健，亲友常伴。三餐四季有笑声回荡，无论走得多远，身后永远有最温暖的港湾。",
      poem: "「灯火可亲，家人安暖，人间烟火最抚心。」",
      h: 0.46,
      angle: 0.95,
      radiusMul: 1.05,
      boxColor: "#1e508c",
      boxDark: "#0e294b",
      lidColor: "#2d6cb5",
      ribbon: "#f6dc93",
      ribbonDark: "#be8a2b",
    },
    {
      id: "luck",
      badge: "NO. 05 · SERENDIPITY & LUCK",
      title: "好运连连",
      subtitle: "MAY MIRACLES FIND THEIR WAY TO YOU",
      emblem: "🍀",
      message:
        "愿所有不期而遇都是美好开端，错过遗憾、拥抱惊喜。赶上的每班车都刚好到站，许下的每个心愿都能在时光里悄悄发芽。",
      poem: "「凛冬散尽，星河长明，好运与你撞个满怀。」",
      h: 0.37,
      angle: 3.15,
      radiusMul: 1.05,
      boxColor: "#752b5e",
      boxDark: "#451436",
      lidColor: "#983b7c",
      ribbon: "#fae29e",
      ribbonDark: "#c79430",
    },
    {
      id: "love",
      badge: "NO. 06 · LOVE & TENDERNESS",
      title: "浪漫常伴",
      subtitle: "MAY YOU ALWAYS BE DEEPLY CHERISHED",
      emblem: "💝",
      message:
        "愿你被世界温柔以待，有人与你共赏初雪与晚风，有人懂你细碎的欣喜与沉默的温柔。心有所依，爱有回响，岁岁年年皆浪漫。",
      poem: "「山海自有归期，风雨自有相逢，温柔永远偏向你。」",
      h: 0.28,
      angle: 5.25,
      radiusMul: 1.04,
      boxColor: "#bf5870",
      boxDark: "#7f3144",
      lidColor: "#de768f",
      ribbon: "#fff2cc",
      ribbonDark: "#d8a850",
    },
    {
      id: "passion",
      badge: "NO. 07 · INSPIRATION & GROWTH",
      title: "奔赴热爱",
      subtitle: "MAY YOUR SPARK NEVER FADE AWAY",
      emblem: "🌟",
      message:
        "愿你永远保有好奇心与少年气，眼底有星辰，笔下有光芒。不被外界喧嚣裹挟，坚定地走在自己的节拍里，去见更辽阔的风景。",
      poem: "「心怀炽热，眼里有光，每一次出发都值得喝彩。」",
      h: 0.2,
      angle: 1.75,
      radiusMul: 1.03,
      boxColor: "#1a6e6a",
      boxDark: "#0d403e",
      lidColor: "#258f8a",
      ribbon: "#f8df96",
      ribbonDark: "#c5922e",
    },
    {
      id: "peace",
      badge: "NO. 08 · MERRY CHRISTMAS",
      title: "平安喜乐",
      subtitle: "PEACE, JOY AND WONDER THIS CHRISTMAS",
      emblem: "🎄",
      message:
        "圣诞快乐！愿今夜的漫天星雪为你拂去一整年的尘埃与倦意。愿你新的一年里：平安是底色，喜乐是日常，所念皆如愿，所遇皆良善。",
      poem: "「今夜星光落满肩头，愿你来年风禾尽起，平安喜乐。」",
      h: 0.13,
      angle: 3.9,
      radiusMul: 1.02,
      boxColor: "#a61a34",
      boxDark: "#630b1c",
      lidColor: "#c92745",
      ribbon: "#fff2cc",
      ribbonDark: "#d29d38",
    },
  ];

  /* ------------------------------------------------------------------------
     2. 4 套 3D 粒子灯光主题与雪景档位
     ------------------------------------------------------------------------ */
  const LIGHTING_MODES = [
    {
      id: "warm-gold",
      label: "暖金流光",
      foliage: ["#1d7a59", "#289c72", "#14573f", "#4cc99b", "#d8f5e5"],
      ribbon: ["#fff8dc", "#ffe08c", "#f5be49", "#ffebb5"],
      ornaments: ["#ff4b6b", "#ffd778", "#fff6d6", "#4da6ff"],
      aura: ["#ffe8a6", "#7be0bc", "#fff8de"],
      star: "#fff1be",
    },
    {
      id: "festive",
      label: "璀璨派对",
      foliage: ["#1e855e", "#2db37e", "#176346", "#66e0a8", "#ffe6a8"],
      ribbon: ["#ff6b8b", "#ffd97d", "#55efc4", "#74b9ff", "#fff5cc"],
      ornaments: ["#ff4d6d", "#ffcf56", "#38e8b0", "#68b5ff", "#e879f9"],
      aura: ["#ffd782", "#ff8da6", "#7df2d0"],
      star: "#ffea9f",
    },
    {
      id: "aurora",
      label: "极光幻彩",
      foliage: ["#148f82", "#26bfa8", "#1f6fb8", "#7cf7e4", "#98b8ff"],
      ribbon: ["#8cfce8", "#7ec8ff", "#c4a8ff", "#ecfffc"],
      ornaments: ["#6ef7dc", "#84c4ff", "#d4b5ff", "#ffffff"],
      aura: ["#7af7e2", "#9ec8ff", "#d5baff"],
      star: "#d9fff8",
    },
    {
      id: "starlight",
      label: "星河幻梦",
      foliage: ["#8eb8e8", "#c2ddff", "#5c88bd", "#eaf4ff", "#ffe7c2"],
      ribbon: ["#ffffff", "#d9ecff", "#ffefc4", "#b8d6ff"],
      ornaments: ["#ffffff", "#b8dcff", "#ffdba8", "#f7c6d4"],
      aura: ["#e3f1ff", "#fff2d4", "#a9ccff"],
      star: "#ffffff",
    },
  ];

  const SNOW_MODES = [
    { id: "gentle", label: "微雪轻扬", count: 65, speed: 0.72 },
    { id: "normal", label: "瑞雪纷飞", count: 130, speed: 1.0 },
    { id: "blizzard", label: "漫天飞雪", count: 215, speed: 1.45 },
  ];

  const state = {
    openedIds: new Set(),
    activeGiftIndex: 0,
    lightingIndex: 0,
    snowIndex: 1,
    musicPlaying: false,
    finaleShown: false,
    pointerX: 0,
    pointerY: 0,
    hoveredGiftId: null,
  };

  /* ------------------------------------------------------------------------
     3. DOM 引用
     ------------------------------------------------------------------------ */
  const skyCanvas = document.getElementById("sky-canvas");
  const treeCanvas = document.getElementById("tree-canvas");
  const fxCanvas = document.getElementById("fx-canvas");
  const skyCtx = skyCanvas.getContext("2d");
  const treeCtx = treeCanvas.getContext("2d");
  const fxCtx = fxCanvas.getContext("2d");

  const viewportEl = document.getElementById("tree-3d-viewport");
  const giftsLayer = document.getElementById("gifts-3d-layer");
  const starHotspot = document.getElementById("tree-star-hotspot");
  const giftTooltip = document.getElementById("gift-tooltip");

  const openedCountEl = document.getElementById("opened-count");
  const totalCountEl = document.getElementById("total-count");
  const progressFillEl = document.getElementById("progress-fill");
  const progressPill = document.getElementById("progress-pill");
  const hintTextEl = document.getElementById("hint-text");

  const btnMusic = document.getElementById("btn-music");
  const btnLighting = document.getElementById("btn-lighting");
  const lightingLabelEl = document.getElementById("lighting-label");
  const btnSnow = document.getElementById("btn-snow");
  const snowLabelEl = document.getElementById("snow-label");
  const btnFirework = document.getElementById("btn-firework");
  const btnNextGift = document.getElementById("btn-next-gift");
  const nextGiftLabelEl = document.getElementById("next-gift-label");

  const modalBackdrop = document.getElementById("blessing-modal");
  const modalClose = document.getElementById("modal-close");
  const modalBadge = document.getElementById("modal-badge");
  const modalEmblem = document.getElementById("modal-emblem");
  const modalTitle = document.getElementById("modal-title");
  const modalSubtitle = document.getElementById("modal-subtitle");
  const modalMessage = document.getElementById("modal-message");
  const modalPoem = document.getElementById("modal-poem");
  const modalAccept = document.getElementById("modal-accept");
  const modalNext = document.getElementById("modal-next");

  const finaleBanner = document.getElementById("finale-banner");
  const btnResetGifts = document.getElementById("btn-reset-gifts");

  /* ------------------------------------------------------------------------
     4. Web Audio API 八音盒与清脆铃音引擎
     ------------------------------------------------------------------------ */
  const SoundEngine = (() => {
    let ctx = null;
    let musicTimer = null;
    let noteStep = 0;

    const MELODY = [
      [392.0, 0.38], [523.25, 0.38], [523.25, 0.2], [587.33, 0.2], [523.25, 0.2], [493.88, 0.2],
      [440.0, 0.38], [440.0, 0.38], [440.0, 0.38], [587.33, 0.38], [587.33, 0.2], [659.25, 0.2],
      [587.33, 0.2], [523.25, 0.2], [493.88, 0.38], [392.0, 0.38], [392.0, 0.38], [659.25, 0.38],
      [659.25, 0.2], [698.46, 0.2], [659.25, 0.2], [587.33, 0.2], [523.25, 0.38], [440.0, 0.38],
      [392.0, 0.2], [392.0, 0.2], [440.0, 0.38], [587.33, 0.38], [493.88, 0.38], [523.25, 0.72],
    ];

    function ensureContext() {
      if (!ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return null;
        ctx = new AudioCtx();
      }
      if (ctx.state === "suspended") {
        ctx.resume().catch(() => {});
      }
      return ctx;
    }

    function playBell(freq, duration = 0.9, volume = 0.085, delay = 0) {
      const ac = ensureContext();
      if (!ac) return;
      const now = ac.currentTime + delay;

      const osc1 = ac.createOscillator();
      const osc2 = ac.createOscillator();
      const gain = ac.createGain();

      osc1.type = "sine";
      osc2.type = "triangle";
      osc1.frequency.setValueAtTime(freq, now);
      osc2.frequency.setValueAtTime(freq * 2, now);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(volume, now + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

      const overtoneGain = ac.createGain();
      overtoneGain.gain.value = 0.22;

      osc1.connect(gain);
      osc2.connect(overtoneGain);
      overtoneGain.connect(gain);
      gain.connect(ac.destination);

      osc1.start(now);
      osc2.start(now);
      osc1.stop(now + duration + 0.04);
      osc2.stop(now + duration + 0.04);
    }

    function playGiftUnwrap() {
      [523.25, 659.25, 783.99, 1046.5].forEach((f, idx) => {
        playBell(f, 0.85, 0.085, idx * 0.055);
      });
    }

    function playStarWish() {
      [587.33, 739.99, 880.0, 1174.66, 1479.98].forEach((f, idx) => {
        playBell(f, 1.15, 0.075, idx * 0.07);
      });
    }

    function playChime() {
      const notes = [880, 987.77, 1046.5, 1174.66, 1318.5];
      playBell(notes[Math.floor(Math.random() * notes.length)], 0.65, 0.06, 0);
    }

    function scheduleNextNote() {
      if (!state.musicPlaying) return;
      const [freq, beat] = MELODY[noteStep % MELODY.length];
      playBell(freq, beat * 2.2, 0.062, 0);
      if (noteStep % 3 === 0) {
        playBell(freq * 0.5, beat * 2.4, 0.03, 0.02);
      }
      noteStep += 1;
      musicTimer = window.setTimeout(scheduleNextNote, beat * 1000 * 1.15);
    }

    function toggleMusic() {
      state.musicPlaying = !state.musicPlaying;
      btnMusic.setAttribute("aria-pressed", String(state.musicPlaying));
      if (state.musicPlaying) {
        ensureContext();
        scheduleNextNote();
      } else if (musicTimer) {
        clearTimeout(musicTimer);
        musicTimer = null;
      }
    }

    return { toggleMusic, playGiftUnwrap, playStarWish, playChime };
  })();

  /* ------------------------------------------------------------------------
     5. 预渲染光斑精灵缓存（确保千级粒子在手机上也能 60fps 丝滑）
     ------------------------------------------------------------------------ */
  const SpriteCache = (() => {
    const cache = new Map();

    function getGlow(hex) {
      let canvas = cache.get(hex);
      if (canvas) return canvas;

      const size = 48;
      canvas = document.createElement("canvas");
      canvas.width = size;
      canvas.height = size;
      const c = canvas.getContext("2d");
      const half = size / 2;

      const grad = c.createRadialGradient(half, half, 0, half, half, half);
      grad.addColorStop(0, "#ffffff");
      grad.addColorStop(0.24, hex);
      grad.addColorStop(0.58, hex + "66");
      grad.addColorStop(1, hex + "00");

      c.fillStyle = grad;
      c.fillRect(0, 0, size, size);
      cache.set(hex, canvas);
      return canvas;
    }

    return { getGlow };
  })();

  /* ------------------------------------------------------------------------
     6. 旋转 3D 动态粒子圣诞树核心引擎
     ------------------------------------------------------------------------ */
  const Tree3DEngine = (() => {
    let width = 0;
    let height = 0;
    let dpr = 1;
    let particles = [];
    let giftNodes = [];

    // 3D 相机与旋转动力学
    let rotY = 0;
    let angularVel = 0.0052; // 默认优雅公转速度
    const BASE_VEL = 0.0052;
    let tiltX = 0.14; // 轻微俯视立体感
    let targetTiltX = 0.14;
    let time = 0;

    // 树顶星光下传脉冲波（h 从 1.0 扫到 0.0）
    let waveHeight = -1;
    let waveActive = false;

    // 拖拽旋转状态
    let isDragging = false;
    let dragMoved = false;
    let lastDragX = 0;
    let activePointerId = null;

    // 树顶最新屏幕坐标
    let starScreenPos = { x: 0, y: 0, clientX: 0, clientY: 0 };

    // 树体分层松枝轮廓函数：给定高度比例 h ∈ [0, 1]（0=底，1=顶），返回立体半径
    function treeRadiusAt(h, angle) {
      const baseContour = Math.pow(1 - h, 0.88);
      // 6层松枝裙摆波动，让粒子轮廓极具圣诞树雕塑层次感
      const tierPhase = (h * 6.0) % 1;
      const tierFlare = 0.78 + 0.3 * Math.pow(1 - tierPhase, 0.65);
      // 松枝自然微瓣起伏
      const branchWave = 1 + 0.075 * Math.sin(angle * 7 + h * 11);
      return baseContour * tierFlare * branchWave;
    }

    function buildParticles() {
      const isCompact = window.innerWidth < 680;
      const theme = LIGHTING_MODES[state.lightingIndex];
      particles = [];

      // 1) 立体松枝树冠粒子（多层圆锥体积）
      const foliageCount = isCompact ? 760 : 1180;
      for (let i = 0; i < foliageCount; i += 1) {
        // 偏向中下部更饱满的分布
        const u = Math.random();
        const h = 1 - Math.sqrt(u);
        const angle = Math.random() * Math.PI * 2;
        const shellBias = 0.64 + 0.36 * Math.pow(Math.random(), 0.45);
        const r = treeRadiusAt(h, angle) * shellBias;

        particles.push({
          kind: "foliage",
          h,
          angle,
          r,
          yOffset: (Math.random() - 0.5) * 0.024,
          size: 1.5 + Math.random() * 2.4,
          colorIdx: i % theme.foliage.length,
          phase: Math.random() * Math.PI * 2,
          twinkleSpeed: 0.025 + Math.random() * 0.045,
          alphaBase: 0.48 + shellBias * 0.46,
        });
      }

      // 2) 双螺旋香槟金流光丝带粒子
      const ribbonCount = isCompact ? 340 : 520;
      const turns = 4.6;
      for (let i = 0; i < ribbonCount; i += 1) {
        const strand = i % 2; // 双螺旋相位差 π
        const t = i / ribbonCount;
        const h = 0.03 + t * 0.94;
        const baseAngle = t * Math.PI * 2 * turns + strand * Math.PI;
        const jitterAngle = (Math.random() - 0.5) * 0.14;
        const r = treeRadiusAt(h, baseAngle) * 1.035 + (Math.random() - 0.5) * 0.018;

        particles.push({
          kind: "ribbon",
          h,
          angle: baseAngle + jitterAngle,
          r,
          yOffset: (Math.random() - 0.5) * 0.012,
          size: 2.3 + Math.random() * 2.6,
          colorIdx: i % theme.ribbon.length,
          phase: t * 18 + strand * Math.PI,
          twinkleSpeed: 0.06,
          alphaBase: 0.85,
        });
      }

      // 3) 树身璀璨彩球大粒子（宝石光点）
      const ornamentCount = isCompact ? 42 : 64;
      for (let i = 0; i < ornamentCount; i += 1) {
        const h = 0.09 + ((i + 0.5) / ornamentCount) * 0.82;
        const angle = i * 2.39996; // 黄金角均匀分布
        const r = treeRadiusAt(h, angle) * 1.02;

        particles.push({
          kind: "ornament",
          h,
          angle,
          r,
          yOffset: 0,
          size: 4.4 + Math.random() * 2.4,
          colorIdx: i % theme.ornaments.length,
          phase: Math.random() * Math.PI * 2,
          twinkleSpeed: 0.04 + Math.random() * 0.03,
          alphaBase: 0.96,
        });
      }

      // 4) 树干微光金棕粒子
      const trunkCount = isCompact ? 55 : 85;
      for (let i = 0; i < trunkCount; i += 1) {
        const h = -0.09 + Math.random() * 0.12;
        const angle = Math.random() * Math.PI * 2;
        const r = 0.08 + Math.random() * 0.045;
        particles.push({
          kind: "trunk",
          h,
          angle,
          r,
          yOffset: 0,
          size: 1.6 + Math.random() * 1.6,
          colorIdx: 0,
          phase: Math.random() * Math.PI * 2,
          twinkleSpeed: 0.02,
          alphaBase: 0.55,
        });
      }

      // 5) 底部 3D 星环流光底座（多重同心旋转光环）
      const floorCount = isCompact ? 150 : 240;
      for (let i = 0; i < floorCount; i += 1) {
        const ringBand = i % 3;
        const r = 0.42 + ringBand * 0.34 + (Math.random() - 0.5) * 0.14;
        const angle = Math.random() * Math.PI * 2;
        particles.push({
          kind: "floor",
          h: -0.1,
          angle,
          r,
          yOffset: (Math.random() - 0.5) * 0.015,
          size: 1.4 + Math.random() * 2.2,
          colorIdx: i % theme.aura.length,
          phase: Math.random() * Math.PI * 2,
          twinkleSpeed: 0.03 + Math.random() * 0.03,
          alphaBase: 0.32 + (2 - ringBand) * 0.16,
          spinRatio: 0.55 + ringBand * 0.2,
        });
      }

      // 6) 环绕树体缓缓升腾的星尘精灵
      const auraCount = isCompact ? 75 : 120;
      for (let i = 0; i < auraCount; i += 1) {
        const h = Math.random() * 1.06 - 0.06;
        const angle = Math.random() * Math.PI * 2;
        const r = treeRadiusAt(Math.max(0, Math.min(1, h)), angle) + 0.16 + Math.random() * 0.32;
        particles.push({
          kind: "aura",
          h,
          angle,
          r,
          yOffset: 0,
          size: 1.3 + Math.random() * 2.1,
          colorIdx: i % theme.aura.length,
          phase: Math.random() * Math.PI * 2,
          twinkleSpeed: 0.04 + Math.random() * 0.04,
          alphaBase: 0.52,
          riseSpeed: 0.00055 + Math.random() * 0.0009,
          spinRatio: -0.35 - Math.random() * 0.3,
        });
      }
    }

    function getTreeDimensions() {
      const treeH = Math.min(height * 0.72, width * 1.15, 540);
      const maxR = Math.min(treeH * 0.44, width * 0.39);
      const centerX = width * 0.5;
      const centerY = height * 0.53;
      const cameraDist = Math.max(560, treeH * 1.72);
      return { treeH, maxR, centerX, centerY, cameraDist };
    }

    function project3D(x, y, z, dims) {
      // 轻度俯视 3D 透视（前侧略下沉、后侧略抬升，让底座光阵与树冠层次更立体）
      const cosT = Math.cos(tiltX);
      const sinT = Math.sin(tiltX);
      const y1 = y * cosT + z * sinT;
      const z1 = -y * sinT + z * cosT;

      const scale = dims.cameraDist / (dims.cameraDist + z1);
      return {
        sx: dims.centerX + x * scale,
        sy: dims.centerY - y1 * scale,
        z: z1,
        scale,
      };
    }

    function drawStarTopper(dims) {
      const theme = LIGHTING_MODES[state.lightingIndex];
      const topY = dims.treeH * 0.555;
      const p = project3D(0, topY, 0, dims);
      const rect = treeCanvas.getBoundingClientRect();

      starScreenPos = {
        x: p.sx,
        y: p.sy,
        clientX: rect.left + p.sx,
        clientY: rect.top + p.sy,
      };

      // 同步树顶热区按钮位置
      starHotspot.style.transform = `translate3d(${p.sx.toFixed(1)}px, ${p.sy.toFixed(1)}px, 0)`;

      const pulse = 1 + 0.1 * Math.sin(time * 0.06);
      const waveBoost = waveActive && waveHeight > 0.72 ? 1.45 : 1;
      const baseR = Math.max(16, dims.treeH * 0.044) * p.scale * pulse * waveBoost;

      treeCtx.save();
      treeCtx.translate(p.sx, p.sy);
      treeCtx.globalCompositeOperation = "lighter";

      // 外围体积柔光晕
      const glowSprite = SpriteCache.getGlow(theme.star);
      const haloSize = baseR * 6.2;
      treeCtx.globalAlpha = 0.78;
      treeCtx.drawImage(glowSprite, -haloSize / 2, -haloSize / 2, haloSize, haloSize);

      // 十字与斜向星芒
      treeCtx.save();
      treeCtx.rotate(time * 0.008);
      treeCtx.strokeStyle = theme.star;
      treeCtx.lineCap = "round";
      treeCtx.globalAlpha = 0.65;
      treeCtx.lineWidth = 1.6;
      const rayLong = baseR * 2.15;
      const rayShort = baseR * 1.25;
      treeCtx.beginPath();
      treeCtx.moveTo(-rayLong, 0);
      treeCtx.lineTo(rayLong, 0);
      treeCtx.moveTo(0, -rayLong);
      treeCtx.lineTo(0, rayLong);
      treeCtx.moveTo(-rayShort, -rayShort);
      treeCtx.lineTo(rayShort, rayShort);
      treeCtx.moveTo(rayShort, -rayShort);
      treeCtx.lineTo(-rayShort, rayShort);
      treeCtx.stroke();
      treeCtx.restore();

      // 3D 旋转八角钻石星体
      const spinStretch = 0.65 + 0.35 * Math.abs(Math.cos(rotY * 1.6));
      treeCtx.scale(spinStretch, 1);
      treeCtx.beginPath();
      const spikes = 5;
      const outerR = baseR * 1.15;
      const innerR = baseR * 0.44;
      for (let i = 0; i < spikes * 2; i += 1) {
        const rad = i % 2 === 0 ? outerR : innerR;
        const a = (Math.PI * i) / spikes - Math.PI / 2;
        const vx = Math.cos(a) * rad;
        const vy = Math.sin(a) * rad;
        if (i === 0) treeCtx.moveTo(vx, vy);
        else treeCtx.lineTo(vx, vy);
      }
      treeCtx.closePath();
      treeCtx.fillStyle = "#fffdf2";
      treeCtx.globalAlpha = 0.96;
      treeCtx.fill();

      treeCtx.restore();
    }

    function updateGiftPositions(dims) {
      const rect = treeCanvas.getBoundingClientRect();
      for (let i = 0; i < GIFTS_DATA.length; i += 1) {
        const gift = GIFTS_DATA[i];
        const btn = giftNodes[i];
        if (!btn) continue;

        const worldAngle = gift.angle + rotY;
        const r = treeRadiusAt(gift.h, gift.angle) * dims.maxR * gift.radiusMul;
        const floatY = Math.sin(time * 0.045 + i * 1.1) * 4.5;
        const y = (gift.h - 0.48) * dims.treeH + floatY;
        const x = Math.cos(worldAngle) * r;
        const z = Math.sin(worldAngle) * r;

        const p = project3D(x, y, z, dims);
        // depthFactor ∈ [0, 1]：0 为树后侧，1 为最前侧
        const depthFactor = Math.max(0, Math.min(1, (dims.maxR - p.z) / (2 * dims.maxR)));
        const visualScale = (0.72 + depthFactor * 0.38) * p.scale;
        const opacity = 0.48 + depthFactor * 0.52;

        btn.style.transform = `translate3d(${p.sx.toFixed(1)}px, ${p.sy.toFixed(1)}px, 0) scale(${visualScale.toFixed(3)})`;
        btn.style.opacity = opacity.toFixed(3);
        // 与 z-index:10 的粒子画布实现真 3D 前后遮挡：绕至树后方时穿过粒子光晕之后
        btn.style.zIndex = depthFactor < 0.48
          ? String(Math.round(2 + depthFactor * 14))
          : String(Math.round(12 + (depthFactor - 0.48) * 16));

        // 缓存最新屏幕坐标供拆礼粒子爆发与悬浮提示使用
        gift._sx = p.sx;
        gift._sy = p.sy;
        gift._clientX = rect.left + p.sx;
        gift._clientY = rect.top + p.sy;

        if (state.hoveredGiftId === gift.id) {
          giftTooltip.style.left = `${p.sx}px`;
          giftTooltip.style.top = `${p.sy}px`;
        }
      }
    }

    function draw() {
      time += 1;

      // 惯性旋转与平滑回归匀速
      const hoverSlow = state.hoveredGiftId ? 0.25 : 1;
      if (!isDragging) {
        rotY += angularVel * hoverSlow;
        angularVel += (BASE_VEL - angularVel) * 0.025;
      }

      // 俯仰角平滑响应鼠标微视差
      targetTiltX = 0.14 + state.pointerY * 0.08;
      tiltX += (targetTiltX - tiltX) * 0.06;

      // 树顶星光波向下推进
      if (waveActive) {
        waveHeight -= 0.017;
        if (waveHeight < -0.18) {
          waveActive = false;
          waveHeight = -1;
        }
      }

      treeCtx.clearRect(0, 0, width, height);
      const dims = getTreeDimensions();
      const theme = LIGHTING_MODES[state.lightingIndex];

      // 投影并收集所有粒子以便按深度绘制
      const projected = new Array(particles.length);

      for (let i = 0; i < particles.length; i += 1) {
        const pt = particles[i];

        if (pt.kind === "aura") {
          pt.h += pt.riseSpeed;
          if (pt.h > 1.04) pt.h = -0.06;
        }

        const spin = pt.spinRatio !== undefined ? rotY * pt.spinRatio : rotY;
        const a = pt.angle + spin;
        const worldR = pt.r * dims.maxR;
        const worldY = (pt.h + pt.yOffset - 0.48) * dims.treeH;
        const x = Math.cos(a) * worldR;
        const z = Math.sin(a) * worldR;

        const p = project3D(x, yWithWave(worldY, pt.h), z, dims);

        // 选取颜色
        let color = "#fff6cf";
        if (pt.kind === "foliage") color = theme.foliage[pt.colorIdx % theme.foliage.length];
        else if (pt.kind === "ribbon") color = theme.ribbon[pt.colorIdx % theme.ribbon.length];
        else if (pt.kind === "ornament") color = theme.ornaments[pt.colorIdx % theme.ornaments.length];
        else if (pt.kind === "trunk") color = "#c98b4e";
        else color = theme.aura[pt.colorIdx % theme.aura.length];

        // 呼吸闪烁与星光波增益
        let twinkle = 0.58 + 0.42 * Math.sin(time * pt.twinkleSpeed + pt.phase);
        if (pt.kind === "ribbon") {
          // 沿双螺旋流动的能量波
          const flow = 0.5 + 0.5 * Math.sin(pt.h * 22 - time * 0.11 + pt.phase * 0.25);
          twinkle = 0.55 + 0.45 * flow;
        }

        let waveBoost = 0;
        if (waveActive) {
          const dist = Math.abs(pt.h - waveHeight);
          if (dist < 0.14) {
            waveBoost = (1 - dist / 0.14);
          }
        }

        const depthFade = Math.max(0.28, Math.min(1, (dims.maxR * 1.15 - p.z) / (2.2 * dims.maxR)));
        const radius = pt.size * p.scale * (1 + waveBoost * 0.72);
        const alpha = Math.min(1, pt.alphaBase * twinkle * depthFade + waveBoost * 0.45);

        projected[i] = {
          sx: p.sx,
          sy: p.sy,
          z: p.z,
          radius,
          alpha,
          color: waveBoost > 0.55 ? "#fff8de" : color,
          isGlow: pt.kind !== "foliage" || pt.size > 3.0 || waveBoost > 0.35,
          isOrnament: pt.kind === "ornament",
        };
      }

      // 由远及近排序，增强 3D 纵深立体层次
      projected.sort((a, b) => b.z - a.z);

      treeCtx.save();
      treeCtx.globalCompositeOperation = "lighter";

      for (let i = 0; i < projected.length; i += 1) {
        const item = projected[i];
        if (item.alpha <= 0.02 || item.radius <= 0.3) continue;

        if (item.isGlow) {
          const sprite = SpriteCache.getGlow(item.color);
          const drawSize = item.radius * (item.isOrnament ? 4.8 : 4.2);
          treeCtx.globalAlpha = item.alpha;
          treeCtx.drawImage(sprite, item.sx - drawSize / 2, item.sy - drawSize / 2, drawSize, drawSize);
        } else {
          treeCtx.globalAlpha = item.alpha;
          treeCtx.fillStyle = item.color;
          treeCtx.beginPath();
          treeCtx.arc(item.sx, item.sy, item.radius, 0, Math.PI * 2);
          treeCtx.fill();
        }
      }

      treeCtx.restore();

      // 绘制树顶 3D 伯利恒星并更新礼盒 3D 投影坐标
      drawStarTopper(dims);
      updateGiftPositions(dims);
    }

    function yWithWave(worldY, h) {
      if (!waveActive) return worldY;
      const dist = Math.abs(h - waveHeight);
      if (dist < 0.14) {
        return worldY + (1 - dist / 0.14) * 5;
      }
      return worldY;
    }

    function triggerWave() {
      waveActive = true;
      waveHeight = 1.02;
      // 轻推旋转速度，增加灵动感
      angularVel = Math.max(angularVel, 0.026);
    }

    function resize() {
      const rect = viewportEl.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(280, rect.width);
      height = Math.max(300, rect.height);
      treeCanvas.width = Math.floor(width * dpr);
      treeCanvas.height = Math.floor(height * dpr);
      treeCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildParticles();
    }

    function bindDragSpin() {
      viewportEl.addEventListener("pointerdown", (e) => {
        if (e.target.closest("button")) return;
        isDragging = true;
        dragMoved = false;
        activePointerId = e.pointerId;
        lastDragX = e.clientX;
        viewportEl.classList.add("is-dragging");
        try {
          viewportEl.setPointerCapture(e.pointerId);
        } catch (_) {}
      });

      viewportEl.addEventListener("pointermove", (e) => {
        if (!isDragging || e.pointerId !== activePointerId) return;
        const dx = e.clientX - lastDragX;
        if (Math.abs(dx) > 2) dragMoved = true;
        lastDragX = e.clientX;
        const deltaRot = dx * 0.0085;
        rotY += deltaRot;
        angularVel = deltaRot * 0.72;
      });

      const endDrag = (e) => {
        if (!isDragging || e.pointerId !== activePointerId) return;
        isDragging = false;
        activePointerId = null;
        viewportEl.classList.remove("is-dragging");
        // 若只是轻点树体空白处而非拖拽，则绽放一朵烟花
        if (!dragMoved) {
          FXEngine.launchFirework(e.clientX, e.clientY);
          SoundEngine.playChime();
        }
      };

      viewportEl.addEventListener("pointerup", endDrag);
      viewportEl.addEventListener("pointercancel", endDrag);
    }

    function setGiftNodes(nodes) {
      giftNodes = nodes;
    }

    function getStarClientPos() {
      return { x: starScreenPos.clientX, y: starScreenPos.clientY };
    }

    return { resize, draw, buildParticles, triggerWave, bindDragSpin, setGiftNodes, getStarClientPos };
  })();

  /* ------------------------------------------------------------------------
     7. 渲染 8 份 3D 轨道礼盒 DOM/SVG 节点
     ------------------------------------------------------------------------ */
  function buildGiftSvgMarkup(gift) {
    return `
      <svg class="gift-3d-svg" viewBox="-26 -28 52 54" aria-hidden="true">
        <rect x="-19" y="-9" width="38" height="30" rx="5" fill="${gift.boxColor}" stroke="rgba(255,244,210,0.52)" stroke-width="1.3" />
        <rect x="6" y="-9" width="13" height="30" rx="4" fill="${gift.boxDark}" opacity="0.38" />
        <rect x="-4" y="-9" width="8" height="30" fill="${gift.ribbon}" />
        <rect x="-19" y="3" width="38" height="6" fill="${gift.ribbon}" opacity="0.92" />
        <g class="gift-3d-lid">
          <rect x="-22" y="-17" width="44" height="10" rx="3.5" fill="${gift.lidColor}" stroke="rgba(255,244,210,0.62)" stroke-width="1.2" />
          <rect x="-4" y="-17" width="8" height="10" fill="${gift.ribbon}" />
          <path d="M0 -17 C-11 -28, -20 -19, -6 -15 Z" fill="${gift.ribbon}" stroke="${gift.ribbonDark}" stroke-width="0.9" />
          <path d="M0 -17 C11 -28, 20 -19, 6 -15 Z" fill="${gift.ribbon}" stroke="${gift.ribbonDark}" stroke-width="0.9" />
          <circle cx="0" cy="-16.5" r="3.2" fill="#fff9e2" stroke="${gift.ribbonDark}" stroke-width="0.9" />
        </g>
      </svg>
    `;
  }

  function render3DGifts() {
    giftsLayer.innerHTML = "";
    totalCountEl.textContent = String(GIFTS_DATA.length);
    const nodes = [];

    GIFTS_DATA.forEach((gift, index) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "gift-3d-btn";
      btn.id = `gift-node-${gift.id}`;
      btn.setAttribute("aria-label", `点击拆开圣诞礼盒：${gift.title}`);

      btn.innerHTML = `
        <span class="gift-3d-inner">
          <span class="gift-3d-pulse" style="--ring-delay:${(index * 0.38).toFixed(2)}s"></span>
          ${buildGiftSvgMarkup(gift)}
          <span class="gift-3d-check" aria-hidden="true">✓</span>
        </span>
      `;

      btn.addEventListener("mouseenter", () => {
        state.hoveredGiftId = gift.id;
        showTooltip(gift);
      });
      btn.addEventListener("mouseleave", () => {
        if (state.hoveredGiftId === gift.id) state.hoveredGiftId = null;
        hideTooltip();
      });
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        openGift(index);
      });

      giftsLayer.appendChild(btn);
      nodes.push(btn);
    });

    Tree3DEngine.setGiftNodes(nodes);
  }

  function showTooltip(gift) {
    giftTooltip.style.left = `${gift._sx || 0}px`;
    giftTooltip.style.top = `${gift._sy || 0}px`;
    const opened = state.openedIds.has(gift.id);
    giftTooltip.textContent = opened ? `✦ ${gift.title}（已拆开，再次查看）` : `🎁 点击拆开 · 神秘圣诞祝福`;
    giftTooltip.classList.add("visible");
    giftTooltip.setAttribute("aria-hidden", "false");
  }

  function hideTooltip() {
    giftTooltip.classList.remove("visible");
    giftTooltip.setAttribute("aria-hidden", "true");
  }

  /* ------------------------------------------------------------------------
     8. 拆礼弹窗与收集进度管理
     ------------------------------------------------------------------------ */
  function openGift(index) {
    state.activeGiftIndex = ((index % GIFTS_DATA.length) + GIFTS_DATA.length) % GIFTS_DATA.length;
    const gift = GIFTS_DATA[state.activeGiftIndex];

    const isNewlyOpened = !state.openedIds.has(gift.id);
    state.openedIds.add(gift.id);

    const node = document.getElementById(`gift-node-${gift.id}`);
    if (node) node.classList.add("is-opened");

    const bx = gift._clientX || window.innerWidth / 2;
    const by = gift._clientY || window.innerHeight / 2;
    FXEngine.burstSparkles(bx, by, 46, gift.ribbon);
    FXEngine.burstSparkles(bx, by, 22, "#ffffff");
    SoundEngine.playGiftUnwrap();

    modalBadge.textContent = gift.badge;
    modalEmblem.textContent = gift.emblem;
    modalTitle.textContent = gift.title;
    modalSubtitle.textContent = gift.subtitle;
    modalMessage.textContent = gift.message;
    modalPoem.textContent = gift.poem;

    const remaining = GIFTS_DATA.length - state.openedIds.size;
    modalNext.textContent = remaining > 0 ? `拆下一份（剩 ${remaining} 份）→` : "浏览下一份 →";

    modalBackdrop.classList.add("is-open");
    modalBackdrop.setAttribute("aria-hidden", "false");
    state.hoveredGiftId = null;
    hideTooltip();

    updateProgressUI();

    if (isNewlyOpened && state.openedIds.size === GIFTS_DATA.length && !state.finaleShown) {
      state.finaleShown = true;
      window.setTimeout(triggerGrandFinale, 450);
    }
  }

  function closeModal() {
    modalBackdrop.classList.remove("is-open");
    modalBackdrop.setAttribute("aria-hidden", "true");
  }

  function openNextUnopenedGift() {
    const nextUnopenedIdx = GIFTS_DATA.findIndex((g) => !state.openedIds.has(g.id));
    if (nextUnopenedIdx !== -1) {
      openGift(nextUnopenedIdx);
    } else {
      openGift((state.activeGiftIndex + 1) % GIFTS_DATA.length);
    }
  }

  function updateProgressUI() {
    const count = state.openedIds.size;
    const total = GIFTS_DATA.length;
    openedCountEl.textContent = String(count);
    progressFillEl.style.width = `${(count / total) * 100}%`;

    if (count === total) {
      nextGiftLabelEl.textContent = "重温祝福";
      hintTextEl.textContent = "✦ 已集齐全部 8 份圣诞祝福！滑动旋转星树或点击星冠许愿 ✦";
    } else {
      nextGiftLabelEl.textContent = "拆下一份";
      hintTextEl.textContent = `已拆开 ${count}/${total} 份礼盒 · 左右滑动旋转 3D 粒子树`;
    }
  }

  function triggerStarWish() {
    const starPos = Tree3DEngine.getStarClientPos();
    FXEngine.burstSparkles(starPos.x, starPos.y, 56, "#fff0ba");
    Tree3DEngine.triggerWave();
    SoundEngine.playStarWish();

    window.setTimeout(() => {
      FXEngine.launchFirework(window.innerWidth * 0.24, window.innerHeight * 0.24);
      FXEngine.launchFirework(window.innerWidth * 0.76, window.innerHeight * 0.22);
    }, 180);
  }

  function triggerGrandFinale() {
    finaleBanner.classList.add("is-visible");
    finaleBanner.setAttribute("aria-hidden", "false");
    triggerStarWish();
    for (let i = 0; i < 5; i += 1) {
      window.setTimeout(() => {
        const fx = window.innerWidth * (0.18 + Math.random() * 0.64);
        const fy = window.innerHeight * (0.16 + Math.random() * 0.34);
        FXEngine.launchFirework(fx, fy);
      }, i * 320);
    }
  }

  function resetAllGifts() {
    state.openedIds.clear();
    state.finaleShown = false;
    GIFTS_DATA.forEach((g) => {
      const node = document.getElementById(`gift-node-${g.id}`);
      if (node) node.classList.remove("is-opened");
    });
    finaleBanner.classList.remove("is-visible");
    finaleBanner.setAttribute("aria-hidden", "true");
    updateProgressUI();
  }

  /* ------------------------------------------------------------------------
     9. 背景星空、极光丝带与 3 层景深飘雪引擎
     ------------------------------------------------------------------------ */
  const SkyEngine = (() => {
    let width = 0;
    let height = 0;
    let dpr = 1;
    let stars = [];
    let flakes = [];
    let shootingStars = [];
    let t = 0;

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      skyCanvas.width = Math.floor(width * dpr);
      skyCanvas.height = Math.floor(height * dpr);
      skyCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
      initStars();
      syncSnowCount();
    }

    function initStars() {
      const count = Math.min(155, Math.floor((width * height) / 9400));
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height * 0.75,
        r: 0.6 + Math.random() * 1.6,
        phase: Math.random() * Math.PI * 2,
        speed: 0.012 + Math.random() * 0.025,
        tint: Math.random() > 0.78 ? "#ffe7b0" : "#e8f2ff",
      }));
    }

    function createFlake(randomY = false) {
      const depth = Math.random();
      return {
        x: Math.random() * width,
        y: randomY ? Math.random() * height : -12 - Math.random() * 40,
        r: 0.9 + depth * 3.0,
        vy: 0.35 + depth * 1.15,
        vx: (Math.random() - 0.5) * 0.45,
        swayAmp: 0.3 + depth * 0.8,
        swayFreq: 0.008 + Math.random() * 0.014,
        phase: Math.random() * Math.PI * 2,
        alpha: 0.24 + depth * 0.66,
        depth,
      };
    }

    function syncSnowCount() {
      const target = SNOW_MODES[state.snowIndex].count;
      const scaledTarget = width < 600 ? Math.round(target * 0.7) : target;
      while (flakes.length < scaledTarget) flakes.push(createFlake(true));
      if (flakes.length > scaledTarget) flakes.length = scaledTarget;
    }

    function maybeSpawnShootingStar() {
      if (shootingStars.length < 1 && Math.random() < 0.0038) {
        shootingStars.push({
          x: width * (0.15 + Math.random() * 0.65),
          y: height * (0.04 + Math.random() * 0.22),
          vx: 7.5 + Math.random() * 4.5,
          vy: 2.6 + Math.random() * 2.2,
          life: 1,
          len: 85 + Math.random() * 65,
        });
      }
    }

    function drawAurora() {
      const mode = LIGHTING_MODES[state.lightingIndex].id;
      const c1 = mode === "festive" ? "rgba(210, 82, 118, 0.08)" : "rgba(42, 198, 168, 0.095)";
      const c2 = mode === "starlight" ? "rgba(130, 174, 255, 0.09)" : "rgba(235, 194, 96, 0.06)";

      for (let band = 0; band < 2; band += 1) {
        skyCtx.save();
        skyCtx.beginPath();
        const baseY = height * (0.17 + band * 0.08);
        skyCtx.moveTo(0, baseY);
        for (let x = 0; x <= width; x += 48) {
          const wave =
            Math.sin(x * 0.0045 + t * (0.007 + band * 0.003) + band * 2) * 34 +
            Math.cos(x * 0.009 - t * 0.005) * 16;
          skyCtx.lineTo(x, baseY + wave);
        }
        skyCtx.lineTo(width, 0);
        skyCtx.lineTo(0, 0);
        skyCtx.closePath();

        const grad = skyCtx.createLinearGradient(0, 0, 0, baseY + 70);
        grad.addColorStop(0, "rgba(3, 7, 18, 0)");
        grad.addColorStop(0.65, band === 0 ? c1 : c2);
        grad.addColorStop(1, "rgba(3, 7, 18, 0)");
        skyCtx.fillStyle = grad;
        skyCtx.fill();
        skyCtx.restore();
      }
    }

    function draw() {
      t += 1;
      skyCtx.clearRect(0, 0, width, height);

      drawAurora();

      for (let i = 0; i < stars.length; i += 1) {
        const s = stars[i];
        const a = 0.28 + 0.72 * (0.5 + 0.5 * Math.sin(s.phase + t * s.speed));
        skyCtx.globalAlpha = a;
        skyCtx.fillStyle = s.tint;
        skyCtx.beginPath();
        skyCtx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        skyCtx.fill();
      }

      maybeSpawnShootingStar();
      for (let i = shootingStars.length - 1; i >= 0; i -= 1) {
        const st = shootingStars[i];
        st.x += st.vx;
        st.y += st.vy;
        st.life -= 0.022;
        if (st.life <= 0) {
          shootingStars.splice(i, 1);
          continue;
        }
        const grad = skyCtx.createLinearGradient(st.x, st.y, st.x - st.len, st.y - st.len * 0.36);
        grad.addColorStop(0, `rgba(255, 248, 222, ${st.life})`);
        grad.addColorStop(1, "rgba(255, 248, 222, 0)");
        skyCtx.globalAlpha = 1;
        skyCtx.strokeStyle = grad;
        skyCtx.lineWidth = 1.8;
        skyCtx.beginPath();
        skyCtx.moveTo(st.x, st.y);
        skyCtx.lineTo(st.x - st.len, st.y - st.len * 0.36);
        skyCtx.stroke();
      }

      const snowSpeed = SNOW_MODES[state.snowIndex].speed;
      const windShift = state.pointerX * 0.65;

      for (let i = 0; i < flakes.length; i += 1) {
        const f = flakes[i];
        f.y += f.vy * snowSpeed;
        f.x += f.vx + Math.sin(t * f.swayFreq + f.phase) * f.swayAmp + windShift * (0.25 + f.depth * 0.6);

        if (f.y > height + 14) {
          f.y = -10;
          f.x = Math.random() * width;
        }
        if (f.x > width + 14) f.x = -12;
        if (f.x < -14) f.x = width + 12;

        skyCtx.globalAlpha = f.alpha;
        if (f.depth > 0.72) {
          const g = skyCtx.createRadialGradient(f.x, f.y, 0, f.x, f.y, f.r * 1.9);
          g.addColorStop(0, "rgba(255,255,255,0.95)");
          g.addColorStop(1, "rgba(210,232,255,0)");
          skyCtx.fillStyle = g;
          skyCtx.beginPath();
          skyCtx.arc(f.x, f.y, f.r * 1.9, 0, Math.PI * 2);
          skyCtx.fill();
        } else {
          skyCtx.fillStyle = "#eef6ff";
          skyCtx.beginPath();
          skyCtx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
          skyCtx.fill();
        }
      }

      skyCtx.globalAlpha = 1;
    }

    return { resize, draw, syncSnowCount };
  })();

  /* ------------------------------------------------------------------------
     10. 前景烟花与金色星尘爆发引擎
     ------------------------------------------------------------------------ */
  const FXEngine = (() => {
    let width = 0;
    let height = 0;
    let dpr = 1;
    const particles = [];

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      fxCanvas.width = Math.floor(width * dpr);
      fxCanvas.height = Math.floor(height * dpr);
      fxCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function burstSparkles(x, y, count = 28, primaryColor = "#f7dc92") {
      const palette = [primaryColor, "#fff7db", "#f5c55d", "#ffffff"];
      for (let i = 0; i < count; i += 1) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
        const speed = 1.4 + Math.random() * 4.6;
        particles.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 0.8,
          gravity: 0.065,
          drag: 0.965,
          size: 1.4 + Math.random() * 2.8,
          alpha: 1,
          decay: 0.015 + Math.random() * 0.016,
          color: palette[i % palette.length],
          twinkle: Math.random() > 0.45,
        });
      }
    }

    function launchFirework(x, y) {
      const themes = [
        ["#fff6d1", "#f6cf6d", "#e39a32"],
        ["#ffd1dc", "#ff6b8b", "#fff2c2"],
        ["#c2fff0", "#6de8d2", "#8ec5ff"],
      ];
      const colors = themes[Math.floor(Math.random() * themes.length)];
      const count = width < 600 ? 44 : 68;
      for (let i = 0; i < count; i += 1) {
        const angle = (Math.PI * 2 * i) / count + Math.random() * 0.14;
        const speed = 1.6 + Math.random() * 5.6;
        particles.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          gravity: 0.055,
          drag: 0.968,
          size: 1.5 + Math.random() * 2.7,
          alpha: 1,
          decay: 0.012 + Math.random() * 0.014,
          color: colors[i % colors.length],
          twinkle: true,
        });
      }
    }

    function draw() {
      fxCtx.clearRect(0, 0, width, height);
      for (let i = particles.length - 1; i >= 0; i -= 1) {
        const p = particles[i];
        p.vx *= p.drag;
        p.vy = p.vy * p.drag + p.gravity;
        p.x += p.vx;
        p.y += p.vy;
        p.alpha -= p.decay;

        if (p.alpha <= 0) {
          particles.splice(i, 1);
          continue;
        }

        const flicker = p.twinkle ? 0.65 + 0.35 * Math.sin(p.alpha * 34) : 1;
        fxCtx.globalAlpha = Math.max(0, p.alpha * flicker);
        fxCtx.fillStyle = p.color;
        fxCtx.beginPath();
        fxCtx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        fxCtx.fill();
      }
      fxCtx.globalAlpha = 1;
    }

    return { resize, draw, burstSparkles, launchFirework };
  })();

  /* ------------------------------------------------------------------------
     11. 事件绑定与主动画循环
     ------------------------------------------------------------------------ */
  function bindEvents() {
    window.addEventListener("resize", () => {
      SkyEngine.resize();
      Tree3DEngine.resize();
      FXEngine.resize();
    });

    window.addEventListener(
      "pointermove",
      (e) => {
        if (e.pointerType !== "mouse") return;
        state.pointerX = (e.clientX / window.innerWidth) * 2 - 1;
        state.pointerY = (e.clientY / window.innerHeight) * 2 - 1;
      },
      { passive: true }
    );

    // 点击舞台外围空白夜空也可绽放烟花
    document.querySelector(".scene-shell").addEventListener("click", (e) => {
      if (
        e.target.closest("button") ||
        e.target.closest("#tree-3d-viewport")
      ) {
        return;
      }
      FXEngine.launchFirework(e.clientX, e.clientY);
      SoundEngine.playChime();
    });

    starHotspot.addEventListener("click", (e) => {
      e.stopPropagation();
      triggerStarWish();
    });

    progressPill.addEventListener("click", () => openNextUnopenedGift());

    btnMusic.addEventListener("click", () => SoundEngine.toggleMusic());

    btnLighting.addEventListener("click", () => {
      state.lightingIndex = (state.lightingIndex + 1) % LIGHTING_MODES.length;
      const mode = LIGHTING_MODES[state.lightingIndex];
      document.body.dataset.lighting = mode.id;
      lightingLabelEl.textContent = mode.label;
      Tree3DEngine.triggerWave();
      FXEngine.burstSparkles(window.innerWidth / 2, window.innerHeight * 0.45, 30, mode.ribbon[0]);
      SoundEngine.playChime();
    });

    btnSnow.addEventListener("click", () => {
      state.snowIndex = (state.snowIndex + 1) % SNOW_MODES.length;
      const snow = SNOW_MODES[state.snowIndex];
      snowLabelEl.textContent = snow.label;
      SkyEngine.syncSnowCount();
    });

    btnFirework.addEventListener("click", () => {
      SoundEngine.playStarWish();
      Tree3DEngine.triggerWave();
      for (let i = 0; i < 3; i += 1) {
        window.setTimeout(() => {
          const x = window.innerWidth * (0.2 + Math.random() * 0.6);
          const y = window.innerHeight * (0.16 + Math.random() * 0.34);
          FXEngine.launchFirework(x, y);
        }, i * 240);
      }
    });

    btnNextGift.addEventListener("click", () => openNextUnopenedGift());

    modalClose.addEventListener("click", closeModal);
    modalAccept.addEventListener("click", () => {
      FXEngine.burstSparkles(window.innerWidth / 2, window.innerHeight / 2, 34, "#f7dc92");
      closeModal();
    });
    modalNext.addEventListener("click", () => openNextUnopenedGift());

    modalBackdrop.addEventListener("click", (e) => {
      if (e.target === modalBackdrop) closeModal();
    });

    btnResetGifts.addEventListener("click", () => resetAllGifts());

    window.addEventListener("keydown", (e) => {
      if (!modalBackdrop.classList.contains("is-open")) return;
      if (e.key === "Escape") closeModal();
      if (e.key === "ArrowRight") openGift(state.activeGiftIndex + 1);
      if (e.key === "ArrowLeft") openGift(state.activeGiftIndex - 1);
    });
  }

  function animate() {
    SkyEngine.draw();
    Tree3DEngine.draw();
    FXEngine.draw();
    window.requestAnimationFrame(animate);
  }

  function init() {
    SkyEngine.resize();
    FXEngine.resize();
    render3DGifts();
    Tree3DEngine.resize();
    Tree3DEngine.bindDragSpin();
    updateProgressUI();
    bindEvents();
    animate();

    // 初次进入：释放一次自顶而下的 3D 星光欢迎波
    window.setTimeout(() => {
      Tree3DEngine.triggerWave();
    }, 360);
  }

  init();
})();
