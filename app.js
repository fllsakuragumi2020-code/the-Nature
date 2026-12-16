(function () {
  "use strict";

  const STORAGE_KEY = "natura_island_save_v2";
  const DAY_MS = 24 * 60 * 60 * 1000;
  const DECAY_START_DAYS = 14;   // 2週間放置：木が枯れて荒廃開始
  const DISASTER_1_DAYS = 30;    // 1ヶ月放置：災害①（土砂くずれ＆赤潮）
  const DISASTER_2_DAYS = 60;    // 2ヶ月放置：災害②（大干ばつ＆プラ嵐）
  const GAME_OVER_DAYS = 90;     // 3ヶ月放置：完全ゲームオーバー

  const {
    AREAS,
    PILLAR_META,
    NORMAL_MISSIONS,
    DAILY_MISSION_POOL,
    SHOP_ITEMS,
    getDailyMissionsForDay,
    getThemeProgress
  } = window.GAME_DATA;

  const AI = window.BIODIVERSITY_AI;

  let state = loadState();
  let selectedArea = "city"; // 初期選択エリア: city | sea | mountain
  let activeMissionFilter = "all";
  let activeShopType = "all";
  let currentMission = null;
  let draftPhotoDataUrl = "";
  let draftAiResult = null;
  let draftAiMatch = null;
  let isAiAnalyzing = false;
  let isGameOverOpen = false;

  const els = {
    islandNameHeading: document.getElementById("island-name-heading"),
    btnRenameIsland: document.getElementById("btn-rename-island"),
    coins: document.getElementById("stat-coins"),
    progress: document.getElementById("stat-progress"),
    shield: document.getElementById("stat-shield"),
    idleBadge: document.getElementById("stat-idle-badge"),
    btnOpenApikey: document.getElementById("btn-open-apikey"),
    statApikeyBadge: document.getElementById("stat-apikey-badge"),
    btnOpenSave: document.getElementById("btn-open-save"),
    statSaveBadge: document.getElementById("stat-save-badge"),
    btnOpenTimetravel: document.getElementById("btn-open-timetravel"),

    decayBanner: document.getElementById("decay-banner"),
    decayEmoji: document.getElementById("decay-emoji"),
    decayTitle: document.getElementById("decay-title"),
    decayMessage: document.getElementById("decay-message"),
    decayPercent: document.getElementById("decay-percent"),
    decayCountdown: document.getElementById("decay-countdown"),
    decayBarFill: document.getElementById("decay-bar-fill"),

    stageEmoji: document.getElementById("island-stage-emoji"),
    stageName: document.getElementById("island-stage-name"),
    areaQuickTabs: document.getElementById("area-quick-tabs"),
    islandSvg: document.getElementById("island-svg"),
    lastActiveText: document.getElementById("last-active-text"),
    islandElementsBar: document.getElementById("island-elements-bar"),

    selectedAreaTitle: document.getElementById("selected-area-title"),
    selectedAreaDesc: document.getElementById("selected-area-desc"),
    selectedAreaLv: document.getElementById("selected-area-lv"),
    dailyDateLabel: document.getElementById("daily-date-label"),
    missionFilters: document.getElementById("mission-filters"),
    missionList: document.getElementById("mission-list"),

    shopFilters: document.getElementById("shop-filters"),
    shopList: document.getElementById("shop-list"),
    zukanList: document.getElementById("zukan-list"),

    missionModal: document.getElementById("mission-modal"),
    modalMissionKind: document.getElementById("modal-mission-kind"),
    modalMissionArea: document.getElementById("modal-mission-area"),
    modalMissionTitle: document.getElementById("modal-mission-title"),
    modalMissionDesc: document.getElementById("modal-mission-desc"),
    modalMissionBasis: document.getElementById("modal-mission-basis"),
    modalMissionReward: document.getElementById("modal-mission-reward"),
    photoSection: document.getElementById("photo-section"),
    photoSectionLabel: document.getElementById("photo-section-label"),
    photoSectionHint: document.getElementById("photo-section-hint"),
    photoInput: document.getElementById("photo-input"),
    photoPreviewWrap: document.getElementById("photo-preview-wrap"),
    photoPreview: document.getElementById("photo-preview"),
    btnClearPhoto: document.getElementById("btn-clear-photo"),
    missionAiBox: document.getElementById("mission-ai-box"),
    missionAiStatus: document.getElementById("mission-ai-status"),
    missionAiDetail: document.getElementById("mission-ai-detail"),
    missionApikeyPrompt: document.getElementById("mission-apikey-prompt"),
    btnGotoApikey: document.getElementById("btn-goto-apikey"),
    missionAiOverrideWrap: document.getElementById("mission-ai-override-wrap"),
    missionAiOverride: document.getElementById("mission-ai-override"),
    noteSection: document.getElementById("note-section"),
    notePrompt: document.getElementById("note-prompt"),
    noteInput: document.getElementById("note-input"),
    noteCharCount: document.getElementById("note-char-count"),
    modalError: document.getElementById("modal-error"),
    modalClose: document.getElementById("modal-close"),
    modalCancel: document.getElementById("modal-cancel"),
    modalSubmit: document.getElementById("modal-submit"),

    rewardModal: document.getElementById("reward-modal"),
    rewardOutcomeText: document.getElementById("reward-outcome-text"),
    rewardPillarBadge: document.getElementById("reward-pillar-badge"),
    rewardBasisText: document.getElementById("reward-basis-text"),
    rewardFeedback: document.getElementById("reward-feedback"),
    rewardOk: document.getElementById("reward-ok"),

    aiEngineBadge: document.getElementById("ai-engine-badge"),
    geminiApiKeyInput: document.getElementById("gemini-api-key-input"),
    btnToggleKeyVis: document.getElementById("btn-toggle-key-vis"),
    btnSaveApikey: document.getElementById("btn-save-apikey"),
    btnClearApikey: document.getElementById("btn-clear-apikey"),
    apikeyFeedback: document.getElementById("apikey-feedback"),
    aiTestInput: document.getElementById("ai-test-input"),
    aiTestPreviewWrap: document.getElementById("ai-test-preview-wrap"),
    aiTestPreview: document.getElementById("ai-test-preview"),
    aiTestResult: document.getElementById("ai-test-result"),
    aiTestCategoryBadge: document.getElementById("ai-test-category-badge"),
    aiTestTitle: document.getElementById("ai-test-title"),
    aiTestReason: document.getElementById("ai-test-reason"),
    aiTestEcoMsg: document.getElementById("ai-test-eco-msg"),

    saveModal: document.getElementById("save-modal"),
    saveClose: document.getElementById("save-close"),
    saveStatusText: document.getElementById("save-status-text"),
    saveFeedback: document.getElementById("save-feedback"),
    btnManualSave: document.getElementById("btn-manual-save"),
    btnExportFile: document.getElementById("btn-export-file"),
    importFileInput: document.getElementById("import-file-input"),
    btnCopySavecode: document.getElementById("btn-copy-savecode"),
    btnLoadSavecode: document.getElementById("btn-load-savecode"),
    savecodeInput: document.getElementById("savecode-input"),
    btnManualReset: document.getElementById("btn-manual-reset"),

    timetravelModal: document.getElementById("timetravel-modal"),
    timetravelClose: document.getElementById("timetravel-close"),
    ttElapsedDays: document.getElementById("tt-elapsed-days"),
    ttDisasterStage: document.getElementById("tt-disaster-stage"),
    btnNextDaily: document.getElementById("btn-next-daily"),
    btnResetTime: document.getElementById("btn-reset-time"),

    gameoverModal: document.getElementById("gameover-modal"),
    btnRestartGame: document.getElementById("btn-restart-game")
  };

  function createDefaultState() {
    return {
      islandName: "わたしのナチュラ島",
      coins: 0,
      areaLevels: { mountain: 0, city: 0, sea: 0 }, // どれも最初は荒廃状態 Lv.0
      completedNormalIds: [], // 一度クリアしたら消えるノーマルミッションID
      completedDailyByDay: {}, // { "YYYY-MM-DD": ["daily-city-a", ...] }
      zukanEntries: [], // クリア記録
      ownedShopIds: [], // 店で買ったカスタム＆安定化アイテム
      activeCustomIds: [], // マップに飾っているカスタムアイテム
      hasSlowDecay: false, // 微生物・ミミズ土壌ブースター
      disasterShields: 0, // 防災・防潮ミックス林シールド回数
      lastActiveAt: Date.now(),
      lastSavedAt: Date.now(),
      simulatedOffsetMs: 0,
      dailyOffsetDays: 0
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return createDefaultState();
      const parsed = JSON.parse(raw);
      return {
        ...createDefaultState(),
        ...parsed,
        areaLevels: { mountain: 0, city: 0, sea: 0, ...(parsed.areaLevels || {}) },
        completedNormalIds: Array.isArray(parsed.completedNormalIds) ? parsed.completedNormalIds : [],
        completedDailyByDay: parsed.completedDailyByDay || {},
        zukanEntries: Array.isArray(parsed.zukanEntries) ? parsed.zukanEntries : [],
        ownedShopIds: Array.isArray(parsed.ownedShopIds) ? parsed.ownedShopIds : [],
        activeCustomIds: Array.isArray(parsed.activeCustomIds) ? parsed.activeCustomIds : []
      };
    } catch (err) {
      return createDefaultState();
    }
  }

  function saveState() {
    try {
      state.lastSavedAt = Date.now();
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      updateSaveStatusUI();
      return true;
    } catch (err) {
      console.warn("保存容量が上限に近づいています", err);
      return false;
    }
  }

  function updateSaveStatusUI() {
    if (!els.saveStatusText) return;
    const d = new Date(state.lastSavedAt || Date.now());
    const hh = String(d.getHours()).padStart(2, "0");
    const mm = String(d.getMinutes()).padStart(2, "0");
    const ss = String(d.getSeconds()).padStart(2, "0");
    els.saveStatusText.textContent = `${d.getMonth() + 1}/${d.getDate()} ${hh}:${mm}:${ss}（自動保存ON）`;
  }

  function showSaveFeedback(message, isError) {
    els.saveFeedback.textContent = message;
    els.saveFeedback.classList.toggle("error", Boolean(isError));
    els.saveFeedback.classList.remove("hidden");
  }

  function applyImportedSaveData(rawText) {
    try {
      const parsed = JSON.parse(rawText);
      if (!parsed || typeof parsed !== "object" || !parsed.areaLevels || typeof parsed.coins !== "number") {
        showSaveFeedback("セーブデータの形式が正しくありません。", true);
        return;
      }
      state = {
        ...createDefaultState(),
        ...parsed,
        areaLevels: { mountain: 0, city: 0, sea: 0, ...(parsed.areaLevels || {}) },
        completedNormalIds: Array.isArray(parsed.completedNormalIds) ? parsed.completedNormalIds : [],
        completedDailyByDay: parsed.completedDailyByDay || {},
        zukanEntries: Array.isArray(parsed.zukanEntries) ? parsed.zukanEntries : [],
        ownedShopIds: Array.isArray(parsed.ownedShopIds) ? parsed.ownedShopIds : [],
        activeCustomIds: Array.isArray(parsed.activeCustomIds) ? parsed.activeCustomIds : []
      };
      isGameOverOpen = false;
      saveState();
      renderAll();
      showSaveFeedback("✅ セーブデータを読み込みました！", false);
    } catch (err) {
      showSaveFeedback("データの読み込みに失敗しました。", true);
    }
  }

  // 今日の日付キー（YYYY-MM-DD）を取得（デイリー切替テスト用の dailyOffsetDays を考慮）
  function getTodayKey() {
    const now = new Date(Date.now() + (state.simulatedOffsetMs || 0) + (state.dailyOffsetDays || 0) * DAY_MS);
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, "0");
    const d = String(now.getDate()).padStart(2, "0");
    return `${y}-${m}-${d}`;
  }

  // 放置タイムライン計算（14日枯れ開始 → 30日災害① → 60日災害② → 90日完全ゲームオーバー）
  function getTimeStatus() {
    const now = Date.now() + (state.simulatedOffsetMs || 0);
    const rawDays = Math.max(0, (now - state.lastActiveAt) / DAY_MS);

    // 安定化アイテム「土壌ブースター」があれば荒廃の計算スピードを35%軽減（14日以降）
    let effectiveDays = rawDays;
    if (state.hasSlowDecay && rawDays > DECAY_START_DAYS) {
      effectiveDays = DECAY_START_DAYS + (rawDays - DECAY_START_DAYS) * 0.65;
    }

    let decayLevel = 0;
    if (effectiveDays >= DECAY_START_DAYS) {
      decayLevel = Math.min(1, (effectiveDays - DECAY_START_DAYS) / (GAME_OVER_DAYS - DECAY_START_DAYS));
    }

    let rawDisaster = 0;
    if (effectiveDays >= DISASTER_2_DAYS) rawDisaster = 2;
    else if (effectiveDays >= DISASTER_1_DAYS) rawDisaster = 1;

    // 防災・防潮ミックス林シールドがあれば災害を1段階軽減
    const disasterStage = Math.max(0, rawDisaster - (state.disasterShields > 0 ? 1 : 0));
    const isGameOver = effectiveDays >= GAME_OVER_DAYS;
    const daysUntilGameOver = Math.max(0, Math.ceil(GAME_OVER_DAYS - effectiveDays));

    return { rawDays, effectiveDays, decayLevel, disasterStage, isGameOver, daysUntilGameOver };
  }

  function markActiveNow() {
    state.lastActiveAt = Date.now();
    state.simulatedOffsetMs = 0;
  }

  function compressImageFile(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => {
        const img = new Image();
        img.onload = () => {
          const maxSize = 480;
          let { width, height } = img;
          if (width > height && width > maxSize) {
            height = Math.round((height * maxSize) / width);
            width = maxSize;
          } else if (height >= width && height > maxSize) {
            width = Math.round((width * maxSize) / height);
            height = maxSize;
          }
          const canvas = document.createElement("canvas");
          canvas.width = width;
          canvas.height = height;
          canvas.getContext("2d").drawImage(img, 0, 0, width, height);
          resolve(canvas.toDataURL("image/jpeg", 0.75));
        };
        img.onerror = reject;
        img.src = reader.result;
      };
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function selectArea(areaId) {
    if (!AREAS[areaId]) return;
    selectedArea = areaId;
    // エリアをタップしたらミッションタブに切り替えて見せる
    switchTab("missions");
    renderOverview();
    renderMissions();
  }

  function switchTab(tabId) {
    document.querySelectorAll(".tab-btn").forEach((b) => {
      const active = b.dataset.tab === tabId;
      b.classList.toggle("active", active);
      b.setAttribute("aria-selected", active ? "true" : "false");
    });
    document.querySelectorAll(".tab-content").forEach((panel) => {
      panel.classList.toggle("active", panel.id === `tab-${tabId}`);
    });
  }

  const ISLAND_ELEMENT_META = [
    { theme: "sea_plastic", area: "sea", emoji: "♻️", label: "海:プラ分別所＆ウミガメ" },
    { theme: "sea_acidification", area: "sea", emoji: "🪸", label: "海:サンゴ礁＆貝" },
    { theme: "city_light", area: "city", emoji: "🦉", label: "都市:遮光＆ほたる" },
    { theme: "city_ecomark", area: "city", emoji: "🛍️", label: "都市:エコ認証店" },
    { theme: "city_native", area: "city", emoji: "🪴", label: "都市:在来種ベランダ" },
    { theme: "city_localfood", area: "city", emoji: "🥕", label: "都市:地産地消スタンド" },
    { theme: "forest_compost", area: "mountain", emoji: "🪲", label: "森:コンポスト＆カブトムシ" },
    { theme: "forest_volunteer", area: "mountain", emoji: "🥾", label: "森:外来種駆除＆整備道" },
    { theme: "forest_organic", area: "mountain", emoji: "🥬", label: "森:無農薬ファーム" }
  ];

  function renderIslandElementsBar() {
    if (!els.islandElementsBar || !getThemeProgress) return;
    const tp = getThemeProgress(state);
    els.islandElementsBar.innerHTML = "";

    ISLAND_ELEMENT_META.forEach((item) => {
      const count = tp[item.theme] || 0;
      const chip = document.createElement("button");
      chip.type = "button";
      chip.className = `island-elem-chip ${count > 0 ? "unlocked" : "locked"}${item.area === selectedArea ? " current-area" : ""}`;
      chip.title = count > 0
        ? `${item.label}（関連ミッション ${count}回達成で島に復活中！）`
        : `${item.label}（関連ミッションをクリアすると島に復活するよ）`;
      chip.textContent = count > 0 ? `${item.emoji} ${item.label} (${count})` : `🔒 ${item.label}`;
      chip.addEventListener("click", () => selectArea(item.area));
      els.islandElementsBar.appendChild(chip);
    });
  }

  function renderOverview() {
    const timeStatus = getTimeStatus();
    const lv = state.areaLevels;
    const totalLv = lv.mountain + lv.city + lv.sea;
    const totalMaxLv = AREAS.mountain.maxLevel + AREAS.city.maxLevel + AREAS.sea.maxLevel;
    const progressRatio = totalMaxLv > 0 ? totalLv / totalMaxLv : 0;

    els.islandNameHeading.textContent = state.islandName || "わたしのナチュラ島";
    els.coins.textContent = state.coins.toLocaleString();
    els.progress.textContent = `${totalLv} / ${totalMaxLv}`;

    const shieldParts = [];
    if (state.hasSlowDecay) shieldParts.push("土壌35%減");
    if (state.disasterShields > 0) shieldParts.push(`防災×${state.disasterShields}`);
    els.shield.textContent = shieldParts.length > 0 ? shieldParts.join("・") : "なし";

    // 島の全体ステージ
    let stage = { emoji: "🏚️", name: "荒廃した島（都市・海・山森林）" };
    if (progressRatio >= 1) stage = { emoji: "🏆", name: "生き物と人が共生する島！" };
    else if (progressRatio >= 0.45) stage = { emoji: "🌿", name: "自然がよみがえり始めた島" };
    else if (totalLv >= 1) stage = { emoji: "🌱", name: "再生の第一歩をふみだした島" };
    els.stageEmoji.textContent = stage.emoji;
    els.stageName.textContent = stage.name;

    // クイックエリアボタン同期
    els.areaQuickTabs.querySelectorAll(".area-tab-chip").forEach((chip) => {
      chip.classList.toggle("active", chip.dataset.area === selectedArea);
    });

    // 放置・災害バナー更新
    const daysWhole = Math.floor(timeStatus.effectiveDays);
    els.lastActiveText.textContent = daysWhole === 0 ? "最終お手入れ: 今日" : `放置日数: ${daysWhole}日`;

    els.btnOpenTimetravel.classList.remove("warning", "danger");
    if (timeStatus.effectiveDays >= DECAY_START_DAYS) {
      const pct = Math.round(timeStatus.decayLevel * 100);
      els.decayBanner.classList.remove("hidden");
      els.decayBanner.classList.toggle("critical", timeStatus.disasterStage >= 1);
      els.decayPercent.textContent = `${pct}%`;
      els.decayBarFill.style.width = `${pct}%`;
      els.decayCountdown.textContent = `完全ゲームオーバーまであと ${timeStatus.daysUntilGameOver}日`;

      if (timeStatus.disasterStage >= 2) {
        els.decayEmoji.textContent = "🌪️";
        els.decayTitle.textContent = `災害②発生！大干ばつ＆プラスチック嵐（放置 ${daysWhole}日）`;
        els.decayMessage.textContent = "2ヶ月放置により島が深刻な被害を受けています！すぐミッションをクリアしてお手入れしよう（90日で完全ゲームオーバー）。";
        els.btnOpenTimetravel.classList.add("danger");
      } else if (timeStatus.disasterStage === 1) {
        els.decayEmoji.textContent = "🌧️";
        els.decayTitle.textContent = `災害①発生！豪雨・土砂くずれ＆赤潮（放置 ${daysWhole}日）`;
        els.decayMessage.textContent = "1ヶ月放置により山と海に災害が発生しました！ミッションやお店の自然安定化アイテムで回復しよう。";
        els.btnOpenTimetravel.classList.add("danger");
      } else {
        els.decayEmoji.textContent = "🍂";
        els.decayTitle.textContent = `2週間放置により木が枯れ、荒廃が始まっています！（放置 ${daysWhole}日）`;
        els.decayMessage.textContent = "30日目・60日目に災害が発生し、90日（3ヶ月）放置で完全ゲームオーバーになります。ミッションでお手入れしよう！";
        els.btnOpenTimetravel.classList.add("warning");
      }
      els.idleBadge.textContent = `放置 ${daysWhole}日`;
    } else {
      els.decayBanner.classList.add("hidden");
      els.idleBadge.textContent = daysWhole === 0 ? "今日お手入れ済" : `放置 ${daysWhole}日`;
    }

    // タイムマシン表示更新
    els.ttElapsedDays.textContent = `${daysWhole}日`;
    els.ttDisasterStage.textContent =
      timeStatus.disasterStage >= 2
        ? "災害②（大干ばつ・嵐）"
        : timeStatus.disasterStage === 1
        ? "災害①（土砂くずれ・赤潮）"
        : timeStatus.decayLevel > 0
        ? "木が枯れ・荒廃中"
        : "なし（安全）";

    // 上空マップ描画
    window.ISLAND_RENDERER.renderTopDownMap(els.islandSvg, state, timeStatus, selectedArea, selectArea);
    renderIslandElementsBar();

    // 3ヶ月（90日）経過で完全ゲームオーバー
    if (timeStatus.isGameOver && !isGameOverOpen) {
      isGameOverOpen = true;
      els.timetravelModal.classList.add("hidden");
      els.gameoverModal.classList.remove("hidden");
    }
  }

  // 右側：選択エリアのミッション（一度クリアしたミッションは消える）
  function renderMissions() {
    const area = AREAS[selectedArea];
    const currentLv = state.areaLevels[selectedArea] || 0;
    const todayKey = getTodayKey();
    const doneDailyToday = state.completedDailyByDay[todayKey] || [];

    els.selectedAreaTitle.textContent = `${area.emoji} ${area.name} のミッション`;
    els.selectedAreaDesc.textContent = currentLv === 0
      ? area.devastedDesc
      : `${area.name}は Lv.${currentLv} まで復興中！さらに自然を広げよう。`;
    els.selectedAreaLv.textContent = `Lv.${currentLv} / ${area.maxLevel}`;
    els.dailyDateLabel.textContent = todayKey;

    // 1. このエリアの未クリア「ノーマルミッション」
    const areaNormals = NORMAL_MISSIONS.filter(
      (m) => m.area === selectedArea && !state.completedNormalIds.includes(m.id)
    );

    // 2. このエリアの今日の未クリア「デイリーミッション」
    const todayDailies = getDailyMissionsForDay(todayKey).filter(
      (m) => m.area === selectedArea && !doneDailyToday.includes(m.id)
    );

    let missionsToShow = [];
    if (activeMissionFilter === "daily") {
      missionsToShow = todayDailies;
    } else if (activeMissionFilter === "featured") {
      missionsToShow = areaNormals.filter((m) => m.isFeatured);
    } else if (activeMissionFilter === "normal") {
      missionsToShow = areaNormals;
    } else {
      missionsToShow = [...todayDailies, ...areaNormals];
    }

    els.missionList.innerHTML = "";

    if (missionsToShow.length === 0) {
      const box = document.createElement("div");
      box.className = "empty-area-card";
      box.innerHTML = `
        <div style="font-size:2rem;">✨</div>
        <p><strong>${area.name}の該当ミッションはすべてクリアしたよ！</strong></p>
        <p style="font-size:0.82rem;margin-top:4px;">フィルターを「すべて」に戻すか、上空マップで別のエリア（都市・海・山森林）をタップしてみてね！</p>
      `;
      els.missionList.appendChild(box);
      return;
    }

    missionsToShow.forEach((m) => {
      const card = document.createElement("article");
      card.className = "game-card tappable";
      const isDaily = m.kind === "daily";

      card.innerHTML = `
        <div class="card-top-row">
          <div>
            <div class="card-badges">
              <span class="badge ${isDaily ? "badge-daily" : "badge-normal"}">
                ${isDaily ? "📅 デイリー（毎日変わる）" : "🌟 ノーマル（エリアが発展！）"}
              </span>
              ${m.isFeatured ? '<span class="badge badge-featured">⭐ 基本</span>' : ""}
              <span class="badge ${m.requiresPhoto ? "badge-photo" : "badge-note"}">
                ${m.requiresPhoto ? "📷 写真" : "✏️ 感想（写真任意）"}
              </span>
            </div>
            <h3 class="card-title">${escapeHtml(m.title)}</h3>
          </div>
          <span class="coin-tag">${isDaily ? `🪙 +${m.coins}` : `🏝️ ${area.short}Lv+1`}</span>
        </div>
        <p class="card-desc">${escapeHtml(m.description)}</p>
        <div class="basis-preview">${escapeHtml(m.biodiversityBasis)}</div>
      `;

      // カード全体をタップしてミッションを開始
      card.addEventListener("click", () => openMissionModal(m));
      els.missionList.appendChild(card);
    });
  }

  // お店（カスタマイズ＆自然安定化アイテム）
  function renderShop() {
    const filtered = SHOP_ITEMS.filter((item) => {
      if (activeShopType !== "all" && item.category !== activeShopType) return false;
      return true;
    });

    els.shopList.innerHTML = "";
    filtered.forEach((item) => {
      const isCustom = item.category === "custom";
      const isOwned = state.ownedShopIds.includes(item.id);
      const isActiveOnMap = state.activeCustomIds.includes(item.id);
      const isSoilOwned = item.stabilizeKind === "slow_decay" && state.hasSlowDecay;
      const canAfford = state.coins >= item.cost;

      const card = document.createElement("article");
      card.className = `game-card${isOwned || isSoilOwned ? " completed" : ""}`;

      let btnLabel = canAfford ? "コインと交換する" : "コイン不足";
      let btnClass = "btn-success";
      let btnDisabled = !canAfford;

      if (isCustom && isOwned) {
        btnLabel = isActiveOnMap ? "マップに表示中（外す）" : "マップに飾る";
        btnClass = isActiveOnMap ? "btn-primary" : "btn-ghost";
        btnDisabled = false;
      } else if (isSoilOwned) {
        btnLabel = "効果発動中";
        btnClass = "btn-ghost";
        btnDisabled = true;
      }

      card.innerHTML = `
        <div class="card-main">
          <div class="card-badges">
            <span class="badge">${isCustom ? "🎨 島カスタマイズ" : "🛡️ 自然を安定化"}</span>
            ${item.stabilizeKind === "disaster_shield" && state.disasterShields > 0 ? `<span class="badge badge-done">所持: ${state.disasterShields}個</span>` : ""}
          </div>
          <h3 class="card-title">${item.emoji} ${item.name}</h3>
          <p class="card-desc">${item.description}</p>
          <p class="card-desc" style="color:var(--primary-dark);font-weight:700;margin-top:3px;">✨ ${item.effectText}</p>
        </div>
        <div class="card-side">
          <span class="coin-tag">🪙 ${item.cost}</span>
          <button type="button" class="btn ${btnClass}" ${btnDisabled ? "disabled" : ""}>${btnLabel}</button>
        </div>
      `;

      const btn = card.querySelector("button");
      if (!btnDisabled) {
        btn.addEventListener("click", () => handleShopAction(item));
      }
      els.shopList.appendChild(card);
    });
  }

  function handleShopAction(item) {
    if (item.category === "custom" && state.ownedShopIds.includes(item.id)) {
      // 設置 ON / OFF 切り替え
      if (state.activeCustomIds.includes(item.id)) {
        state.activeCustomIds = state.activeCustomIds.filter((id) => id !== item.id);
      } else {
        state.activeCustomIds.push(item.id);
      }
      saveState();
      renderAll();
      return;
    }

    if (state.coins < item.cost) return;
    state.coins -= item.cost;

    if (item.category === "custom") {
      state.ownedShopIds.push(item.id);
      state.activeCustomIds.push(item.id);
    } else if (item.stabilizeKind === "slow_decay") {
      state.ownedShopIds.push(item.id);
      state.hasSlowDecay = true;
    } else if (item.stabilizeKind === "disaster_shield") {
      state.disasterShields = (state.disasterShields || 0) + 1;
    } else if (item.stabilizeKind === "instant_heal") {
      // 放置日数を20日分戻す（現在より未来にはならないように調整）
      state.lastActiveAt = Math.min(Date.now() + (state.simulatedOffsetMs || 0), state.lastActiveAt + 20 * DAY_MS);
    }

    saveState();
    renderAll();
  }

  // ずかん描画
  function renderZukan() {
    els.zukanList.innerHTML = "";
    if (state.zukanEntries.length === 0) {
      const empty = document.createElement("p");
      empty.className = "card-desc";
      empty.textContent = "まだクリアしたミッションがありません。マップからミッションに挑戦しよう！";
      els.zukanList.appendChild(empty);
      return;
    }

    state.zukanEntries
      .slice()
      .reverse()
      .forEach((entry) => {
        const card = document.createElement("article");
        card.className = "zukan-card";
        const areaInfo = AREAS[entry.area] || AREAS.city;
        card.innerHTML = `
          ${entry.photoDataUrl ? `<img class="zukan-thumb" src="${entry.photoDataUrl}" alt="${escapeHtml(entry.title)}" />` : ""}
          <span class="badge">${areaInfo.emoji} ${areaInfo.name}</span>
          <h4>${escapeHtml(entry.title)}</h4>
          ${entry.note ? `<p class="zukan-note">✏️ ${escapeHtml(entry.note)}</p>` : ""}
          <p class="zukan-lesson">🔬 ${escapeHtml(entry.biodiversityBasis)}</p>
        `;
        els.zukanList.appendChild(card);
      });
  }

  function renderAll() {
    renderOverview();
    renderMissions();
    renderShop();
    renderZukan();
  }

  // ミッション挑戦モーダル
  function openMissionModal(mission) {
    currentMission = mission;
    draftPhotoDataUrl = "";
    draftAiResult = null;
    draftAiMatch = null;
    isAiAnalyzing = false;

    const area = AREAS[mission.area];
    els.modalMissionKind.textContent = mission.kind === "daily" ? "📅 デイリーミッション" : "🌟 ノーマルミッション";
    els.modalMissionKind.className = `badge ${mission.kind === "daily" ? "badge-daily" : "badge-normal"}`;
    els.modalMissionArea.textContent = `${area.emoji} ${area.name}`;
    els.modalMissionTitle.textContent = mission.title;
    els.modalMissionDesc.textContent = mission.description;
    els.modalMissionBasis.textContent = mission.biodiversityBasis;
    els.modalMissionReward.textContent =
      mission.kind === "daily" ? `🪙 +${mission.coins} コイン` : mission.growthText;

    els.notePrompt.textContent = mission.notePrompt || "";
    els.noteInput.value = "";
    els.noteCharCount.textContent = "0文字";

    if (els.photoSectionLabel) {
      els.photoSectionLabel.textContent = mission.requiresPhoto
        ? "📷 1. ミッションに応じて写真をとる / えらぶ（必須）"
        : "📷 1. 活動や自然の写真をとる / えらぶ（任意・感想だけでもOK）";
    }
    if (els.photoSectionHint) {
      if (mission.requiresPhoto) {
        els.photoSectionHint.textContent = mission.photoHint
          ? `撮る写真の目安：${mission.photoHint}（AIが自動で判別します）`
          : "AIがペットボトルや生き物・野菜などを自動で判別します。";
      } else {
        els.photoSectionHint.textContent =
          "このミッションは感想（5文字以上）だけでもクリアできます。写真があれば一緒に残そう！";
      }
    }

    els.photoPreviewWrap.classList.add("hidden");
    els.photoPreview.removeAttribute("src");
    els.photoInput.value = "";
    els.missionAiBox.classList.add("hidden");
    els.missionAiBox.classList.remove("match", "mismatch");
    els.missionApikeyPrompt.classList.add("hidden");
    els.missionAiOverrideWrap.classList.add("hidden");
    els.missionAiOverride.checked = false;
    els.modalError.classList.add("hidden");

    els.missionModal.classList.remove("hidden");
  }

  function closeMissionModal() {
    els.missionModal.classList.add("hidden");
    currentMission = null;
  }

  async function runMissionPhotoAi(mission) {
    if (!AI || !els.photoPreview.src) return;
    draftAiResult = null;
    draftAiMatch = null;

    els.missionAiBox.classList.remove("hidden", "match", "mismatch");
    els.missionApikeyPrompt.classList.add("hidden");
    els.missionAiOverrideWrap.classList.add("hidden");
    els.missionAiOverride.checked = false;

    if (!AI.hasApiKey()) {
      els.missionAiBox.classList.add("mismatch");
      els.missionAiStatus.textContent = "🔑 Gemini APIキーが未設定のためAI判別できません（そのまま提出はできます）。";
      els.missionAiDetail.textContent = "「🤖 AIぶんべつ」タブでAPIキーを保存すると、gemini-3.5-flash-lite が写真を自動判別します。";
      els.missionApikeyPrompt.classList.remove("hidden");
      return;
    }

    isAiAnalyzing = true;
    els.missionAiStatus.textContent = "🤖 Gemini (gemini-3.5-flash-lite) が写真を判別しています…";
    els.missionAiDetail.textContent = "";

    await new Promise((resolve) => {
      if (els.photoPreview.complete) resolve();
      else els.photoPreview.onload = resolve;
    });

    try {
      const result = await AI.classifyImageElement(els.photoPreview);
      if (!currentMission || currentMission.id !== mission.id) return;
      draftAiResult = result;
      draftAiMatch = AI.evaluateMissionMatch(mission, result);

      els.missionAiBox.classList.add(draftAiMatch.matched ? "match" : "mismatch");
      els.missionAiStatus.textContent = draftAiMatch.message;
      els.missionAiDetail.textContent = `${result.reason}（${result.model} / 確信度 ${result.confidence}%）`;
      els.missionAiOverrideWrap.classList.toggle("hidden", draftAiMatch.matched);
    } catch (err) {
      els.missionAiBox.classList.add("mismatch");
      if (err && err.code === "INVALID_API_KEY") {
        els.missionAiStatus.textContent = "⚠️ Gemini APIキーが無効または権限エラーです。キーを確認してね。";
        els.missionApikeyPrompt.classList.remove("hidden");
      } else {
        els.missionAiStatus.textContent = `⚠️ Gemini API通信に失敗しました（${err.message || "エラー"}）。そのまま提出もできます。`;
      }
      els.missionAiDetail.textContent = "";
    } finally {
      isAiAnalyzing = false;
    }
  }

  function renderAiResultCard(res) {
    els.aiTestCategoryBadge.className = `ai-category-pill ${res.category.badgeClass}`;
    els.aiTestCategoryBadge.textContent = `${res.category.label}（${res.model}）`;
    els.aiTestTitle.textContent = `見つけたもの: ${res.topLabelJp}（確信度 ${res.confidence}%）`;
    els.aiTestReason.textContent = res.reason ? `🔍 判別理由: ${res.reason}` : "";
    els.aiTestEcoMsg.textContent = `🌱 ${res.biodiversityNote || res.category.ecoMessage}`;
  }

  function showApikeyFeedback(msg, isError) {
    els.apikeyFeedback.textContent = msg;
    els.apikeyFeedback.classList.toggle("error", Boolean(isError));
    els.apikeyFeedback.classList.remove("hidden");
  }

  function openApiKeySettings() {
    switchTab("ai-sort");
    els.geminiApiKeyInput.focus();
  }

  function showModalError(msg) {
    els.modalError.textContent = msg;
    els.modalError.classList.remove("hidden");
  }

  function submitMission() {
    if (!currentMission) return;
    const mission = currentMission;
    const noteText = els.noteInput.value.trim();

    if (mission.requiresPhoto && !draftPhotoDataUrl) {
      showModalError("ミッションに応じた写真を1枚とるか、選んでね！");
      return;
    }
    if (isAiAnalyzing) {
      showModalError("AIが写真を分別中です。あと1〜2秒待ってね！");
      return;
    }
    if (mission.requiresPhoto && draftAiMatch && !draftAiMatch.matched && !els.missionAiOverride.checked) {
      showModalError("AIの判定とちがう写真のようです。撮り直すかチェックを入れて提出してね！");
      return;
    }
    if (mission.requiresNote && noteText.length < 5) {
      showModalError("観察メモを5文字以上で書いてみてね！");
      return;
    }

    let outcomeText = "";
    if (mission.kind === "normal") {
      const areaMeta = AREAS[mission.area];
      state.areaLevels[mission.area] = Math.min(
        areaMeta.maxLevel,
        (state.areaLevels[mission.area] || 0) + 1
      );
      if (!state.completedNormalIds.includes(mission.id)) {
        state.completedNormalIds.push(mission.id);
      }
      outcomeText = `✨ ${mission.growthText}`;
    } else {
      const todayKey = getTodayKey();
      state.coins += mission.coins;
      if (!state.completedDailyByDay[todayKey]) {
        state.completedDailyByDay[todayKey] = [];
      }
      if (!state.completedDailyByDay[todayKey].includes(mission.id)) {
        state.completedDailyByDay[todayKey].push(mission.id);
      }
      outcomeText = `🪙 +${mission.coins} コインをゲット！（合計 ${state.coins} コイン）`;
    }

    state.zukanEntries.push({
      id: mission.id,
      area: mission.area,
      title: mission.title,
      photoDataUrl: draftPhotoDataUrl,
      note: noteText,
      biodiversityBasis: mission.biodiversityBasis,
      completedAt: Date.now()
    });

    markActiveNow();
    saveState();
    closeMissionModal();
    renderAll();

    const pillarInfo = PILLAR_META[mission.pillar] || PILLAR_META.ecosystem;
    els.rewardOutcomeText.textContent = outcomeText;
    els.rewardPillarBadge.textContent = pillarInfo.label;
    els.rewardBasisText.textContent = mission.biodiversityBasis;
    els.rewardFeedback.textContent = `💬 「${noteText.slice(0, 24)}${noteText.length > 24 ? "…" : ""}」の記録を図鑑に残したよ！（このミッションは完了したためリストから消えました）`;
    els.rewardModal.classList.remove("hidden");
  }

  function bindEvents() {
    // 一人一島：島名の変更
    els.btnRenameIsland.addEventListener("click", () => {
      const next = window.prompt("キミの島に好きな名前をつけてね！", state.islandName || "わたしのナチュラ島");
      if (next && next.trim()) {
        state.islandName = next.trim().slice(0, 20);
        saveState();
        renderOverview();
      }
    });

    // マップ上部のクイックエリアタブ
    els.areaQuickTabs.addEventListener("click", (e) => {
      const chip = e.target.closest(".area-tab-chip");
      if (!chip) return;
      selectArea(chip.dataset.area);
    });

    // 右側タブ切り替え
    document.querySelectorAll(".tab-btn").forEach((btn) => {
      btn.addEventListener("click", () => switchTab(btn.dataset.tab));
    });

    // ミッションフィルター
    if (els.missionFilters) {
      els.missionFilters.addEventListener("click", (e) => {
        const chip = e.target.closest(".filter-chip");
        if (!chip) return;
        activeMissionFilter = chip.dataset.mfilter || "all";
        els.missionFilters.querySelectorAll(".filter-chip").forEach((c) => c.classList.toggle("active", c === chip));
        renderMissions();
      });
    }

    // お店フィルター
    els.shopFilters.addEventListener("click", (e) => {
      const chip = e.target.closest(".filter-chip");
      if (!chip) return;
      activeShopType = chip.dataset.stype;
      els.shopFilters.querySelectorAll(".filter-chip").forEach((c) => c.classList.toggle("active", c === chip));
      renderShop();
    });

    // 写真アップロード（ミッション）
    els.photoInput.addEventListener("change", async (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      try {
        draftPhotoDataUrl = await compressImageFile(file);
        els.photoPreview.src = draftPhotoDataUrl;
        els.photoPreviewWrap.classList.remove("hidden");
        els.modalError.classList.add("hidden");
        if (currentMission) runMissionPhotoAi(currentMission);
      } catch (err) {
        showModalError("画像の読み込みに失敗しました。");
      }
    });

    els.btnClearPhoto.addEventListener("click", () => {
      draftPhotoDataUrl = "";
      draftAiResult = null;
      draftAiMatch = null;
      els.photoInput.value = "";
      els.photoPreviewWrap.classList.add("hidden");
      els.missionAiBox.classList.add("hidden");
      els.missionApikeyPrompt.classList.add("hidden");
    });

    els.btnOpenApikey.addEventListener("click", openApiKeySettings);
    els.btnGotoApikey.addEventListener("click", () => {
      closeMissionModal();
      openApiKeySettings();
    });

    els.btnToggleKeyVis.addEventListener("click", () => {
      const isHidden = els.geminiApiKeyInput.type === "password";
      els.geminiApiKeyInput.type = isHidden ? "text" : "password";
      els.btnToggleKeyVis.textContent = isHidden ? "かくす" : "表示";
    });

    els.btnSaveApikey.addEventListener("click", () => {
      const val = els.geminiApiKeyInput.value.trim();
      if (!val) {
        showApikeyFeedback("APIキーを入力してから保存してね。", true);
        return;
      }
      if (AI && AI.setApiKey(val)) {
        showApikeyFeedback("✅ Gemini APIキーをブラウザに保存しました！", false);
      } else {
        showApikeyFeedback("APIキーの保存に失敗しました。", true);
      }
    });

    els.btnClearApikey.addEventListener("click", () => {
      if (AI) AI.clearApiKey();
      els.geminiApiKeyInput.value = "";
      showApikeyFeedback("🗑️ 保存していたAPIキーを削除しました。", false);
    });

    els.noteInput.addEventListener("input", () => {
      els.noteCharCount.textContent = `${els.noteInput.value.trim().length}文字`;
    });

    els.modalClose.addEventListener("click", closeMissionModal);
    els.modalCancel.addEventListener("click", closeMissionModal);
    els.modalSubmit.addEventListener("click", submitMission);
    els.rewardOk.addEventListener("click", () => els.rewardModal.classList.add("hidden"));

    // 専用 AI分別チェッカー（gemini-3.5-flash-lite）
    els.aiTestInput.addEventListener("change", async (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file || !AI) return;
      if (!AI.hasApiKey()) {
        showApikeyFeedback("⚠️ 先に上の入力欄から Gemini APIキーを保存してね！", true);
        els.aiTestInput.value = "";
        els.geminiApiKeyInput.focus();
        return;
      }
      try {
        const dataUrl = await compressImageFile(file);
        els.aiTestPreview.src = dataUrl;
        els.aiTestPreviewWrap.classList.remove("hidden");
        els.aiTestResult.classList.remove("hidden");
        els.aiTestCategoryBadge.className = "ai-category-pill";
        els.aiTestCategoryBadge.textContent = "⏳ Geminiで判別中...";
        els.aiTestTitle.textContent = "gemini-3.5-flash-lite が写真を見ています…";
        els.aiTestReason.textContent = "";
        els.aiTestEcoMsg.textContent = "";

        await new Promise((resolve) => {
          if (els.aiTestPreview.complete) resolve();
          else els.aiTestPreview.onload = resolve;
        });

        const res = await AI.classifyImageElement(els.aiTestPreview);
        renderAiResultCard(res);
      } catch (err) {
        els.aiTestCategoryBadge.className = "ai-category-pill ai-badge-waste";
        els.aiTestCategoryBadge.textContent = "⚠️ 判別エラー";
        els.aiTestTitle.textContent = err && err.code === "INVALID_API_KEY"
          ? "APIキーが無効です。正しいGemini APIキーを確認してね。"
          : `Gemini APIエラー: ${err.message || "通信に失敗しました"}`;
        els.aiTestReason.textContent = "";
        els.aiTestEcoMsg.textContent = "";
      } finally {
        els.aiTestInput.value = "";
      }
    });

    // セーブモーダル
    els.btnOpenSave.addEventListener("click", () => {
      updateSaveStatusUI();
      els.saveFeedback.classList.add("hidden");
      els.saveModal.classList.remove("hidden");
    });
    els.saveClose.addEventListener("click", () => els.saveModal.classList.add("hidden"));
    els.btnManualSave.addEventListener("click", () => {
      const ok = saveState();
      if (ok) {
        els.statSaveBadge.textContent = "保存済!";
        setTimeout(() => { els.statSaveBadge.textContent = "セーブ"; }, 2000);
        showSaveFeedback("✅ ブラウザにセーブしました！", false);
      } else {
        showSaveFeedback("セーブに失敗しました。", true);
      }
    });
    els.btnExportFile.addEventListener("click", () => {
      saveState();
      const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "natura-island-save.json";
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      showSaveFeedback("📤 セーブファイルをダウンロードしました！", false);
    });
    els.importFileInput.addEventListener("change", (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        applyImportedSaveData(String(reader.result || ""));
        els.importFileInput.value = "";
      };
      reader.readAsText(file);
    });
    els.btnCopySavecode.addEventListener("click", async () => {
      saveState();
      const code = JSON.stringify(state);
      els.savecodeInput.value = code;
      try {
        await navigator.clipboard.writeText(code);
        showSaveFeedback("📋 セーブコードをコピーしました！", false);
      } catch (err) {
        showSaveFeedback("下の欄のコードをコピーしてね！", false);
      }
    });
    els.btnLoadSavecode.addEventListener("click", () => {
      const raw = els.savecodeInput.value.trim();
      if (!raw) return showSaveFeedback("コードを貼り付けてね！", true);
      applyImportedSaveData(raw);
    });
    els.btnManualReset.addEventListener("click", () => {
      if (!window.confirm("本当にすべてのデータを消して最初からやり直しますか？")) return;
      state = createDefaultState();
      isGameOverOpen = false;
      saveState();
      renderAll();
      showSaveFeedback("🔄 データを初期化しました。", false);
    });

    // 時間経過＆災害テストモーダル
    els.btnOpenTimetravel.addEventListener("click", () => {
      renderOverview();
      els.timetravelModal.classList.remove("hidden");
    });
    els.timetravelClose.addEventListener("click", () => els.timetravelModal.classList.add("hidden"));

    els.btnNextDaily.addEventListener("click", () => {
      state.dailyOffsetDays = (state.dailyOffsetDays || 0) + 1;
      saveState();
      renderAll();
    });

    document.querySelectorAll("[data-set-days]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const targetDays = Number(btn.dataset.setDays);
        state.lastActiveAt = Date.now();
        state.simulatedOffsetMs = targetDays * DAY_MS;
        saveState();
        renderAll();
      });
    });

    els.btnResetTime.addEventListener("click", () => {
      markActiveNow();
      saveState();
      renderAll();
    });

    els.btnRestartGame.addEventListener("click", () => {
      state = createDefaultState();
      isGameOverOpen = false;
      saveState();
      els.gameoverModal.classList.add("hidden");
      renderAll();
    });
  }

  bindEvents();
  renderAll();

  if (AI) {
    els.geminiApiKeyInput.value = AI.getApiKey();
    AI.onStatusChange((status) => {
      const isReady = status === "ready";
      if (els.aiEngineBadge) {
        els.aiEngineBadge.textContent = isReady
          ? `✅ gemini-3.5-flash-lite 接続準備OK`
          : "🔑 APIキー未設定";
      }
      if (els.statApikeyBadge) {
        els.statApikeyBadge.textContent = isReady ? "Gemini準備OK" : "APIキー未設定";
      }
      if (els.btnOpenApikey) {
        els.btnOpenApikey.classList.toggle("ready", isReady);
      }
    });
  }

  setInterval(renderOverview, 60 * 1000);
})();
