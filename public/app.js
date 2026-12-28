const DAILY_VALUES_DEFAULT = {
  calories: 2000,
  protein: 50,
  carbs: 275,
  fiber: 28,
  sugar: 50,
  fat: 78,
  saturatedFat: 20,
  sodium: 2300,
  vitaminC: 90,
  vitaminA: 900,
  potassium: 4700,
  calcium: 1300,
  iron: 18,
  magnesium: 420,
  folate: 400
};

const STORAGE_KEY_LOG = "nutrilens_daily_log_v1";
const STORAGE_KEY_GOAL = "nutrilens_calorie_goal_v1";

const state = {
  visionMode: "on-device",
  labelMap: {},
  dailyValues: DAILY_VALUES_DEFAULT,
  allFoods: [],
  mobilenetModel: null,
  mobilenetPromise: null,
  stream: null,
  facingMode: "environment",
  currentImageSrc: null,
  currentFood: null,
  currentGrams: 100,
  currentConfidence: null,
  candidates: [],
  log: [],
  calorieGoal: 2000
};

// ── DOM Elements ─────────────────────────────────────────────
const el = {
  visionStatus: document.getElementById("vision-status"),
  visionStatusText: document.getElementById("vision-status-text"),
  searchInput: document.getElementById("food-search-input"),
  searchResults: document.getElementById("search-results"),
  logJumpBtn: document.getElementById("log-jump-btn"),
  logCountBadge: document.getElementById("log-count-badge"),

  dropZone: document.getElementById("drop-zone"),
  stageEmpty: document.getElementById("stage-empty"),
  cameraVideo: document.getElementById("camera-video"),
  previewImage: document.getElementById("preview-image"),
  captureCanvas: document.getElementById("capture-canvas"),
  cameraHud: document.getElementById("camera-hud"),
  scanOverlay: document.getElementById("scan-overlay"),
  scanLabel: document.getElementById("scan-label"),
  cameraError: document.getElementById("camera-error"),

  openCameraBtn: document.getElementById("open-camera-btn"),
  flipCameraBtn: document.getElementById("flip-camera-btn"),
  shutterBtn: document.getElementById("shutter-btn"),
  closeCameraBtn: document.getElementById("close-camera-btn"),
  fileUploadInput: document.getElementById("file-upload-input"),

  matchesRow: document.getElementById("matches-row"),
  matchesChips: document.getElementById("matches-chips"),
  samplesGrid: document.getElementById("samples-grid"),

  resultsWelcome: document.getElementById("results-welcome"),
  resultsBody: document.getElementById("results-body"),
  foodCategory: document.getElementById("food-category"),
  foodGi: document.getElementById("food-gi"),
  foodConfidence: document.getElementById("food-confidence"),
  foodName: document.getElementById("food-name"),
  foodServingDesc: document.getElementById("food-serving-desc"),
  addToLogBtn: document.getElementById("add-to-log-btn"),

  gramsSlider: document.getElementById("grams-slider"),
  gramsInput: document.getElementById("grams-input"),
  presetBtns: Array.from(document.querySelectorAll(".preset-btn")),

  segCarbs: document.getElementById("seg-carbs"),
  segProtein: document.getElementById("seg-protein"),
  segFat: document.getElementById("seg-fat"),
  statCalories: document.getElementById("stat-calories"),
  statCarbs: document.getElementById("stat-carbs"),
  dvCarbs: document.getElementById("dv-carbs"),
  statProtein: document.getElementById("stat-protein"),
  dvProtein: document.getElementById("dv-protein"),
  statFat: document.getElementById("stat-fat"),
  dvFat: document.getElementById("dv-fat"),
  statFiber: document.getElementById("stat-fiber"),
  dvFiber: document.getElementById("dv-fiber"),
  statSugar: document.getElementById("stat-sugar"),
  dvSugar: document.getElementById("dv-sugar"),

  highlightsRow: document.getElementById("highlights-row"),
  nutritionTip: document.getElementById("nutrition-tip"),
  microGrid: document.getElementById("micro-grid"),
  statWater: document.getElementById("stat-water"),
  statSatFat: document.getElementById("stat-satfat"),
  statSodium: document.getElementById("stat-sodium"),

  dailyLogSection: document.getElementById("daily-log-section"),
  calorieGoalInput: document.getElementById("calorie-goal-input"),
  clearLogBtn: document.getElementById("clear-log-btn"),
  logTotalKcal: document.getElementById("log-total-kcal"),
  logGoalDisplay: document.getElementById("log-goal-display"),
  goalBarFill: document.getElementById("goal-bar-fill"),
  logKcalRemaining: document.getElementById("log-kcal-remaining"),
  logTotalProtein: document.getElementById("log-total-protein"),
  logTotalCarbs: document.getElementById("log-total-carbs"),
  logTotalFat: document.getElementById("log-total-fat"),
  logTotalFiber: document.getElementById("log-total-fiber"),
  logItemsList: document.getElementById("log-items-list"),

  toast: document.getElementById("toast")
};

// ── Init ─────────────────────────────────────────────────────
async function init() {
  loadPersistedLog();
  renderDailyLog();
  bindEvents();

  try {
    const [cfgRes, foodsRes] = await Promise.all([
      fetch("/api/config"),
      fetch("/api/foods")
    ]);
    if (cfgRes.ok) {
      const cfg = await cfgRes.json();
      state.visionMode = cfg.visionMode || "on-device";
      state.labelMap = cfg.labelMap || {};
      state.dailyValues = cfg.dailyValues || DAILY_VALUES_DEFAULT;
      const countEl = document.getElementById("welcome-food-count");
      if (countEl && cfg.foodCount) countEl.textContent = String(cfg.foodCount);
      setStatus(
        state.visionMode === "gemini" ? "Smart Vision ready" : "On-device camera ready",
        false
      );
    }
    if (foodsRes.ok) {
      const data = await foodsRes.json();
      state.allFoods = data.foods || [];
    }
  } catch {
    setStatus("Ready to scan", false);
  }
}

function setStatus(text, busy = false) {
  el.visionStatusText.textContent = text;
  el.visionStatus.classList.toggle("busy", busy);
}

let toastTimer = null;
function showToast(msg) {
  el.toast.textContent = msg;
  el.toast.classList.remove("hidden");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.toast.classList.add("hidden"), 2600);
}

// ── Event Binding ────────────────────────────────────────────
function bindEvents() {
  el.openCameraBtn.addEventListener("click", () => startCamera());
  el.closeCameraBtn.addEventListener("click", () => stopCamera());
  el.flipCameraBtn.addEventListener("click", async () => {
    state.facingMode = state.facingMode === "environment" ? "user" : "environment";
    await startCamera();
  });
  el.shutterBtn.addEventListener("click", () => captureFromCamera());

  el.fileUploadInput.addEventListener("change", (e) => {
    const file = e.target.files?.[0];
    if (file) handleImageFile(file);
    e.target.value = "";
  });

  // Drag & drop upload
  ["dragenter", "dragover"].forEach((evt) => {
    el.dropZone.addEventListener(evt, (e) => {
      e.preventDefault();
      el.dropZone.classList.add("drag-active");
    });
  });
  ["dragleave", "drop"].forEach((evt) => {
    el.dropZone.addEventListener(evt, (e) => {
      e.preventDefault();
      el.dropZone.classList.remove("drag-active");
    });
  });
  el.dropZone.addEventListener("drop", (e) => {
    const file = e.dataTransfer?.files?.[0];
    if (file && file.type.startsWith("image/")) {
      handleImageFile(file);
    }
  });

  // Quick sample buttons
  el.samplesGrid.addEventListener("click", async (e) => {
    const btn = e.target.closest(".sample-tile");
    if (!btn) return;
    const sampleId = btn.dataset.sampleId;
    const sampleSrc = btn.dataset.sampleSrc;
    stopCamera();
    showPreview(sampleSrc);
    await analyzeImageSrc(sampleSrc, { hintId: sampleId });
  });

  // Serving size controls
  el.gramsSlider.addEventListener("input", () => {
    state.currentGrams = Number(el.gramsSlider.value) || 100;
    el.gramsInput.value = String(state.currentGrams);
    clearPresetActive();
    renderActiveNutrition();
  });
  el.gramsInput.addEventListener("input", () => {
    const val = Math.max(1, Math.min(2000, Number(el.gramsInput.value) || 1));
    state.currentGrams = val;
    el.gramsSlider.value = String(Math.min(600, val));
    clearPresetActive();
    renderActiveNutrition();
  });
  el.presetBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      if (!state.currentFood) return;
      const mult = Number(btn.dataset.mult) || 1;
      const base = state.currentFood.serving?.grams || 100;
      state.currentGrams = Math.max(1, Math.round(base * mult));
      el.gramsInput.value = String(state.currentGrams);
      el.gramsSlider.value = String(Math.min(600, state.currentGrams));
      el.presetBtns.forEach((b) => b.classList.toggle("active", b === btn));
      renderActiveNutrition();
    });
  });

  // Add to Daily Log
  el.addToLogBtn.addEventListener("click", addCurrentFoodToLog);
  el.logJumpBtn.addEventListener("click", () => {
    el.dailyLogSection.scrollIntoView({ behavior: "smooth" });
  });
  el.calorieGoalInput.addEventListener("change", () => {
    const val = Math.max(1000, Math.min(5000, Number(el.calorieGoalInput.value) || 2000));
    state.calorieGoal = val;
    el.calorieGoalInput.value = String(val);
    savePersistedLog();
    renderDailyLog();
  });
  el.clearLogBtn.addEventListener("click", () => {
    state.log = [];
    savePersistedLog();
    renderDailyLog();
    showToast("Cleared today's log");
  });

  // Manual search bar
  let searchTimer = null;
  el.searchInput.addEventListener("input", () => {
    clearTimeout(searchTimer);
    const q = el.searchInput.value.trim();
    if (!q) {
      el.searchResults.classList.add("hidden");
      return;
    }
    searchTimer = setTimeout(() => runFoodSearch(q), 180);
  });
  document.addEventListener("click", (e) => {
    if (!e.target.closest(".search-trigger-wrap")) {
      el.searchResults.classList.add("hidden");
    }
  });
}

function clearPresetActive() {
  el.presetBtns.forEach((b) => b.classList.remove("active"));
}

// ── Camera Control ───────────────────────────────────────────
async function startCamera() {
  el.cameraError.classList.add("hidden");
  stopCamera();

  if (!navigator.mediaDevices?.getUserMedia) {
    el.cameraError.textContent =
      "Live camera preview isn't available in this browser. Use Upload Photo instead.";
    el.cameraError.classList.remove("hidden");
    return;
  }

  try {
    const stream = await navigator.mediaDevices.getUserMedia({
      video: { facingMode: state.facingMode, width: { ideal: 1280 }, height: { ideal: 960 } },
      audio: false
    });
    state.stream = stream;
    el.cameraVideo.srcObject = stream;
    el.cameraVideo.classList.remove("hidden");
    el.cameraHud.classList.remove("hidden");
    el.previewImage.classList.add("hidden");
    el.stageEmpty.classList.add("hidden");
    setStatus("Camera live", false);
  } catch (err) {
    el.cameraError.textContent =
      err?.name === "NotAllowedError"
        ? "Camera permission denied. Allow camera access or upload a photo."
        : "Could not start the camera. You can upload or drop any food photo.";
    el.cameraError.classList.remove("hidden");
  }
}

function stopCamera() {
  if (state.stream) {
    state.stream.getTracks().forEach((t) => t.stop());
    state.stream = null;
  }
  el.cameraVideo.srcObject = null;
  el.cameraVideo.classList.add("hidden");
  el.cameraHud.classList.add("hidden");
}

function captureFromCamera() {
  const video = el.cameraVideo;
  if (!video.videoWidth) return;

  const maxDim = 900;
  const ratio = Math.min(1, maxDim / Math.max(video.videoWidth, video.videoHeight));
  const w = Math.round(video.videoWidth * ratio);
  const h = Math.round(video.videoHeight * ratio);

  el.captureCanvas.width = w;
  el.captureCanvas.height = h;
  const ctx = el.captureCanvas.getContext("2d");
  ctx.drawImage(video, 0, 0, w, h);

  const dataUrl = el.captureCanvas.toDataURL("image/jpeg", 0.86);
  stopCamera();
  showPreview(dataUrl);
  analyzeImageSrc(dataUrl);
}

function handleImageFile(file) {
  const reader = new FileReader();
  reader.onload = () => {
    const rawDataUrl = reader.result;
    if (typeof rawDataUrl !== "string") return;
    stopCamera();
    showPreview(rawDataUrl);
    analyzeImageSrc(rawDataUrl);
  };
  reader.readAsDataURL(file);
}

function showPreview(src) {
  state.currentImageSrc = src;
  el.previewImage.src = src;
  el.previewImage.classList.remove("hidden");
  el.stageEmpty.classList.add("hidden");
  el.cameraError.classList.add("hidden");
}

// ── Identification Pipeline ──────────────────────────────────
async function analyzeImageSrc(src, options = {}) {
  el.scanOverlay.classList.remove("hidden");
  el.scanLabel.textContent = "Identifying food item…";
  setStatus("Analyzing photo…", true);

  try {
    // 1. Try server-side Smart Vision if enabled and source is a data URL
    if (state.visionMode === "gemini" && src.startsWith("data:image/")) {
      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ imageBase64: src })
      });
      if (res.ok) {
        const data = await res.json();
        if (data.mode === "gemini" && data.food) {
          const candidates = [
            { label: data.food.name, food: data.food, confidence: data.confidence },
            ...(data.alternates || []).map((name) => ({
              label: name,
              food: matchClientFood(name),
              confidence: null
            })).filter((c) => c.food)
          ];
          applyIdentifiedFood(data.food, data.confidence, candidates);
          return;
        }
      }
    }

    // 2. If sample photo was tapped, resolve immediately for snappy experience
    if (options.hintId) {
      const hintFood = state.allFoods.find((f) => f.id === options.hintId);
      if (hintFood) {
        await new Promise((r) => setTimeout(r, 420));
        const alts = state.allFoods
          .filter((f) => f.category === hintFood.category && f.id !== hintFood.id)
          .slice(0, 2)
          .map((f) => ({ label: f.name, food: f, confidence: null }));
        applyIdentifiedFood(hintFood, 0.96, [
          { label: hintFood.name, food: hintFood, confidence: 0.96 },
          ...alts
        ]);
        return;
      }
    }

    // 3. On-device MobileNet classification
    el.scanLabel.textContent = "Running on-device recognition…";
    const predictions = await classifyWithMobileNet(el.previewImage);

    const mappedCandidates = [];
    const seenIds = new Set();

    for (const pred of predictions) {
      const rawTerms = pred.className.toLowerCase().split(",").map((s) => s.trim());
      for (const term of rawTerms) {
        const matched = matchClientFood(term);
        if (matched && !seenIds.has(matched.id)) {
          seenIds.add(matched.id);
          mappedCandidates.push({
            label: matched.name,
            food: matched,
            confidence: pred.probability
          });
          break;
        }
      }
    }

    if (mappedCandidates.length > 0) {
      const best = mappedCandidates[0];
      applyIdentifiedFood(best.food, best.confidence, mappedCandidates.slice(0, 3));
      return;
    }

    // No exact food class matched from MobileNet — gracefully prompt search
    const topLabel = predictions[0]?.className?.split(",")[0] || "this item";
    el.matchesRow.classList.add("hidden");
    showToast(`Detected "${topLabel}" — pick or search the food below`);
    el.searchInput.value = topLabel;
    runFoodSearch(topLabel);
    setStatus("Pick a match from search", false);
  } catch (err) {
    console.warn("Analysis fallback:", err);
    showToast("Could not auto-identify photo. Try searching the food name above.");
    setStatus("Ready to search", false);
  } finally {
    el.scanOverlay.classList.add("hidden");
  }
}

async function classifyWithMobileNet(imgEl) {
  if (!window.mobilenet) {
    throw new Error("On-device vision model unavailable");
  }
  if (!state.mobilenetModel) {
    if (!state.mobilenetPromise) {
      state.mobilenetPromise = window.mobilenet.load({ version: 2, alpha: 1.0 });
    }
    state.mobilenetModel = await state.mobilenetPromise;
  }
  // Ensure image is decoded
  if (!imgEl.complete) {
    await new Promise((resolve, reject) => {
      imgEl.onload = resolve;
      imgEl.onerror = reject;
    });
  }
  return state.mobilenetModel.classify(imgEl, 5);
}

function matchClientFood(query) {
  if (!query || !state.allFoods.length) return null;
  const q = String(query).toLowerCase().trim();

  // Check server-provided ImageNet label map first
  for (const [label, foodId] of Object.entries(state.labelMap)) {
    if (q === label || q.includes(label)) {
      const found = state.allFoods.find((f) => f.id === foodId);
      if (found) return found;
    }
  }

  return (
    state.allFoods.find(
      (f) =>
        f.id === q ||
        f.name.toLowerCase() === q ||
        f.aliases.some((a) => a.toLowerCase() === q)
    ) ||
    state.allFoods.find(
      (f) =>
        f.name.toLowerCase().includes(q) ||
        q.includes(f.name.toLowerCase()) ||
        f.aliases.some((a) => a.toLowerCase().includes(q) || q.includes(a.toLowerCase()))
    ) ||
    null
  );
}

function applyIdentifiedFood(food, confidence = null, candidates = []) {
  state.currentFood = food;
  state.currentConfidence = confidence;
  state.currentGrams = food.serving?.grams || 100;
  state.candidates = candidates;

  el.gramsInput.value = String(state.currentGrams);
  el.gramsSlider.value = String(Math.min(600, state.currentGrams));
  el.presetBtns.forEach((b) => b.classList.toggle("active", b.dataset.mult === "1"));

  renderMatchChips();
  renderActiveNutrition();
  setStatus(`Identified ${food.name}`, false);
}

function renderMatchChips() {
  if (!state.candidates || state.candidates.length <= 1) {
    el.matchesRow.classList.add("hidden");
    return;
  }
  el.matchesRow.classList.remove("hidden");
  el.matchesChips.innerHTML = "";
  state.candidates.forEach((c) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "match-chip" + (c.food.id === state.currentFood?.id ? " active" : "");
    btn.textContent =
      c.confidence != null
        ? `${c.label} · ${Math.round(c.confidence * 100)}%`
        : c.label;
    btn.addEventListener("click", () => {
      applyIdentifiedFood(c.food, c.confidence, state.candidates);
    });
    el.matchesChips.appendChild(btn);
  });
}

// ── Nutrition Rendering ──────────────────────────────────────
function computeScaled(food, grams) {
  const factor = Math.max(1, grams) / 100;
  const p = food.per100g;
  const dvRef = state.dailyValues;

  const r1 = (v) => Math.round((Number(v) || 0) * factor * 10) / 10;
  const rInt = (v) => Math.round((Number(v) || 0) * factor);
  const pct = (val, ref) => Math.min(999, Math.round((val / ref) * 100));

  const n = {
    calories: rInt(p.calories),
    protein: r1(p.protein),
    carbs: r1(p.carbs),
    fiber: r1(p.fiber),
    sugar: r1(p.sugar),
    fat: r1(p.fat),
    saturatedFat: r1(p.saturatedFat),
    sodium: rInt(p.sodium),
    vitaminC: r1(p.vitaminC),
    vitaminA: rInt(p.vitaminA),
    potassium: rInt(p.potassium),
    calcium: rInt(p.calcium),
    iron: r1(p.iron),
    magnesium: rInt(p.magnesium),
    folate: rInt(p.folate),
    water: Math.round(p.water || 0)
  };

  const dv = {
    protein: pct(n.protein, dvRef.protein),
    carbs: pct(n.carbs, dvRef.carbs),
    fiber: pct(n.fiber, dvRef.fiber),
    sugar: pct(n.sugar, dvRef.sugar),
    fat: pct(n.fat, dvRef.fat),
    vitaminC: pct(n.vitaminC, dvRef.vitaminC),
    vitaminA: pct(n.vitaminA, dvRef.vitaminA),
    potassium: pct(n.potassium, dvRef.potassium),
    calcium: pct(n.calcium, dvRef.calcium),
    iron: pct(n.iron, dvRef.iron),
    magnesium: pct(n.magnesium, dvRef.magnesium),
    folate: pct(n.folate, dvRef.folate),
    sodium: pct(n.sodium, dvRef.sodium)
  };

  return { n, dv };
}

function renderActiveNutrition() {
  const food = state.currentFood;
  if (!food) return;

  el.resultsWelcome.classList.add("hidden");
  el.resultsBody.classList.remove("hidden");

  const { n, dv } = computeScaled(food, state.currentGrams);

  el.foodCategory.textContent = food.category;
  el.foodGi.textContent = `${food.glycemic || "Medium"} GI`;
  if (state.currentConfidence != null) {
    el.foodConfidence.textContent = `${Math.round(state.currentConfidence * 100)}% match`;
    el.foodConfidence.classList.remove("hidden");
  } else {
    el.foodConfidence.classList.add("hidden");
  }

  el.foodName.textContent = food.name;
  const baseGrams = food.serving?.grams || 100;
  const baseLabel = food.serving?.label || "1 serving";
  const ratio = state.currentGrams / baseGrams;
  let servingPrefix = baseLabel;
  if (Math.abs(ratio - 1) > 0.03) {
    const rounded = Math.round(ratio * 10) / 10;
    servingPrefix = `${rounded}× (${baseLabel})`;
  }
  el.foodServingDesc.textContent = `${servingPrefix} · ${state.currentGrams} g`;

  // Macros & Donut Chart
  el.statCalories.textContent = n.calories.toLocaleString();
  el.statCarbs.textContent = `${n.carbs} g`;
  el.dvCarbs.textContent = `${dv.carbs}%`;
  el.statProtein.textContent = `${n.protein} g`;
  el.dvProtein.textContent = `${dv.protein}%`;
  el.statFat.textContent = `${n.fat} g`;
  el.dvFat.textContent = `${dv.fat}%`;
  el.statFiber.textContent = `${n.fiber} g`;
  el.dvFiber.textContent = `${dv.fiber}%`;
  el.statSugar.textContent = `${n.sugar} g`;
  el.dvSugar.textContent = `${dv.sugar}%`;

  const carbKcal = n.carbs * 4;
  const protKcal = n.protein * 4;
  const fatKcal = n.fat * 9;
  const totalKcal = Math.max(1, carbKcal + protKcal + fatKcal);

  const circumference = 2 * Math.PI * 48;
  const cLen = (carbKcal / totalKcal) * circumference;
  const pLen = (protKcal / totalKcal) * circumference;
  const fLen = (fatKcal / totalKcal) * circumference;

  el.segCarbs.style.strokeDasharray = `${cLen} ${circumference}`;
  el.segCarbs.style.strokeDashoffset = "0";

  el.segProtein.style.strokeDasharray = `${pLen} ${circumference}`;
  el.segProtein.style.strokeDashoffset = `${-cLen}`;

  el.segFat.style.strokeDasharray = `${fLen} ${circumference}`;
  el.segFat.style.strokeDashoffset = `${-(cLen + pLen)}`;

  // Highlights & Tip
  el.highlightsRow.innerHTML = (food.highlights || [])
    .map((h) => `<span class="highlight-pill">${escapeHtml(h)}</span>`)
    .join("");
  el.nutritionTip.textContent = food.tip || "";
  el.nutritionTip.classList.toggle("hidden", !food.tip);

  // Vitamins & Minerals
  const micros = [
    { label: "Vitamin C", val: `${n.vitaminC} mg`, pct: dv.vitaminC },
    { label: "Vitamin A", val: `${n.vitaminA} mcg`, pct: dv.vitaminA },
    { label: "Potassium", val: `${n.potassium} mg`, pct: dv.potassium },
    { label: "Calcium", val: `${n.calcium} mg`, pct: dv.calcium },
    { label: "Iron", val: `${n.iron} mg`, pct: dv.iron },
    { label: "Magnesium", val: `${n.magnesium} mg`, pct: dv.magnesium },
    { label: "Folate", val: `${n.folate} mcg`, pct: dv.folate },
    { label: "Sodium", val: `${n.sodium} mg`, pct: dv.sodium }
  ];

  el.microGrid.innerHTML = micros
    .map(
      (m) => `
      <div class="micro-item">
        <div class="micro-top">
          <span class="micro-name">${m.label}</span>
          <span class="micro-val mono-num">${m.val}<span class="micro-dv">${m.pct}%</span></span>
        </div>
        <div class="bar-track">
          <div class="bar-fill ${m.pct >= 20 ? "high" : ""}" style="width: ${Math.min(100, m.pct)}%"></div>
        </div>
      </div>`
    )
    .join("");

  el.statWater.textContent = n.water > 0 ? `${n.water}%` : "—";
  el.statSatFat.textContent = `${n.saturatedFat} g`;
  el.statSodium.textContent = `${n.sodium} mg`;
}

// ── Search ───────────────────────────────────────────────────
async function runFoodSearch(query) {
  try {
    const res = await fetch(`/api/nutrition/search?q=${encodeURIComponent(query)}`);
    if (!res.ok) return;
    const data = await res.json();
    const list = data.results || [];

    if (!list.length) {
      el.searchResults.innerHTML = `<div class="search-option"><span>No matches found for "${escapeHtml(
        query
      )}"</span></div>`;
      el.searchResults.classList.remove("hidden");
      return;
    }

    el.searchResults.innerHTML = "";
    list.forEach((food) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "search-option";
      btn.innerHTML = `
        <span><strong>${escapeHtml(food.name)}</strong></span>
        <span class="search-opt-meta">${escapeHtml(food.category)} · ${food.per100g.calories} kcal/100g</span>
      `;
      btn.addEventListener("click", () => {
        el.searchResults.classList.add("hidden");
        el.searchInput.value = "";
        applyIdentifiedFood(food, null, []);
      });
      el.searchResults.appendChild(btn);
    });
    el.searchResults.classList.remove("hidden");
  } catch {
    // ignore transient search errors
  }
}

// ── Daily Meal Log ───────────────────────────────────────────
function addCurrentFoodToLog() {
  if (!state.currentFood) return;
  const { n } = computeScaled(state.currentFood, state.currentGrams);

  const entry = {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    name: state.currentFood.name,
    category: state.currentFood.category,
    grams: state.currentGrams,
    calories: n.calories,
    protein: n.protein,
    carbs: n.carbs,
    fat: n.fat,
    fiber: n.fiber,
    thumb: state.currentImageSrc && !state.currentImageSrc.startsWith("data:")
      ? state.currentImageSrc
      : null,
    time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
  };

  state.log.unshift(entry);
  savePersistedLog();
  renderDailyLog();
  showToast(`Added ${entry.name} (${entry.calories} kcal) to Today's Log`);
}

function renderDailyLog() {
  const totalKcal = state.log.reduce((s, i) => s + i.calories, 0);
  const totalProtein = Math.round(state.log.reduce((s, i) => s + i.protein, 0) * 10) / 10;
  const totalCarbs = Math.round(state.log.reduce((s, i) => s + i.carbs, 0) * 10) / 10;
  const totalFat = Math.round(state.log.reduce((s, i) => s + i.fat, 0) * 10) / 10;
  const totalFiber = Math.round(state.log.reduce((s, i) => s + i.fiber, 0) * 10) / 10;

  const pct = Math.min(100, Math.round((totalKcal / state.calorieGoal) * 100));
  const rem = state.calorieGoal - totalKcal;

  el.logCountBadge.textContent = String(state.log.length);
  el.calorieGoalInput.value = String(state.calorieGoal);
  el.logTotalKcal.textContent = totalKcal.toLocaleString();
  el.logGoalDisplay.textContent = state.calorieGoal.toLocaleString();
  el.goalBarFill.style.width = `${pct}%`;
  el.goalBarFill.classList.toggle("over", rem < 0);
  el.logKcalRemaining.textContent =
    rem >= 0
      ? `${rem.toLocaleString()} kcal remaining`
      : `${Math.abs(rem).toLocaleString()} kcal over daily goal`;

  el.logTotalProtein.textContent = `${totalProtein} g`;
  el.logTotalCarbs.textContent = `${totalCarbs} g`;
  el.logTotalFat.textContent = `${totalFat} g`;
  el.logTotalFiber.textContent = `${totalFiber} g`;

  el.clearLogBtn.classList.toggle("hidden", state.log.length === 0);

  if (state.log.length === 0) {
    el.logItemsList.innerHTML = `<p class="log-empty">No items logged yet. Scan a food item and click <strong>Add to Log</strong> to start tracking.</p>`;
    return;
  }

  el.logItemsList.innerHTML = "";
  state.log.forEach((item) => {
    const row = document.createElement("div");
    row.className = "log-row";
    const initial = escapeHtml(item.name.charAt(0).toUpperCase());
    const thumbHtml = item.thumb
      ? `<img src="${escapeHtml(item.thumb)}" alt="" class="log-thumb" />`
      : `<div class="log-thumb">${initial}</div>`;

    row.innerHTML = `
      ${thumbHtml}
      <div>
        <div class="log-row-title">${escapeHtml(item.name)}</div>
        <div class="log-row-meta">${item.grams} g · ${item.protein}g P · ${item.carbs}g C · ${item.fat}g F · ${item.time}</div>
      </div>
      <div class="log-row-kcal mono-num">${item.calories} kcal</div>
      <button type="button" class="log-del-btn" aria-label="Remove ${escapeHtml(item.name)}">
        <svg viewBox="0 0 20 20" width="16" height="16" fill="none">
          <path d="M5 5L15 15M15 5L5 15" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>
        </svg>
      </button>
    `;
    row.querySelector(".log-del-btn").addEventListener("click", () => {
      state.log = state.log.filter((entry) => entry.id !== item.id);
      savePersistedLog();
      renderDailyLog();
    });
    el.logItemsList.appendChild(row);
  });
}

function loadPersistedLog() {
  try {
    const rawLog = localStorage.getItem(STORAGE_KEY_LOG);
    if (rawLog) state.log = JSON.parse(rawLog) || [];
    const rawGoal = localStorage.getItem(STORAGE_KEY_GOAL);
    if (rawGoal) state.calorieGoal = Math.max(1000, Number(rawGoal) || 2000);
  } catch {
    state.log = [];
  }
}

function savePersistedLog() {
  try {
    localStorage.setItem(STORAGE_KEY_LOG, JSON.stringify(state.log));
    localStorage.setItem(STORAGE_KEY_GOAL, String(state.calorieGoal));
  } catch {
    // ignore storage quota errors
  }
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

init();
