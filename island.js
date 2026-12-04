(function (global) {
  "use strict";

  const SVG_NS = "http://www.w3.org/2000/svg";

  function el(tag, attrs, parent) {
    const node = document.createElementNS(SVG_NS, tag);
    if (attrs) {
      for (const [k, v] of Object.entries(attrs)) {
        node.setAttribute(k, v);
      }
    }
    if (parent) parent.appendChild(node);
    return node;
  }

  function lerpColor(hexA, hexB, t) {
    const c = Math.max(0, Math.min(1, t));
    const a = parseInt(hexA.slice(1), 16);
    const b = parseInt(hexB.slice(1), 16);
    const ar = (a >> 16) & 255, ag = (a >> 8) & 255, ab = a & 255;
    const br = (b >> 16) & 255, bg = (b >> 8) & 255, bb = b & 255;
    return `rgb(${Math.round(ar + (br - ar) * c)}, ${Math.round(ag + (bg - ag) * c)}, ${Math.round(ab + (bb - ab) * c)})`;
  }

  function ratioCurve(level, maxLevel) {
    if (!maxLevel || maxLevel <= 0 || !level || level <= 0) return 0;
    return Math.min(1, Math.pow(level / maxLevel, 0.55));
  }

  /**
   * 上空から見下ろした簡略地図（都市・海・山森林の3エリア＋ミッション連動要素）を描画
   * @param {SVGElement} svg
   * @param {Object} state
   * @param {Object} timeStatus { decayLevel, disasterStage, elapsedDays }
   * @param {string} selectedArea "mountain" | "city" | "sea"
   * @param {Function} onAreaSelect
   */
  function renderTopDownMap(svg, state, timeStatus, selectedArea, onAreaSelect) {
    svg.innerHTML = "";

    const AREAS = (global.GAME_DATA && global.GAME_DATA.AREAS) || {
      mountain: { maxLevel: 25 },
      city: { maxLevel: 26 },
      sea: { maxLevel: 26 }
    };
    const lv = state.areaLevels || { mountain: 0, city: 0, sea: 0 };
    const decay = timeStatus.decayLevel; // 0..1
    const disaster = timeStatus.disasterStage; // 0:なし, 1:1ヶ月災害, 2:2ヶ月災害
    const activeCustoms = new Set(state.activeCustomIds || []);
    const tp = global.GAME_DATA && global.GAME_DATA.getThemeProgress
      ? global.GAME_DATA.getThemeProgress(state)
      : {
          sea_plastic: 0,
          sea_acidification: 0,
          city_light: 0,
          city_ecomark: 0,
          city_native: 0,
          city_localfood: 0,
          forest_compost: 0,
          forest_volunteer: 0,
          forest_organic: 0
        };

    const seaRatio = ratioCurve(lv.sea, AREAS.sea.maxLevel);
    const cityRatio = ratioCurve(lv.city, AREAS.city.maxLevel);
    const mtnRatio = ratioCurve(lv.mountain, AREAS.mountain.maxLevel);

    const defs = el("defs", {}, svg);
    const shadow = el("filter", { id: "mapShadow", x: "-10%", y: "-10%", width: "120%", height: "120%" }, defs);
    el("feDropShadow", { dx: "0", dy: "3", stdDeviation: "4", "flood-color": "#0f172a", "flood-opacity": "0.18" }, shadow);

    // =========================================================================
    // 1. 海（背景全体＋右下・南側の海エリア）
    // =========================================================================
    const seaHealth = Math.max(0, seaRatio * (1 - decay * 0.7));
    let seaColor = lerpColor("#5a6c75", "#22a6e0", seaHealth);
    if (disaster === 1) seaColor = lerpColor(seaColor, "#8c584c", 0.55);
    if (disaster >= 2) seaColor = lerpColor(seaColor, "#545b52", 0.7);

    el("rect", { x: 0, y: 0, width: 800, height: 540, fill: seaColor }, svg);

    // 海の波紋（等深線風）
    el("ellipse", {
      cx: 410, cy: 270, rx: 350, ry: 225,
      fill: "none",
      stroke: "rgba(255,255,255,0.22)",
      "stroke-width": 2,
      "stroke-dasharray": "10 8"
    }, svg);

    // =========================================================================
    // 2. 島の大地（上空から見た島の輪郭＋砂浜）
    // =========================================================================
    const sandHealth = Math.max(0, ((seaRatio + cityRatio) / 2) * (1 - decay * 0.6));
    const sandColor = lerpColor("#a8a29e", "#f4dc9c", sandHealth);
    el("path", {
      d: "M105,275 C95,140 205,62 395,66 C565,70 675,138 665,245 C655,340 530,395 360,412 C190,428 115,375 105,275 Z",
      fill: sandColor,
      filter: "url(#mapShadow)"
    }, svg);

    const avgGreen = Math.max(0, ((mtnRatio + cityRatio) / 2) * (1 - decay * 0.85));
    let landBase = lerpColor("#9a9891", "#8fd16a", avgGreen);
    if (disaster >= 2) landBase = lerpColor(landBase, "#9e8560", 0.65);

    el("path", {
      d: "M126,270 C118,155 215,82 392,86 C546,90 644,148 635,240 C627,322 512,374 358,390 C205,405 134,358 126,270 Z",
      fill: landBase,
      stroke: lerpColor("#78716c", "#58a832", avgGreen),
      "stroke-width": 3
    }, svg);

    if (disaster >= 2) {
      el("path", { d: "M240 245 l22 18 l-10 22 M430 220 l25 14 l15 -18 M310 315 l18 20", stroke: "#5c4328", "stroke-width": 2.5, fill: "none" }, svg);
    }

    // =========================================================================
    // 3. 山・森林エリア（上部〜北西の高台ゾーン）
    // =========================================================================
    const mtnGroup = el("g", {
      class: `map-area ${selectedArea === "mountain" ? "selected" : ""}`,
      "data-area": "mountain"
    }, svg);

    const mtnHealth = Math.max(0, mtnRatio * (1 - decay * 0.9));
    const mtnFill = lerpColor("#857b71", "#48a842", mtnHealth);
    el("path", {
      d: "M165,180 C185,105 290,88 415,96 C525,103 590,145 570,198 C515,215 245,215 165,180 Z",
      fill: mtnFill,
      stroke: selectedArea === "mountain" ? "#facc15" : "rgba(255,255,255,0.45)",
      "stroke-width": selectedArea === "mountain" ? 4.5 : 2
    }, mtnGroup);

    // 山の等高線・山頂マーク
    el("ellipse", { cx: 360, cy: 145, rx: 115, ry: 34, fill: lerpColor("#736a61", "#358f31", mtnHealth), opacity: "0.75" }, mtnGroup);
    el("ellipse", { cx: 360, cy: 142, rx: 58, ry: 18, fill: lerpColor("#635b53", "#247320", mtnHealth), opacity: "0.85" }, mtnGroup);

    // ボランティアによる外来種駆除・森林の手入れ要素
    if (tp.forest_volunteer === 0 && lv.mountain === 0) {
      // 荒れた外来種雑草パッチ
      [[245, 168], [395, 175], [470, 155]].forEach(([wx, wy]) => {
        el("circle", { cx: wx, cy: wy, r: 9, fill: "#6b5a6e", opacity: "0.75" }, mtnGroup);
        el("text", { x: wx - 7, y: wy + 5, "font-size": 12 }, mtnGroup).textContent = "🥀";
      });
    } else if (tp.forest_volunteer >= 1 && decay < 0.6) {
      // 手入れされた森の小道＆案内看板・植樹の若木
      el("path", {
        d: "M225,188 Q305,160 392,184",
        stroke: "#fde68a",
        "stroke-width": 4,
        "stroke-dasharray": "6 4",
        "stroke-linecap": "round",
        fill: "none"
      }, mtnGroup);
      el("text", { x: 288, y: 173, "font-size": 14 }, mtnGroup).textContent = "🪧";
      if (tp.forest_volunteer >= 3) {
        el("text", { x: 325, y: 162, "font-size": 14 }, mtnGroup).textContent = "🌱";
        el("text", { x: 375, y: 158, "font-size": 14 }, mtnGroup).textContent = "🐦";
      }
    }

    // 山の川（Lv1以上で海へ流れる川が出現）
    if (lv.mountain >= 1) {
      el("path", {
        d: "M425,155 Q460,210 445,275 T515,365",
        stroke: disaster >= 1 ? "#8b6d5c" : "#38bdf8",
        "stroke-width": 10,
        "stroke-linecap": "round",
        fill: "none"
      }, mtnGroup);
    }

    // 山の木々 / 枯れ木
    const treePositions = [
      [230, 148], [275, 130], [320, 155], [405, 130], [455, 152], [505, 162],
      [255, 175], [345, 178], [485, 132], [205, 158], [435, 128]
    ];
    if (lv.mountain === 0 || decay >= 0.45) {
      treePositions.slice(0, 6).forEach(([tx, ty]) => {
        el("circle", { cx: tx, cy: ty, r: 7, fill: "#785c43", stroke: "#57412e", "stroke-width": 1.5 }, mtnGroup);
        el("path", { d: `M${tx - 5} ${ty - 4} l10 8 M${tx + 5} ${ty - 4} l-10 8`, stroke: "#4a3728", "stroke-width": 1.5 }, mtnGroup);
      });
    } else {
      const visibleTrees = Math.min(treePositions.length, 3 + Math.ceil((lv.mountain / AREAS.mountain.maxLevel) * (treePositions.length - 3)));
      const crownColor = decay > 0 ? lerpColor("#22c55e", "#a16207", decay * 1.4) : "#22c55e";
      const crownDark = decay > 0 ? lerpColor("#15803d", "#854d0e", decay * 1.4) : "#15803d";
      for (let i = 0; i < visibleTrees; i++) {
        const [tx, ty] = treePositions[i];
        el("circle", { cx: tx + 2, cy: ty + 3, r: 13, fill: "rgba(0,0,0,0.12)" }, mtnGroup);
        el("circle", { cx: tx, cy: ty, r: 13, fill: i % 2 === 0 ? crownColor : crownDark }, mtnGroup);
      }
      if (lv.mountain >= 3 && decay < 0.3) {
        el("text", { x: 350, y: 146, "font-size": 16, class: "anim-float" }, mtnGroup).textContent = "🦅";
      }
    }

    // コンポスター＆落ち葉・クワガタ/カブトムシの寝床（森林ミッション要素）
    if (tp.forest_compost >= 1 && decay < 0.6) {
      el("rect", { x: 175, y: 162, width: 34, height: 24, rx: 5, fill: "#78350f", stroke: "#fde68a", "stroke-width": 1.5 }, mtnGroup);
      el("text", { x: 178, y: 179, "font-size": 14 }, mtnGroup).textContent = "🍂";
      el("text", { x: 196, y: 180, "font-size": 15 }, mtnGroup).textContent = "🪲";
      if (tp.forest_compost >= 3) {
        el("text", { x: 238, y: 192, "font-size": 14 }, mtnGroup).textContent = "🪲";
        el("text", { x: 215, y: 145, "font-size": 13 }, mtnGroup).textContent = "🍄";
      }
    }

    // 無農薬野菜の里山ファーム（森林ミッション要素）
    if (tp.forest_organic >= 1 && decay < 0.6) {
      el("rect", { x: 468, y: 168, width: 62, height: 30, rx: 6, fill: "#bef264", stroke: "#4d7c0f", "stroke-width": 1.5 }, mtnGroup);
      el("path", { d: "M474 178 H524 M474 188 H524", stroke: "#65a30d", "stroke-width": 2, "stroke-dasharray": "4 3" }, mtnGroup);
      el("text", { x: 472, y: 189, "font-size": 14 }, mtnGroup).textContent = "🥬🍅";
      if (tp.forest_organic >= 3) {
        el("text", { x: 515, y: 172, "font-size": 14 }, mtnGroup).textContent = "🐸";
      }
    }

    // 1ヶ月災害（土砂くずれ跡）
    if (disaster >= 1) {
      el("path", { d: "M285,140 Q315,175 295,208 L330,208 Q340,170 315,138 Z", fill: "#7c4a2d", opacity: "0.9" }, mtnGroup);
      el("text", { x: 295, y: 185, "font-size": 18 }, mtnGroup).textContent = "🪨";
    }

    // =========================================================================
    // 4. 都市エリア（中央〜左下ゾーン：上空から見た道と町並み）
    // =========================================================================
    const cityGroup = el("g", {
      class: `map-area ${selectedArea === "city" ? "selected" : ""}`,
      "data-area": "city"
    }, svg);

    const cityHealth = Math.max(0, cityRatio * (1 - decay * 0.85));
    const cityZoneColor = lerpColor("#78797d", "#b7e49c", cityHealth);
    el("path", {
      d: "M150,220 L420,218 L430,365 C305,382 185,365 145,295 Z",
      fill: cityZoneColor,
      stroke: selectedArea === "city" ? "#facc15" : "rgba(255,255,255,0.45)",
      "stroke-width": selectedArea === "city" ? 4.5 : 2
    }, cityGroup);

    // 街の十字道路
    el("path", { d: "M170 288 H408 M288 225 V365", stroke: lerpColor("#52525b", "#e5e7eb", cityHealth), "stroke-width": 14, "stroke-linecap": "round" }, cityGroup);
    el("path", { d: "M170 288 H408 M288 225 V365", stroke: "#9ca3af", "stroke-width": 1.5, "stroke-dasharray": "6 6" }, cityGroup);

    // 都市の建物（上から見た屋根）
    const blocks = [
      { x: 195, y: 238, w: 38, h: 30 },
      { x: 242, y: 238, w: 30, h: 30 },
      { x: 312, y: 238, w: 42, h: 32 },
      { x: 195, y: 310, w: 36, h: 34 },
      { x: 240, y: 312, w: 32, h: 30 },
      { x: 315, y: 312, w: 44, h: 32 }
    ];

    blocks.forEach((b, idx) => {
      // 光害状態：都市の光害対策が進んでいないとビルからまぶしい光漏れハローが出る
      if (tp.city_light === 0 && lv.city < 3) {
        el("rect", {
          x: b.x - 4, y: b.y - 4, width: b.w + 8, height: b.h + 8, rx: 6,
          fill: "rgba(253, 224, 71, 0.35)"
        }, cityGroup);
      }

      if (lv.city === 0 || decay >= 0.7) {
        el("rect", { x: b.x, y: b.y, width: b.w, height: b.h, rx: 3, fill: "#52525b", stroke: "#3f3f46", "stroke-width": 2 }, cityGroup);
        el("rect", { x: b.x + 6, y: b.y + 6, width: b.w - 12, height: b.h - 12, fill: "#3f3f46" }, cityGroup);
      } else if (lv.city < 4) {
        const roof = idx % 2 === 0 ? "#4ade80" : "#f59e0b";
        el("rect", { x: b.x, y: b.y, width: b.w, height: b.h, rx: 4, fill: roof, stroke: "#ffffff", "stroke-width": 1.5 }, cityGroup);
      } else {
        const roof = idx % 3 === 0 ? "#22c55e" : idx % 3 === 1 ? "#fb923c" : "#f87171";
        el("rect", { x: b.x, y: b.y, width: b.w, height: b.h, rx: 5, fill: roof, stroke: "#fff7ed", "stroke-width": 2 }, cityGroup);
      }

      // カーテンを閉めた光害対策ライン
      if (tp.city_light >= 1) {
        el("line", {
          x1: b.x + 4, y1: b.y + b.h - 3, x2: b.x + b.w - 4, y2: b.y + b.h - 3,
          stroke: "#1e3a8a", "stroke-width": 3, "stroke-linecap": "round"
        }, cityGroup);
      }

      // ベランダの地域在来種プランター
      if (tp.city_native >= 1 || activeCustoms.has("custom_veranda")) {
        el("rect", {
          x: b.x + 4, y: b.y + 3, width: b.w - 8, height: 6, rx: 2,
          fill: "#15803d", stroke: "#bbf7d0", "stroke-width": 1
        }, cityGroup);
        if (idx % 2 === 0) {
          el("circle", { cx: b.x + b.w / 2, cy: b.y + 6, r: 2.5, fill: "#f472b6" }, cityGroup);
        }
      }
    });

    // 光害が抑えられた夜の生き物（ほたる・フクロウ）
    if (tp.city_light >= 1 && decay < 0.6) {
      el("text", { x: 156, y: 262, "font-size": 14 }, cityGroup).textContent = "🦉";
      el("text", { x: 162, y: 318, "font-size": 14, class: "anim-float" }, cityGroup).textContent = "✨";
      if (tp.city_light >= 3) {
        el("text", { x: 392, y: 245, "font-size": 13, class: "anim-float" }, cityGroup).textContent = "✨";
      }
    }

    // 環境マーク商品ショップ（エコストア）
    if (tp.city_ecomark >= 1 && decay < 0.6) {
      el("rect", { x: 365, y: 228, width: 42, height: 28, rx: 6, fill: "#dcfce7", stroke: "#16a34a", "stroke-width": 2 }, cityGroup);
      el("text", { x: 370, y: 247, "font-size": 14 }, cityGroup).textContent = "♻️🛍️";
    }

    // 地産地消・不揃い品直売スタンド
    if (tp.city_localfood >= 1 && decay < 0.6) {
      el("rect", { x: 160, y: 318, width: 46, height: 26, rx: 6, fill: "#fef3c7", stroke: "#d97706", "stroke-width": 1.8 }, cityGroup);
      el("text", { x: 165, y: 336, "font-size": 14 }, cityGroup).textContent = "🥕🥦";
      if (tp.city_localfood >= 2) {
        el("text", { x: 224, y: 355, "font-size": 13 }, cityGroup).textContent = "🐞";
      }
    }

    // 街路樹・街の虫・住人
    if (lv.city >= 1 && decay < 0.6) {
      [[180, 275], [275, 275], [372, 275], [275, 345]].forEach(([gx, gy]) => {
        el("circle", { cx: gx, cy: gy, r: 7, fill: decay > 0.2 ? "#ca8a04" : "#16a34a" }, cityGroup);
      });
    }
    if ((lv.city >= 2 || tp.city_native >= 1) && decay < 0.5) {
      el("text", { x: 268, y: 294, "font-size": 15 }, cityGroup).textContent = "🚶";
      el("text", { x: 345, y: 294, "font-size": 15, class: "anim-flutter" }, cityGroup).textContent = "🦋";
      if (tp.city_native >= 2) {
        el("text", { x: 225, y: 258, "font-size": 13, class: "anim-flutter" }, cityGroup).textContent = "🐝";
      }
    }

    // =========================================================================
    // 5. 海エリア（右下・海岸〜沖ゾーン）
    // =========================================================================
    const seaGroup = el("g", {
      class: `map-area ${selectedArea === "sea" ? "selected" : ""}`,
      "data-area": "sea"
    }, svg);

    el("path", {
      d: "M465,335 C555,310 645,250 695,250 L785,250 L785,515 L445,515 Z",
      fill: "rgba(255,255,255,0.08)",
      stroke: selectedArea === "sea" ? "#facc15" : "rgba(255,255,255,0.4)",
      "stroke-width": selectedArea === "sea" ? 4.5 : 2,
      "stroke-dasharray": selectedArea === "sea" ? "none" : "8 5"
    }, seaGroup);

    // プラスチックごみ状態 vs 分別・清掃後
    if ((tp.sea_plastic === 0 && lv.sea < 2) || disaster >= 1) {
      el("text", { x: 545, y: 405, "font-size": 20 }, seaGroup).textContent = "🧴";
      el("text", { x: 635, y: 370, "font-size": 18 }, seaGroup).textContent = "🗑️";
      el("text", { x: 605, y: 455, "font-size": 19 }, seaGroup).textContent = "🛍️";
    } else if (tp.sea_plastic >= 1 && tp.sea_plastic < 4 && disaster === 0) {
      // 一部だけ残るごみ＋海岸の分別ステーションが登場
      el("text", { x: 645, y: 465, "font-size": 15, opacity: "0.6" }, seaGroup).textContent = "🧴";
    }

    if (tp.sea_plastic >= 1 && disaster === 0) {
      // 海岸のプラ分別ステーション
      el("rect", { x: 472, y: 325, width: 42, height: 24, rx: 5, fill: "#e0f2fe", stroke: "#0284c7", "stroke-width": 1.8 }, seaGroup);
      el("text", { x: 477, y: 342, "font-size": 14 }, seaGroup).textContent = "♻️🧴";
      el("text", { x: 520, y: 385, "font-size": 18 }, seaGroup).textContent = "🦀";
    }
    if (tp.sea_plastic >= 3 && disaster === 0 && decay < 0.5) {
      el("text", { x: 665, y: 392, "font-size": 20, class: "anim-float" }, seaGroup).textContent = "🐢";
    }

    // 植物水やり→CO2削減→海洋酸性化防止（サンゴ・貝・海藻）
    if (tp.sea_acidification === 0 && lv.sea < 2) {
      // 白化したサンゴのシルエット
      el("circle", { cx: 590, cy: 458, r: 10, fill: "#cbd5e1", opacity: "0.7" }, seaGroup);
      el("circle", { cx: 615, cy: 465, r: 8, fill: "#e2e8f0", opacity: "0.7" }, seaGroup);
    } else if (disaster === 0) {
      el("text", { x: 565, y: 430, "font-size": 20 }, seaGroup).textContent = "🌿";
      el("text", { x: 585, y: 470, "font-size": 20 }, seaGroup).textContent = "🪸";
      el("text", { x: 625, y: 476, "font-size": 17 }, seaGroup).textContent = "🐚";
      if (tp.sea_acidification >= 3) {
        el("text", { x: 660, y: 472, "font-size": 20 }, seaGroup).textContent = "🪸";
        el("text", { x: 545, y: 468, "font-size": 16 }, seaGroup).textContent = "🐚";
      }
    }

    if (lv.sea >= 1 && disaster === 0) {
      el("text", { x: 645, y: 410, "font-size": 19 }, seaGroup).textContent = "🌿";
    }
    if (lv.sea >= 2 && disaster === 0 && decay < 0.5) {
      el("text", { x: 605, y: 365, "font-size": 20, class: "anim-float" }, seaGroup).textContent = "🐟";
      el("text", { x: 675, y: 445, "font-size": 20, class: "anim-float" }, seaGroup).textContent = "🐠";
    }

    // =========================================================================
    // 6. お店で買ったカスタマイズアイテムの描画
    // =========================================================================
    if (activeCustoms.has("custom_flowers")) {
      const g = el("g", { "pointer-events": "none" }, svg);
      el("rect", { x: 435, y: 215, width: 70, height: 42, rx: 10, fill: "#bef264", stroke: "#65a30d" }, g);
      el("text", { x: 444, y: 242, "font-size": 18 }, g).textContent = "🌸🌼🌷";
    }
    if (activeCustoms.has("custom_pier")) {
      const g = el("g", { "pointer-events": "none" }, svg);
      el("rect", { x: 525, y: 335, width: 58, height: 14, rx: 3, fill: "#92400e", stroke: "#fef3c7" }, g);
      el("text", { x: 545, y: 332, "font-size": 18 }, g).textContent = "⛵";
    }
    if (activeCustoms.has("custom_coral")) {
      const g = el("g", { "pointer-events": "none" }, svg);
      el("ellipse", { cx: 695, cy: 482, rx: 38, ry: 18, fill: "rgba(103, 232, 249, 0.35)", stroke: "#22d3ee" }, g);
      el("text", { x: 670, y: 488, "font-size": 18 }, g).textContent = "🪸🐚🐠";
    }
    if (activeCustoms.has("custom_recycling")) {
      const g = el("g", { "pointer-events": "none" }, svg);
      el("rect", { x: 470, y: 356, width: 50, height: 24, rx: 6, fill: "#dbeafe", stroke: "#2563eb", "stroke-width": 1.8 }, g);
      el("text", { x: 477, y: 373, "font-size": 15 }, g).textContent = "♻️🥤";
    }
    if (activeCustoms.has("custom_nightsky")) {
      const g = el("g", { "pointer-events": "none" }, svg);
      el("rect", { x: 145, y: 212, width: 46, height: 24, rx: 8, fill: "#1e293b", stroke: "#fde047", "stroke-width": 1.5 }, g);
      el("text", { x: 151, y: 229, "font-size": 15 }, g).textContent = "🦉✨";
    }
    if (activeCustoms.has("custom_windmill")) {
      const g = el("g", { "pointer-events": "none" }, svg);
      el("circle", { cx: 538, cy: 145, r: 16, fill: "#ffffff", stroke: "#0284c7", "stroke-width": 2 }, g);
      el("text", { x: 528, y: 151, "font-size": 18 }, g).textContent = "🌬️";
    }
    if (activeCustoms.has("custom_compost")) {
      const g = el("g", { "pointer-events": "none" }, svg);
      el("rect", { x: 162, y: 132, width: 46, height: 26, rx: 6, fill: "#fef3c7", stroke: "#92400e", "stroke-width": 1.8 }, g);
      el("text", { x: 166, y: 150, "font-size": 15 }, g).textContent = "🍂🪲";
    }
    if (activeCustoms.has("custom_organicfarm")) {
      const g = el("g", { "pointer-events": "none" }, svg);
      el("rect", { x: 510, y: 196, width: 54, height: 26, rx: 6, fill: "#dcfce7", stroke: "#15803d", "stroke-width": 1.8 }, g);
      el("text", { x: 515, y: 214, "font-size": 15 }, g).textContent = "🥬🐸";
    }
    if (activeCustoms.has("custom_observatory")) {
      const g = el("g", { "pointer-events": "none" }, svg);
      el("rect", { x: 205, y: 108, width: 32, height: 24, rx: 6, fill: "#fef3c7", stroke: "#b45309", "stroke-width": 2 }, g);
      el("text", { x: 211, y: 126, "font-size": 17 }, g).textContent = "🔭";
    }
    if (activeCustoms.has("custom_marche")) {
      const g = el("g", { "pointer-events": "none" }, svg);
      el("rect", { x: 358, y: 260, width: 52, height: 34, rx: 6, fill: "#fee2e2", stroke: "#ef4444", "stroke-width": 2 }, g);
      el("text", { x: 366, y: 283, "font-size": 18 }, g).textContent = "🏪🍅";
    }

    // =========================================================================
    // 7. 災害＆放置オーバーレイ（2週間〜2ヶ月）
    // =========================================================================
    if (decay > 0) {
      const haze = Math.min(0.38, decay * 0.38).toFixed(2);
      el("rect", { x: 0, y: 0, width: 800, height: 540, fill: "#57534e", opacity: haze, "pointer-events": "none" }, svg);
    }
    if (disaster >= 1) {
      el("text", { x: 640, y: 65, "font-size": 28, "pointer-events": "none" }, svg).textContent = "🌧️⚡";
    }
    if (disaster >= 2) {
      el("text", { x: 105, y: 72, "font-size": 30, "pointer-events": "none" }, svg).textContent = "🌪️🔥";
    }

    // =========================================================================
    // 8. 上空マップのエリア看板ラベル（タップしやすいピル型）
    // =========================================================================
    function drawAreaPill(parent, cx, cy, label, level, maxLevel, isSelected) {
      const pill = el("g", { class: "map-pill" }, parent);
      el("rect", {
        x: cx - 80,
        y: cy - 16,
        width: 160,
        height: 30,
        rx: 15,
        fill: isSelected ? "#facc15" : "rgba(255,255,255,0.92)",
        stroke: isSelected ? "#b45309" : "#334155",
        "stroke-width": isSelected ? 2.5 : 1.5,
        filter: "url(#mapShadow)"
      }, pill);
      const t = el("text", {
        x: cx,
        y: cy + 4,
        "text-anchor": "middle",
        "font-size": "12.5",
        "font-weight": "bold",
        fill: "#1e293b"
      }, pill);
      t.textContent = `${label} Lv.${level}/${maxLevel}`;
    }

    drawAreaPill(mtnGroup, 360, 98, "⛰️ 山・森林", lv.mountain, AREAS.mountain.maxLevel, selectedArea === "mountain");
    drawAreaPill(cityGroup, 285, 224, "🏙️ 都市エリア", lv.city, AREAS.city.maxLevel, selectedArea === "city");
    drawAreaPill(seaGroup, 625, 315, "🌊 海エリア", lv.sea, AREAS.sea.maxLevel, selectedArea === "sea");

    [mtnGroup, cityGroup, seaGroup].forEach((group) => {
      group.style.cursor = "pointer";
      group.addEventListener("click", () => {
        const areaId = group.getAttribute("data-area");
        if (onAreaSelect) onAreaSelect(areaId);
      });
    });
  }

  global.ISLAND_RENDERER = {
    renderTopDownMap
  };
})(window);
