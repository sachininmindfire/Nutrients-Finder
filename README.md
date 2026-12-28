# NutriLens — Food & Nutrients Finder

Snap a photo with your camera, upload an image, or tap a sample food to identify fruits, vegetables, meals, and snacks and inspect their full nutritional profile.

## Features

- **Live Camera Capture & Upload**: Take photos directly from the browser (`getUserMedia` with front/rear camera toggle and shutter button), use the native mobile camera picker, or drag & drop any image.
- **Dual-Layer Food Recognition**:
  - **On-device AI (Zero API Key Required)**: Uses TensorFlow.js + MobileNet v2 in the browser to classify photos of fruits, vegetables, dishes, and beverages.
  - **Optional Smart Vision (`GEMINI_API_KEY`)**: When `GEMINI_API_KEY` is configured on the server, `/api/analyze` identifies multi-item plates, cooked dishes, regional foods, and estimates portion grams via Gemini Vision.
- **Complete Nutrition Breakdown**:
  - Animated calorie & macro donut ring (Carbs, Protein, Fat) plus Dietary Fiber and Natural Sugars.
  - Interactive serving size adjuster (`½×`, `1×`, `1.5×`, `2×`, plus custom gram slider & input).
  - Vitamins & Minerals with % Daily Value progress bars (Vitamin C, Vitamin A, Potassium, Calcium, Iron, Magnesium, Folate, Sodium), plus water content, saturated fat, glycemic feel, key highlights, and pairing tips.
- **Instant Search & USDA Fallback**: Search the built-in catalog (`data/foods.js`) of fruits, vegetables, proteins, dairy, grains, nuts, beverages, and global/Indian dishes, with automatic USDA FoodData Central fallback via `/api/nutrition/search`.
- **Today's Nutrition Log**: Save scanned foods to track daily calories against an editable goal alongside protein, carbs, fat, and fiber totals (persisted in `localStorage`).

## Quick Start

```bash
bun install   # or npm install
npm start     # starts on http://localhost:8080
```

## Optional Environment Variables

| Variable | Purpose |
| --- | --- |
| `PORT` | Server port (defaults to `8080`) |
| `GEMINI_API_KEY` | Enables server-side `/api/analyze` Gemini Vision recognition for any dish or plate |
| `USDA_API_KEY` | Optional higher-rate key for USDA FoodData Central search fallback (defaults to `DEMO_KEY`) |
