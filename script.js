/* ==========================================================================
   Merry Christmas 2026 · 星夜礼赞圣诞树 交互与动画引擎
   包含：多层次极光星空雪景、烟花与拆礼星尘粒子、树上8份互动礼盒、
        可切换灯效、Web Audio 八音盒旋律、桌面与移动端手势适配
   ========================================================================== */

(() => {
  "use strict";

  const SVG_NS = "http://www.w3.org/2000/svg";

  /* ------------------------------------------------------------------------
     1. 8 份树上奢华礼盒与精选圣诞祝福语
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
      x: 320,
      y: 224,
      scale: 0.92,
      rotate: -3,
      boxColor: "#b81d38",
      boxDark: "#7a0e22",
      lidColor: "#d92b49",
      ribbon: "#f7db8e",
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
      x: 256,
      y: 312,
      scale: 0.96,
      rotate: 5,
      boxColor: "#145943",
      boxDark: "#0b3628",
      lidColor: "#1e7559",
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
      x: 386,
      y: 326,
      scale: 0.98,
      rotate: -6,
      boxColor: "#c8922b",
      boxDark: "#875c12",
      lidColor: "#e6b44c",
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
      x: 214,
      y: 422,
      scale: 1.02,
      rotate: -5,
      boxColor: "#1d4b82",
      boxDark: "#0e294b",
      lidColor: "#2a65a8",
      ribbon: "#f5d78e",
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
      x: 326,
      y: 438,
      scale: 1.04,
      rotate: 3,
      boxColor: "#6d2858",
      boxDark: "#421434",
      lidColor: "#8f3774",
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
      x: 434,
      y: 444,
      scale: 1.02,
      rotate: 6,
      boxColor: "#b8566d",
      boxDark: "#7d3144",
      lidColor: "#d67289",
      ribbon: "#fff1c7",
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
      x: 202,
      y: 562,
      scale: 1.08,
      rotate: 4,
      boxColor: "#1a6764",
      boxDark: "#0d3d3b",
      lidColor: "#248682",
      ribbon: "#f7db8e",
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
      x: 428,
      y: 576,
      scale: 1.1,
      rotate: -4,
      boxColor: "#9c1931",
      boxDark: "#630b1c",
      lidColor: "#be2441",
      ribbon: "#fff1c7",
      ribbonDark: "#d29d38",
    },
  ];

  /* ------------------------------------------------------------------------
     2. 灯效与雪景模式配置
     ------------------------------------------------------------------------ */
  const LIGHTING_MODES = [
    {
      id: "warm-gold",
      label: "暖金流光",
      colors: ["#fff6cf", "#ffd97d", "#f5b841", "#ffebb3"],
    },
    {
      id: "festive",
      label: "璀璨派对",
      colors: ["#ff6b81", "#ffd97d", "#55efc4", "#74b9ff", "#fff3c4"],
    },
    {
      id: "aurora",
      label: "极光幻彩",
      colors: ["#72f7dc", "#84d2ff", "#b8a1ff", "#e2fff9"],
    },
    {
      id: "starlight",
      label: "星河呼吸",
      colors: ["#ffffff", "#d8ecff", "#ffeec2", "#a8cfff"],
    },
  ];

  const SNOW_MODES = [
    { id: "gentle", label: "微雪轻扬", count: 70, speed: 0.72 },
    { id: "normal", label: "瑞雪纷飞", count: 135, speed: 1.0 },
    { id: "blizzard", label: "漫天飞雪", count: 220, speed: 1.45 },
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
  };

  /* ------------------------------------------------------------------------
     3. DOM 引用
     ------------------------------------------------------------------------ */
  const skyCanvas = document.getElementById("sky-canvas");
  const fxCanvas = document.getElementById("fx-canvas");
  const skyCtx = skyCanvas.getContext("2d");
  const fxCtx = fxCanvas.getContext("2d");

  const treeWrapper = document.getElementById("tree-wrapper");
  const lightsLayer = document.getElementById("fairy-lights-layer");
  const ornamentsLayer = document.getElementById("ornaments-layer");
  const giftsLayer = document.getElementById("gifts-layer");
  const starTopper = document.getElementById("tree-star-topper");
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
     4. Web Audio API 八音盒与互动音效引擎（零外部依赖）
     ------------------------------------------------------------------------ */
  const SoundEngine = (() => {
    let ctx = null;
    let musicTimer = null;
    let noteStep = 0;

    // 舒缓优雅的圣诞八音盒旋律（We Wish You a Merry Christmas 变奏）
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

    function playBell(freq, duration = 0.9, volume = 0.09, delay = 0) {
      const ac = ensureContext();
      if (!ac) return;
      const now = ac.currentTime + delay;

      // 主音 + 泛音营造清澈八音盒钢片琴音色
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
      // 清脆梦幻的琶音和弦
      [523.25, 659.25, 783.99, 1046.5].forEach((f, idx) => {
        playBell(f, 0.85, 0.085, idx * 0.055);
      });
    }

    function playStarWish() {
      [587.33, 739.99, 880.0, 1174.66, 1479.98].forEach((f, idx) => {
        playBell(f, 1.15, 0.075, idx * 0.07);
      });
    }

    function playOrnamentChime() {
      const notes = [880, 987.77, 1046.5, 1174.66, 1318.5];
      const f = notes[Math.floor(Math.random() * notes.length)];
      playBell(f, 0.65, 0.065, 0);
    }

    function scheduleNextNote() {
      if (!state.musicPlaying) return;
      const [freq, beat] = MELODY[noteStep % MELODY.length];
      playBell(freq, beat * 2.2, 0.065, 0);
      if (noteStep % 3 === 0) {
        playBell(freq * 0.5, beat * 2.4, 0.032, 0.02);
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

    return { toggleMusic, playGiftUnwrap, playStarWish, playOrnamentChime };
  })();

  /* ------------------------------------------------------------------------
     5. 辅助函数：SVG 创建与坐标转换
     ------------------------------------------------------------------------ */
  function createSvgEl(tag, attrs = {}) {
    const el = document.createElementNS(SVG_NS, tag);
    Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, String(v)));
    return el;
  }

  function svgPointToClient(x, y) {
    const svg = document.getElementById("christmas-tree-svg");
    const pt = svg.createSVGPoint();
    pt.x = x;
    pt.y = y;
    const ctm = svg.getScreenCTM();
    if (!ctm) return { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const screenPt = pt.matrixTransform(ctm);
    return { x: screenPt.x, y: screenPt.y };
  }

  /* ------------------------------------------------------------------------
     6. 渲染圣诞树灯串、玻璃球与 8 份互动礼盒
     ------------------------------------------------------------------------ */
  const LIGHT_COORDS = [
    // 层1
    [292, 166], [320, 152], [348, 170], [278, 206], [360, 204],
    // 层2
    [264, 248], [296, 266], [336, 262], [376, 246], [234, 294], [302, 304], [358, 298], [404, 290],
    // 层3
    [206, 356], [244, 376], [286, 372], [332, 368], [380, 376], [424, 354], [448, 384], [192, 396],
    // 层4
    [170, 444], [218, 466], [268, 464], [312, 474], [364, 468], [412, 466], [462, 444], [482, 480], [156, 486],
    // 层5
    [136, 534], [176, 558], [238, 556], [286, 566], [334, 568], [384, 556], [446, 548], [496, 536], [516, 574],
    // 层6
    [110, 626], [158, 646], [214, 644], [268, 654], [322, 658], [376, 652], [430, 644], [486, 642], [534, 624],
  ];

  const ORNAMENT_SPECS = [
    { x: 300, y: 186, r: 9, fill: "url(#orn-ruby)" },
    { x: 344, y: 194, r: 8, fill: "url(#orn-gold)" },
    { x: 244, y: 274, r: 10, fill: "url(#orn-pearl)" },
    { x: 356, y: 274, r: 11, fill: "url(#orn-ruby)" },
    { x: 400, y: 280, r: 9, fill: "url(#orn-sapphire)" },
    { x: 204, y: 368, r: 11, fill: "url(#orn-gold)" },
    { x: 292, y: 382, r: 12, fill: "url(#orn-ruby)" },
    { x: 432, y: 374, r: 11, fill: "url(#orn-pearl)" },
    { x: 168, y: 468, r: 12, fill: "url(#orn-sapphire)" },
    { x: 266, y: 486, r: 12, fill: "url(#orn-gold)" },
    { x: 384, y: 484, r: 12, fill: "url(#orn-ruby)" },
    { x: 472, y: 472, r: 11, fill: "url(#orn-gold)" },
    { x: 142, y: 572, r: 13, fill: "url(#orn-ruby)" },
    { x: 284, y: 586, r: 13, fill: "url(#orn-pearl)" },
    { x: 360, y: 590, r: 12, fill: "url(#orn-sapphire)" },
    { x: 494, y: 564, r: 13, fill: "url(#orn-gold)" },
    { x: 142, y: 652, r: 12, fill: "url(#orn-gold)" },
    { x: 246, y: 656, r: 13, fill: "url(#orn-ruby)" },
    { x: 396, y: 656, r: 13, fill: "url(#orn-pearl)" },
    { x: 500, y: 646, r: 12, fill: "url(#orn-ruby)" },
  ];

  function renderFairyLights() {
    lightsLayer.innerHTML = "";
    const palette = LIGHTING_MODES[state.lightingIndex].colors;

    LIGHT_COORDS.forEach(([x, y], idx) => {
      const color = palette[idx % palette.length];
      const dur = (2.1 + (idx % 7) * 0.34).toFixed(2);
      const delay = ((idx * 0.23) % 3.1).toFixed(2);

      const g = createSvgEl("g", {
        class: "fairy-bulb",
        "data-y": y,
        style: `--dur:${dur}s; --delay:${delay}s;`,
      });

      // 外围柔光晕
      g.appendChild(
        createSvgEl("circle", {
          cx: x,
          cy: y,
          r: 10.5,
          fill: color,
          opacity: 0.24,
        })
      );
      // 灯泡核心
      g.appendChild(
        createSvgEl("circle", {
          cx: x,
          cy: y,
          r: 4.1,
          fill: color,
        })
      );
      // 中心亮芯
      g.appendChild(
        createSvgEl("circle", {
          cx: x,
          cy: y,
          r: 1.7,
          fill: "#ffffff",
          opacity: 0.92,
        })
      );

      lightsLayer.appendChild(g);
    });
  }

  function renderOrnaments() {
    ornamentsLayer.innerHTML = "";
    ORNAMENT_SPECS.forEach((o) => {
      const posGroup = createSvgEl("g", {
        transform: `translate(${o.x} ${o.y})`,
      });
      const g = createSvgEl("g", {
        class: "ornament-ball",
      });

      // 金属挂扣
      g.appendChild(
        createSvgEl("rect", {
          x: -3,
          y: -o.r - 4,
          width: 6,
          height: 5,
          rx: 1.2,
          fill: "url(#gold-metallic)",
        })
      );
      // 球体
      g.appendChild(
        createSvgEl("circle", {
          cx: 0,
          cy: 0,
          r: o.r,
          fill: o.fill,
          stroke: "rgba(255,245,214,0.28)",
          "stroke-width": 0.9,
        })
      );
      // 高光反射点
      g.appendChild(
        createSvgEl("ellipse", {
          cx: -o.r * 0.32,
          cy: -o.r * 0.34,
          rx: o.r * 0.28,
          ry: o.r * 0.16,
          transform: "rotate(-28)",
          fill: "#ffffff",
          opacity: 0.62,
        })
      );

      g.addEventListener("click", (e) => {
        e.stopPropagation();
        g.classList.remove("sway-hit");
        void g.offsetWidth;
        g.classList.add("sway-hit");
        SoundEngine.playOrnamentChime();
        const pos = svgPointToClient(o.x, o.y);
        FXEngine.burstSparkles(pos.x, pos.y, 16, "#ffe8a3");
      });

      posGroup.appendChild(g);
      ornamentsLayer.appendChild(posGroup);
    });
  }

  function renderGifts() {
    giftsLayer.innerHTML = "";
    totalCountEl.textContent = String(GIFTS_DATA.length);

    GIFTS_DATA.forEach((gift, index) => {
      const node = createSvgEl("g", {
        class: "gift-node",
        id: `gift-node-${gift.id}`,
        transform: `translate(${gift.x} ${gift.y})`,
        role: "button",
        tabindex: "0",
        "aria-label": `点击拆开圣诞礼盒：${gift.title}`,
      });

      // 隐形触控放大区（手机端轻松点击）
      node.appendChild(
        createSvgEl("circle", {
          cx: 0,
          cy: 0,
          r: 34,
          fill: "transparent",
        })
      );

      // 柔和金光脉冲环，提示可点击
      node.appendChild(
        createSvgEl("circle", {
          class: "gift-pulse-ring",
          cx: 0,
          cy: 0,
          r: 23,
          fill: "none",
          stroke: "#fae29e",
          "stroke-width": 1.6,
          style: `--ring-delay: ${(index * 0.42).toFixed(2)}s;`,
        })
      );

      // 礼盒主体（带微幅漂浮动画）
      const bodyGroup = createSvgEl("g", {
        class: "gift-body-group",
        filter: "url(#gift-shadow)",
        style: `--float-dur: ${(3.3 + (index % 4) * 0.45).toFixed(2)}s; --float-delay: ${(index * 0.35).toFixed(2)}s;`,
      });

      const inner = createSvgEl("g", {
        transform: `scale(${gift.scale}) rotate(${gift.rotate})`,
      });

      // 金色吊绳
      inner.appendChild(
        createSvgEl("line", {
          x1: 0,
          y1: -26,
          x2: 0,
          y2: -17,
          stroke: "#fae29e",
          "stroke-width": 1.6,
          "stroke-linecap": "round",
        })
      );

      // 盒身底面与立体暗侧
      inner.appendChild(
        createSvgEl("rect", {
          x: -20,
          y: -11,
          width: 40,
          height: 31,
          rx: 5,
          fill: gift.boxColor,
          stroke: "rgba(255,244,210,0.45)",
          "stroke-width": 1.2,
        })
      );
      inner.appendChild(
        createSvgEl("rect", {
          x: 6,
          y: -11,
          width: 14,
          height: 31,
          rx: 4,
          fill: gift.boxDark,
          opacity: 0.36,
        })
      );

      // 十字丝带（盒身部分）
      inner.appendChild(
        createSvgEl("rect", {
          x: -4,
          y: -11,
          width: 8,
          height: 31,
          fill: gift.ribbon,
        })
      );
      inner.appendChild(
        createSvgEl("rect", {
          x: -20,
          y: 2,
          width: 40,
          height: 6,
          fill: gift.ribbon,
          opacity: 0.92,
        })
      );

      // 盒盖与蝴蝶结（拆开时可俏皮掀起）
      const lidGroup = createSvgEl("g", { class: "gift-lid" });
      lidGroup.appendChild(
        createSvgEl("rect", {
          x: -23,
          y: -18,
          width: 46,
          height: 10,
          rx: 3.5,
          fill: gift.lidColor,
          stroke: "rgba(255,244,210,0.58)",
          "stroke-width": 1.1,
        })
      );
      lidGroup.appendChild(
        createSvgEl("rect", {
          x: -4,
          y: -18,
          width: 8,
          height: 10,
          fill: gift.ribbon,
        })
      );
      // 奢华蝴蝶结
      lidGroup.appendChild(
        createSvgEl("path", {
          d: "M0 -18 C-11 -29, -20 -20, -6 -16 Z",
          fill: gift.ribbon,
          stroke: gift.ribbonDark,
          "stroke-width": 0.9,
        })
      );
      lidGroup.appendChild(
        createSvgEl("path", {
          d: "M0 -18 C11 -29, 20 -20, 6 -16 Z",
          fill: gift.ribbon,
          stroke: gift.ribbonDark,
          "stroke-width": 0.9,
        })
      );
      lidGroup.appendChild(
        createSvgEl("circle", {
          cx: 0,
          cy: -17.5,
          r: 3.3,
          fill: "#fff9e2",
          stroke: gift.ribbonDark,
          "stroke-width": 0.9,
        })
      );

      inner.appendChild(lidGroup);

      // 已拆开的小金星角标（外层定位，内层做缩放动画避免transform覆盖）
      const badgeWrap = createSvgEl("g", {
        transform: "translate(17 -16)",
      });
      const badge = createSvgEl("g", {
        class: "gift-check-badge",
      });
      badge.appendChild(
        createSvgEl("circle", {
          cx: 0,
          cy: 0,
          r: 8,
          fill: "#11243f",
          stroke: "#fae29e",
          "stroke-width": 1.4,
        })
      );
      const badgeTxt = createSvgEl("text", {
        x: 0,
        y: 3.3,
        "text-anchor": "middle",
        "font-size": 9.5,
        fill: "#fff5cf",
      });
      badgeTxt.textContent = "✓";
      badge.appendChild(badgeTxt);
      badgeWrap.appendChild(badge);
      inner.appendChild(badgeWrap);

      bodyGroup.appendChild(inner);
      node.appendChild(bodyGroup);

      // 桌面悬浮提示
      node.addEventListener("mouseenter", () => showTooltip(gift));
      node.addEventListener("mouseleave", hideTooltip);

      // 点击或键盘拆礼
      const handleOpen = (e) => {
        e.stopPropagation();
        openGift(index);
      };
      node.addEventListener("click", handleOpen);
      node.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          handleOpen(e);
        }
      });

      giftsLayer.appendChild(node);
    });
  }

  function showTooltip(gift) {
    const pos = svgPointToClient(gift.x, gift.y);
    const wrapRect = treeWrapper.getBoundingClientRect();
    giftTooltip.style.left = `${pos.x - wrapRect.left}px`;
    giftTooltip.style.top = `${pos.y - wrapRect.top}px`;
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
     7. 拆礼弹窗与收集进度管理
     ------------------------------------------------------------------------ */
  function openGift(index) {
    state.activeGiftIndex = ((index % GIFTS_DATA.length) + GIFTS_DATA.length) % GIFTS_DATA.length;
    const gift = GIFTS_DATA[state.activeGiftIndex];

    const isNewlyOpened = !state.openedIds.has(gift.id);
    state.openedIds.add(gift.id);

    const node = document.getElementById(`gift-node-${gift.id}`);
    if (node) node.classList.add("is-opened");

    // 礼盒位置爆发金色星尘与微烟花
    const pos = svgPointToClient(gift.x, gift.y);
    FXEngine.burstSparkles(pos.x, pos.y, 44, gift.ribbon);
    FXEngine.burstSparkles(pos.x, pos.y, 20, "#ffffff");
    SoundEngine.playGiftUnwrap();

    // 更新祝福卡内容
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
      hintTextEl.textContent = "✦ 已集齐全部 8 份圣诞祝福！点击夜空或星冠放烟花 ✦";
    } else {
      nextGiftLabelEl.textContent = "拆下一份";
      hintTextEl.textContent = `已拆开 ${count}/${total} 份礼盒 · 点击树上闪光礼盒解锁更多祝福`;
    }
  }

  function triggerGrandFinale() {
    finaleBanner.classList.add("is-visible");
    finaleBanner.setAttribute("aria-hidden", "false");
    SoundEngine.playStarWish();
    triggerStarlightCascade();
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
     8. 树顶伯利恒星点击：自上而下的星光瀑布 + 烟花
     ------------------------------------------------------------------------ */
  function triggerStarlightCascade() {
    starTopper.classList.remove("wish-pulse");
    void starTopper.offsetWidth;
    starTopper.classList.add("wish-pulse");

    const starPos = svgPointToClient(320, 82);
    FXEngine.burstSparkles(starPos.x, starPos.y, 52, "#fff0ba");
    SoundEngine.playStarWish();

    const bulbs = Array.from(lightsLayer.querySelectorAll(".fairy-bulb"));
    bulbs.forEach((bulb) => {
      const y = Number(bulb.getAttribute("data-y") || 300);
      const delayMs = Math.max(0, (y - 120) * 1.45);
      window.setTimeout(() => {
        bulb.classList.remove("cascade-flash");
        void bulb.offsetWidth;
        bulb.classList.add("cascade-flash");
      }, delayMs);
    });

    // 同时在夜空两侧绽放两朵礼花
    window.setTimeout(() => {
      FXEngine.launchFirework(window.innerWidth * 0.25, window.innerHeight * 0.24);
      FXEngine.launchFirework(window.innerWidth * 0.75, window.innerHeight * 0.22);
    }, 180);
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
      const count = Math.min(160, Math.floor((width * height) / 9200));
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height * 0.72,
        r: 0.6 + Math.random() * 1.65,
        phase: Math.random() * Math.PI * 2,
        speed: 0.012 + Math.random() * 0.025,
        tint: Math.random() > 0.78 ? "#ffe7b0" : "#e8f2ff",
      }));
    }

    function createFlake(randomY = false) {
      const depth = Math.random(); // 0 远景，1 近景
      return {
        x: Math.random() * width,
        y: randomY ? Math.random() * height : -12 - Math.random() * 40,
        r: 0.9 + depth * 3.1,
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
      const scaledTarget = width < 600 ? Math.round(target * 0.72) : target;
      while (flakes.length < scaledTarget) {
        flakes.push(createFlake(true));
      }
      if (flakes.length > scaledTarget) {
        flakes.length = scaledTarget;
      }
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
        grad.addColorStop(0, "rgba(4, 8, 20, 0)");
        grad.addColorStop(0.65, band === 0 ? c1 : c2);
        grad.addColorStop(1, "rgba(4, 8, 20, 0)");
        skyCtx.fillStyle = grad;
        skyCtx.fill();
        skyCtx.restore();
      }
    }

    function draw() {
      t += 1;
      skyCtx.clearRect(0, 0, width, height);

      drawAurora();

      // 繁星闪烁
      for (let i = 0; i < stars.length; i += 1) {
        const s = stars[i];
        const a = 0.28 + 0.72 * (0.5 + 0.5 * Math.sin(s.phase + t * s.speed));
        skyCtx.globalAlpha = a;
        skyCtx.fillStyle = s.tint;
        skyCtx.beginPath();
        skyCtx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        skyCtx.fill();
      }

      // 偶发流星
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

      // 三层景深雪花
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
     10. 前景烟花与金色星尘粒子引擎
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
     11. 事件绑定与主循环
     ------------------------------------------------------------------------ */
  function bindEvents() {
    window.addEventListener("resize", () => {
      SkyEngine.resize();
      FXEngine.resize();
    });

    // 桌面鼠标微视差（不干扰手机端）
    window.addEventListener(
      "pointermove",
      (e) => {
        if (e.pointerType !== "mouse") return;
        const nx = (e.clientX / window.innerWidth) * 2 - 1;
        const ny = (e.clientY / window.innerHeight) * 2 - 1;
        state.pointerX = nx;
        state.pointerY = ny;
        treeWrapper.style.transform = `translate3d(${(-nx * 6).toFixed(1)}px, ${(-ny * 4).toFixed(1)}px, 0)`;
      },
      { passive: true }
    );

    // 点击空白夜空绽放金色烟花
    document.querySelector(".scene-shell").addEventListener("click", (e) => {
      if (
        e.target.closest("button") ||
        e.target.closest(".gift-node") ||
        e.target.closest(".star-topper") ||
        e.target.closest(".ornament-ball")
      ) {
        return;
      }
      FXEngine.launchFirework(e.clientX, e.clientY);
      SoundEngine.playOrnamentChime();
    });

    // 树顶星辰交互
    starTopper.addEventListener("click", (e) => {
      e.stopPropagation();
      triggerStarlightCascade();
    });
    starTopper.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        triggerStarlightCascade();
      }
    });

    // 顶部进度胶囊点击：直接拆下一份未拆的礼物
    progressPill.addEventListener("click", () => openNextUnopenedGift());

    // 底部互动栏按钮
    btnMusic.addEventListener("click", () => SoundEngine.toggleMusic());

    btnLighting.addEventListener("click", () => {
      state.lightingIndex = (state.lightingIndex + 1) % LIGHTING_MODES.length;
      const mode = LIGHTING_MODES[state.lightingIndex];
      document.body.dataset.lighting = mode.id;
      lightingLabelEl.textContent = mode.label;
      renderFairyLights();
      const pos = svgPointToClient(320, 380);
      FXEngine.burstSparkles(pos.x, pos.y, 26, mode.colors[0]);
      SoundEngine.playOrnamentChime();
    });

    btnSnow.addEventListener("click", () => {
      state.snowIndex = (state.snowIndex + 1) % SNOW_MODES.length;
      const snow = SNOW_MODES[state.snowIndex];
      snowLabelEl.textContent = snow.label;
      SkyEngine.syncSnowCount();
    });

    btnFirework.addEventListener("click", () => {
      SoundEngine.playStarWish();
      for (let i = 0; i < 3; i += 1) {
        window.setTimeout(() => {
          const x = window.innerWidth * (0.2 + Math.random() * 0.6);
          const y = window.innerHeight * (0.16 + Math.random() * 0.34);
          FXEngine.launchFirework(x, y);
        }, i * 240);
      }
    });

    btnNextGift.addEventListener("click", () => openNextUnopenedGift());

    // 弹窗交互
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
    FXEngine.draw();
    window.requestAnimationFrame(animate);
  }

  /* ------------------------------------------------------------------------
     12. 启动初始化
     ------------------------------------------------------------------------ */
  function init() {
    SkyEngine.resize();
    FXEngine.resize();
    renderFairyLights();
    renderOrnaments();
    renderGifts();
    updateProgressUI();
    bindEvents();
    animate();

    // 初次进入时的轻微欢迎星尘
    window.setTimeout(() => {
      const starPos = svgPointToClient(320, 82);
      FXEngine.burstSparkles(starPos.x, starPos.y, 24, "#fff2c2");
    }, 420);
  }

  init();
})();
