import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import {
  FOODS,
  IMAGENET_TO_FOOD,
  DAILY_VALUES,
  matchLocalFood,
  searchLocalFoods,
  scaleFoodNutrition
} from "./data/foods.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(express.json({ limit: "12mb" }));
app.use(express.static(path.join(__dirname, "public")));

/**
 * Health check & capability metadata (tells the UI whether live Gemini Vision is enabled).
 */
app.get("/api/config", (_req, res) => {
  res.json({
    ok: true,
    visionMode: process.env.GEMINI_API_KEY ? "gemini" : "on-device",
    foodCount: FOODS.length,
    dailyValues: DAILY_VALUES,
    labelMap: IMAGENET_TO_FOOD
  });
});

/**
 * Search foods locally first, then supplement with USDA FoodData Central if needed.
 */
app.get("/api/nutrition/search", async (req, res) => {
  try {
    const q = String(req.query.q || "").trim();
    const localResults = searchLocalFoods(q, 14);

    if (!q || localResults.length >= 6) {
      return res.json({
        query: q,
        results: localResults,
        source: "local"
      });
    }

    // Attempt live USDA FoodData Central fallback for unlisted items
    const usdaKey = process.env.USDA_API_KEY || "DEMO_KEY";
    const url = `https://api.nal.usda.gov/fdc/v1/foods/search?query=${encodeURIComponent(
      q
    )}&pageSize=6&dataType=Foundation,SR%20Legacy&api_key=${encodeURIComponent(usdaKey)}`;

    try {
      const response = await fetch(url, { signal: AbortSignal.timeout(4500) });
      if (response.ok) {
        const data = await response.json();
        const usdaMapped = (data.foods || [])
          .map(normalizeUsdaFood)
          .filter(Boolean);

        // Deduplicate against local names
        const seen = new Set(localResults.map((f) => f.name.toLowerCase()));
        const combined = [
          ...localResults,
          ...usdaMapped.filter((f) => !seen.has(f.name.toLowerCase()))
        ];
        return res.json({
          query: q,
          results: combined.slice(0, 14),
          source: usdaMapped.length ? "local+usda" : "local"
        });
      }
    } catch {
      // Gracefully fall back to local catalog
    }

    return res.json({ query: q, results: localResults, source: "local" });
  } catch (err) {
    console.error("Search error:", err);
    return res.status(500).json({ error: "Could not search nutrition catalog." });
  }
});

/**
 * Lookup a specific food item by ID, label, or free-text name.
 */
app.get("/api/nutrition/lookup", (req, res) => {
  const q = String(req.query.q || req.query.id || "").trim();
  const grams = req.query.grams ? Number(req.query.grams) : null;
  const food = matchLocalFood(q);

  if (!food) {
    return res.status(404).json({
      error: `No exact local match found for "${q}". Try searching manually.`
    });
  }

  return res.json({
    food,
    scaled: scaleFoodNutrition(food, grams),
    dailyValues: DAILY_VALUES
  });
});

/**
 * List curated foods (for quick browsing & sample gallery matching).
 */
app.get("/api/foods", (_req, res) => {
  res.json({ foods: FOODS, dailyValues: DAILY_VALUES });
});

const ALLOWED_GEMINI_MODELS = new Set([
  "gemini-3.5-flash-lite",
  "gemini-2.5-flash",
  "gemini-2.5-flash-lite",
  "gemini-2.0-flash"
]);

function resolveGeminiApiKey(req) {
  const headerKey = String(req.headers["x-gemini-api-key"] || "").trim();
  const bodyKey = String(req.body?.apiKey || "").trim();
  const envKey = String(process.env.GEMINI_API_KEY || "").trim();
  return headerKey || bodyKey || envKey;
}

function resolveGeminiModel(requested) {
  const m = String(requested || "").trim();
  return ALLOWED_GEMINI_MODELS.has(m) ? m : "gemini-3.5-flash-lite";
}

/**
 * Verify a user-supplied Gemini API key without storing it on the server.
 */
app.post("/api/verify-key", async (req, res) => {
  const apiKey = resolveGeminiApiKey(req);
  const model = resolveGeminiModel(req.body?.model);

  if (!apiKey) {
    return res.status(400).json({ ok: false, error: "Please enter a Gemini API key." });
  }

  try {
    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${model}?key=${encodeURIComponent(
      apiKey
    )}`;
    const response = await fetch(endpoint, { signal: AbortSignal.timeout(10000) });

    if (response.ok) {
      return res.json({ ok: true, model, message: `Connected to ${model}` });
    }

    const errData = await response.json().catch(() => ({}));
    const msg =
      errData?.error?.message ||
      (response.status === 400 || response.status === 403
        ? "Invalid API key or Gemini API not enabled for this key."
        : `Could not verify key (HTTP ${response.status}).`);

    return res.status(response.status >= 400 && response.status < 500 ? 400 : 502).json({
      ok: false,
      error: msg
    });
  } catch (err) {
    return res.status(502).json({
      ok: false,
      error: `Network error checking key: ${err.message}`
    });
  }
});

/**
 * Server-side Vision AI identification via Gemini.
 * Accepts user key via `x-gemini-api-key` header (or body `apiKey`) OR server `GEMINI_API_KEY`.
 * Never persists or logs user API keys.
 */
app.post("/api/analyze", async (req, res) => {
  const apiKey = resolveGeminiApiKey(req);
  const model = resolveGeminiModel(req.body?.model);

  if (!apiKey) {
    return res.status(200).json({
      mode: "on-device",
      fallback: true,
      message: "No Gemini API key configured. Using on-device photo recognition."
    });
  }

  const imageBase64 = String(req.body?.imageBase64 || "");
  if (!imageBase64.startsWith("data:image/")) {
    return res.status(400).json({ error: "Please provide a valid image data URL." });
  }

  const match = imageBase64.match(/^data:(image\/[a-zA-Z0-9+.-]+);base64,(.+)$/);
  if (!match) {
    return res.status(400).json({ error: "Malformed base64 image payload." });
  }

  const [, mimeType, rawData] = match;

  const prompt = `You are a precision food, fruit, and nutrition recognition engine.
Carefully inspect the photo and identify ALL visible fruits, vegetables, snacks, packaged items, beverages, or cooked dishes (including Indian and global regional dishes).
- If there is a single food item, identify it accurately (e.g. "Pomegranate", "Alphonso Mango", "Idli with Sambar", "Masala Chai").
- If there is a plate or meal with multiple items, summarize the whole meal in "name", estimate the combined "estimatedServingGrams" and nutrition per 100g of the combined plate, AND list each visible component in "items".
- If NO food or drink is clearly visible in the image, set "isFood": false.

Return ONLY valid JSON matching this exact schema (no markdown fences):
{
  "isFood": true,
  "name": "Short clear food or meal name",
  "category": "Fruit | Vegetable | Protein | Dairy | Grain | Nuts & Seeds | Dish | Beverage | Dessert | Snack",
  "confidence": 0.94,
  "estimatedServingGrams": 182,
  "servingLabel": "e.g. 1 medium apple or 1 plated meal",
  "items": ["Optional component 1 (~80g)", "Optional component 2 (~120g)"],
  "alternates": ["Alternate guess 1", "Alternate guess 2"],
  "per100g": {
    "calories": 52,
    "protein": 0.3,
    "carbs": 13.8,
    "fiber": 2.4,
    "sugar": 10.4,
    "fat": 0.2,
    "saturatedFat": 0.03,
    "sodium": 1,
    "vitaminC": 4.6,
    "vitaminA": 3,
    "potassium": 107,
    "calcium": 6,
    "iron": 0.12,
    "magnesium": 5,
    "folate": 3,
    "water": 85
  },
  "glycemic": "Low | Medium | High",
  "highlights": ["3 short crisp nutrient highlights"],
  "tip": "1 short practical nutrition tip."
}`;

  const fallbackOrder = [
    model,
    "gemini-2.5-flash-lite",
    "gemini-2.5-flash",
    "gemini-2.0-flash"
  ].filter((m, idx, arr) => arr.indexOf(m) === idx);

  let lastErrorMsg = "All Gemini models are currently busy. Please try again shortly.";
  let lastStatus = 503;
  let usedModel = model;

  try {
    let payload = null;

    for (let i = 0; i < fallbackOrder.length; i++) {
      const candidateModel = fallbackOrder[i];
      usedModel = candidateModel;

      const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${candidateModel}:generateContent?key=${encodeURIComponent(
        apiKey
      )}`;

      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: AbortSignal.timeout(22000),
        body: JSON.stringify({
          contents: [
            {
              parts: [
                { text: prompt },
                {
                  inlineData: {
                    mimeType,
                    data: rawData
                  }
                }
              ]
            }
          ],
          generationConfig: {
            temperature: 0.2,
            responseMimeType: "application/json"
          }
        })
      });

      if (response.ok) {
        payload = await response.json();
        break;
      }

      const errData = await response.json().catch(() => ({}));
      const errMsg = errData?.error?.message || `Gemini API returned HTTP ${response.status}`;
      lastErrorMsg = errMsg;
      lastStatus = response.status;

      // Immediately return on auth/key errors — retrying other models won't fix a bad key
      if (response.status === 400 || response.status === 401 || response.status === 403) {
        if (!/high demand|overloaded|unavailable/i.test(errMsg)) {
          return res.status(400).json({
            mode: "gemini-error",
            error: errMsg
          });
        }
      }

      // On 503 / 429 / 404 (high demand, quota, or model unavailable), try next fallback model
      console.warn(`Model ${candidateModel} returned ${response.status}: ${errMsg}. Trying fallback…`);
    }

    if (!payload) {
      return res.status(lastStatus === 429 ? 429 : 503).json({
        mode: "gemini-error",
        error: lastErrorMsg
      });
    }

    const text =
      payload?.candidates?.[0]?.content?.parts?.[0]?.text || "";
    const parsed = JSON.parse(text.replace(/```json|```/g, "").trim());

    if (parsed.isFood === false) {
      return res.status(200).json({
        mode: "gemini",
        isFood: false,
        model: usedModel,
        message: "No food or drink was clearly detected in this photo. Try a closer, well-lit shot."
      });
    }

    const food = {
      id: `ai-${String(parsed.name || "food")
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .slice(0, 32)}`,
      name: parsed.name || "Identified Food",
      category: parsed.category || "Food",
      aliases: Array.isArray(parsed.alternates) ? parsed.alternates : [],
      items: Array.isArray(parsed.items) ? parsed.items.slice(0, 8) : [],
      serving: {
        label: parsed.servingLabel || "1 typical serving",
        grams: Math.max(10, Number(parsed.estimatedServingGrams) || 100)
      },
      per100g: {
        calories: Number(parsed.per100g?.calories) || 0,
        protein: Number(parsed.per100g?.protein) || 0,
        carbs: Number(parsed.per100g?.carbs) || 0,
        fiber: Number(parsed.per100g?.fiber) || 0,
        sugar: Number(parsed.per100g?.sugar) || 0,
        fat: Number(parsed.per100g?.fat) || 0,
        saturatedFat: Number(parsed.per100g?.saturatedFat) || 0,
        sodium: Number(parsed.per100g?.sodium) || 0,
        vitaminC: Number(parsed.per100g?.vitaminC) || 0,
        vitaminA: Number(parsed.per100g?.vitaminA) || 0,
        potassium: Number(parsed.per100g?.potassium) || 0,
        calcium: Number(parsed.per100g?.calcium) || 0,
        iron: Number(parsed.per100g?.iron) || 0,
        magnesium: Number(parsed.per100g?.magnesium) || 0,
        folate: Number(parsed.per100g?.folate) || 0,
        water: Number(parsed.per100g?.water) || 0
      },
      glycemic: parsed.glycemic || "Medium",
      highlights: Array.isArray(parsed.highlights)
        ? parsed.highlights.slice(0, 3)
        : ["Balanced nutrition profile"],
      tip: parsed.tip || "Pair with water and whole fiber for steady energy.",
      source: "ai-vision"
    };

    return res.json({
      mode: "gemini",
      isFood: true,
      model: usedModel,
      fallbackUsed: usedModel !== model,
      confidence: Number(parsed.confidence) || 0.9,
      alternates: Array.isArray(parsed.alternates) ? parsed.alternates : [],
      food,
      scaled: scaleFoodNutrition(food, food.serving.grams)
    });
  } catch (err) {
    console.error("Vision API error:", err.message);
    return res.status(502).json({
      mode: "gemini-error",
      error: `Gemini analysis failed: ${err.message}`
    });
  }
});

/**
 * Helper to map USDA FoodData Central search item into our unified schema.
 */
function normalizeUsdaFood(item) {
  if (!item || !item.description || !Array.isArray(item.foodNutrients)) return null;

  const findNutrient = (...names) => {
    for (const n of item.foodNutrients) {
      const name = (n.nutrientName || "").toLowerCase();
      if (names.some((k) => name.includes(k))) {
        return Math.round((Number(n.value) || 0) * 10) / 10;
      }
    }
    return 0;
  };

  const calories = findNutrient("energy");
  const title = item.description
    .split(",")
    .slice(0, 2)
    .join(" ")
    .toLowerCase()
    .replace(/\b\w/g, (c) => c.toUpperCase());

  return {
    id: `usda-${item.fdcId}`,
    name: title,
    category: item.foodCategory || "Food",
    aliases: [],
    serving: { label: "100g standard serving", grams: 100 },
    per100g: {
      calories: Math.round(calories),
      protein: findNutrient("protein"),
      carbs: findNutrient("carbohydrate"),
      fiber: findNutrient("fiber, total"),
      sugar: findNutrient("sugars, total"),
      fat: findNutrient("total lipid"),
      saturatedFat: findNutrient("fatty acids, total saturated"),
      sodium: Math.round(findNutrient("sodium")),
      vitaminC: findNutrient("vitamin c"),
      vitaminA: Math.round(findNutrient("vitamin a, rae")),
      potassium: Math.round(findNutrient("potassium")),
      calcium: Math.round(findNutrient("calcium")),
      iron: findNutrient("iron"),
      magnesium: Math.round(findNutrient("magnesium")),
      folate: Math.round(findNutrient("folate, total")),
      water: Math.round(findNutrient("water"))
    },
    glycemic: "Medium",
    highlights: ["USDA FoodData Central entry", "Verified per-100g nutrient data"],
    tip: "Adjust the serving slider to match your actual plate portion.",
    source: "usda"
  };
}

// SPA fallback for Express 5
app.get("/{*splat}", (_req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

const PORT = process.env.PORT || 8080;
const HOST = process.env.K_SERVICE ? "0.0.0.0" : "127.0.0.1";

app.listen(PORT, HOST, () => {
  console.log(`NutriLens running at http://localhost:${PORT}`);
});
