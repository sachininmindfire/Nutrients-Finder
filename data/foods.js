/**
 * Daily Reference Values (2,000 kcal standard adult diet)
 * Used to compute % Daily Value badges and micronutrient bars.
 */
export const DAILY_VALUES = {
  calories: 2000,
  protein: 50,      // g
  carbs: 275,       // g
  fiber: 28,        // g
  sugar: 50,        // g (added/upper reference)
  fat: 78,          // g
  saturatedFat: 20, // g
  sodium: 2300,     // mg
  vitaminC: 90,     // mg
  vitaminA: 900,    // mcg RAE
  potassium: 4700,  // mg
  calcium: 1300,    // mg
  iron: 18,         // mg
  magnesium: 420,   // mg
  folate: 400       // mcg DFE
};

/**
 * Curated per-100g nutritional database for fruits, vegetables, proteins,
 * dairy, grains, nuts, beverages, and popular dishes (global + Indian).
 */
export const FOODS = [
  // ── Fruits ───────────────────────────────────────────────
  {
    id: "apple",
    name: "Apple",
    category: "Fruit",
    aliases: ["red apple", "granny smith", "honeycrisp", "fuji", "gala", "green apple", "seb"],
    serving: { label: "1 medium apple", grams: 182 },
    per100g: {
      calories: 52, protein: 0.3, carbs: 13.8, fiber: 2.4, sugar: 10.4,
      fat: 0.2, saturatedFat: 0.03, sodium: 1,
      vitaminC: 4.6, vitaminA: 3, potassium: 107, calcium: 6,
      iron: 0.12, magnesium: 5, folate: 3, water: 85.6
    },
    glycemic: "Low",
    highlights: ["Soluble pectin fiber", "Quercetin antioxidant", "Hydrating crisp energy"],
    tip: "Keep the skin on — most of the apple's polyphenols and nearly half its fiber live in the peel."
  },
  {
    id: "banana",
    name: "Banana",
    category: "Fruit",
    aliases: ["yellow banana", "plantain", "cavendish", "kela"],
    serving: { label: "1 medium banana", grams: 118 },
    per100g: {
      calories: 89, protein: 1.1, carbs: 22.8, fiber: 2.6, sugar: 12.2,
      fat: 0.3, saturatedFat: 0.11, sodium: 1,
      vitaminC: 8.7, vitaminA: 3, potassium: 358, calcium: 5,
      iron: 0.26, magnesium: 27, folate: 20, water: 74.9
    },
    glycemic: "Medium",
    highlights: ["Rich in potassium", "Quick natural workout fuel", "Vitamin B6 & prebiotic fiber"],
    tip: "Slightly green bananas contain more resistant starch, which digests more slowly and supports gut health."
  },
  {
    id: "avocado",
    name: "Avocado",
    category: "Fruit",
    aliases: ["hass avocado", "butter fruit", "guacamole base"],
    serving: { label: "½ medium avocado", grams: 100 },
    per100g: {
      calories: 160, protein: 2.0, carbs: 8.5, fiber: 6.7, sugar: 0.7,
      fat: 14.7, saturatedFat: 2.13, sodium: 7,
      vitaminC: 10.0, vitaminA: 7, potassium: 485, calcium: 12,
      iron: 0.55, magnesium: 29, folate: 81, water: 73.2
    },
    glycemic: "Low",
    highlights: ["Heart-healthy oleic fats", "Very high dietary fiber", "More potassium than banana"],
    tip: "Pair avocado with colorful vegetables — its healthy fats help your body absorb fat-soluble vitamins A, D, E, and K."
  },
  {
    id: "strawberry",
    name: "Strawberries",
    category: "Fruit",
    aliases: ["strawberry", "berries", "fresh strawberry"],
    serving: { label: "1 cup whole", grams: 144 },
    per100g: {
      calories: 32, protein: 0.7, carbs: 7.7, fiber: 2.0, sugar: 4.9,
      fat: 0.3, saturatedFat: 0.02, sodium: 1,
      vitaminC: 58.8, vitaminA: 1, potassium: 153, calcium: 16,
      iron: 0.41, magnesium: 13, folate: 24, water: 91.0
    },
    glycemic: "Low",
    highlights: ["Immunity-boosting Vitamin C", "Low calorie density", "Anthocyanin antioxidants"],
    tip: "Just 8 medium strawberries deliver more Vitamin C than an entire orange."
  },
  {
    id: "mango",
    name: "Mango",
    category: "Fruit",
    aliases: ["alphonso", "aam", "ripe mango", "mangoes"],
    serving: { label: "1 cup sliced", grams: 165 },
    per100g: {
      calories: 60, protein: 0.8, carbs: 15.0, fiber: 1.6, sugar: 13.7,
      fat: 0.4, saturatedFat: 0.09, sodium: 1,
      vitaminC: 36.4, vitaminA: 54, potassium: 168, calcium: 11,
      iron: 0.16, magnesium: 10, folate: 43, water: 83.5
    },
    glycemic: "Medium",
    highlights: ["High in Vitamin C & A", "Digestive amylase enzymes", "Rich beta-carotene"],
    tip: "Pair mango slices with Greek yogurt or chia seeds to balance its natural fruit sugars with protein and fiber."
  },
  {
    id: "orange",
    name: "Orange",
    category: "Fruit",
    aliases: ["navel orange", "citrus", "santra", "mandarin", "tangerine", "clementine"],
    serving: { label: "1 medium orange", grams: 131 },
    per100g: {
      calories: 47, protein: 0.9, carbs: 11.8, fiber: 2.4, sugar: 9.4,
      fat: 0.1, saturatedFat: 0.02, sodium: 0,
      vitaminC: 53.2, vitaminA: 11, potassium: 181, calcium: 40,
      iron: 0.1, magnesium: 10, folate: 30, water: 86.8
    },
    glycemic: "Low",
    highlights: ["Classic Vitamin C source", "Hydrating citrus segments", "Hesperidin flavonoid"],
    tip: "Eating whole orange segments retains far more fiber and produces a gentler blood-sugar curve than drinking orange juice."
  },
  {
    id: "grapes",
    name: "Grapes",
    category: "Fruit",
    aliases: ["red grapes", "green grapes", "grape", "angoor"],
    serving: { label: "1 cup grapes", grams: 151 },
    per100g: {
      calories: 69, protein: 0.7, carbs: 18.1, fiber: 0.9, sugar: 15.5,
      fat: 0.2, saturatedFat: 0.05, sodium: 2,
      vitaminC: 3.2, vitaminA: 3, potassium: 191, calcium: 10,
      iron: 0.36, magnesium: 7, folate: 2, water: 80.5
    },
    glycemic: "Medium",
    highlights: ["Resveratrol in red skins", "Quick natural hydration", "Vitamin K & potassium"],
    tip: "Dark red and purple grapes contain significantly higher resveratrol and anthocyanin levels than green varieties."
  },
  {
    id: "watermelon",
    name: "Watermelon",
    category: "Fruit",
    aliases: ["melon", "tarbuj", "red melon"],
    serving: { label: "1 wedge (diced cup)", grams: 154 },
    per100g: {
      calories: 30, protein: 0.6, carbs: 7.6, fiber: 0.4, sugar: 6.2,
      fat: 0.2, saturatedFat: 0.02, sodium: 1,
      vitaminC: 8.1, vitaminA: 28, potassium: 112, calcium: 7,
      iron: 0.24, magnesium: 10, folate: 3, water: 91.5
    },
    glycemic: "Medium",
    highlights: ["92% hydrating water", "Rich in lycopene", "L-citrulline for recovery"],
    tip: "A pinch of salt and lime on watermelon helps replenish electrolytes after hot-weather workouts."
  },
  {
    id: "pineapple",
    name: "Pineapple",
    category: "Fruit",
    aliases: ["ananas", "fresh pineapple"],
    serving: { label: "1 cup chunks", grams: 165 },
    per100g: {
      calories: 50, protein: 0.5, carbs: 13.1, fiber: 1.4, sugar: 9.9,
      fat: 0.1, saturatedFat: 0.01, sodium: 1,
      vitaminC: 47.8, vitaminA: 3, potassium: 109, calcium: 13,
      iron: 0.29, magnesium: 12, folate: 18, water: 86.0
    },
    glycemic: "Medium",
    highlights: ["Bromelain protein enzyme", "High manganese & Vit C", "Bright tropical hydration"],
    tip: "Fresh pineapple contains active bromelain, which helps tenderize proteins and supports digestion."
  },
  {
    id: "pomegranate",
    name: "Pomegranate",
    category: "Fruit",
    aliases: ["anar", "pomegranate seeds", "arils"],
    serving: { label: "½ cup arils", grams: 87 },
    per100g: {
      calories: 83, protein: 1.7, carbs: 18.7, fiber: 4.0, sugar: 13.7,
      fat: 1.2, saturatedFat: 0.12, sodium: 3,
      vitaminC: 10.2, vitaminA: 0, potassium: 236, calcium: 10,
      iron: 0.3, magnesium: 12, folate: 38, water: 77.9
    },
    glycemic: "Low",
    highlights: ["Potent punicalagins", "High fiber in crunchy arils", "Supports blood flow"],
    tip: "Eating the whole arils gives you 4g of fiber per 100g alongside their ruby-red antioxidants."
  },
  {
    id: "blueberry",
    name: "Blueberries",
    category: "Fruit",
    aliases: ["blueberry", "wild berries"],
    serving: { label: "1 cup berries", grams: 148 },
    per100g: {
      calories: 57, protein: 0.7, carbs: 14.5, fiber: 2.4, sugar: 10.0,
      fat: 0.3, saturatedFat: 0.03, sodium: 1,
      vitaminC: 9.7, vitaminA: 3, potassium: 77, calcium: 6,
      iron: 0.28, magnesium: 6, folate: 6, water: 84.2
    },
    glycemic: "Low",
    highlights: ["Brain-supporting flavonoids", "Highest berry antioxidant density", "Low calorie snack"],
    tip: "Frozen wild blueberries retain nearly all their anthocyanins and often cost less year-round."
  },
  {
    id: "papaya",
    name: "Papaya",
    category: "Fruit",
    aliases: ["papita", "pawpaw"],
    serving: { label: "1 cup cubed", grams: 145 },
    per100g: {
      calories: 43, protein: 0.5, carbs: 10.8, fiber: 1.7, sugar: 7.8,
      fat: 0.3, saturatedFat: 0.08, sodium: 8,
      vitaminC: 60.9, vitaminA: 47, potassium: 182, calcium: 20,
      iron: 0.25, magnesium: 21, folate: 37, water: 88.1
    },
    glycemic: "Medium",
    highlights: ["Papain digestive enzyme", "Over 65% DV Vitamin C", "Beta-carotene & folate"],
    tip: "Squeeze fresh lime over papaya — it brightens the flavor and boosts its antioxidant profile."
  },
  {
    id: "guava",
    name: "Guava",
    category: "Fruit",
    aliases: ["amrood", "pink guava", "white guava"],
    serving: { label: "1 medium guava", grams: 100 },
    per100g: {
      calories: 68, protein: 2.6, carbs: 14.3, fiber: 5.4, sugar: 8.9,
      fat: 1.0, saturatedFat: 0.27, sodium: 2,
      vitaminC: 228.3, vitaminA: 31, potassium: 417, calcium: 18,
      iron: 0.26, magnesium: 22, folate: 49, water: 80.8
    },
    glycemic: "Low",
    highlights: ["250%+ DV Vitamin C", "5.4g fiber per 100g", "High potassium & protein"],
    tip: "Guava is one of the most nutrient-dense fruits on earth — nearly 4× the Vitamin C of an orange."
  },
  {
    id: "kiwi",
    name: "Kiwi",
    category: "Fruit",
    aliases: ["kiwifruit", "green kiwi"],
    serving: { label: "1 medium kiwi", grams: 69 },
    per100g: {
      calories: 61, protein: 1.1, carbs: 14.7, fiber: 3.0, sugar: 9.0,
      fat: 0.5, saturatedFat: 0.03, sodium: 3,
      vitaminC: 92.7, vitaminA: 4, potassium: 312, calcium: 34,
      iron: 0.31, magnesium: 17, folate: 25, water: 83.1
    },
    glycemic: "Low",
    highlights: ["100%+ DV Vitamin C", "Actinidin digestion support", "Natural sleep-friendly compounds"],
    tip: "Wash the fuzz off and eat the skin for up to 50% more fiber and extra folate."
  },
  {
    id: "lemon",
    name: "Lemon",
    category: "Fruit",
    aliases: ["lime", "nimbu", "citrus lemon"],
    serving: { label: "1 medium lemon", grams: 58 },
    per100g: {
      calories: 29, protein: 1.1, carbs: 9.3, fiber: 2.8, sugar: 2.5,
      fat: 0.3, saturatedFat: 0.04, sodium: 2,
      vitaminC: 53.0, vitaminA: 1, potassium: 138, calcium: 26,
      iron: 0.6, magnesium: 8, folate: 11, water: 89.0
    },
    glycemic: "Low",
    highlights: ["Boosts plant iron absorption", "High citric acid & Vit C", "Zero sugar spike"],
    tip: "Squeezing lemon juice over lentils, spinach, or beans dramatically improves non-heme iron absorption."
  },
  {
    id: "pear",
    name: "Pear",
    category: "Fruit",
    aliases: ["nashpati", "bartlett pear", "asian pear"],
    serving: { label: "1 medium pear", grams: 178 },
    per100g: {
      calories: 57, protein: 0.4, carbs: 15.2, fiber: 3.1, sugar: 9.8,
      fat: 0.1, saturatedFat: 0.02, sodium: 1,
      vitaminC: 4.3, vitaminA: 1, potassium: 116, calcium: 9,
      iron: 0.18, magnesium: 7, folate: 7, water: 84.0
    },
    glycemic: "Low",
    highlights: ["Gentle gut-friendly fiber", "Copper & Vitamin K", "Low glycemic sweetness"],
    tip: "A ripe medium pear delivers about 20% of your entire daily fiber goal."
  },
  {
    id: "peach",
    name: "Peach",
    category: "Fruit",
    aliases: ["nectarine", "aadu"],
    serving: { label: "1 medium peach", grams: 150 },
    per100g: {
      calories: 39, protein: 0.9, carbs: 9.5, fiber: 1.5, sugar: 8.4,
      fat: 0.3, saturatedFat: 0.02, sodium: 0,
      vitaminC: 6.6, vitaminA: 16, potassium: 190, calcium: 6,
      iron: 0.25, magnesium: 9, folate: 4, water: 88.9
    },
    glycemic: "Low",
    highlights: ["Hydrating stone fruit", "Low calories per fruit", "Beta-carotene & potassium"],
    tip: "Grill halved peaches briefly with cinnamon for a naturally caramelized dessert."
  },
  {
    id: "fig",
    name: "Figs",
    category: "Fruit",
    aliases: ["anjeer", "fresh fig"],
    serving: { label: "2 medium figs", grams: 100 },
    per100g: {
      calories: 74, protein: 0.8, carbs: 19.2, fiber: 2.9, sugar: 16.3,
      fat: 0.3, saturatedFat: 0.06, sodium: 1,
      vitaminC: 2.0, vitaminA: 7, potassium: 232, calcium: 35,
      iron: 0.37, magnesium: 17, folate: 6, water: 79.1
    },
    glycemic: "Medium",
    highlights: ["Calcium & magnesium", "Prebiotic fiber", "Rich natural sweetness"],
    tip: "Fresh figs are gentler in sugar concentration than dried figs while keeping plenty of minerals."
  },
  {
    id: "coconut",
    name: "Coconut",
    category: "Fruit",
    aliases: ["nariyal", "fresh coconut", "coconut meat"],
    serving: { label: "½ cup shredded", grams: 45 },
    per100g: {
      calories: 354, protein: 3.3, carbs: 15.2, fiber: 9.0, sugar: 6.2,
      fat: 33.5, saturatedFat: 29.7, sodium: 20,
      vitaminC: 3.3, vitaminA: 0, potassium: 356, calcium: 14,
      iron: 2.43, magnesium: 32, folate: 26, water: 47.0
    },
    glycemic: "Low",
    highlights: ["Very high fiber (9g)", "Manganese & iron", "Satiating medium-chain fats"],
    tip: "Enjoy fresh coconut in moderate portions due to its calorie and saturated-fat density."
  },

  // ── Vegetables ───────────────────────────────────────────
  {
    id: "broccoli",
    name: "Broccoli",
    category: "Vegetable",
    aliases: ["green broccoli", "florets"],
    serving: { label: "1 cup chopped", grams: 91 },
    per100g: {
      calories: 34, protein: 2.8, carbs: 6.6, fiber: 2.6, sugar: 1.7,
      fat: 0.4, saturatedFat: 0.04, sodium: 33,
      vitaminC: 89.2, vitaminA: 31, potassium: 316, calcium: 47,
      iron: 0.73, magnesium: 21, folate: 63, water: 89.3
    },
    glycemic: "Low",
    highlights: ["Sulforaphane compound", "Nearly 100% DV Vitamin C", "High plant protein per kcal"],
    tip: "Lightly steam broccoli for 3–4 minutes to preserve its Vitamin C and sulforaphane better than boiling."
  },
  {
    id: "tomato",
    name: "Tomato",
    category: "Vegetable",
    aliases: ["red tomato", "tamatar", "cherry tomato", "roma tomato"],
    serving: { label: "1 medium tomato", grams: 123 },
    per100g: {
      calories: 18, protein: 0.9, carbs: 3.9, fiber: 1.2, sugar: 2.6,
      fat: 0.2, saturatedFat: 0.03, sodium: 5,
      vitaminC: 13.7, vitaminA: 42, potassium: 237, calcium: 10,
      iron: 0.27, magnesium: 11, folate: 15, water: 94.5
    },
    glycemic: "Low",
    highlights: ["Rich in lycopene", "Ultra-low calorie", "94.5% water hydration"],
    tip: "Cooking tomatoes with a drizzle of olive oil multiplies the bioavailability of heart-friendly lycopene."
  },
  {
    id: "cucumber",
    name: "Cucumber",
    category: "Vegetable",
    aliases: ["kheera", "english cucumber", "pickle"],
    serving: { label: "1 cup sliced", grams: 104 },
    per100g: {
      calories: 15, protein: 0.7, carbs: 3.6, fiber: 0.5, sugar: 1.7,
      fat: 0.1, saturatedFat: 0.04, sodium: 2,
      vitaminC: 2.8, vitaminA: 5, potassium: 147, calcium: 16,
      iron: 0.28, magnesium: 13, folate: 7, water: 95.2
    },
    glycemic: "Low",
    highlights: ["95% pure hydration", "Crisp low-calorie crunch", "Vitamin K in the peel"],
    tip: "Slice with the peel on for extra fiber, silica, and subtle bitterness that refreshes salads."
  },
  {
    id: "bell-pepper",
    name: "Bell Pepper",
    category: "Vegetable",
    aliases: ["capsicum", "red pepper", "sweet pepper", "shimla mirch", "yellow pepper", "green pepper"],
    serving: { label: "1 medium pepper", grams: 119 },
    per100g: {
      calories: 31, protein: 1.0, carbs: 6.0, fiber: 2.1, sugar: 4.2,
      fat: 0.3, saturatedFat: 0.06, sodium: 4,
      vitaminC: 127.7, vitaminA: 157, potassium: 211, calcium: 7,
      iron: 0.43, magnesium: 12, folate: 46, water: 92.2
    },
    glycemic: "Low",
    highlights: ["140%+ DV Vitamin C", "High beta-carotene", "Sweet crunch at 31 kcal"],
    tip: "Red bell peppers are fully ripened green peppers and carry nearly twice the Vitamin C."
  },
  {
    id: "carrot",
    name: "Carrot",
    category: "Vegetable",
    aliases: ["gajar", "baby carrots", "carrots"],
    serving: { label: "1 medium carrot", grams: 61 },
    per100g: {
      calories: 41, protein: 0.9, carbs: 9.6, fiber: 2.8, sugar: 4.7,
      fat: 0.2, saturatedFat: 0.04, sodium: 69,
      vitaminC: 5.9, vitaminA: 835, potassium: 320, calcium: 33,
      iron: 0.3, magnesium: 12, folate: 19, water: 88.3
    },
    glycemic: "Low",
    highlights: ["93% DV Vitamin A", "Supports eye & skin health", "Crunchy fiber snack"],
    tip: "Pair carrots with hummus or tahini to absorb their abundant beta-carotene."
  },
  {
    id: "spinach",
    name: "Spinach",
    category: "Vegetable",
    aliases: ["palak", "baby spinach", "leafy greens", "salad greens"],
    serving: { label: "2 cups raw", grams: 60 },
    per100g: {
      calories: 23, protein: 2.9, carbs: 3.6, fiber: 2.2, sugar: 0.4,
      fat: 0.4, saturatedFat: 0.06, sodium: 79,
      vitaminC: 28.1, vitaminA: 469, potassium: 558, calcium: 99,
      iron: 2.71, magnesium: 79, folate: 194, water: 91.4
    },
    glycemic: "Low",
    highlights: ["Iron, folate & magnesium", "Rich in Vitamin A & K", "Lutein for eye health"],
    tip: "Add a squeeze of lemon juice to raw or sautéed spinach to maximize iron absorption."
  },
  {
    id: "cauliflower",
    name: "Cauliflower",
    category: "Vegetable",
    aliases: ["gobi", "gobhi", "head cabbage"],
    serving: { label: "1 cup florets", grams: 107 },
    per100g: {
      calories: 25, protein: 1.9, carbs: 5.0, fiber: 2.0, sugar: 1.9,
      fat: 0.3, saturatedFat: 0.13, sodium: 30,
      vitaminC: 48.2, vitaminA: 0, potassium: 299, calcium: 22,
      iron: 0.42, magnesium: 15, folate: 57, water: 92.1
    },
    glycemic: "Low",
    highlights: ["High choline & Vitamin C", "Versatile low-carb base", "Anti-inflammatory crucifer"],
    tip: "Roasting cauliflower at high heat brings out a sweet, nutty flavor with minimal oil."
  },
  {
    id: "mushroom",
    name: "Mushrooms",
    category: "Vegetable",
    aliases: ["mushroom", "button mushroom", "shiitake", "portobello", "cremini"],
    serving: { label: "1 cup sliced", grams: 70 },
    per100g: {
      calories: 22, protein: 3.1, carbs: 3.3, fiber: 1.0, sugar: 2.0,
      fat: 0.3, saturatedFat: 0.05, sodium: 5,
      vitaminC: 2.1, vitaminA: 0, potassium: 318, calcium: 3,
      iron: 0.5, magnesium: 9, folate: 17, water: 92.4
    },
    glycemic: "Low",
    highlights: ["Umami richness at 22 kcal", "B-vitamins & selenium", "High potassium"],
    tip: "Leaving sliced mushrooms in sunlight for 15 minutes naturally boosts their Vitamin D content."
  },
  {
    id: "sweet-potato",
    name: "Sweet Potato",
    category: "Vegetable",
    aliases: ["shakarkandi", "yam"],
    serving: { label: "1 medium baked", grams: 130 },
    per100g: {
      calories: 86, protein: 1.6, carbs: 20.1, fiber: 3.0, sugar: 4.2,
      fat: 0.1, saturatedFat: 0.02, sodium: 55,
      vitaminC: 2.4, vitaminA: 709, potassium: 337, calcium: 30,
      iron: 0.61, magnesium: 25, folate: 11, water: 77.3
    },
    glycemic: "Medium",
    highlights: ["Massive beta-carotene", "Steady complex carbs", "Potassium & fiber"],
    tip: "Baking or steaming sweet potatoes with their skin preserves more fiber and minerals."
  },
  {
    id: "potato",
    name: "Potato",
    category: "Vegetable",
    aliases: ["aloo", "baked potato", "boiled potato"],
    serving: { label: "1 medium potato", grams: 173 },
    per100g: {
      calories: 77, protein: 2.0, carbs: 17.5, fiber: 2.2, sugar: 0.8,
      fat: 0.1, saturatedFat: 0.03, sodium: 6,
      vitaminC: 19.7, vitaminA: 0, potassium: 421, calcium: 12,
      iron: 0.78, magnesium: 23, folate: 16, water: 79.3
    },
    glycemic: "Medium",
    highlights: ["High satiety score", "More potassium than banana", "Source of Vitamin C"],
    tip: "Cooling cooked potatoes before eating forms resistant starch, lowering their glycemic impact."
  },
  {
    id: "corn",
    name: "Sweet Corn",
    category: "Vegetable",
    aliases: ["corn", "maize", "bhutta", "sweetcorn"],
    serving: { label: "1 medium ear", grams: 90 },
    per100g: {
      calories: 86, protein: 3.3, carbs: 18.7, fiber: 2.0, sugar: 6.3,
      fat: 1.4, saturatedFat: 0.2, sodium: 15,
      vitaminC: 6.8, vitaminA: 9, potassium: 270, calcium: 2,
      iron: 0.52, magnesium: 37, folate: 42, water: 76.0
    },
    glycemic: "Medium",
    highlights: ["Lutein & zeaxanthin", "Whole-grain fiber", "B-vitamins & magnesium"],
    tip: "Pair sweet corn with black beans or paneer to create a balanced fiber-plus-protein meal."
  },
  {
    id: "eggplant",
    name: "Eggplant",
    category: "Vegetable",
    aliases: ["brinjal", "baingan", "aubergine"],
    serving: { label: "1 cup cubed", grams: 82 },
    per100g: {
      calories: 25, protein: 1.0, carbs: 5.9, fiber: 3.0, sugar: 3.5,
      fat: 0.2, saturatedFat: 0.03, sodium: 2,
      vitaminC: 2.2, vitaminA: 1, potassium: 229, calcium: 9,
      iron: 0.23, magnesium: 14, folate: 22, water: 92.3
    },
    glycemic: "Low",
    highlights: ["Nasunin skin antioxidant", "Low-calorie fiber", "Heart-friendly potassium"],
    tip: "Lightly salt sliced eggplant before grilling so it absorbs less cooking oil."
  },

  // ── Proteins, Eggs & Dairy ───────────────────────────────
  {
    id: "egg",
    name: "Boiled Egg",
    category: "Protein",
    aliases: ["egg", "eggs", "hard boiled egg", "fried egg", "scrambled egg", "anda"],
    serving: { label: "1 large egg", grams: 50 },
    per100g: {
      calories: 155, protein: 12.6, carbs: 1.1, fiber: 0, sugar: 1.1,
      fat: 10.6, saturatedFat: 3.27, sodium: 124,
      vitaminC: 0, vitaminA: 149, potassium: 126, calcium: 50,
      iron: 1.19, magnesium: 10, folate: 44, water: 74.6
    },
    glycemic: "Low",
    highlights: ["Complete bioavailable protein", "Rich in brain choline", "Vitamin D, B12 & lutein"],
    tip: "The egg yolk holds almost all of its vitamins, healthy fats, choline, and iron."
  },
  {
    id: "chicken-breast",
    name: "Grilled Chicken Breast",
    category: "Protein",
    aliases: ["chicken", "roasted chicken", "grilled chicken", "chicken fillet"],
    serving: { label: "1 fillet (cooked)", grams: 140 },
    per100g: {
      calories: 165, protein: 31.0, carbs: 0, fiber: 0, sugar: 0,
      fat: 3.6, saturatedFat: 1.0, sodium: 74,
      vitaminC: 0, vitaminA: 9, potassium: 256, calcium: 15,
      iron: 1.04, magnesium: 29, folate: 4, water: 65.3
    },
    glycemic: "Low",
    highlights: ["31g lean protein / 100g", "Zero carbs & sugar", "Niacin & selenium"],
    tip: "Pair lean grilled chicken with colorful roasted vegetables and whole grains for a complete recovery plate."
  },
  {
    id: "salmon",
    name: "Salmon",
    category: "Protein",
    aliases: ["grilled salmon", "fish", "salmon fillet", "atlantic salmon"],
    serving: { label: "1 cooked fillet", grams: 150 },
    per100g: {
      calories: 208, protein: 20.4, carbs: 0, fiber: 0, sugar: 0,
      fat: 13.4, saturatedFat: 3.05, sodium: 59,
      vitaminC: 0, vitaminA: 12, potassium: 363, calcium: 13,
      iron: 0.34, magnesium: 27, folate: 26, water: 64.9
    },
    glycemic: "Low",
    highlights: ["Omega-3 EPA & DHA fats", "High protein & Vitamin D", "Heart & brain support"],
    tip: "Two servings of fatty fish like salmon per week cover recommended omega-3 intake."
  },
  {
    id: "paneer",
    name: "Paneer",
    category: "Dairy",
    aliases: ["cottage cheese", "indian cheese", "paneer cubes", "paneer tikka"],
    serving: { label: "½ cup cubed", grams: 100 },
    per100g: {
      calories: 265, protein: 18.3, carbs: 1.2, fiber: 0, sugar: 1.2,
      fat: 20.8, saturatedFat: 13.1, sodium: 18,
      vitaminC: 0, vitaminA: 210, potassium: 104, calcium: 480,
      iron: 0.1, magnesium: 22, folate: 9, water: 56.0
    },
    glycemic: "Low",
    highlights: ["18g vegetarian protein", "High calcium for bones", "Slow-digesting casein"],
    tip: "Grill or air-fry paneer cubes with turmeric and bell peppers to keep calories balanced."
  },
  {
    id: "greek-yogurt",
    name: "Greek Yogurt",
    category: "Dairy",
    aliases: ["yogurt", "curd", "dahi", "plain yogurt", "yoghurt"],
    serving: { label: "1 bowl (¾ cup)", grams: 170 },
    per100g: {
      calories: 73, protein: 9.9, carbs: 3.9, fiber: 0, sugar: 3.6,
      fat: 1.9, saturatedFat: 1.2, sodium: 34,
      vitaminC: 0, vitaminA: 26, potassium: 141, calcium: 115,
      iron: 0.04, magnesium: 11, folate: 12, water: 83.4
    },
    glycemic: "Low",
    highlights: ["Live gut probiotics", "Double regular yogurt protein", "Calcium & B12"],
    tip: "Top plain Greek yogurt with fresh berries, nuts, and a drizzle of honey instead of flavored cups."
  },
  {
    id: "tofu",
    name: "Tofu",
    category: "Protein",
    aliases: ["firm tofu", "soybean curd", "bean curd"],
    serving: { label: "½ cup cubed", grams: 126 },
    per100g: {
      calories: 76, protein: 8.1, carbs: 1.9, fiber: 0.3, sugar: 0.6,
      fat: 4.8, saturatedFat: 0.7, sodium: 7,
      vitaminC: 0.1, vitaminA: 4, potassium: 121, calcium: 350,
      iron: 1.6, magnesium: 30, folate: 15, water: 84.6
    },
    glycemic: "Low",
    highlights: ["Complete plant protein", "Calcium-set mineral boost", "Low calorie & cholesterol-free"],
    tip: "Press firm tofu for 10 minutes before cooking so it crisps up and absorbs marinades beautifully."
  },

  // ── Grains, Nuts & Seeds ─────────────────────────────────
  {
    id: "oatmeal",
    name: "Oatmeal",
    category: "Grain",
    aliases: ["oats", "porridge", "rolled oats", "overnight oats"],
    serving: { label: "1 cooked bowl", grams: 234 },
    per100g: {
      calories: 71, protein: 2.5, carbs: 12.0, fiber: 1.7, sugar: 0.5,
      fat: 1.5, saturatedFat: 0.25, sodium: 49,
      vitaminC: 0, vitaminA: 0, potassium: 61, calcium: 9,
      iron: 0.9, magnesium: 26, folate: 6, water: 83.6
    },
    glycemic: "Low",
    highlights: ["Beta-glucan heart fiber", "Steady morning energy", "Manganese & iron"],
    tip: "Stir in chia seeds, walnuts, or protein-rich Greek yogurt for long-lasting fullness."
  },
  {
    id: "rice",
    name: "Steamed Rice",
    category: "Grain",
    aliases: ["white rice", "cooked rice", "chawal", "basmati", "jasmine rice"],
    serving: { label: "1 cooked cup", grams: 158 },
    per100g: {
      calories: 130, protein: 2.7, carbs: 28.2, fiber: 0.4, sugar: 0.1,
      fat: 0.3, saturatedFat: 0.08, sodium: 1,
      vitaminC: 0, vitaminA: 0, potassium: 35, calcium: 10,
      iron: 0.2, magnesium: 12, folate: 3, water: 68.4
    },
    glycemic: "High",
    highlights: ["Easy-to-digest energy", "Naturally gluten-free", "Low sodium"],
    tip: "Balance white rice with dal, vegetables, or lean protein to slow down carbohydrate absorption."
  },
  {
    id: "almonds",
    name: "Almonds",
    category: "Nuts & Seeds",
    aliases: ["badam", "almond", "raw almonds", "roasted almonds"],
    serving: { label: "1 handful (~23 nuts)", grams: 28 },
    per100g: {
      calories: 579, protein: 21.2, carbs: 21.6, fiber: 12.5, sugar: 4.4,
      fat: 49.9, saturatedFat: 3.8, sodium: 1,
      vitaminC: 0, vitaminA: 0, potassium: 733, calcium: 269,
      iron: 3.71, magnesium: 270, folate: 44, water: 4.4
    },
    glycemic: "Low",
    highlights: ["Vitamin E powerhouse", "64% DV magnesium", "Healthy monounsaturated fats"],
    tip: "A small 28g handful makes an ideal afternoon snack — nutrient-dense and deeply satiating."
  },
  {
    id: "walnuts",
    name: "Walnuts",
    category: "Nuts & Seeds",
    aliases: ["akhrot", "walnut"],
    serving: { label: "1 handful (~14 halves)", grams: 28 },
    per100g: {
      calories: 654, protein: 15.2, carbs: 13.7, fiber: 6.7, sugar: 2.6,
      fat: 65.2, saturatedFat: 6.1, sodium: 2,
      vitaminC: 1.3, vitaminA: 1, potassium: 441, calcium: 98,
      iron: 2.91, magnesium: 158, folate: 98, water: 4.1
    },
    glycemic: "Low",
    highlights: ["Plant omega-3 ALA", "Brain health polyphenols", "High folate & copper"],
    tip: "Store walnuts in the fridge or freezer to keep their delicate omega-3 oils fresh."
  },
  {
    id: "roti",
    name: "Whole Wheat Roti",
    category: "Grain",
    aliases: ["chapati", "phulka", "flatbread", "wheat roti"],
    serving: { label: "1 medium roti", grams: 40 },
    per100g: {
      calories: 297, protein: 9.8, carbs: 56.0, fiber: 9.2, sugar: 0.4,
      fat: 3.7, saturatedFat: 0.8, sodium: 210,
      vitaminC: 0, vitaminA: 0, potassium: 285, calcium: 34,
      iron: 3.1, magnesium: 95, folate: 32, water: 30.0
    },
    glycemic: "Medium",
    highlights: ["Whole-grain wheat fiber", "Plant iron & magnesium", "Steady energy release"],
    tip: "Pair 1–2 rotis with dal and a fresh kachumber salad for a balanced Indian meal."
  },

  // ── Popular Dishes & Meals ───────────────────────────────
  {
    id: "dal",
    name: "Lentil Dal",
    category: "Dish",
    aliases: ["lentils", "dal tadka", "moong dal", "masoor dal", "toor dal", "lentil soup"],
    serving: { label: "1 medium bowl", grams: 200 },
    per100g: {
      calories: 116, protein: 7.5, carbs: 16.5, fiber: 5.2, sugar: 1.6,
      fat: 2.6, saturatedFat: 0.4, sodium: 280,
      vitaminC: 2.5, vitaminA: 18, potassium: 310, calcium: 24,
      iron: 2.6, magnesium: 34, folate: 135, water: 72.0
    },
    glycemic: "Low",
    highlights: ["High plant protein & fiber", "Rich in folate & iron", "Comforting slow carbs"],
    tip: "Combine dal with rice or whole wheat roti to form a complete amino acid profile."
  },
  {
    id: "salad-bowl",
    name: "Garden Salad Bowl",
    category: "Dish",
    aliases: ["salad", "green salad", "vegetable salad", "mixed salad", "caesar salad"],
    serving: { label: "1 large bowl", grams: 250 },
    per100g: {
      calories: 48, protein: 2.1, carbs: 6.4, fiber: 2.3, sugar: 2.8,
      fat: 1.8, saturatedFat: 0.3, sodium: 140,
      vitaminC: 26.0, vitaminA: 240, potassium: 280, calcium: 42,
      iron: 1.1, magnesium: 24, folate: 78, water: 89.0
    },
    glycemic: "Low",
    highlights: ["High volume, low calories", "Diverse phytonutrients", "Hydrating fiber base"],
    tip: "Add chickpeas, grilled chicken, tofu, or boiled eggs to turn a side salad into a satisfying meal."
  },
  {
    id: "pizza",
    name: "Cheese & Veggie Pizza",
    category: "Dish",
    aliases: ["pizza", "margherita", "pepperoni pizza", "pizza slice"],
    serving: { label: "1 standard slice", grams: 107 },
    per100g: {
      calories: 266, protein: 11.4, carbs: 33.3, fiber: 2.3, sugar: 3.6,
      fat: 9.8, saturatedFat: 4.5, sodium: 598,
      vitaminC: 1.4, vitaminA: 72, potassium: 172, calcium: 188,
      iron: 2.48, magnesium: 24, folate: 92, water: 45.7
    },
    glycemic: "High",
    highlights: ["Good calcium from cheese", "Lycopene in tomato sauce", "Watch sodium & calories"],
    tip: "Add a crisp side salad or extra roasted veggie toppings to increase fiber per slice."
  },
  {
    id: "burger",
    name: "Classic Burger",
    category: "Dish",
    aliases: ["cheeseburger", "hamburger", "veggie burger", "burger"],
    serving: { label: "1 regular burger", grams: 150 },
    per100g: {
      calories: 254, protein: 13.0, carbs: 24.0, fiber: 1.5, sugar: 4.8,
      fat: 11.8, saturatedFat: 4.6, sodium: 495,
      vitaminC: 1.2, vitaminA: 34, potassium: 210, calcium: 105,
      iron: 2.1, magnesium: 22, folate: 48, water: 49.0
    },
    glycemic: "Medium",
    highlights: ["Substantial protein meal", "B-vitamins & iron", "Moderate sodium check"],
    tip: "Swap heavy mayo for mustard, avocado, or tomato salsa to cut excess saturated fat."
  },
  {
    id: "pasta",
    name: "Tomato Pasta",
    category: "Dish",
    aliases: ["spaghetti", "carbonara", "penne", "macaroni", "noodles"],
    serving: { label: "1 plate", grams: 220 },
    per100g: {
      calories: 148, protein: 5.2, carbs: 25.0, fiber: 2.1, sugar: 3.5,
      fat: 3.0, saturatedFat: 0.6, sodium: 240,
      vitaminC: 4.0, vitaminA: 24, potassium: 180, calcium: 22,
      iron: 1.2, magnesium: 18, folate: 54, water: 65.0
    },
    glycemic: "Medium",
    highlights: ["Steady athletic carbs", "Lycopene-rich sauce", "Pair with lean protein"],
    tip: "Cooking pasta al dente lowers its glycemic index compared to soft, overcooked pasta."
  },
  {
    id: "sushi",
    name: "Sushi Roll",
    category: "Dish",
    aliases: ["sushi", "maki", "nigiri", "california roll"],
    serving: { label: "6 pieces", grams: 180 },
    per100g: {
      calories: 143, protein: 5.4, carbs: 24.5, fiber: 1.2, sugar: 4.0,
      fat: 2.6, saturatedFat: 0.5, sodium: 410,
      vitaminC: 1.8, vitaminA: 32, potassium: 135, calcium: 20,
      iron: 0.7, magnesium: 21, folate: 16, water: 66.0
    },
    glycemic: "Medium",
    highlights: ["Iodine from nori seaweed", "Clean lean protein", "Moderate sodium with soy"],
    tip: "Go light on soy sauce or dip only the fish edge to keep sodium in check."
  },
  {
    id: "dosa",
    name: "Masala Dosa",
    category: "Dish",
    aliases: ["dosa", "idli", "south indian", "uttapam"],
    serving: { label: "1 crisp dosa", grams: 150 },
    per100g: {
      calories: 168, protein: 3.9, carbs: 29.0, fiber: 2.2, sugar: 1.0,
      fat: 4.1, saturatedFat: 0.8, sodium: 320,
      vitaminC: 2.1, vitaminA: 12, potassium: 175, calcium: 26,
      iron: 1.1, magnesium: 25, folate: 36, water: 61.0
    },
    glycemic: "Medium",
    highlights: ["Naturally fermented batter", "Gut-friendly probiotics", "Complete rice-lentil pair"],
    tip: "Enjoy dosa with lentil sambar rather than coconut chutney alone for extra protein and fiber."
  },
  {
    id: "burrito",
    name: "Bean & Veggie Burrito",
    category: "Dish",
    aliases: ["burrito", "wrap", "taco", "quesadilla"],
    serving: { label: "1 burrito", grams: 240 },
    per100g: {
      calories: 185, protein: 7.4, carbs: 26.5, fiber: 4.2, sugar: 2.1,
      fat: 5.5, saturatedFat: 1.8, sodium: 410,
      vitaminC: 6.5, vitaminA: 42, potassium: 260, calcium: 82,
      iron: 1.8, magnesium: 34, folate: 58, water: 59.0
    },
    glycemic: "Medium",
    highlights: ["Balanced carbs & protein", "High bean fiber", "Good iron & folate"],
    tip: "Ask for black beans, salsa, and guacamole inside to boost heart-healthy fiber and fats."
  },
  {
    id: "ice-cream",
    name: "Ice Cream",
    category: "Dessert",
    aliases: ["gelato", "vanilla ice cream", "chocolate ice cream", "frozen dessert"],
    serving: { label: "½ cup scoop", grams: 66 },
    per100g: {
      calories: 207, protein: 3.5, carbs: 23.6, fiber: 0.7, sugar: 21.2,
      fat: 11.0, saturatedFat: 6.8, sodium: 80,
      vitaminC: 0.6, vitaminA: 118, potassium: 199, calcium: 128,
      iron: 0.09, magnesium: 14, folate: 5, water: 61.0
    },
    glycemic: "High",
    highlights: ["Source of dairy calcium", "Occasional treat", "Higher added sugar & fat"],
    tip: "Top a small scoop with fresh strawberries or sliced banana for natural volume and fiber."
  },
  {
    id: "bagel",
    name: "Bagel / Artisan Bread",
    category: "Grain",
    aliases: ["bagel", "bread", "toast", "croissant", "pretzel", "french loaf"],
    serving: { label: "1 medium bagel", grams: 98 },
    per100g: {
      calories: 257, protein: 10.0, carbs: 50.5, fiber: 2.3, sugar: 5.1,
      fat: 1.7, saturatedFat: 0.2, sodium: 430,
      vitaminC: 0, vitaminA: 0, potassium: 101, calcium: 24,
      iron: 3.4, magnesium: 28, folate: 110, water: 36.0
    },
    glycemic: "High",
    highlights: ["Quick bakery energy", "Enriched iron & folate", "Pair with protein topping"],
    tip: "Spread mashed avocado, nut butter, or egg on half a bagel to steady energy through the morning."
  },
  {
    id: "coffee",
    name: "Espresso / Black Coffee",
    category: "Beverage",
    aliases: ["espresso", "coffee", "americano", "latte", "cappuccino", "cup"],
    serving: { label: "1 mug brewed", grams: 240 },
    per100g: {
      calories: 2, protein: 0.1, carbs: 0, fiber: 0, sugar: 0,
      fat: 0, saturatedFat: 0, sodium: 2,
      vitaminC: 0, vitaminA: 0, potassium: 49, calcium: 2,
      iron: 0.01, magnesium: 3, folate: 2, water: 99.4
    },
    glycemic: "Low",
    highlights: ["Virtually zero calories", "Chlorogenic antioxidants", "Natural alertness"],
    tip: "Avoid sugary syrups to keep your morning cup antioxidant-rich and low calorie."
  },
  {
    id: "orange-juice",
    name: "Fresh Orange Juice",
    category: "Beverage",
    aliases: ["juice", "fruit juice", "smoothie", "fresh juice"],
    serving: { label: "1 glass", grams: 240 },
    per100g: {
      calories: 45, protein: 0.7, carbs: 10.4, fiber: 0.2, sugar: 8.4,
      fat: 0.2, saturatedFat: 0.02, sodium: 1,
      vitaminC: 50.0, vitaminA: 10, potassium: 200, calcium: 11,
      iron: 0.2, magnesium: 11, folate: 30, water: 88.3
    },
    glycemic: "Medium",
    highlights: ["Fast Vitamin C & potassium", "Hydrating citrus burst", "Low fiber vs whole fruit"],
    tip: "Freshly squeezed juice keeps maximum Vitamin C, though whole oranges offer more fiber."
  }
];

/**
 * Maps common ImageNet / MobileNet labels to canonical food IDs in FOODS.
 */
export const IMAGENET_TO_FOOD = {
  "granny smith": "apple",
  "apple": "apple",
  "pomegranate": "pomegranate",
  "banana": "banana",
  "strawberry": "strawberry",
  "orange": "orange",
  "lemon": "lemon",
  "lime": "lemon",
  "fig": "fig",
  "pineapple": "pineapple",
  "ananas": "pineapple",
  "jackfruit": "mango",
  "custard apple": "apple",
  "guacamole": "avocado",
  "avocado": "avocado",
  "broccoli": "broccoli",
  "cauliflower": "cauliflower",
  "head cabbage": "cauliflower",
  "zucchini": "cucumber",
  "cucumber": "cucumber",
  "cuke": "cucumber",
  "bell pepper": "bell-pepper",
  "mushroom": "mushroom",
  "agaric": "mushroom",
  "bolete": "mushroom",
  "gyromitra": "mushroom",
  "artichoke": "broccoli",
  "cardoon": "broccoli",
  "spaghetti squash": "sweet-potato",
  "acorn squash": "sweet-potato",
  "butternut squash": "sweet-potato",
  "corn": "corn",
  "ear": "corn",
  "acorn": "walnuts",
  "hip": "tomato",
  "pizza": "pizza",
  "cheeseburger": "burger",
  "hotdog": "burger",
  "burrito": "burrito",
  "carbonara": "pasta",
  "plate": "salad-bowl",
  "meat loaf": "chicken-breast",
  "ice cream": "ice-cream",
  "ice lolly": "ice-cream",
  "bagel": "bagel",
  "beigel": "bagel",
  "pretzel": "bagel",
  "french loaf": "bagel",
  "espresso": "coffee",
  "coffee mug": "coffee",
  "cup": "coffee",
  "eggnog": "greek-yogurt",
  "consomme": "dal",
  "soup bowl": "dal",
  "mashed potato": "potato",
  "trifle": "ice-cream",
  "potpie": "burger",
  "menu": "salad-bowl",
  "dining table": "salad-bowl",
  "grapes": "grapes",
  "watermelon": "watermelon",
  "mango": "mango",
  "papaya": "papaya",
  "kiwi": "kiwi",
  "pear": "pear",
  "peach": "peach",
  "coconut": "coconut",
  "eggplant": "eggplant",
  "tomato": "tomato",
  "carrot": "carrot",
  "spinach": "spinach",
  "salmon": "salmon",
  "egg": "egg",
  "rice": "rice",
  "sushi": "sushi",
  "dosa": "dosa",
  "paneer": "paneer",
  "tofu": "tofu",
  "almonds": "almonds",
  "walnuts": "walnuts",
  "oatmeal": "oatmeal",
  "dal": "dal"
};

/**
 * Compute scaled nutrients and % Daily Values for a given food and gram weight.
 */
export function scaleFoodNutrition(food, grams = null) {
  const weight = Math.max(1, Number(grams) || food.serving.grams || 100);
  const factor = weight / 100;
  const p = food.per100g;

  const round1 = (v) => Math.round(v * 10) / 10;
  const roundInt = (v) => Math.round(v);
  const dv = (val, target) => Math.min(999, Math.round((val / target) * 100));

  const nutrients = {
    calories: roundInt(p.calories * factor),
    protein: round1(p.protein * factor),
    carbs: round1(p.carbs * factor),
    fiber: round1(p.fiber * factor),
    sugar: round1(p.sugar * factor),
    fat: round1(p.fat * factor),
    saturatedFat: round1((p.saturatedFat || 0) * factor),
    sodium: roundInt((p.sodium || 0) * factor),
    vitaminC: round1((p.vitaminC || 0) * factor),
    vitaminA: roundInt((p.vitaminA || 0) * factor),
    potassium: roundInt((p.potassium || 0) * factor),
    calcium: roundInt((p.calcium || 0) * factor),
    iron: round1((p.iron || 0) * factor),
    magnesium: roundInt((p.magnesium || 0) * factor),
    folate: roundInt((p.folate || 0) * factor),
    water: roundInt((p.water || 0))
  };

  const dailyValues = {
    calories: dv(nutrients.calories, DAILY_VALUES.calories),
    protein: dv(nutrients.protein, DAILY_VALUES.protein),
    carbs: dv(nutrients.carbs, DAILY_VALUES.carbs),
    fiber: dv(nutrients.fiber, DAILY_VALUES.fiber),
    sugar: dv(nutrients.sugar, DAILY_VALUES.sugar),
    fat: dv(nutrients.fat, DAILY_VALUES.fat),
    saturatedFat: dv(nutrients.saturatedFat, DAILY_VALUES.saturatedFat),
    sodium: dv(nutrients.sodium, DAILY_VALUES.sodium),
    vitaminC: dv(nutrients.vitaminC, DAILY_VALUES.vitaminC),
    vitaminA: dv(nutrients.vitaminA, DAILY_VALUES.vitaminA),
    potassium: dv(nutrients.potassium, DAILY_VALUES.potassium),
    calcium: dv(nutrients.calcium, DAILY_VALUES.calcium),
    iron: dv(nutrients.iron, DAILY_VALUES.iron),
    magnesium: dv(nutrients.magnesium, DAILY_VALUES.magnesium),
    folate: dv(nutrients.folate, DAILY_VALUES.folate)
  };

  return {
    grams: Math.round(weight),
    nutrients,
    dailyValues
  };
}

/**
 * Find the best matching food entry for a free-text query or vision label.
 */
export function matchLocalFood(query) {
  if (!query) return null;
  const q = String(query).toLowerCase().trim();
  if (!q) return null;

  // Direct ID match
  const byId = FOODS.find((f) => f.id === q);
  if (byId) return byId;

  // Direct ImageNet label mapping
  for (const [label, foodId] of Object.entries(IMAGENET_TO_FOOD)) {
    if (q === label || q.includes(label)) {
      const found = FOODS.find((f) => f.id === foodId);
      if (found) return found;
    }
  }

  // Exact name or alias match
  const exact = FOODS.find(
    (f) => f.name.toLowerCase() === q || f.aliases.some((a) => a.toLowerCase() === q)
  );
  if (exact) return exact;

  // Partial substring match
  const partial = FOODS.find(
    (f) =>
      f.name.toLowerCase().includes(q) ||
      q.includes(f.name.toLowerCase()) ||
      f.aliases.some((a) => a.toLowerCase().includes(q) || q.includes(a.toLowerCase()))
  );
  return partial || null;
}

/**
 * Search local database returning ranked matches.
 */
export function searchLocalFoods(query, limit = 12) {
  const q = String(query || "").toLowerCase().trim();
  if (!q) return FOODS.slice(0, limit);

  const scored = FOODS.map((food) => {
    const name = food.name.toLowerCase();
    const cat = food.category.toLowerCase();
    let score = 0;
    if (name === q) score = 100;
    else if (name.startsWith(q)) score = 80;
    else if (name.includes(q)) score = 60;
    else if (food.aliases.some((a) => a.toLowerCase() === q)) score = 75;
    else if (food.aliases.some((a) => a.toLowerCase().includes(q))) score = 45;
    else if (cat.includes(q)) score = 20;
    return { food, score };
  })
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit);

  return scored.map((entry) => entry.food);
}
