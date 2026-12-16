(function (global) {
  "use strict";

  const API_KEY_STORAGE = "natura_island_gemini_api_key_v1";
  const GEMINI_MODEL = "gemini-3.5-flash-lite";
  const INTERACTIONS_ENDPOINT = "https://generativelanguage.googleapis.com/v1beta/interactions";

  const AI_CATEGORIES = {
    pet_bottle: {
      id: "pet_bottle",
      label: "🥤 ペットボトル・飲み物容器",
      short: "ペットボトル",
      badgeClass: "ai-badge-plastic",
      ecoMessage:
        "ペットボトルなどのプラスチックは自然の中でほとんど分解されません。マイボトルを持ち歩いたり、正しくリサイクルしたりすることで、海や川の生き物を守れるよ！"
    },
    waste: {
      id: "waste",
      label: "🛍️ 人工物・日用品・ごみ",
      short: "人工物・日用品",
      badgeClass: "ai-badge-waste",
      ecoMessage:
        "マイバッグや日用品・包装・窓の設備など、人の暮らしに関わる人工物の仲間だよ。環境にやさしい商品選びやごみ削減・ポイ捨てゼロにつなげよう！"
    },
    veggie_food: {
      id: "veggie_food",
      label: "🥬 野菜・くだもの・食べ物",
      short: "野菜・食べ物",
      badgeClass: "ai-badge-veggie",
      ecoMessage:
        "私たちが毎日いただく植物や農作物の仲間だね！豊かな土の微生物や、花粉を運ぶミツバチなど、たくさんの生き物のつながりのおかげで育っているよ。"
    },
    creature: {
      id: "creature",
      label: "🦋 生き物（虫・鳥・魚・動物）",
      short: "生き物",
      badgeClass: "ai-badge-creature",
      ecoMessage:
        "地球でともに暮らす大切な生き物の仲間だよ！どこに住んでいて、何を食べているのか観察してみよう。"
    },
    plant_nature: {
      id: "plant_nature",
      label: "🌱 植物・花・木・自然",
      short: "植物・自然",
      badgeClass: "ai-badge-nature",
      ecoMessage:
        "太陽の光から栄養と酸素をつくり、虫や鳥のすみかになる大切な自然の仲間だよ！街の中にも小さな緑が増えると生き物が暮らしやすくなるよ。"
    }
  };

  const statusListeners = [];

  function getApiKey() {
    try {
      return (localStorage.getItem(API_KEY_STORAGE) || "").trim();
    } catch (err) {
      return "";
    }
  }

  function hasApiKey() {
    return getApiKey().length > 0;
  }

  function notifyStatus() {
    const status = hasApiKey() ? "ready" : "no_key";
    statusListeners.forEach((fn) => {
      try {
        fn(status);
      } catch (e) {
        // ignore listener errors
      }
    });
  }

  function setApiKey(key) {
    const trimmed = String(key || "").trim();
    try {
      if (trimmed) {
        localStorage.setItem(API_KEY_STORAGE, trimmed);
      } else {
        localStorage.removeItem(API_KEY_STORAGE);
      }
      notifyStatus();
      return true;
    } catch (err) {
      return false;
    }
  }

  function clearApiKey() {
    return setApiKey("");
  }

  function onStatusChange(fn) {
    statusListeners.push(fn);
    fn(hasApiKey() ? "ready" : "no_key");
  }

  // 画像要素またはData URLから { mimeType, base64Data } を取得
  function imageElementToBase64(imgEl) {
    const src = imgEl && imgEl.src ? imgEl.src : "";
    const match = src.match(/^data:([^;]+);base64,(.+)$/);
    if (match) {
      return { mimeType: match[1], base64Data: match[2] };
    }

    const w = imgEl.naturalWidth || imgEl.width || 480;
    const h = imgEl.naturalHeight || imgEl.height || 360;
    const canvas = document.createElement("canvas");
    canvas.width = w;
    canvas.height = h;
    canvas.getContext("2d").drawImage(imgEl, 0, 0, w, h);
    const jpegUrl = canvas.toDataURL("image/jpeg", 0.85);
    const jpegMatch = jpegUrl.match(/^data:([^;]+);base64,(.+)$/);
    return { mimeType: jpegMatch[1], base64Data: jpegMatch[2] };
  }

  // Interactions API レスポンスからテキストを取り出す
  function extractTextFromInteraction(data) {
    if (!data || typeof data !== "object") return "";
    if (typeof data.output_text === "string" && data.output_text.trim()) {
      return data.output_text;
    }

    if (Array.isArray(data.outputs)) {
      for (let i = data.outputs.length - 1; i >= 0; i--) {
        const out = data.outputs[i];
        if (out && typeof out.text === "string" && out.text.trim()) {
          return out.text;
        }
        if (out && Array.isArray(out.content)) {
          const texts = out.content.filter((c) => c && c.type === "text" && c.text).map((c) => c.text);
          if (texts.length > 0) return texts.join("\n");
        }
      }
    }

    if (Array.isArray(data.steps)) {
      for (let i = data.steps.length - 1; i >= 0; i--) {
        const step = data.steps[i];
        if (step && step.type === "model_output" && Array.isArray(step.content)) {
          const texts = step.content.filter((c) => c && c.type === "text" && c.text).map((c) => c.text);
          if (texts.length > 0) return texts.join("\n");
        }
      }
    }

    return "";
  }

  function parseJsonResponse(rawText) {
    const cleaned = String(rawText || "")
      .replace(/^```(?:json)?\s*/i, "")
      .replace(/\s*```$/i, "")
      .trim();
    const start = cleaned.indexOf("{");
    const end = cleaned.lastIndexOf("}");
    const jsonSlice = start >= 0 && end > start ? cleaned.slice(start, end + 1) : cleaned;
    return JSON.parse(jsonSlice);
  }

  async function callGeminiInteractions(apiKey, payload) {
    const res = await fetch(INTERACTIONS_ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-goog-api-key": apiKey
      },
      body: JSON.stringify(payload)
    });
    return res;
  }

  async function classifyImageElement(imgEl) {
    const apiKey = getApiKey();
    if (!apiKey) {
      const err = new Error("Gemini APIキーが設定されていません。");
      err.code = "NO_API_KEY";
      throw err;
    }

    const { mimeType, base64Data } = imageElementToBase64(imgEl);

    const promptText = [
      "あなたは子どもや初心者向けの生物多様性学習アプリのAI判定係です。",
      "この写真に写っている主なものを判別し、必ず指定のJSON形式で返してください。",
      "",
      "categoryId は次の5つから最も当てはまる1つを選んでください：",
      '- "pet_bottle": ペットボトル・プラスチック製飲料ボトル・水筒・飲み物容器',
      '- "waste": ペットボトル以外の人工物・日用品・ごみ（マイバッグ、洗剤ボトル、石けん、窓・庇・カーテン・すだれ、プラスチック袋・包装、農具、電子機器など）',
      '- "veggie_food": 野菜・くだもの・きのこ・魚介類・加工食品・料理などの食べ物',
      '- "creature": 生き物（てんとう虫・クモ・昆虫・チョウ・ハチ・鳥・魚・カニ・動物など）',
      '- "plant_nature": 植物・花・木・雑草・落ち葉・掘り返した土・畑・川や海などの自然風景',
      "",
      "項目：",
      '- categoryId: 上記5つのいずれか',
      '- itemName: 写っているもののわかりやすい日本語名（例: "ペットボトル", "ミニトマト", "モンシロチョウ"）',
      '- confidence: 確信度（0〜100の整数）',
      '- reason: なぜそのように判別したか、子どもにもわかるやさしい日本語1文',
      '- biodiversityNote: この写真のものと生物多様性のつながりを教えるやさしい日本語1〜2文'
    ].join("\n");

    const basePayload = {
      model: GEMINI_MODEL,
      store: false,
      input: [
        { type: "text", text: promptText },
        { type: "image", data: base64Data, mime_type: mimeType }
      ]
    };

    const structuredPayload = {
      ...basePayload,
      response_format: {
        type: "text",
        mime_type: "application/json",
        schema: {
          type: "object",
          properties: {
            categoryId: {
              type: "string",
              enum: ["pet_bottle", "waste", "veggie_food", "creature", "plant_nature"]
            },
            itemName: { type: "string" },
            confidence: { type: "integer" },
            reason: { type: "string" },
            biodiversityNote: { type: "string" }
          },
          required: ["categoryId", "itemName", "confidence", "reason", "biodiversityNote"]
        }
      }
    };

    let response = await callGeminiInteractions(apiKey, structuredPayload);

    // response_format 形状で400が返る環境向けに JSON 指示のみでフォールバックリトライ
    if (response.status === 400) {
      response = await callGeminiInteractions(apiKey, basePayload);
    }

    if (!response.ok) {
      let errMsg = `Gemini APIエラー (HTTP ${response.status})`;
      try {
        const errBody = await response.json();
        if (errBody && errBody.error && errBody.error.message) {
          errMsg = errBody.error.message;
        }
      } catch (e) {
        // ignore parse failure
      }
      const err = new Error(errMsg);
      err.code = response.status === 401 || response.status === 403 ? "INVALID_API_KEY" : "API_ERROR";
      throw err;
    }

    const data = await response.json();
    const rawText = extractTextFromInteraction(data);
    const parsed = parseJsonResponse(rawText);

    const categoryId = AI_CATEGORIES[parsed.categoryId] ? parsed.categoryId : "waste";
    const category = AI_CATEGORIES[categoryId];

    return {
      categoryId,
      category,
      topLabelJp: String(parsed.itemName || category.short),
      confidence: Math.max(1, Math.min(100, Math.round(Number(parsed.confidence) || 85))),
      reason: String(parsed.reason || ""),
      biodiversityNote: String(parsed.biodiversityNote || category.ecoMessage),
      model: GEMINI_MODEL
    };
  }

  const THEME_EXPECTED_CATEGORIES = {
    sea_plastic: ["pet_bottle", "waste"],
    sea_acidification: ["plant_nature", "creature", "veggie_food"],
    city_light: ["waste", "plant_nature", "creature"],
    city_ecomark: ["waste", "veggie_food", "pet_bottle"],
    city_native: ["plant_nature", "creature"],
    city_localfood: ["veggie_food", "plant_nature", "creature"],
    forest_compost: ["plant_nature", "creature", "waste"],
    forest_volunteer: ["plant_nature", "creature", "waste"],
    forest_organic: ["veggie_food", "plant_nature", "creature"]
  };

  function getExpectedCategoriesForMission(mission) {
    if (!mission) return [];
    if (Array.isArray(mission.expectedCategories) && mission.expectedCategories.length > 0) {
      return mission.expectedCategories;
    }
    if (mission.theme && THEME_EXPECTED_CATEGORIES[mission.theme]) {
      return THEME_EXPECTED_CATEGORIES[mission.theme];
    }
    if (mission.area === "city") {
      return ["veggie_food", "plant_nature", "creature", "waste"];
    }
    if (mission.area === "sea") {
      return ["pet_bottle", "waste", "plant_nature", "creature", "veggie_food"];
    }
    if (mission.area === "mountain") {
      return ["plant_nature", "creature", "veggie_food", "waste"];
    }
    return ["veggie_food", "plant_nature", "creature", "waste", "pet_bottle"];
  }

  function evaluateMissionMatch(mission, aiResult) {
    if (!mission || !aiResult) return { matched: true, message: "" };
    const expected = getExpectedCategoriesForMission(mission);
    const matched = expected.includes(aiResult.categoryId);

    if (matched) {
      return {
        matched: true,
        message: `✅ Gemini判定：「${aiResult.topLabelJp}（${aiResult.category.short}）」はこのミッションにぴったりだね！`
      };
    }

    if (aiResult.categoryId === "pet_bottle") {
      return {
        matched: false,
        message: `⚠️ Geminiは「🥤 ${aiResult.topLabelJp}（ペットボトル・容器）」と判定したよ！${mission.photoHint ? `このミッションでは「${mission.photoHint}」の写真がおすすめだよ。` : "このミッションには合わないかも？（※マイボトルやごみ分別・容器探しミッションならOK！）"}`
      };
    }

    return {
      matched: false,
      message: `⚠️ Geminiは「${aiResult.category.label} / ${aiResult.topLabelJp}」と判定したよ。${mission.photoHint ? `「${mission.photoHint}」の写真か確認してね。` : "ミッション内容と合っているか確認してね。"}`
    };
  }

  global.BIODIVERSITY_AI = {
    GEMINI_MODEL,
    AI_CATEGORIES,
    getApiKey,
    setApiKey,
    clearApiKey,
    hasApiKey,
    onStatusChange,
    classifyImageElement,
    evaluateMissionMatch
  };
})(window);
