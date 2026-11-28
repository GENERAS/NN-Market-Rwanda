var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// server/vercel-handler.ts
var vercel_handler_exports = {};
__export(vercel_handler_exports, {
  default: () => handler
});
module.exports = __toCommonJS(vercel_handler_exports);

// server/app.ts
var import_config = require("dotenv/config");
var import_express3 = __toESM(require("express"), 1);
var import_node_fs3 = __toESM(require("node:fs"), 1);
var import_node_path3 = __toESM(require("node:path"), 1);

// server/db.ts
var import_node_fs = __toESM(require("node:fs"), 1);
var import_node_path = __toESM(require("node:path"), 1);
var import_node_os = __toESM(require("node:os"), 1);
var import_node_crypto2 = __toESM(require("node:crypto"), 1);
var import_node_module = require("node:module");
var import_sql_wasm_inline = __toESM(require("sql.js/dist/sql-wasm-inline.js"), 1);

// shared/catalogSeed.ts
var SEED_CATEGORIES = [
  {
    id: "cat-nutrition",
    name_en: "Daily Nutrition",
    name_rw: "Imirire ya Buri Munsi",
    slug: "nutrition",
    description_en: "Liquid chlorophyll, omega-3 softgels, and collagen formulas for balanced daily wellness.",
    description_rw: "Inyunganiramubiri za buri munsi zirimo chlorophyll, omega-3 na collagen.",
    sort_order: 1,
    is_active: 1
  },
  {
    id: "cat-digestive",
    name_en: "Digestive Wellness",
    name_rw: "Ubuzima bw\u2019Igogora",
    slug: "digestive-wellness",
    description_en: "Botanical capsules crafted to support clean intestinal balance and comfortable digestion.",
    description_rw: "Inyunganiramubiri zishingiye ku bimera zifasha mu isuku y\u2019amara n\u2019igogora rinoze.",
    sort_order: 2,
    is_active: 1
  },
  {
    id: "cat-infusions",
    name_en: "Herbal Infusions",
    name_rw: "Icyayi cy\u2019Ibimera",
    slug: "herbal-infusions",
    description_en: "Natural turmeric, ginger, and lemon herbal tea crafted for warm daily vitality.",
    description_rw: "Icyayi cy\u2019ibimera karemano cyifashishwa buri munsi mu mibereho myiza.",
    sort_order: 3,
    is_active: 1
  },
  {
    id: "cat-immune",
    name_en: "Immune & Mineral Essentials",
    name_rw: "Ubudahangarwa n\u2019Imyunyu Ngugu",
    slug: "immune-minerals",
    description_en: "Effervescent Vitamin C + Zinc and Magnesium + B-Complex formulas for everyday resilience.",
    description_rw: "Vitamini C + Zinc na Magnesium + Vitamini B bifasha umubiri kugira imbaraga za buri munsi.",
    sort_order: 4,
    is_active: 1
  },
  {
    id: "cat-vitality",
    name_en: "Vitality & Circulation",
    name_rw: "Imbaraga n\u2019Imikorere y\u2019Umubiri",
    slug: "vitality-joint",
    description_en: "Circulatory support, maca vitality capsules, and Quantum Biodisc everyday wellness gear.",
    description_rw: "Inyunganiramubiri zifasha imitsi y\u2019amaraso, imbaraga z\u2019umubiri na Quantum Biodisc.",
    sort_order: 5,
    is_active: 1
  },
  {
    id: "cat-personal-womens",
    name_en: "Women's & Personal Care",
    name_rw: "Ubuzima bw\u2019Umugore n\u2019Isuku",
    slug: "womens-personal-care",
    description_en: "Women\u2019s herbal support formulas, Alpha Secret sanitary pads, SP-6 probiotic toothpaste, and NutriSkin soap.",
    description_rw: "Ibicuruzwa by\u2019ubuzima bw\u2019umugore, cotex za Alpha Secret, umuti w\u2019amenyo wa SP-6 n\u2019isabune ya NutriSkin.",
    sort_order: 6,
    is_active: 1
  }
];
var SEED_TS = "2026-11-26T00:00:00.000Z";
var SEED_PRODUCTS = [
  {
    id: "prod-vitamin-c-zinc",
    category_id: "cat-immune",
    category_name_en: "Immune & Mineral Essentials",
    category_name_rw: "Ubudahangarwa n\u2019Imyunyu Ngugu",
    category_slug: "immune-minerals",
    name_en: "Vitamin C + Zinc (Effervescent 1000mg + 10mg)",
    name_rw: "Vitamin C + Zinc (1000mg + 10mg Effervescent)",
    slug: "nutri-vitamin-c-zinc",
    short_description_en: "Orange-flavored effervescent tablets (1000mg Vitamin C + 10mg Zinc) for immune defense, antioxidant protection, and daily energy.",
    short_description_rw: "Ibinini bishonga mu mazi bya Vitamini C 1000mg na Zinc 10mg bifasha ubudahangarwa bw\u2019umubiri n\u2019imbaraga za buri munsi.",
    full_description_en: "N-Nutrition & Market Vitamin C + Zinc delivers 1000mg Vitamin C and 10mg Zinc per effervescent tablet in a natural orange flavor (20 tablets per tube). Dissolve one tablet in a glass of water daily to support antioxidant protection, collagen synthesis, and immune health. No artificial colors, no preservatives, gluten-free.",
    full_description_rw: "Vitamin C + Zinc ya N-Nutrition & Market ifite Vitamini C 1000mg na Zinc 10mg mu binini 20 bishonga mu mazi. Ifasha umubiri kongera ubudahangarwa, kurinda uturemangingo, gukomeza imitsi no kurwanya amavunane. Ntabwo ari umuti; ni inyunganiramubiri.",
    main_image: "/assets/aistudio/WhatsApp_Image_2026-11-26_at_20.23.38_a6626e09.jpeg",
    price_rwf: 2e4,
    currency: "RWF",
    quantity_label: "Tube \xB7 20 Effervescent Tablets (1000mg + 10mg)",
    ingredients_en: "Vitamin C (1000mg), Zinc (10mg), natural orange flavor. No artificial colors or preservatives; gluten-free.",
    ingredients_rw: "Vitamini C (1000mg), Zinc (10mg) n\u2019impumuro karemano y\u2019icunga.",
    manufacturer_info: "N-Nutrition & Market (Rwanda Authorized Distribution Line)",
    classification: "nutritional_supplement",
    availability_status: "available",
    verification_status: "verified",
    is_featured: 1,
    is_published: 1,
    is_archived: 0,
    seo_title: "Vitamin C + Zinc 1000mg + 10mg in Rwanda | NN Market Rwanda",
    seo_description: "View full packaging details and price (20,000 RWF) for N-Nutrition Vitamin C + Zinc Effervescent Tablets in Rwanda.",
    created_at: SEED_TS,
    updated_at: SEED_TS
  },
  {
    id: "prod-liquid-chlorophyll",
    category_id: "cat-nutrition",
    category_name_en: "Daily Nutrition",
    category_name_rw: "Imirire ya Buri Munsi",
    category_slug: "nutrition",
    name_en: "Nutri Liquid Chlorophyll (1 fl oz)",
    name_rw: "Nutri Liquid Chlorophyll (Igitonyanga cy\u2019Ibimera)",
    slug: "nutri-liquid-chlorophyll",
    short_description_en: "Concentrated green plant chlorophyll dropper (1 fl oz) mixed into drinking water to support daily detox, blood wellness, and fresh breath.",
    short_description_rw: "Amazi y\u2019ibimera akize kuri chlorophyll (1 fl oz) afasha gusohora imyanda mu mubiri, kongera amaraso no kurwanya impumuro mbi mu kanwa.",
    full_description_en: "Nutri Liquid Chlorophyll (Dietary Supplement, 1 fl oz dropper bottle) provides cellular energy, antioxidant support, immune nourishment, and blood detox benefits. Add drops to clean drinking water as directed on the bottle label. Intended strictly as a daily dietary supplement alongside balanced meals.",
    full_description_rw: "Nutri Liquid Chlorophyll (1 fl oz) ni inyunganiramubiri ikomoka ku bimera bibisi. Ifasha gukura imyanda mu mubiri, kongera amaraso, kurwanya impumuro mbi mu kanwa, gukiza ibisebe no kuringaniza umuvuduko w\u2019amaraso hamwe n\u2019imihango ku bagore.",
    main_image: "/assets/aistudio/WhatsApp_Image_2026-11-26_at_20.23.32_2d404c0d.jpeg",
    price_rwf: 25e3,
    currency: "RWF",
    quantity_label: "Dropper Bottle \xB7 1 fl oz (30 ml)",
    ingredients_en: "Plant-derived chlorophyll concentrate, antioxidant botanical base.",
    ingredients_rw: "Chlorophyll ikomoka ku bimera bibisi.",
    manufacturer_info: "N-Nutrition & Market (Rwanda Authorized Distribution Line)",
    classification: "nutritional_supplement",
    availability_status: "available",
    verification_status: "verified",
    is_featured: 1,
    is_published: 1,
    is_archived: 0,
    seo_title: "Nutri Liquid Chlorophyll in Rwanda | NN Market Rwanda",
    seo_description: "See full label details and price (25,000 RWF) for Nutri Liquid Chlorophyll in Kigali and across Rwanda.",
    created_at: SEED_TS,
    updated_at: SEED_TS
  },
  {
    id: "prod-golden-defense-tea",
    category_id: "cat-infusions",
    category_name_en: "Herbal Infusions",
    category_name_rw: "Icyayi cy\u2019Ibimera",
    category_slug: "herbal-infusions",
    name_en: "Golden Defense Tea (Turmeric + Ginger + Lemon)",
    name_rw: "Icyayi cya Golden Defense (Turmeric + Tangawizi + Indimu)",
    slug: "golden-defense-tea",
    short_description_en: "60 herbal tea bags blending turmeric, ginger, and lemon for morning vitality, daily comfort, and cellular antioxidant support.",
    short_description_rw: "Icyayi cy\u2019udufuka 60 kirimo turmeric, tangawizi n\u2019indimu gifasha umubiri kugira imbaraga, kurinda uturemangingo no kumererwa neza buri munsi.",
    full_description_en: "Golden Defense Tea (60 Tea Bags) combines turmeric curcumin, gingerol from ginger root, and zesty lemon in a clean herbal blend. Free from trans fats and artificial additives. Steep one bag in hot water for morning vitality, nutrient absorption support, and calm daily energy.",
    full_description_rw: "Golden Defense Tea (60 Tea Bags) ni icyayi karemano kirimo turmeric, tangawizi n\u2019indimu, nta mazi mabi cyangwa ibyongerwamo bya shimi. Giha umubiri imbaraga mu gitondo no kurinda uturemangingo.",
    main_image: "/assets/aistudio/WhatsApp_Image_2026-11-26_at_20.23.19_384afead.jpeg",
    price_rwf: 18e3,
    currency: "RWF",
    quantity_label: "Resealable Pouch \xB7 60 Herbal Tea Bags",
    ingredients_en: "Turmeric, Ginger root, Lemon peel/zest (no trans fats, additive-free).",
    ingredients_rw: "Turmeric, Tangawizi n\u2019Indimu (nta byongerwamo by\u2019inyongera).",
    manufacturer_info: "N-Nutrition & Market (Rwanda Authorized Distribution Line)",
    classification: "food_product",
    availability_status: "available",
    verification_status: "verified",
    is_featured: 1,
    is_published: 1,
    is_archived: 0,
    seo_title: "Golden Defense Tea (60 Tea Bags) in Rwanda | NN Market Rwanda",
    seo_description: "View Golden Defense Turmeric + Ginger + Lemon Tea package & price (18,000 RWF) in Rwanda.",
    created_at: SEED_TS,
    updated_at: SEED_TS
  },
  {
    id: "prod-fibroid-tablet-candy",
    category_id: "cat-personal-womens",
    category_name_en: "Women's & Personal Care",
    category_name_rw: "Ubuzima bw\u2019Umugore n\u2019Isuku",
    category_slug: "womens-personal-care",
    name_en: "Fibroid Tablet Candy (Women's Support \xB7 60 Tablets)",
    name_rw: "Fibroid Tablet Candy (Ubuzima bw\u2019Umugore \xB7 Ibinini 60)",
    slug: "fibroid-tablet-candy",
    short_description_en: "Botanical women\u2019s support formula (Ashoka Bark, Vitex Berry, Black Cohosh, Stevia Leaf) \u2014 60 tablets crafted for cycle balance and uterine wellness.",
    short_description_rw: "Inyunganiramubiri y\u2019abagore irimo ibimera karemano bya Ashoka Bark, Vitex Berry na Black Cohosh ifasha kuringaniza imihango no kwita ku nyababyeyi.",
    full_description_en: "N-Nutrition & Market Fibroid Tablet Candy (Women\u2019s Support \u2014 1500mg x 60 tablets) is formulated with traditional botanicals including Ashoka Bark, Vitex Berry, and Black Cohosh, naturally sweetened with Stevia Leaf (non-GMO, no added sugar). Supports hormonal harmony, menstrual comfort, and women\u2019s reproductive wellness. Supplements do not replace medical diagnosis or gynecological care.",
    full_description_rw: "Fibroid Tablet Candy (Ibinini 60) ni inyunganiramubiri y\u2019abagore igizwe n\u2019ibimera karemano nka Ashoka Bark, Vitex Berry na Black Cohosh hamwe n\u2019ibibabi bya Stevia. Ifasha kugabanya ububabare mu gihe cy\u2019imihango, kuringaniza imisemburo no gusukura umura. Banza uvugane na muganga igihe ufite ikibazo cyihariye.",
    main_image: "/assets/aistudio/WhatsApp_Image_2026-11-26_at_20.20.27_7c0afa54.jpeg",
    price_rwf: 32e3,
    currency: "RWF",
    quantity_label: "Bottle \xB7 60 Tablets (1500mg)",
    ingredients_en: "Ashoka Bark, Vitex Berry, Black Cohosh, Stevia Leaf (Non-GMO, No Added Sugar).",
    ingredients_rw: "Ashoka Bark, Vitex Berry, Black Cohosh n\u2019ibibabi bya Stevia.",
    manufacturer_info: "N-Nutrition & Market (Rwanda Authorized Distribution Line)",
    classification: "nutritional_supplement",
    availability_status: "available",
    verification_status: "verified",
    is_featured: 1,
    is_published: 1,
    is_archived: 0,
    seo_title: "Fibroid Tablet Candy Women's Support in Rwanda | NN Market Rwanda",
    seo_description: "Inspect full product images, ingredients, and 32,000 RWF price for Fibroid Tablet Candy in Rwanda.",
    created_at: SEED_TS,
    updated_at: SEED_TS
  },
  {
    id: "prod-indian-fertility-booster",
    category_id: "cat-personal-womens",
    category_name_en: "Women's & Personal Care",
    category_name_rw: "Ubuzima bw\u2019Umugore n\u2019Isuku",
    category_slug: "womens-personal-care",
    name_en: "Indian Fertility Booster (Shatavari Extract \xB7 60 Capsules)",
    name_rw: "Indian Fertility Booster (Shatavari Extract \xB7 Ibinini 60)",
    slug: "indian-fertility-booster",
    short_description_en: "100% vegetarian Asparagus Racemosus (Shatavari) 500mg extract \u2014 60 capsules supporting natural female hormonal balance and vitality.",
    short_description_rw: "Inyunganiramubiri ikomoka ku bimera bya Shatavari (500mg, ibinini 60) ifasha ubuzima bw\u2019imyororokere y\u2019umugore, imisemburo n\u2019imbaraga z\u2019umubiri.",
    full_description_en: "Indian Fertility Booster (N-Nutrition & Market) contains 500mg per capsule of Shatavari Extract (Asparagus Racemosus) across 60 vegetarian capsules. Non-GMO, additive-free botanical formula supporting female reproductive readiness, hormonal equilibrium, and overall vitality. May also be paired alongside Nutri Maca+ (available separately).",
    full_description_rw: "Indian Fertility Booster igizwe n\u2019umuti w\u2019ibimera bya Shatavari (Asparagus Racemosus 500mg muri buri kinini, ibinini 60). Ifasha mu kuringaniza imisemburo y\u2019umugore no kongera imbaraga karemano.",
    main_image: "/assets/aistudio/WhatsApp_Image_2026-11-26_at_20.23.36_b9bd6084.jpeg",
    price_rwf: 3e4,
    currency: "RWF",
    quantity_label: "Bottle \xB7 60 Vegetarian Capsules (500mg)",
    ingredients_en: "Shatavari Extract (Asparagus Racemosus) 500mg per vegetarian capsule (Non-GMO, no additives).",
    ingredients_rw: "Shatavari Extract (Asparagus Racemosus) 500mg muri buri kinini.",
    manufacturer_info: "N-Nutrition & Market (Rwanda Authorized Distribution Line)",
    classification: "nutritional_supplement",
    availability_status: "available",
    verification_status: "verified",
    is_featured: 1,
    is_published: 1,
    is_archived: 0,
    seo_title: "Indian Fertility Booster Shatavari Extract in Rwanda | NN Market Rwanda",
    seo_description: "View full packaging details and price (30,000 RWF) for Indian Fertility Booster in Rwanda.",
    created_at: SEED_TS,
    updated_at: SEED_TS
  },
  {
    id: "prod-nutriskin-soap",
    category_id: "cat-personal-womens",
    category_name_en: "Women's & Personal Care",
    category_name_rw: "Ubuzima bw\u2019Umugore n\u2019Isuku",
    category_slug: "womens-personal-care",
    name_en: "NutriSkin Niacinamide Brightening Soap (100g)",
    name_rw: "Isabune ya NutriSkin Niacinamide (100g)",
    slug: "nutriskin-niacinamide-soap",
    short_description_en: "Daily gentle cleansing bar with Niacinamide (Vitamin B3), Glycerin, and natural plant extracts for clear, even-toned skin.",
    short_description_rw: "Isabune y\u2019uruhu ya buri munsi irimo Niacinamide (Vitamini B3), Glycerin n\u2019ibimera karemano ikura imyanda kandi igaha uruhu urumuri rwiza.",
    full_description_en: "NutriSkin Niacinamide Skin Brightening Soap (Net Wt. 100g) combines Vitamin B3 (Niacinamide), moisturizing glycerin, natural botanical extracts, and gentle cleansing agents to wash away excess oil and impurities while leaving skin soft, bright, and hydrated without harshness.",
    full_description_rw: "NutriSkin Niacinamide Skin Brightening Soap (100g) irimo Niacinamide (Vitamini B3), Glycerin n\u2019ibimera karemano. Isukura uruhu neza igakuraho umwanda n\u2019amavuta arenze, igatuma uruhu rusa neza kandi rugahorana ubuhehere.",
    main_image: "/assets/aistudio/WhatsApp_Image_2026-11-26_at_20.23.14_55918455.jpeg",
    price_rwf: 15e3,
    currency: "RWF",
    quantity_label: "Bar Soap \xB7 Net Wt. 100g",
    ingredients_en: "Niacinamide (Vitamin B3), Glycerin, Natural Botanical Extracts, Gentle Cleansing Agents.",
    ingredients_rw: "Niacinamide (Vitamini B3), Glycerin n\u2019ibimera karemano.",
    manufacturer_info: "N-Nutrition & Market (Rwanda Authorized Distribution Line)",
    classification: "wellness_product",
    availability_status: "available",
    verification_status: "verified",
    is_featured: 1,
    is_published: 1,
    is_archived: 0,
    seo_title: "NutriSkin Niacinamide Brightening Soap 100g in Rwanda | NN Market Rwanda",
    seo_description: "See ingredients, benefits, and 15,000 RWF price for NutriSkin Niacinamide Soap in Rwanda.",
    created_at: SEED_TS,
    updated_at: SEED_TS
  },
  {
    id: "prod-colon-cleanse",
    category_id: "cat-digestive",
    category_name_en: "Digestive Wellness",
    category_name_rw: "Ubuzima bw\u2019Igogora",
    category_slug: "digestive-wellness",
    name_en: "Colon Cleanse Capsule (Advance Formula \xB7 30 Capsules)",
    name_rw: "Colon Cleanse Capsule (Advance Formula \xB7 Ibinini 30)",
    slug: "colon-cleanse",
    short_description_en: "Advance Formula digestive cleansing capsules (3x10 blister box) designed to support gut clearance, relieve constipation, and complement weight wellness.",
    short_description_rw: "Ibinini bya Colon Cleanse (udupaki 3x10) bifasha gusukura amara, kurinda kwituma impatwe no kugabanya ibiro hamwe no kunywa amazi ahagije.",
    full_description_en: "Colon Cleanse Capsule (Advance Formula, 3x10 Capsules) is offered as a botanical digestive dietary supplement to assist waste and toxin elimination, digestive comfort, and weight management habits alongside proper daily hydration. Not a medicine and not a substitute for medical screening.",
    full_description_rw: "Colon Cleanse Capsule (3x10 Capsules) ni inyunganiramubiri ifasha gusukura amara, kurinda kwituma impatwe no kunganira gahunda yo kugabanya ibiro hamwe no kunywa amazi ahagije.",
    main_image: "/assets/aistudio/WhatsApp_Image_2026-11-26_at_20.20.31_a0efdcec.jpeg",
    price_rwf: 24e3,
    currency: "RWF",
    quantity_label: "Box \xB7 3x10 Capsules (30 Capsules)",
    ingredients_en: "Advance Formula botanical digestive-cleansing plant blend.",
    ingredients_rw: "Uruvange rw\u2019ibimera bifasha isuku y\u2019amara n\u2019igogora.",
    manufacturer_info: "N-Nutrition & Market (Rwanda Authorized Distribution Line)",
    classification: "wellness_product",
    availability_status: "available",
    verification_status: "verified",
    is_featured: 0,
    is_published: 1,
    is_archived: 0,
    seo_title: "Colon Cleanse Capsule (3x10) in Rwanda | NN Market Rwanda",
    seo_description: "Inspect Colon Cleanse Advance Formula box and 24,000 RWF price in Rwanda.",
    created_at: SEED_TS,
    updated_at: SEED_TS
  },
  {
    id: "prod-nutri-b100",
    category_id: "cat-immune",
    category_name_en: "Immune & Mineral Essentials",
    category_name_rw: "Ubudahangarwa n\u2019Imyunyu Ngugu",
    category_slug: "immune-minerals",
    name_en: "Nutri B100 (Magnesium + B-Complex \xB7 500mg \xB7 90 Capsules)",
    name_rw: "Nutri B100 (Magnesium + Vitamini B \xB7 Ibinini 90)",
    slug: "nutri-b100",
    short_description_en: "500mg chelated Magnesium + B-Complex (90 capsules) supporting muscle recovery, nerve function, bone health, restful sleep, and daily stamina.",
    short_description_rw: "Nutri B100 (500mg, ibinini 90) ifasha imikorere y\u2019imikaya n\u2019imitsi, kugabanya umunaniro, kugira ibitotsi byiza no kurema uturemangingo tw\u2019amaraso.",
    full_description_en: "Nutri B100 Magnesium + B-Complex (500mg Premium Essential Mineral Compound, chelated for maximum absorption \u2014 90 Capsules) supports bone, muscle, nerve, heart health, red blood cell production, and restful sleep.",
    full_description_rw: "Nutri B100 Magnesium + B-Complex (500mg, ibinini 90) ifasha mu mikorere y\u2019imikaya, ubwonko n\u2019imitsi, kongera ubudahangarwa, kuringaniza umunaniro no kugira ibitotsi byiza.",
    main_image: "/assets/aistudio/WhatsApp_Image_2026-11-26_at_20.23.27_d5ad9f03.jpeg",
    price_rwf: 23e3,
    currency: "RWF",
    quantity_label: "Bottle \xB7 90 Capsules (500mg Chelated)",
    ingredients_en: "Chelated Magnesium 500mg + Vitamin B-Complex compound.",
    ingredients_rw: "Magnesium (500mg) na Vitamini B-Complex.",
    manufacturer_info: "N-Nutrition & Market (Rwanda Authorized Distribution Line)",
    classification: "nutritional_supplement",
    availability_status: "available",
    verification_status: "verified",
    is_featured: 0,
    is_published: 1,
    is_archived: 0,
    seo_title: "Nutri B100 Magnesium + B-Complex 90 Capsules in Rwanda | NN Market Rwanda",
    seo_description: "See full label and 23,000 RWF price for Nutri B100 Magnesium + B-Complex in Rwanda.",
    created_at: SEED_TS,
    updated_at: SEED_TS
  },
  {
    id: "prod-omega-3-heart",
    category_id: "cat-nutrition",
    category_name_en: "Daily Nutrition",
    category_name_rw: "Imirire ya Buri Munsi",
    category_slug: "nutrition",
    name_en: "Omega 3 Heart Health (100 Softgels)",
    name_rw: "Omega 3 Heart Health (Ibinini 100 byoroshye)",
    slug: "omega-3-heart-health",
    short_description_en: "Purified, mercury-free Omega 3 softgels (100 count) supporting cardiovascular wellness, healthy triglyceride levels, circulation, and brain health.",
    short_description_rw: "Omega 3 (ibinini 100) ifasha mu buzima bw\u2019umutima n\u2019ubwonko, kugabanya ibinure mu maraso no gutuma amaraso atembera neza mu mubiri.",
    full_description_en: "N-Nutrition & Market Omega 3 Heart Health provides purified, mercury-free Omega-3 fatty acids across 100 easy-to-swallow softgels. Formulated to support heart wellness, healthy circulation, triglyceride balance, and brain function alongside balanced nutrition.",
    full_description_rw: "Omega 3 Heart Health (ibinini 100 bisukuye kandi bitarimo mercure) ifasha kugabanya umuvuduko ukabije w\u2019amaraso, kurinda umutima, kugabanya ibinure no gufasha ubwonko gukora neza.",
    main_image: "/assets/aistudio/WhatsApp_Image_2026-11-26_at_20.23.30_7f0b77d0.jpeg",
    price_rwf: 28e3,
    currency: "RWF",
    quantity_label: "Bottle \xB7 100 Softgels (Purified \xB7 Mercury-Free)",
    ingredients_en: "Purified Omega-3 essential fatty acids (mercury-free softgels).",
    ingredients_rw: "Omega-3 isukuye itarimo uburozi bwa mercure.",
    manufacturer_info: "N-Nutrition & Market (Rwanda Authorized Distribution Line)",
    classification: "nutritional_supplement",
    availability_status: "available",
    verification_status: "verified",
    is_featured: 0,
    is_published: 1,
    is_archived: 0,
    seo_title: "Omega 3 Heart Health (100 Softgels) in Rwanda | NN Market Rwanda",
    seo_description: "Check label benefits and 28,000 RWF price for N-Nutrition Omega 3 Heart Health in Rwanda.",
    created_at: SEED_TS,
    updated_at: SEED_TS
  },
  {
    id: "prod-collagen-premium",
    category_id: "cat-nutrition",
    category_name_en: "Daily Nutrition",
    category_name_rw: "Imirire ya Buri Munsi",
    category_slug: "nutrition",
    name_en: "Collagen Premium (Multi Collagen Types I, II, III, V & X)",
    name_rw: "Collagen Premium (Ubwoko 5 \xB7 Ibinini 60)",
    slug: "collagen-premium",
    short_description_en: "60 capsules combining Collagen Peptides Types I, II, III, V & X with Hyaluronic Acid & Vitamin C for joints, cartilage, skin, hair, and nails.",
    short_description_rw: "Collagen Premium (ibinini 60) ifasha umubiri kurema cartilage n\u2019imikaya, kugabanya ububabare mu ngingo, koroshya uruhu no gukomeza inzara n\u2019umusatsi.",
    full_description_en: "Premium Multi Collagen Capsules (Types I, II, III, V & X from 4 natural sources \u2014 60 Capsules) enhanced with Hyaluronic Acid and Vitamin C. Supports cartilage, ligaments, joint comfort, muscle recovery, skin smoothness, hair, and nail strength.",
    full_description_rw: "Collagen Premium (ibinini 60 bifite ubwoko I, II, III, V & X hamwe na Hyaluronic Acid na Vitamini C) yunganira ingingo, amagufa, imikaya, uruhu, inzara n\u2019umusatsi.",
    main_image: "/assets/aistudio/WhatsApp_Image_2026-11-26_at_20.23.15_7c58602d.jpeg",
    price_rwf: 35e3,
    currency: "RWF",
    quantity_label: "Bottle \xB7 60 Capsules",
    ingredients_en: "Multi Collagen Peptides (Types I, II, III, V & X), Hyaluronic Acid, Vitamin C.",
    ingredients_rw: "Collagen Peptides (I, II, III, V & X), Hyaluronic Acid na Vitamini C.",
    manufacturer_info: "N-Nutrition & Market (Rwanda Authorized Distribution Line)",
    classification: "nutritional_supplement",
    availability_status: "available",
    verification_status: "verified",
    is_featured: 0,
    is_published: 1,
    is_archived: 0,
    seo_title: "Collagen Premium Multi Collagen Capsules in Rwanda | NN Market Rwanda",
    seo_description: "View full product benefits and 35,000 RWF price for N-Nutrition Collagen Premium in Rwanda.",
    created_at: SEED_TS,
    updated_at: SEED_TS
  },
  {
    id: "prod-veine-integrity",
    category_id: "cat-vitality",
    category_name_en: "Vitality & Circulation",
    category_name_rw: "Imbaraga n\u2019Imikorere y\u2019Umubiri",
    category_slug: "vitality-joint",
    name_en: "Veine Integrity (500mg \xB7 60 Capsules)",
    name_rw: "Veine Integrity (500mg \xB7 Ibinini 60)",
    slug: "veine-integrity",
    short_description_en: "Supports venous integrity and healthy blood circulation (500mg, 60 capsules) \u2014 tailored for leg vein wellness and hemorrhoid comfort.",
    short_description_rw: "Inyunganiramubiri ya Veine Integrity (500mg, ibinini 60) ifasha imiyoboro y\u2019amaraso gukora neza, kurwanya indwara y\u2019imitsi no kwita ku buzima bw\u2019umutima.",
    full_description_en: "Veine Integrity (N-Nutrition & Market, 500mg \xB7 60 Capsules) is formulated to support venous strength, smooth blood flow, and circulatory comfort alongside healthy hydration and walking. Consult a healthcare provider for persistent vascular or hemorrhoid symptoms.",
    full_description_rw: "Veine Integrity (500mg, ibinini 60) ifasha imiyoboro y\u2019amaraso gukora neza, kurinda indwara zifata imitsi na hemorrhoid, no gutuma amaraso atembera neza mu mubiri.",
    main_image: "/assets/aistudio/WhatsApp_Image_2026-11-26_at_20.23.18_7897c999.jpeg",
    price_rwf: 28e3,
    currency: "RWF",
    quantity_label: "Bottle \xB7 60 Capsules (500mg)",
    ingredients_en: "Plant bioflavonoids and herbal circulatory-support complex (500mg).",
    ingredients_rw: "Ibimera birimo bioflavonoids zifasha imitsi y\u2019amaraso.",
    manufacturer_info: "N-Nutrition & Market (Rwanda Authorized Distribution Line)",
    classification: "wellness_product",
    availability_status: "available",
    verification_status: "verified",
    is_featured: 0,
    is_published: 1,
    is_archived: 0,
    seo_title: "Veine Integrity 500mg (60 Capsules) in Rwanda | NN Market Rwanda",
    seo_description: "Check label benefits and 28,000 RWF price for Veine Integrity in Rwanda.",
    created_at: SEED_TS,
    updated_at: SEED_TS
  },
  {
    id: "prod-nutri-maca-plus",
    category_id: "cat-vitality",
    category_name_en: "Vitality & Circulation",
    category_name_rw: "Imbaraga n\u2019Imikorere y\u2019Umubiri",
    category_slug: "vitality-joint",
    name_en: "Nutri Maca+ Extra Strength (60 Capsules)",
    name_rw: "Nutri Maca+ Extra Strength (Ibinini 60)",
    slug: "nutri-maca-plus",
    short_description_en: "Extra-strength Maca root capsules (60 count) for adult stamina, energy, and fertility support (shown paired with Indian Fertility Booster).",
    short_description_rw: "Inyunganiramubiri ya Nutri Maca+ (ibinini 60) yunganira imbaraga z\u2019umubiri n\u2019uburumbuke (kuri iyi foto igaragazwa iri kumwe na Indian Fertility Booster).",
    full_description_en: "Nutri Maca+ Extra Strength (60 Dietary Supplement Capsules) delivers concentrated maca root nutrition for adult energy, endurance, and reproductive wellness. Note: The product photo displays Nutri Maca+ (left, 30,000 RWF) paired with Indian Fertility Booster (right, also available individually in our catalog).",
    full_description_rw: "Nutri Maca+ Extra Strength (ibinini 60) ikomoka ku muzi wa Maca wunganira imbaraga z\u2019abantu bakuru n\u2019imikorere myiza y\u2019uburumbuke. Icyitonderwa: Ku ifoto hagaragaraho Nutri Maca+ (ibumoso, 30,000 RWF) n\u2019icuruzwa rya Indian Fertility Booster (iburyo) nabyo biboneka buri kimwe ukwayo.",
    main_image: "/assets/aistudio/WhatsApp_Image_2026-11-26_at_20.23.17_be38e93e.jpeg",
    price_rwf: 3e4,
    currency: "RWF",
    quantity_label: "Bottle \xB7 60 Capsules (Extra Strength)",
    ingredients_en: "Maca root extract (Extra Strength dietary formula).",
    ingredients_rw: "Umuzi wa Maca (Extra Strength).",
    manufacturer_info: "N-Nutrition & Market (Rwanda Authorized Distribution Line)",
    classification: "nutritional_supplement",
    availability_status: "available",
    verification_status: "verified",
    is_featured: 0,
    is_published: 1,
    is_archived: 0,
    seo_title: "Nutri Maca+ Extra Strength in Rwanda | NN Market Rwanda",
    seo_description: "Learn about Nutri Maca+ Extra Strength (30,000 RWF) and request direct guidance in Rwanda.",
    created_at: SEED_TS,
    updated_at: SEED_TS
  },
  {
    id: "prod-sp6-toothpaste",
    category_id: "cat-personal-womens",
    category_name_en: "Women's & Personal Care",
    category_name_rw: "Ubuzima bw\u2019Umugore n\u2019Isuku",
    category_slug: "womens-personal-care",
    name_en: "SP-6 Super Probiotic Brightening Toothpaste (140g)",
    name_rw: "Umuti w\u2019Amenyo wa SP-6 Super Probiotic (140g)",
    slug: "sp6-probiotic-toothpaste",
    short_description_en: "Probiotic bright-white mint toothpaste (Net 140g) formulated to gently whiten teeth, freshen breath, and support daily oral hygiene.",
    short_description_rw: "Umuti w\u2019amenyo wa SP-6 (140g) ufite impumuro ya mint usukura amenyo neza, ukuraho impumuro mbi mu kanwa kandi ugakomeza amenyo mu buryo karemano.",
    full_description_en: "SP-6 Super Probiotic Toothpaste (Brightening+, Net Content: 140g) blends beneficial oral probiotics with refreshing natural mint to clean teeth thoroughly, fight bad breath, gently reduce surface stains, and support healthy gums for the whole family.",
    full_description_rw: "SP-6 Super Probiotic Toothpaste (140g) ikozwe na probiyotike n\u2019impumuro nziza ya mint. Isukura amenyo ikayarinda kwangirika, irwanya umunuko wo mu kanwa kandi ikayarinda guhindura ibara mu buryo karemano.",
    main_image: "/assets/aistudio/WhatsApp_Image_2026-11-26_at_20.23.29_32adebf0.jpeg",
    price_rwf: 15e3,
    currency: "RWF",
    quantity_label: "Tube & Box \xB7 Net Content 140g",
    ingredients_en: "6-strain oral probiotic complex, natural mint, gentle brightening cleansers.",
    ingredients_rw: "Probiyotike zo mu kanwa n\u2019impumuro karemano ya mint.",
    manufacturer_info: "N-Nutrition & Market (Rwanda Authorized Distribution Line)",
    classification: "wellness_product",
    availability_status: "available",
    verification_status: "verified",
    is_featured: 0,
    is_published: 1,
    is_archived: 0,
    seo_title: "SP-6 Super Probiotic Toothpaste (140g) in Rwanda | NN Market Rwanda",
    seo_description: "View full SP-6 Probiotic Toothpaste packaging and 15,000 RWF price in Kigali, Rwanda.",
    created_at: SEED_TS,
    updated_at: SEED_TS
  },
  {
    id: "prod-alpha-secret-napkins",
    category_id: "cat-personal-womens",
    category_name_en: "Women's & Personal Care",
    category_name_rw: "Ubuzima bw\u2019Umugore n\u2019Isuku",
    category_slug: "womens-personal-care",
    name_en: "Alpha Secret Anion & Far Infrared Sanitary Napkins",
    name_rw: "Cotex za Alpha Secret (Anion & Far Infrared)",
    slug: "alpha-secret-sanitary-napkins",
    short_description_en: "Breathable Anion & Far Infrared sanitary napkins available in 30P Panty Liner (green), 10P Day Use (pink), and 8P Night Use (blue).",
    short_description_rw: "Cotex za Alpha Secret zifite tekinoloji ya Anion na Far Infrared (30P Panty Liner, 10P Day Use, 8P Night Use) zirinda impumuro mbi, bagiteri n\u2019ububabare.",
    full_description_en: "Alpha Secret Sanitary Napkins (N-Nutrition & Market) feature embedded Anion & Far Infrared strips for gentle daily hygiene, odor control, skin comfort, and dependable absorption. Available in Panty Liner 30P (green pack), Day Use 10P (pink pack), and Night Use 8P (blue pack).",
    full_description_rw: "Alpha Secret Sanitary Napkins ziraboneka mu mapaki ya 30P (icyatsi), 10P Day Use (iroza) na 8P Night Use (ubururu). Zifasha gukuraho impumuro mbi no kwica bagiteri, zikagira n\u2019akantu gatanga umutekano n\u2019isuku umunsi wose.",
    main_image: "/assets/aistudio/WhatsApp_Image_2026-11-26_at_20.20.36_f9677c2e.jpeg",
    price_rwf: 18e3,
    currency: "RWF",
    quantity_label: "Pack \xB7 30P Liner / 10P Day / 8P Night",
    ingredients_en: "Soft cotton-feel surface layer with Anion & Far Infrared breathable strip.",
    ingredients_rw: "Igipapuro cyoroshye cy\u2019ipamba hamwe n\u2019umugozi wa Anion & Far Infrared.",
    manufacturer_info: "N-Nutrition & Market (Rwanda Authorized Distribution Line)",
    classification: "wellness_product",
    availability_status: "available",
    verification_status: "verified",
    is_featured: 0,
    is_published: 1,
    is_archived: 0,
    seo_title: "Alpha Secret Anion Sanitary Napkins in Rwanda | NN Market Rwanda",
    seo_description: "See all 3 Alpha Secret pack types, real box photos, and 18,000 RWF price in Rwanda.",
    created_at: SEED_TS,
    updated_at: SEED_TS
  },
  {
    id: "prod-quantum-biodisc",
    category_id: "cat-vitality",
    category_name_en: "Vitality & Circulation",
    category_name_rw: "Imbaraga n\u2019Imikorere y\u2019Umubiri",
    category_slug: "vitality-joint",
    name_en: "Quantum Biodisc (Natural Power Ionic)",
    name_rw: "Quantum Biodisc (Natural Power Ionic)",
    slug: "quantum-biodisc",
    short_description_en: "Portable Natural Power Ionic Quantum Biodisc accessory designed for everyday wellness around phones, Wi-Fi routers, laptops, and household devices.",
    short_description_rw: "Quantum Biodisc ya N-Nutrition & Market ikoreshwa mu buzima bwa buri munsi iruhande rwa telefone, mudasobwa n\u2019ibikoresho bya elegitoroniki.",
    full_description_en: "Quantum Biodisc (Natural Power Ionic \u2014 N-Nutrition & Market) is a compact wellness disc carried daily near mobile phones, laptops, Wi-Fi routers, and home appliances, or placed under drinking water as part of personal lifestyle wellness routines. It is a wellness accessory and does not replace medical care.",
    full_description_rw: "Quantum Biodisc (Natural Power Ionic) ni igikoresho cyo mu mufuka cyifashishwa mu mibereho myiza ya buri munsi iruhande rwa telefone, mudasobwa, radiyo n\u2019ibindi bikoresho bifite imishwarara.",
    main_image: "/assets/aistudio/WhatsApp_Image_2026-11-26_at_20.23.22_4597aff0.jpeg",
    price_rwf: 45e3,
    currency: "RWF",
    quantity_label: "1 Ionic Disc / Card Unit",
    ingredients_en: "Natural Power Ionic mineral-infused wellness disc.",
    ingredients_rw: "Ibikoresho bya Natural Power Ionic.",
    manufacturer_info: "N-Nutrition & Market (Rwanda Authorized Distribution Line)",
    classification: "wellness_product",
    availability_status: "available",
    verification_status: "verified",
    is_featured: 0,
    is_published: 1,
    is_archived: 0,
    seo_title: "Quantum Biodisc Natural Power Ionic in Rwanda | NN Market Rwanda",
    seo_description: "View English and Kinyarwanda product guides and 45,000 RWF price for Quantum Biodisc in Rwanda.",
    created_at: SEED_TS,
    updated_at: SEED_TS
  }
];
var SEED_PRODUCT_IMAGES = [
  {
    id: "seed-img-vitc-1",
    product_id: "prod-vitamin-c-zinc",
    image_url: "/assets/aistudio/WhatsApp_Image_2026-11-26_at_20.23.38_a6626e09.jpeg",
    alt_text: "English Product Guide \u2014 Vitamin C + Zinc 1000mg + 10mg (20 Effervescent Tablets)",
    sort_order: 0
  },
  {
    id: "seed-img-vitc-2",
    product_id: "prod-vitamin-c-zinc",
    image_url: "/assets/aistudio/WhatsApp_Image_2026-11-26_at_20.23.14__1__23fb63b4.jpeg",
    alt_text: "Kinyarwanda Benefits Flyer \u2014 Vitamin C + Zinc",
    sort_order: 1
  },
  {
    id: "seed-img-vitc-3",
    product_id: "prod-vitamin-c-zinc",
    image_url: "/assets/aistudio/WhatsApp_Image_2026-11-26_at_20.20.26_a9a4226a.jpeg",
    alt_text: "French Benefits Flyer \u2014 Vitamine C + Zinc",
    sort_order: 2
  },
  {
    id: "seed-img-chloro-1",
    product_id: "prod-liquid-chlorophyll",
    image_url: "/assets/aistudio/WhatsApp_Image_2026-11-26_at_20.23.32_2d404c0d.jpeg",
    alt_text: "Nutri Liquid Chlorophyll Bottle & Kinyarwanda Benefits (1 fl oz)",
    sort_order: 0
  },
  {
    id: "seed-img-chloro-2",
    product_id: "prod-liquid-chlorophyll",
    image_url: "/assets/aistudio/WhatsApp_Image_2026-11-26_at_20.23.34_44da9de1.jpeg",
    alt_text: "Nutri Liquid Chlorophyll 9-Point Kinyarwanda Guide",
    sort_order: 1
  },
  {
    id: "seed-img-tea-1",
    product_id: "prod-golden-defense-tea",
    image_url: "/assets/aistudio/WhatsApp_Image_2026-11-26_at_20.23.19_384afead.jpeg",
    alt_text: "Golden Defense Turmeric + Ginger + Lemon Tea (60 Tea Bags)",
    sort_order: 0
  },
  {
    id: "seed-img-fibroid-1",
    product_id: "prod-fibroid-tablet-candy",
    image_url: "/assets/aistudio/WhatsApp_Image_2026-11-26_at_20.20.27_7c0afa54.jpeg",
    alt_text: "English Ingredients & Benefits Guide \u2014 Fibroid Tablet Candy (1500mg x 60 Tablets)",
    sort_order: 0
  },
  {
    id: "seed-img-fibroid-2",
    product_id: "prod-fibroid-tablet-candy",
    image_url: "/assets/aistudio/WhatsApp_Image_2026-11-26_at_20.23.16_54cb7f56.jpeg",
    alt_text: "Kinyarwanda Benefits Guide \u2014 Fibroid Tablet Candy",
    sort_order: 1
  },
  {
    id: "seed-img-fibroid-3",
    product_id: "prod-fibroid-tablet-candy",
    image_url: "/assets/aistudio/WhatsApp_Image_2026-11-26_at_20.20.33_2baf66e5.jpeg",
    alt_text: "Front Bottle Close-Up \u2014 Fibroid Tablet Candy",
    sort_order: 2
  },
  {
    id: "seed-img-fertility-1",
    product_id: "prod-indian-fertility-booster",
    image_url: "/assets/aistudio/WhatsApp_Image_2026-11-26_at_20.23.36_b9bd6084.jpeg",
    alt_text: "Indian Fertility Booster (Shatavari Extract 500mg, 60 Vegetarian Capsules)",
    sort_order: 0
  },
  {
    id: "seed-img-fertility-2",
    product_id: "prod-indian-fertility-booster",
    image_url: "/assets/aistudio/WhatsApp_Image_2026-11-26_at_20.23.17_be38e93e.jpeg",
    alt_text: "Paired View with Nutri Maca+ (Each Sold Individually)",
    sort_order: 1
  },
  {
    id: "seed-img-fertility-3",
    product_id: "prod-indian-fertility-booster",
    image_url: "/assets/aistudio/WhatsApp_Image_2026-11-26_at_20.20.32_6fa07585.jpeg",
    alt_text: "Indian Fertility Booster Overview Card",
    sort_order: 2
  },
  {
    id: "seed-img-soap-1",
    product_id: "prod-nutriskin-soap",
    image_url: "/assets/aistudio/WhatsApp_Image_2026-11-26_at_20.23.14_55918455.jpeg",
    alt_text: "NutriSkin Niacinamide Brightening Soap (100g) Full Kinyarwanda & English Label",
    sort_order: 0
  },
  {
    id: "seed-img-colon-1",
    product_id: "prod-colon-cleanse",
    image_url: "/assets/aistudio/WhatsApp_Image_2026-11-26_at_20.20.31_a0efdcec.jpeg",
    alt_text: "Colon Cleanse Capsule Advance Formula (3x10 Capsules)",
    sort_order: 0
  },
  {
    id: "seed-img-b100-1",
    product_id: "prod-nutri-b100",
    image_url: "/assets/aistudio/WhatsApp_Image_2026-11-26_at_20.23.27_d5ad9f03.jpeg",
    alt_text: "Nutri B100 Magnesium + B-Complex (500mg, 90 Capsules)",
    sort_order: 0
  },
  {
    id: "seed-img-omega-1",
    product_id: "prod-omega-3-heart",
    image_url: "/assets/aistudio/WhatsApp_Image_2026-11-26_at_20.23.30_7f0b77d0.jpeg",
    alt_text: "Omega 3 Heart Health (100 Softgels) Kinyarwanda Benefits",
    sort_order: 0
  },
  {
    id: "seed-img-collagen-1",
    product_id: "prod-collagen-premium",
    image_url: "/assets/aistudio/WhatsApp_Image_2026-11-26_at_20.23.15_7c58602d.jpeg",
    alt_text: "Collagen Premium (Multi Collagen Types I, II, III, V & X, 60 Capsules)",
    sort_order: 0
  },
  {
    id: "seed-img-veine-1",
    product_id: "prod-veine-integrity",
    image_url: "/assets/aistudio/WhatsApp_Image_2026-11-26_at_20.23.18_7897c999.jpeg",
    alt_text: "Veine Integrity (500mg, 60 Capsules) Benefits Flyer",
    sort_order: 0
  },
  {
    id: "seed-img-maca-1",
    product_id: "prod-nutri-maca-plus",
    image_url: "/assets/aistudio/WhatsApp_Image_2026-11-26_at_20.23.17_be38e93e.jpeg",
    alt_text: "Nutri Maca+ (left, 60 Capsules) shown alongside Indian Fertility Booster",
    sort_order: 0
  },
  {
    id: "seed-img-sp6-1",
    product_id: "prod-sp6-toothpaste",
    image_url: "/assets/aistudio/WhatsApp_Image_2026-11-26_at_20.23.29_32adebf0.jpeg",
    alt_text: "Kinyarwanda Benefits Guide \u2014 SP-6 Super Probiotic Toothpaste (140g)",
    sort_order: 0
  },
  {
    id: "seed-img-sp6-2",
    product_id: "prod-sp6-toothpaste",
    image_url: "/assets/aistudio/WhatsApp_Image_2026-11-26_at_20.23.20_c6cf9e9d.jpeg",
    alt_text: "Clean Tube & Box Packaging \u2014 SP-6 Brightening+ Probiotics (140g)",
    sort_order: 1
  },
  {
    id: "seed-img-alpha-1",
    product_id: "prod-alpha-secret-napkins",
    image_url: "/assets/aistudio/WhatsApp_Image_2026-11-26_at_20.20.36_f9677c2e.jpeg",
    alt_text: "Alpha Secret Anion & Far Infrared Pack Overview (30P / 10P / 8P)",
    sort_order: 0
  },
  {
    id: "seed-img-alpha-2",
    product_id: "prod-alpha-secret-napkins",
    image_url: "/assets/aistudio/WhatsApp_Image_2026-11-26_at_20.23.35_bb571c3b.jpeg",
    alt_text: "Physical Store Carton Box \u2014 Alpha Secret 30P Panty Liner",
    sort_order: 1
  },
  {
    id: "seed-img-alpha-3",
    product_id: "prod-alpha-secret-napkins",
    image_url: "/assets/aistudio/WhatsApp_Image_2026-11-26_at_20.23.37_3ad3e0cf.jpeg",
    alt_text: "French Product Presentation \u2014 Alpha Secret Sanitary Napkins",
    sort_order: 2
  },
  {
    id: "seed-img-biodisc-1",
    product_id: "prod-quantum-biodisc",
    image_url: "/assets/aistudio/WhatsApp_Image_2026-11-26_at_20.23.22_4597aff0.jpeg",
    alt_text: "English Everyday Device Guide \u2014 Quantum Biodisc Natural Power Ionic",
    sort_order: 0
  },
  {
    id: "seed-img-biodisc-2",
    product_id: "prod-quantum-biodisc",
    image_url: "/assets/aistudio/WhatsApp_Image_2026-11-26_at_20.23.27__1__f78ce4bc.jpeg",
    alt_text: "Kinyarwanda Benefits Guide \u2014 Quantum Biodisc",
    sort_order: 1
  }
];
var SEED_FAQS = [
  {
    id: "faq-1",
    scope: "general",
    product_id: null,
    question_en: "What is NN Market Rwanda?",
    question_rw: "NN Market Rwanda ni iki?",
    answer_en: "NN Market Rwanda is an independently operated marketing and customer-assistance platform run by an independent N-Nutrition marketing agent in Rwanda. We help visitors explore available products, submit product requests, and understand the N-Nutrition joining process.",
    answer_rw: "NN Market Rwanda ni urubuga rwigenga rukorwa n\u2019umufatanyabikorwa ushinzwe kwamamaza no gufasha abakiriya ba N-Nutrition mu Rwanda. Dufasha abashaka kumenya ibicuruzwa, kubisaba, no gusobanukirwa uko bakwinjira muri N-Nutrition.",
    sort_order: 1,
    is_published: 1
  },
  {
    id: "faq-2",
    scope: "general",
    product_id: null,
    question_en: "Is NN Market Rwanda the official N-Nutrition website?",
    question_rw: "Ese NN Market Rwanda ni rwo rubuga rwa kompanyi ya N-Nutrition nyirizina?",
    answer_en: "No. NN Market Rwanda is NOT the official corporate website of N-Nutrition & Market. It is operated independently by a marketing agent to provide product guidance, local customer support, and referral assistance.",
    answer_rw: "Oya. NN Market Rwanda SI urubuga rwemewe rwa kompanyi ya N-Nutrition & Market. Ni urubuga rwigenga rukorwa n\u2019uhagarariye ibikorwa byo kwamamaza no gufasha abakiriya mu Rwanda.",
    sort_order: 2,
    is_published: 1
  },
  {
    id: "faq-3",
    scope: "general",
    product_id: null,
    question_en: "What products can I request on this platform?",
    question_rw: "Ni ibihe bicuruzwa nshobora gusaba kuri uru rubuga?",
    answer_en: "You can browse our verified catalogue of nutrition, digestive wellness, herbal infusion, immune mineral, and vitality products. Each product page lists its classification, availability status, and a direct button to submit a request.",
    answer_rw: "Ushobora kureba ibicuruzwa by\u2019imirire, ubuzima bw\u2019igogora, ibyayi by\u2019ibimera, imyunyu ngugu n\u2019inyunganiramubiri z\u2019ingingo biri ku rubuga. Buri gicuruzwa kigaragaza ubwoko bwacyo n\u2019aho usabira ubufasha.",
    sort_order: 3,
    is_published: 1
  },
  {
    id: "faq-4",
    scope: "general",
    product_id: null,
    question_en: "How can I request an N-Nutrition product?",
    question_rw: "Nasaba nte igicuruzwa cya N-Nutrition?",
    answer_en: 'Open the product you are interested in and click "Request This Product", or open the general Request page. Enter your name and Rwandan phone number and submit. Once your request is saved with a reference code, you will receive the authorized WhatsApp option to continue the conversation.',
    answer_rw: 'Fungura igicuruzwa wifuza ukande "Saba Iki Gicuruzwa", cyangwa ujye ahanditse Gusaba. Shyiramo amazina yawe na nimero ya telefone yo mu Rwanda. Ubusabe bwawe nibumara kwandikwa uhabwa nimero ya referansi, uhita ubona uburyo bwo gukomereza kuri WhatsApp.',
    sort_order: 4,
    is_published: 1
  },
  {
    id: "faq-5",
    scope: "joining",
    product_id: null,
    question_en: "How do I join N-Nutrition in Rwanda?",
    question_rw: "Nakwinjira nte muri N-Nutrition mu Rwanda?",
    answer_en: "Read the opportunity overview and requirements on our Join N-Nutrition page, then submit your name and phone number in the short interest form. After your interest is recorded, you can proceed via the configured referral link or speak with our agent for guidance.",
    answer_rw: "Soma ibisobanuro n\u2019ibisabwa ku rupapuro rwo Kwinjira muri N-Nutrition, hanyuma wohereze amazina yawe na nimero ya telefone. Ibyo nibimara kubikwa, uzahabwa inzira yo gukomeza ukoresheje umurongo w\u2019uhagarariye ibikorwa cyangwa uhabwe ubufasha.",
    sort_order: 5,
    is_published: 1
  },
  {
    id: "faq-6",
    scope: "joining",
    product_id: null,
    question_en: "What are the joining requirements?",
    question_rw: "Ni ibiki bisabwa kugira ngo winjire?",
    answer_en: "Exact corporate eligibility requirements are maintained in our Joining Requirements section and marked clearly as either verified or awaiting confirmation. Never rely on unofficial promises\u2014review the current confirmed checklist on the Requirements page.",
    answer_rw: "Ibisabwa byemewe n\u2019ikigo bigaragara ku rupapuro rw\u2019Ibisabwa mu Kwinjira kandi bigaragaza ibyamaze kwemezwa n\u2019ibigitegereje kwemezwa.",
    sort_order: 6,
    is_published: 1
  },
  {
    id: "faq-7",
    scope: "joining",
    product_id: null,
    question_en: "Is there a joining fee?",
    question_rw: "Hari amafaranga asabwa kugira ngo umuntu yinjire?",
    answer_en: 'Current registration or starter package costs are published only when verified from authorized N-Nutrition documentation. If the fee status is marked "Awaiting confirmation" in the Joining Costs section, please submit your interest so the agent can share current official figures.',
    answer_rw: "Amafaranga yo kwiyandikisha cyangwa y\u2019intangiriro atangazwa gusa igihe yamaze kwemezwa hakurikijwe amabwiriza y\u2019ikigo. Niba handitse ko bigitegereje kwemezwa, ohereza ubusabe bwawe uhabwe ibisobanuro byuzuye.",
    sort_order: 7,
    is_published: 1
  },
  {
    id: "faq-8",
    scope: "joining",
    product_id: null,
    question_en: "How does the referral process work?",
    question_rw: "Uburyo bwo kwiyandikisha ukoresheje umurongo w\u2019uhagarariye ibikorwa bukora bute?",
    answer_en: 'After you submit your joining interest form, our platform records your reference number and presents the authorized referral link (when configured). Clicking "Continue to N-Nutrition" opens the external company registration process. Submitting this form does not automatically make you a distributor.',
    answer_rw: 'Nyuma yo kohereza ubusabe bwo kwinjira, urubuga rubika nimero yawe ya referansi rukakwereka umurongo w\u2019ubufasha (igihe wuzujwe). Gukanda "Komeza kuri N-Nutrition" bijyana ku rubuga rwo hanze rwo kwiyandikisha. Kohereza iyi fomu ntibivuze ko uhise uba umucuruzi wemewe.',
    sort_order: 8,
    is_published: 1
  },
  {
    id: "faq-9",
    scope: "general",
    product_id: null,
    question_en: "How can I contact the marketing agent?",
    question_rw: "Navugana nte n\u2019uhagarariye NN Market Rwanda?",
    answer_en: "To protect customer privacy and prevent spam, direct WhatsApp and phone contact details are unlocked immediately after you submit a product request or joining interest form with your name and phone number.",
    answer_rw: "Mu rwego rwo kurinda amakuru no kwirinda ubutumwa budafite gahunda, nimero ya WhatsApp n\u2019iya telefone zifunguka ako kanya umaze kohereza ubusabe bw\u2019igicuruzwa cyangwa ubwo kwinjira.",
    sort_order: 9,
    is_published: 1
  }
];
var SEED_CONTENT_BLOCKS = [
  {
    key: "hero",
    section: "homepage",
    title_en: "Discover N-Nutrition Products. Find Your Next Opportunity.",
    title_rw: "Menya Ibicuruzwa bya N-Nutrition. Tangira Amahirwe Mashya.",
    body_en: "Explore available nutrition and wellness products, request what you need, and discover how to join the N-Nutrition business network with assistance from an independent marketing agent.",
    body_rw: "Reba ibicuruzwa by\u2019imirire n\u2019ubuzima bwiza biboneka, usabe ibyo ukeneye mu buryo bworoshye, kandi usobanukirwe uko wakwinjira mu muryango wa N-Nutrition ufashijwe n\u2019uhagarariye ibikorwa wigenga.",
    verification_status: "verified",
    updated_at: SEED_TS
  },
  {
    key: "disclosure",
    section: "legal",
    title_en: "Independent Platform Notice",
    title_rw: "Itangazo ry\u2019Urubuga Rwigenga",
    body_en: "NN Market Rwanda is an independently operated marketing and customer-assistance platform run by an N-Nutrition marketing agent. We help customers discover products, submit product requests and learn about joining opportunities through referral assistance. We are not the official corporate website of N-Nutrition & Market.",
    body_rw: "NN Market Rwanda ni urubuga rwigenga rukorwa n\u2019uhagarariye ibikorwa byo kwamamaza no gufasha abakiriya ba N-Nutrition. Dufasha abakiriya kumenya ibicuruzwa, kubisaba, no gusobanukirwa amahirwe yo kwinjira binyuze mu bufasha bw\u2019uwabigize umwuga. Ntabwo turi urubuga rwemewe rwa kompanyi ya N-Nutrition & Market.",
    verification_status: "verified",
    updated_at: SEED_TS
  },
  {
    key: "about_story",
    section: "about",
    title_en: "Personal Guidance for Rwanda Customers",
    title_rw: "Ubufasha Bwegereye Abakiriya mu Rwanda",
    body_en: "Finding genuine wellness information online can feel confusing. NN Market Rwanda exists to make the process clear and personal: browse verified product summaries in English or Kinyarwanda, submit a short request with your phone number, and speak directly with a real agent in Rwanda who can confirm current availability, RWF pricing, and next steps.",
    body_rw: "Kubona amakuru y\u2019ukuri ku bijyanye n\u2019ibicuruzwa by\u2019ubuzima akenshi biragora. NN Market Rwanda yashyiriweho kugira ngo ibyoroshye: usoma amakuru y\u2019ibicuruzwa mu Cyongereza cyangwa Ikinyarwanda, wohereza ubusabe bugufi ukoresheje nimero yawe ya telefone, maze ukavugana n\u2019uhagarariye ibikorwa mu Rwanda ukwemeza niba biboneka n\u2019igiciro mu mafaranga y\u2019u Rwanda.",
    verification_status: "verified",
    updated_at: SEED_TS
  },
  {
    key: "joining_opportunity",
    section: "joining",
    title_en: "About the N-Nutrition Distributor Opportunity",
    title_rw: "Ibyerekeye Amahirwe yo Kuba Umufatanyabikorwa wa N-Nutrition",
    body_en: "Independent N-Nutrition distributors introduce nutrition and wellness products to customers and help onboard new members through an authorized referral process. Earnings and progression depend strictly on official company policies and personal effort\u2014no guaranteed income claims are made here.",
    body_rw: "Abafatanyabikorwa bigenga ba N-Nutrition bamenyekanisha ibicuruzwa by\u2019imirire n\u2019ubuzima bwiza ku bakiriya kandi bagafasha abashya kwiyandikisha binyuze mu murongo wemewe. Inyungu zishingira ku mabwiriza y\u2019ikigo no ku muhate wa buri muntu\u2014nta nyungu z\u2019ibinyoma twizeza.",
    verification_status: "verified",
    updated_at: SEED_TS
  },
  {
    key: "joining_activities",
    section: "joining",
    title_en: "What Distributors Actually Do",
    title_rw: "Icyo Abafatanyabikorwa Bakora mu Kuri",
    body_en: "Distributors share accurate product information, help customers place product orders or requests, attend available product trainings, and guide interested individuals through official registration using their referral link.",
    body_rw: "Abafatanyabikorwa basobanurira abakiriya ibicuruzwa mu kuri, bakabafasha kubibona, bakitabira amahugurwa aboneka, kandi bakayobora abashaka kwinjira bakoresheje umurongo wabo wo kwiyandikisha.",
    verification_status: "verified",
    updated_at: SEED_TS
  },
  {
    key: "joining_requirements",
    section: "joining",
    title_en: "Joining Requirements",
    title_rw: "Ibisabwa mu Kwinjira",
    body_en: "\u2022 Valid national identification or legal residency details (per official company onboarding).\n\u2022 Active Rwandan mobile phone number for communication and verification.\n\u2022 Confirmed sponsor/referral link during registration.\n\u2022 Additional corporate eligibility rules are subject to confirmation against current official N-Nutrition Rwanda documentation.",
    body_rw: "\u2022 Irangamuntu cyangwa ibyangombwa byemewe byo gutura mu Rwanda.\n\u2022 Nimero ya telefone ikora mu Rwanda yo kuvuganaho no kwemeza amakuru.\n\u2022 Umurongo wemewe w\u2019uguhagarariye mu kwiyandikisha.\n\u2022 Ibindi bisabwa na kompanyi byemezwa hakurikijwe amabwiriza mashya ya N-Nutrition Rwanda.",
    verification_status: "awaiting_confirmation",
    updated_at: SEED_TS
  },
  {
    key: "joining_costs",
    section: "joining",
    title_en: "Joining Costs & Starter Packages",
    title_rw: "Ikiguzi cyo Kwinjira n\u2019Ibikoresho by\u2019Intangiriro",
    body_en: "Official registration fees and starter kit prices in RWF are currently marked as awaiting verification by the platform administrator. Submit your joining interest below and our independent marketing agent will share confirmed, up-to-date corporate fee schedules before you commit.",
    body_rw: "Amafaranga yemewe yo kwiyandikisha cyangwa ay\u2019ibikoresho by\u2019intangiriro mu mafaranga y\u2019u Rwanda aracyari mu rwego rwo kwemezwa. Ohereza ubusabe bwawe kugira ngo uhabwe ibiciro nyabyo byemejwe mbere yo gufata icyemezo.",
    verification_status: "awaiting_confirmation",
    updated_at: SEED_TS
  },
  {
    key: "joining_training",
    section: "joining",
    title_en: "Training & Onboarding Assistance",
    title_rw: "Amahugurwa n\u2019Ubufasha ku Batangira",
    body_en: "New members who register through our referral process receive basic product orientation and guidance on how to answer customer questions responsibly without making unverified medical claims.",
    body_rw: "Abashya biyandikishije binyuze muri ubu bufasha bahabwa amakuru y\u2019ibanze ku bicuruzwa n\u2019uburyo bwo gufasha abakiriya mu buryo bunyuze mu kuri badasezeranya ibinyoma by\u2019ubuvuzi.",
    verification_status: "verified",
    updated_at: SEED_TS
  },
  {
    key: "joining_compensation",
    section: "joining",
    title_en: "Compensation Information",
    title_rw: "Amakuru ku Bihembo n\u2019Inyungu",
    body_en: "Official commission structures and qualification tiers are governed solely by N-Nutrition & Market corporate policy and are currently marked as awaiting official document verification here. We do not publish unverified income projections.",
    body_rw: "Uburyo bwo kubara inyungu n\u2019ibihembo bigengwa gusa n\u2019amabwiriza ya kompanyi ya N-Nutrition & Market, kandi kuri uru rubuga biracyemezwa. Ntitujya dutangaza imibare y\u2019inyungu itaremezwa.",
    verification_status: "not_available",
    updated_at: SEED_TS
  },
  {
    key: "privacy_policy",
    section: "legal",
    title_en: "Privacy Policy & Data Protection",
    title_rw: "Politiki y\u2019Ibanga no Kurinda Amakuru",
    body_en: "NN Market Rwanda collects only the information you voluntarily provide (your name, Rwandan phone number, and optional inquiry notes) solely to respond to your product request or joining inquiry. Marketing updates are strictly opt-in via a separate consent checkbox. We do not sell, rent, or publicly display customer phone numbers. Data is retained only as long as needed for active customer assistance or legal compliance. You may request correction or deletion of your phone record at any time through our Contact page.",
    body_rw: "NN Market Rwanda ifata gusa amakuru utanze ku bushake (amazina yawe, nimero ya telefone yo mu Rwanda, n\u2019ubutumwa wongeraho) kugira ngo igufashe ku busabe bw\u2019igicuruzwa cyangwa ubwo kwinjira. Amakuru yo kwamamaza atangwa gusa iyo wabyemeye ukoresheje akazu kabugenewe. Ntitugurisha cyangwa ngo dutangaze nimero z\u2019abakiriya. Ushobora gusaba ko amakuru yawe akosorwa cyangwa asibwa igihe icyo aricyo cyose unyuze ku rupapuro rw\u2019Ubufasha.",
    verification_status: "verified",
    updated_at: SEED_TS
  },
  {
    key: "terms_conditions",
    section: "legal",
    title_en: "Terms & Conditions of Use",
    title_rw: "Amabwiriza n\u2019Ibisabwa mu Gukoresha Urubuga",
    body_en: "NN Market Rwanda is an independent marketing agent platform and not the official corporate portal of N-Nutrition & Market. Product descriptions and nutritional information provided here are for general informational purposes only and do not constitute medical advice, diagnosis, or treatment. Always consult a qualified healthcare provider regarding medical conditions. Submitting a product request or joining interest form records an inquiry and does not constitute a binding purchase contract or distributor appointment.",
    body_rw: "NN Market Rwanda ni urubuga rwigenga rw\u2019uhagarariye ibikorwa byo kwamamaza kandi si urubuga rwa kompanyi ya N-Nutrition & Market. Amakuru y\u2019ibicuruzwa atangwa hano agamije gusobanurira abasomyi gusa kandi ntasimbura inama z\u2019abaganga. Kohereza ubusabe bw\u2019igicuruzwa cyangwa ubwo kwinjira bisobanura gusaba ubufasha; ntibisobanura amasezerano y\u2019ubugure cyangwa kwemererwa kuba umufatanyabikorwa ako kanya.",
    verification_status: "verified",
    updated_at: SEED_TS
  }
];
var SEED_PUBLIC_SETTINGS = {
  site_name: "NN Market Rwanda",
  logo_url: "",
  agent_display_name: "Independent N-Nutrition Marketing Agent \u2014 Rwanda",
  currency: "RWF",
  default_language: "en",
  seo_default_title: "NN Market Rwanda \u2014 N-Nutrition Products & Referral Assistance",
  seo_default_description: "Discover available N-Nutrition products in Rwanda, submit product requests, and learn about joining requirements with assistance from an independent marketing agent.",
  social_facebook: "",
  social_instagram: "",
  request_success_title_en: "Your request has been received!",
  request_success_title_rw: "Ubusabe bwawe bwakiriwe!",
  request_success_body_en: "Thank you for your interest. Your request has been recorded. You can now continue to WhatsApp for assistance.",
  request_success_body_rw: "Murakoze kutugirira icyizere. Ubusabe bwawe bwabitswe neza. Ubu ushobora gukomereza kuri WhatsApp kugira ngo uhabwe ubufasha.",
  join_success_title_en: "Your interest has been recorded!",
  join_success_title_rw: "Ubusabe bwo kwinjira bwabitswe!",
  join_success_body_en: "Thank you for your interest in joining N-Nutrition. Follow the next step below to continue the registration process.",
  join_success_body_rw: "Murakoze kugaragaza ubushake bwo kwinjira muri N-Nutrition. Kurikiza intambwe ikurikira hepfo kugira ngo ukomeze kwiyandikisha.",
  has_referral_configured: "0"
};

// server/security.ts
var import_node_crypto = __toESM(require("node:crypto"), 1);
var FALLBACK_SESSION_SECRET = import_node_crypto.default.createHash("sha256").update(
  `${process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.APP_URL || process.cwd()}:nn-market-rwanda-session-key`
).digest("hex");
function getSessionSecret() {
  return process.env.SESSION_SECRET || FALLBACK_SESSION_SECRET;
}
function isAdminLocked() {
  return process.env.LOCK_ADMIN === "true";
}
function hashPassword(password) {
  const salt = import_node_crypto.default.randomBytes(16).toString("hex");
  const derived = import_node_crypto.default.scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${derived}`;
}
function verifyPassword(password, storedHash) {
  if (!storedHash || !storedHash.includes(":")) return false;
  const [salt, keyHex] = storedHash.split(":");
  if (!salt || !keyHex) return false;
  try {
    const keyBuf = Buffer.from(keyHex, "hex");
    const derivedBuf = import_node_crypto.default.scryptSync(password, salt, 64);
    if (keyBuf.length !== derivedBuf.length) return false;
    return import_node_crypto.default.timingSafeEqual(keyBuf, derivedBuf);
  } catch {
    return false;
  }
}
function verifyAdminPasscodeOverride(inputPasscode) {
  const envPasscode = (process.env.ADMIN_PASSCODE || "").trim();
  if (!envPasscode) return false;
  const a = Buffer.from(inputPasscode);
  const b = Buffer.from(envPasscode);
  if (a.length !== b.length) return false;
  return import_node_crypto.default.timingSafeEqual(a, b);
}
function createSessionToken(payload, ttlSeconds = 60 * 60 * 8) {
  const fullPayload = {
    ...payload,
    exp: Math.floor(Date.now() / 1e3) + ttlSeconds
  };
  const encoded = Buffer.from(JSON.stringify(fullPayload)).toString("base64url");
  const sig = import_node_crypto.default.createHmac("sha256", getSessionSecret()).update(encoded).digest("base64url");
  return `${encoded}.${sig}`;
}
function verifySessionToken(token) {
  if (!token || !token.includes(".")) return null;
  const [encoded, sig] = token.split(".");
  if (!encoded || !sig) return null;
  const expectedSig = import_node_crypto.default.createHmac("sha256", getSessionSecret()).update(encoded).digest("base64url");
  const sigBuf = Buffer.from(sig);
  const expectedBuf = Buffer.from(expectedSig);
  if (sigBuf.length !== expectedBuf.length || !import_node_crypto.default.timingSafeEqual(sigBuf, expectedBuf)) {
    return null;
  }
  try {
    const decoded = JSON.parse(Buffer.from(encoded, "base64url").toString("utf8"));
    if (!decoded || typeof decoded.exp !== "number" || decoded.exp < Math.floor(Date.now() / 1e3)) {
      return null;
    }
    return decoded;
  } catch {
    return null;
  }
}
function hashIp(ip) {
  return import_node_crypto.default.createHash("sha256").update(ip || "unknown").digest("hex").slice(0, 16);
}
function generateReferenceCode(prefix) {
  const now = /* @__PURE__ */ new Date();
  const yymmdd = String(now.getUTCFullYear()).slice(2) + String(now.getUTCMonth() + 1).padStart(2, "0") + String(now.getUTCDate()).padStart(2, "0");
  const randomPart = import_node_crypto.default.randomBytes(3).toString("hex").toUpperCase();
  return `${prefix}-${yymmdd}-${randomPart}`;
}
var PRIVATE_SETTING_KEYS = /* @__PURE__ */ new Set([
  "agent_phone",
  "agent_whatsapp",
  "business_email",
  "n_nutrition_referral_url"
]);
function filterPublicSettings(rows) {
  const result = {};
  for (const row of rows) {
    if (row.is_private === 0 && !PRIVATE_SETTING_KEYS.has(row.key)) {
      result[row.key] = row.value;
    }
  }
  return result;
}
var SlidingWindowRateLimiter = class {
  constructor(maxRequests, windowMs) {
    this.maxRequests = maxRequests;
    this.windowMs = windowMs;
    this.buckets = /* @__PURE__ */ new Map();
  }
  check(key, now = Date.now()) {
    const cutoff = now - this.windowMs;
    const history = (this.buckets.get(key) || []).filter((ts) => ts > cutoff);
    if (history.length >= this.maxRequests) {
      const oldest = history[0] || now;
      const retryAfterSeconds = Math.max(1, Math.ceil((oldest + this.windowMs - now) / 1e3));
      this.buckets.set(key, history);
      return { allowed: false, retryAfterSeconds };
    }
    history.push(now);
    this.buckets.set(key, history);
    return { allowed: true, retryAfterSeconds: 0 };
  }
};

// server/db.ts
var import_meta = {};
var dbInstance = null;
var dbInitPromise = null;
function resolveDbPath() {
  if (process.env.NN_DB_PATH) {
    return process.env.NN_DB_PATH;
  }
  const preferred = process.env.VERCEL ? import_node_path.default.join(import_node_os.default.tmpdir(), "nn_market.db") : import_node_path.default.resolve(process.cwd(), "data", "nn_market.db");
  try {
    import_node_fs.default.mkdirSync(import_node_path.default.dirname(preferred), { recursive: true });
    import_node_fs.default.accessSync(import_node_path.default.dirname(preferred), import_node_fs.default.constants.W_OK);
    return preferred;
  } catch {
    const tmpFallback = import_node_path.default.join(import_node_os.default.tmpdir(), "nn_market.db");
    try {
      import_node_fs.default.mkdirSync(import_node_path.default.dirname(tmpFallback), { recursive: true });
    } catch {
    }
    return tmpFallback;
  }
}
function tryOpenNodeSqlite(dbPath) {
  if (process.env.NN_FORCE_SQLJS === "1") {
    return null;
  }
  try {
    const req = typeof require === "function" ? require : (0, import_node_module.createRequire)(import_meta.url);
    const mod = req("node:sqlite");
    if (!mod || typeof mod.DatabaseSync !== "function") {
      return null;
    }
    if (dbPath !== ":memory:") {
      import_node_fs.default.mkdirSync(import_node_path.default.dirname(dbPath), { recursive: true });
    }
    const nativeDb = new mod.DatabaseSync(dbPath);
    nativeDb.exec("PRAGMA journal_mode = WAL;");
    nativeDb.exec("PRAGMA foreign_keys = ON;");
    initializeSchema(nativeDb);
    seedInitialData(nativeDb);
    return nativeDb;
  } catch {
    return null;
  }
}
function normalizeSqlJsParams(params) {
  return params.map((p) => p === void 0 ? null : p);
}
async function openSqlJsDb(dbPath) {
  const initFn = typeof import_sql_wasm_inline.default === "function" ? import_sql_wasm_inline.default : import_sql_wasm_inline.default.default;
  const SQL = await initFn();
  let initialData;
  if (dbPath !== ":memory:") {
    try {
      import_node_fs.default.mkdirSync(import_node_path.default.dirname(dbPath), { recursive: true });
      if (import_node_fs.default.existsSync(dbPath)) {
        const buf = import_node_fs.default.readFileSync(dbPath);
        if (buf.length > 0) {
          initialData = new Uint8Array(buf);
        }
      }
    } catch {
    }
  }
  const sqlDb = initialData ? new SQL.Database(initialData) : new SQL.Database();
  let suspendPersist = false;
  const persist = () => {
    if (suspendPersist || dbPath === ":memory:") return;
    try {
      const exported = sqlDb.export();
      import_node_fs.default.writeFileSync(dbPath, Buffer.from(exported));
    } catch {
    }
  };
  const adapter = {
    exec(sql) {
      sqlDb.exec(sql);
      if (!/^\s*PRAGMA\b/i.test(sql)) {
        persist();
      }
    },
    prepare(sql) {
      return {
        get(...params) {
          const stmt = sqlDb.prepare(sql);
          try {
            if (params.length > 0) {
              stmt.bind(normalizeSqlJsParams(params));
            }
            return stmt.step() ? stmt.getAsObject() : void 0;
          } finally {
            stmt.free();
          }
        },
        all(...params) {
          const stmt = sqlDb.prepare(sql);
          const rows = [];
          try {
            if (params.length > 0) {
              stmt.bind(normalizeSqlJsParams(params));
            }
            while (stmt.step()) {
              rows.push(stmt.getAsObject());
            }
            return rows;
          } finally {
            stmt.free();
          }
        },
        run(...params) {
          const stmt = sqlDb.prepare(sql);
          try {
            if (params.length > 0) {
              stmt.bind(normalizeSqlJsParams(params));
            }
            stmt.step();
            const changes = sqlDb.getRowsModified();
            persist();
            return { changes };
          } finally {
            stmt.free();
          }
        }
      };
    }
  };
  suspendPersist = true;
  try {
    adapter.exec("PRAGMA foreign_keys = ON;");
    initializeSchema(adapter);
    seedInitialData(adapter);
  } finally {
    suspendPersist = false;
  }
  persist();
  return adapter;
}
async function ensureDbReady() {
  if (dbInstance) return dbInstance;
  if (dbInitPromise) return dbInitPromise;
  dbInitPromise = (async () => {
    const dbPath = resolveDbPath();
    const nativeDb = tryOpenNodeSqlite(dbPath);
    if (nativeDb) {
      dbInstance = nativeDb;
      return nativeDb;
    }
    const sqlJsDb = await openSqlJsDb(dbPath);
    dbInstance = sqlJsDb;
    return sqlJsDb;
  })();
  try {
    return await dbInitPromise;
  } catch (err) {
    dbInitPromise = null;
    throw err;
  }
}
function getDb() {
  if (dbInstance) return dbInstance;
  const dbPath = resolveDbPath();
  const nativeDb = tryOpenNodeSqlite(dbPath);
  if (nativeDb) {
    dbInstance = nativeDb;
    return nativeDb;
  }
  throw new Error("Database not initialized; ensureDbReady() must resolve before getDb().");
}
function initializeSchema(db) {
  db.exec(`
    CREATE TABLE IF NOT EXISTS admin_roles (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL UNIQUE,
      description TEXT NOT NULL,
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS users (
      id TEXT PRIMARY KEY,
      email TEXT NOT NULL UNIQUE,
      full_name TEXT NOT NULL,
      phone_normalized TEXT NOT NULL DEFAULT '',
      password_hash TEXT NOT NULL,
      role_id TEXT NOT NULL,
      is_active INTEGER NOT NULL DEFAULT 1,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL,
      FOREIGN KEY (role_id) REFERENCES admin_roles(id)
    );

    CREATE TABLE IF NOT EXISTS product_categories (
      id TEXT PRIMARY KEY,
      name_en TEXT NOT NULL,
      name_rw TEXT NOT NULL,
      slug TEXT NOT NULL UNIQUE,
      description_en TEXT NOT NULL DEFAULT '',
      description_rw TEXT NOT NULL DEFAULT '',
      sort_order INTEGER NOT NULL DEFAULT 0,
      is_active INTEGER NOT NULL DEFAULT 1,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS products (
      id TEXT PRIMARY KEY,
      category_id TEXT NOT NULL,
      name_en TEXT NOT NULL,
      name_rw TEXT NOT NULL,
      slug TEXT NOT NULL UNIQUE,
      short_description_en TEXT NOT NULL,
      short_description_rw TEXT NOT NULL,
      full_description_en TEXT NOT NULL,
      full_description_rw TEXT NOT NULL,
      main_image TEXT NOT NULL DEFAULT '',
      price_rwf REAL,
      currency TEXT NOT NULL DEFAULT 'RWF',
      quantity_label TEXT NOT NULL DEFAULT '',
      ingredients_en TEXT NOT NULL DEFAULT '',
      ingredients_rw TEXT NOT NULL DEFAULT '',
      manufacturer_info TEXT NOT NULL DEFAULT '',
      classification TEXT NOT NULL DEFAULT 'nutritional_supplement',
      availability_status TEXT NOT NULL DEFAULT 'awaiting_confirmation',
      verification_status TEXT NOT NULL DEFAULT 'awaiting_confirmation',
      is_featured INTEGER NOT NULL DEFAULT 0,
      is_published INTEGER NOT NULL DEFAULT 0,
      is_archived INTEGER NOT NULL DEFAULT 0,
      seo_title TEXT NOT NULL DEFAULT '',
      seo_description TEXT NOT NULL DEFAULT '',
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL,
      FOREIGN KEY (category_id) REFERENCES product_categories(id)
    );

    CREATE TABLE IF NOT EXISTS product_images (
      id TEXT PRIMARY KEY,
      product_id TEXT NOT NULL,
      image_url TEXT NOT NULL,
      alt_text TEXT NOT NULL DEFAULT '',
      sort_order INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL,
      FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS product_requests (
      id TEXT PRIMARY KEY,
      reference_code TEXT NOT NULL UNIQUE,
      customer_name TEXT NOT NULL,
      phone_normalized TEXT NOT NULL,
      phone_raw TEXT NOT NULL,
      customer_email TEXT NOT NULL DEFAULT '',
      product_id TEXT,
      product_name_snapshot TEXT NOT NULL DEFAULT '',
      message TEXT NOT NULL DEFAULT '',
      source_page TEXT NOT NULL DEFAULT '/',
      consent_processing INTEGER NOT NULL DEFAULT 0,
      consent_marketing INTEGER NOT NULL DEFAULT 0,
      status TEXT NOT NULL DEFAULT 'New',
      internal_notes TEXT NOT NULL DEFAULT '',
      ip_hash TEXT NOT NULL DEFAULT '',
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL,
      FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE SET NULL
    );

    CREATE TABLE IF NOT EXISTS joining_applications (
      id TEXT PRIMARY KEY,
      reference_code TEXT NOT NULL UNIQUE,
      full_name TEXT NOT NULL,
      phone_normalized TEXT NOT NULL,
      phone_raw TEXT NOT NULL,
      email TEXT NOT NULL DEFAULT '',
      question TEXT NOT NULL DEFAULT '',
      source_page TEXT NOT NULL DEFAULT '/join',
      consent_processing INTEGER NOT NULL DEFAULT 0,
      consent_marketing INTEGER NOT NULL DEFAULT 0,
      status TEXT NOT NULL DEFAULT 'New',
      referral_clicked INTEGER NOT NULL DEFAULT 0,
      internal_notes TEXT NOT NULL DEFAULT '',
      ip_hash TEXT NOT NULL DEFAULT '',
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS faqs (
      id TEXT PRIMARY KEY,
      scope TEXT NOT NULL DEFAULT 'general',
      product_id TEXT,
      question_en TEXT NOT NULL,
      question_rw TEXT NOT NULL,
      answer_en TEXT NOT NULL,
      answer_rw TEXT NOT NULL,
      sort_order INTEGER NOT NULL DEFAULT 0,
      is_published INTEGER NOT NULL DEFAULT 1,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL,
      FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS website_content (
      key TEXT PRIMARY KEY,
      section TEXT NOT NULL,
      title_en TEXT NOT NULL,
      title_rw TEXT NOT NULL,
      body_en TEXT NOT NULL,
      body_rw TEXT NOT NULL,
      verification_status TEXT NOT NULL DEFAULT 'verified',
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS website_settings (
      key TEXT PRIMARY KEY,
      value TEXT NOT NULL DEFAULT '',
      is_private INTEGER NOT NULL DEFAULT 0,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS audit_logs (
      id TEXT PRIMARY KEY,
      user_id TEXT,
      action TEXT NOT NULL,
      entity_type TEXT NOT NULL,
      entity_id TEXT NOT NULL,
      details_json TEXT NOT NULL DEFAULT '{}',
      created_at TEXT NOT NULL,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
    );

    CREATE TABLE IF NOT EXISTS analytics_events (
      id TEXT PRIMARY KEY,
      event_type TEXT NOT NULL,
      path TEXT NOT NULL,
      product_id TEXT,
      created_at TEXT NOT NULL,
      FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE SET NULL
    );

    CREATE INDEX IF NOT EXISTS idx_products_slug ON products(slug);
    CREATE INDEX IF NOT EXISTS idx_products_category ON products(category_id);
    CREATE INDEX IF NOT EXISTS idx_products_published ON products(is_published, is_archived);
    CREATE INDEX IF NOT EXISTS idx_requests_reference ON product_requests(reference_code);
    CREATE INDEX IF NOT EXISTS idx_requests_phone ON product_requests(phone_normalized);
    CREATE INDEX IF NOT EXISTS idx_requests_status ON product_requests(status);
    CREATE INDEX IF NOT EXISTS idx_requests_created ON product_requests(created_at);
    CREATE INDEX IF NOT EXISTS idx_joining_reference ON joining_applications(reference_code);
    CREATE INDEX IF NOT EXISTS idx_joining_phone ON joining_applications(phone_normalized);
    CREATE INDEX IF NOT EXISTS idx_joining_status ON joining_applications(status);
    CREATE INDEX IF NOT EXISTS idx_joining_created ON joining_applications(created_at);
    CREATE INDEX IF NOT EXISTS idx_analytics_type ON analytics_events(event_type);
    CREATE INDEX IF NOT EXISTS idx_analytics_created ON analytics_events(created_at);
  `);
  const userCols = db.prepare("PRAGMA table_info(users)").all();
  if (!userCols.some((col) => col.name === "phone_normalized")) {
    db.exec("ALTER TABLE users ADD COLUMN phone_normalized TEXT NOT NULL DEFAULT ''");
  }
  db.exec("CREATE INDEX IF NOT EXISTS idx_users_phone ON users(phone_normalized)");
  const reqCols = db.prepare("PRAGMA table_info(product_requests)").all();
  if (!reqCols.some((col) => col.name === "customer_email")) {
    db.exec("ALTER TABLE product_requests ADD COLUMN customer_email TEXT NOT NULL DEFAULT ''");
  }
  db.exec("CREATE INDEX IF NOT EXISTS idx_requests_email ON product_requests(customer_email)");
  const joinCols = db.prepare("PRAGMA table_info(joining_applications)").all();
  if (!joinCols.some((col) => col.name === "email")) {
    db.exec("ALTER TABLE joining_applications ADD COLUMN email TEXT NOT NULL DEFAULT ''");
  }
  db.exec("CREATE INDEX IF NOT EXISTS idx_joining_email ON joining_applications(email)");
}
function seedInitialData(db) {
  const now = (/* @__PURE__ */ new Date()).toISOString();
  const roleCount = db.prepare("SELECT COUNT(*) as cnt FROM admin_roles").get();
  if (roleCount.cnt === 0) {
    db.prepare("INSERT INTO admin_roles (id, name, description, created_at) VALUES (?, ?, ?, ?)").run(
      "role-admin",
      "admin",
      "Independent Marketing Agent Administrator",
      now
    );
  }
  const userCount = db.prepare("SELECT COUNT(*) as cnt FROM users").get();
  if (userCount.cnt === 0) {
    db.prepare(
      `INSERT INTO users (id, email, full_name, phone_normalized, password_hash, role_id, is_active, created_at, updated_at)
       VALUES (?, ?, ?, ?, ?, 'role-admin', 1, ?, ?)`
    ).run(
      "admin-default",
      "generaskagiraneza@gmail.com",
      "NN Market Rwanda Admin",
      "+250794144738",
      hashPassword("123456"),
      now,
      now
    );
  }
  const seedVersionRow = db.prepare("SELECT value FROM website_settings WHERE key = 'catalog_seed_version'").get();
  const needsCatalogSeed = seedVersionRow?.value !== "v4_real_product_images";
  const catCount = db.prepare("SELECT COUNT(*) as cnt FROM product_categories").get();
  if (catCount.cnt === 0 || needsCatalogSeed) {
    const upsertCat = db.prepare(`
      INSERT INTO product_categories (id, name_en, name_rw, slug, description_en, description_rw, sort_order, is_active, created_at, updated_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      ON CONFLICT(id) DO UPDATE SET
        name_en = excluded.name_en,
        name_rw = excluded.name_rw,
        slug = excluded.slug,
        description_en = excluded.description_en,
        description_rw = excluded.description_rw,
        sort_order = excluded.sort_order,
        is_active = excluded.is_active,
        updated_at = excluded.updated_at
    `);
    for (const c of SEED_CATEGORIES) {
      upsertCat.run(
        c.id,
        c.name_en,
        c.name_rw,
        c.slug,
        c.description_en,
        c.description_rw,
        c.sort_order,
        c.is_active,
        now,
        now
      );
    }
  }
  const prodCount = db.prepare("SELECT COUNT(*) as cnt FROM products").get();
  if (prodCount.cnt === 0 || needsCatalogSeed) {
    const legacyPlaceholderIds = [
      "prod-liver-support",
      "prod-daily-wellness-blend",
      "prod-super-probiotic-6",
      "prod-arthoforce-plus",
      "prod-revolution-stem-cells",
      "prod-herbal-digestive-tea",
      "prod-28-days-detox-tea",
      "prod-colostrum-probiotic",
      "prod-coral-calcium-d3",
      "prod-alpha-tocofort",
      "prod-prostate-care"
    ];
    const deleteLegacy = db.prepare("DELETE FROM products WHERE id = ?");
    for (const legacyId of legacyPlaceholderIds) {
      deleteLegacy.run(legacyId);
    }
    const upsertProd = db.prepare(`
      INSERT INTO products (
        id, category_id, name_en, name_rw, slug,
        short_description_en, short_description_rw,
        full_description_en, full_description_rw,
        main_image, price_rwf, currency, quantity_label,
        ingredients_en, ingredients_rw, manufacturer_info,
        classification, availability_status, verification_status,
        is_featured, is_published, is_archived,
        seo_title, seo_description, created_at, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      ON CONFLICT(id) DO UPDATE SET
        category_id = excluded.category_id,
        name_en = excluded.name_en,
        name_rw = excluded.name_rw,
        slug = excluded.slug,
        short_description_en = excluded.short_description_en,
        short_description_rw = excluded.short_description_rw,
        full_description_en = excluded.full_description_en,
        full_description_rw = excluded.full_description_rw,
        main_image = excluded.main_image,
        price_rwf = COALESCE(products.price_rwf, excluded.price_rwf),
        quantity_label = excluded.quantity_label,
        ingredients_en = excluded.ingredients_en,
        ingredients_rw = excluded.ingredients_rw,
        manufacturer_info = excluded.manufacturer_info,
        classification = excluded.classification,
        availability_status = excluded.availability_status,
        verification_status = excluded.verification_status,
        is_featured = excluded.is_featured,
        seo_title = excluded.seo_title,
        seo_description = excluded.seo_description,
        updated_at = excluded.updated_at
    `);
    for (const p of SEED_PRODUCTS) {
      upsertProd.run(
        p.id,
        p.category_id,
        p.name_en,
        p.name_rw,
        p.slug,
        p.short_description_en,
        p.short_description_rw,
        p.full_description_en,
        p.full_description_rw,
        p.main_image,
        p.price_rwf,
        p.currency,
        p.quantity_label,
        p.ingredients_en,
        p.ingredients_rw,
        p.manufacturer_info,
        p.classification,
        p.availability_status,
        p.verification_status,
        p.is_featured,
        p.is_published,
        p.is_archived,
        p.seo_title,
        p.seo_description,
        now,
        now
      );
    }
    db.prepare("DELETE FROM product_images WHERE id LIKE 'seed-img-%'").run();
    const insertImg = db.prepare(`
      INSERT INTO product_images (id, product_id, image_url, alt_text, sort_order, created_at)
      VALUES (?, ?, ?, ?, ?, ?)
      ON CONFLICT(id) DO UPDATE SET
        product_id = excluded.product_id,
        image_url = excluded.image_url,
        alt_text = excluded.alt_text,
        sort_order = excluded.sort_order
    `);
    for (const img of SEED_PRODUCT_IMAGES) {
      insertImg.run(img.id, img.product_id, img.image_url, img.alt_text, img.sort_order, now);
    }
    db.prepare(`
      INSERT OR IGNORE INTO products (
        id, category_id, name_en, name_rw, slug,
        short_description_en, short_description_rw,
        full_description_en, full_description_rw,
        main_image, price_rwf, currency, quantity_label,
        ingredients_en, ingredients_rw, manufacturer_info,
        classification, availability_status, verification_status,
        is_featured, is_published, is_archived,
        seo_title, seo_description, created_at, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `).run(
      "prod-unpublished-draft",
      "cat-nutrition",
      "Internal Catalog Draft Item",
      "Igicuruzwa Kirimo Gutegurwa",
      "internal-catalog-draft",
      "Draft entry visible only in the admin dashboard.",
      "Iki gicuruzwa kigaragara mu buyobozi gusa.",
      "Unpublished draft item for catalog testing.",
      "Igicuruzwa kitaratangazwa.",
      "",
      null,
      "RWF",
      "Draft",
      "",
      "",
      "",
      "nutritional_supplement",
      "unavailable",
      "not_available",
      0,
      0,
      0,
      "Draft",
      "Draft",
      now,
      now
    );
  }
  const faqCount = db.prepare("SELECT COUNT(*) as cnt FROM faqs").get();
  if (faqCount.cnt === 0) {
    const insertFaq = db.prepare(`
      INSERT INTO faqs (id, scope, product_id, question_en, question_rw, answer_en, answer_rw, sort_order, is_published, created_at, updated_at)
      VALUES (?, ?, NULL, ?, ?, ?, ?, ?, ?, ?, ?)
    `);
    for (const f of SEED_FAQS) {
      insertFaq.run(
        f.id,
        f.scope,
        f.question_en,
        f.question_rw,
        f.answer_en,
        f.answer_rw,
        f.sort_order,
        f.is_published,
        now,
        now
      );
    }
  }
  const contentCount = db.prepare("SELECT COUNT(*) as cnt FROM website_content").get();
  if (contentCount.cnt === 0) {
    const insertContent = db.prepare(`
      INSERT INTO website_content (key, section, title_en, title_rw, body_en, body_rw, verification_status, updated_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `);
    for (const c of SEED_CONTENT_BLOCKS) {
      insertContent.run(
        c.key,
        c.section,
        c.title_en,
        c.title_rw,
        c.body_en,
        c.body_rw,
        c.verification_status,
        now
      );
    }
  }
  const settingsCount = db.prepare("SELECT COUNT(*) as cnt FROM website_settings").get();
  if (settingsCount.cnt === 0) {
    const insertSetting = db.prepare(`
      INSERT INTO website_settings (key, value, is_private, updated_at) VALUES (?, ?, ?, ?)
    `);
    for (const [k, v] of Object.entries(SEED_PUBLIC_SETTINGS)) {
      if (k === "has_referral_configured") continue;
      insertSetting.run(k, v, 0, now);
    }
    const privateSettings = [
      ["agent_phone", (process.env.AGENT_PHONE_NUMBER || "+250794144738").trim()],
      ["agent_whatsapp", (process.env.AGENT_WHATSAPP_NUMBER || "+250794144738").trim()],
      ["business_email", ""],
      ["n_nutrition_referral_url", (process.env.N_NUTRITION_REFERRAL_URL || "").trim()]
    ];
    for (const [k, v] of privateSettings) {
      insertSetting.run(k, v, 1, now);
    }
  }
  if (needsCatalogSeed) {
    db.prepare(
      `INSERT INTO website_settings (key, value, is_private, updated_at)
       VALUES ('catalog_seed_version', 'v4_real_product_images', 1, ?)
       ON CONFLICT(key) DO UPDATE SET value = excluded.value, is_private = 1, updated_at = excluded.updated_at`
    ).run(now);
  }
}
function writeAuditLog(userId, action, entityType, entityId, details = {}) {
  const db = getDb();
  db.prepare(
    "INSERT INTO audit_logs (id, user_id, action, entity_type, entity_id, details_json, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)"
  ).run(
    import_node_crypto2.default.randomUUID(),
    userId,
    action,
    entityType,
    entityId,
    JSON.stringify(details),
    (/* @__PURE__ */ new Date()).toISOString()
  );
}

// server/routes/public.ts
var import_express = require("express");
var import_node_crypto3 = __toESM(require("node:crypto"), 1);

// src/utils/validation.ts
function validateAndNormalizeRwandaPhone(rawInput) {
  const trimmed = (rawInput || "").trim();
  if (!trimmed) {
    return { valid: false, normalized: null, errorCode: "REQUIRED" };
  }
  let cleaned = trimmed.replace(/[\s\-().]/g, "");
  if (cleaned.startsWith("+")) {
    cleaned = cleaned.slice(1);
    if (!/^\d+$/.test(cleaned)) {
      return { valid: false, normalized: null, errorCode: "INVALID_RWANDA_PHONE" };
    }
  } else {
    if (!/^\d+$/.test(cleaned)) {
      return { valid: false, normalized: null, errorCode: "INVALID_RWANDA_PHONE" };
    }
    if (cleaned.startsWith("00")) {
      cleaned = cleaned.slice(2);
    }
  }
  let nationalNineDigits = "";
  if (cleaned.startsWith("250") && cleaned.length === 12) {
    nationalNineDigits = cleaned.slice(3);
  } else if (cleaned.startsWith("0") && cleaned.length === 10) {
    nationalNineDigits = cleaned.slice(1);
  } else if (cleaned.length === 9 && cleaned.startsWith("7")) {
    nationalNineDigits = cleaned;
  } else {
    return { valid: false, normalized: null, errorCode: "INVALID_RWANDA_PHONE" };
  }
  if (!/^7[2389]\d{7}$/.test(nationalNineDigits)) {
    return { valid: false, normalized: null, errorCode: "INVALID_RWANDA_PHONE" };
  }
  const subscriber = nationalNineDigits.slice(2);
  if (/^(\d)\1{6}$/.test(subscriber)) {
    return { valid: false, normalized: null, errorCode: "INVALID_RWANDA_PHONE" };
  }
  return {
    valid: true,
    normalized: `+250${nationalNineDigits}`
  };
}
function validateCustomerName(rawName) {
  const cleaned = (rawName || "").trim().replace(/\s+/g, " ");
  if (!cleaned) {
    return { valid: false, cleaned: "", errorCode: "REQUIRED" };
  }
  if (cleaned.length < 2) {
    return { valid: false, cleaned, errorCode: "TOO_SHORT" };
  }
  if (cleaned.length > 120) {
    return { valid: false, cleaned, errorCode: "TOO_LONG" };
  }
  if (/[<>]/.test(cleaned) || /https?:\/\//i.test(cleaned)) {
    return { valid: false, cleaned, errorCode: "INVALID_CHARACTERS" };
  }
  return { valid: true, cleaned };
}
function validateOptionalEmail(rawEmail) {
  const trimmed = (rawEmail || "").trim();
  if (!trimmed) {
    return { valid: true, normalized: "" };
  }
  if (trimmed.length > 160 || /[<>]/.test(trimmed) || /\s/.test(trimmed)) {
    return { valid: false, normalized: "", errorCode: "INVALID_EMAIL" };
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmed)) {
    return { valid: false, normalized: "", errorCode: "INVALID_EMAIL" };
  }
  return { valid: true, normalized: trimmed.toLowerCase() };
}
function validateExternalReferralUrl(rawUrl) {
  const trimmed = (rawUrl || "").trim();
  if (!trimmed) {
    return { valid: true, normalized: "" };
  }
  let parsed;
  try {
    parsed = new URL(trimmed);
  } catch {
    return { valid: false, normalized: "", error: "Please enter a valid URL starting with https://" };
  }
  if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
    return { valid: false, normalized: "", error: "Only https:// or http:// URLs are permitted." };
  }
  const host = parsed.hostname.toLowerCase();
  if (host === "localhost" || host === "127.0.0.1" || host === "0.0.0.0" || host === "::1" || host.startsWith("10.") || host.startsWith("192.168.") || host.startsWith("169.254.") || /^172\.(1[6-9]|2\d|3[01])\./.test(host)) {
    return { valid: false, normalized: "", error: "Internal or local network URLs cannot be used as referral links." };
  }
  return { valid: true, normalized: parsed.toString() };
}
function slugify(input) {
  return (input || "").toLowerCase().trim().replace(/[^a-z0-9\s-]/g, "").replace(/\s+/g, "-").replace(/-+/g, "-").replace(/^-|-$/g, "");
}
function buildWhatsAppUrl(rawPhone, prefillMessage) {
  const normalized = validateAndNormalizeRwandaPhone(rawPhone);
  let digits = "";
  if (normalized.valid && normalized.normalized) {
    digits = normalized.normalized.replace(/\D/g, "");
  } else {
    digits = (rawPhone || "").replace(/\D/g, "");
  }
  if (digits.length < 10) {
    return null;
  }
  return `https://wa.me/${digits}?text=${encodeURIComponent(prefillMessage)}`;
}
function sanitizePlainText(input, maxLength = 1e3) {
  return (input || "").replace(/[<>]/g, "").trim().slice(0, maxLength);
}

// server/routes/public.ts
var publicRouter = (0, import_express.Router)();
var submissionLimiter = new SlidingWindowRateLimiter(8, 10 * 60 * 1e3);
function getClientIp(req) {
  const fwd = req.headers["x-forwarded-for"];
  if (typeof fwd === "string" && fwd.length > 0) {
    return fwd.split(",")[0].trim();
  }
  return req.ip || req.socket.remoteAddress || "unknown";
}
publicRouter.get("/bootstrap", (_req, res) => {
  const db = getDb();
  const settingRows = db.prepare("SELECT key, value, is_private FROM website_settings WHERE is_private = 0").all();
  const settings = filterPublicSettings(settingRows);
  const referralRow = db.prepare("SELECT value FROM website_settings WHERE key = 'n_nutrition_referral_url'").get();
  const referralValid = validateExternalReferralUrl(referralRow?.value || "");
  settings.has_referral_configured = referralValid.valid && Boolean(referralValid.normalized) ? "1" : "0";
  const categories = db.prepare(
    `SELECT c.*, COUNT(p.id) as product_count
       FROM product_categories c
       LEFT JOIN products p ON p.category_id = c.id AND p.is_published = 1 AND p.is_archived = 0
       WHERE c.is_active = 1
       GROUP BY c.id
       ORDER BY c.sort_order ASC, c.name_en ASC`
  ).all();
  const contentRows = db.prepare("SELECT * FROM website_content").all();
  const content = {};
  for (const row of contentRows) {
    content[row.key] = row;
  }
  const faqs = db.prepare(
    "SELECT * FROM faqs WHERE is_published = 1 AND product_id IS NULL ORDER BY sort_order ASC, created_at ASC"
  ).all();
  const featuredProducts = db.prepare(
    `SELECT p.*, c.name_en as category_name_en, c.name_rw as category_name_rw, c.slug as category_slug
       FROM products p
       JOIN product_categories c ON p.category_id = c.id
       WHERE p.is_published = 1 AND p.is_archived = 0 AND p.is_featured = 1
       ORDER BY p.updated_at DESC
       LIMIT 6`
  ).all();
  res.json({
    settings,
    categories,
    content,
    faqs,
    featuredProducts
  });
});
publicRouter.get("/products", (req, res) => {
  const db = getDb();
  const q = sanitizePlainText(String(req.query.q || ""), 100).toLowerCase();
  const categorySlug = sanitizePlainText(String(req.query.category || ""), 80);
  const sort = String(req.query.sort || "featured");
  const page = Math.max(1, parseInt(String(req.query.page || "1"), 10) || 1);
  const limit = Math.min(24, Math.max(1, parseInt(String(req.query.limit || "12"), 10) || 12));
  const offset = (page - 1) * limit;
  const whereClauses = ["p.is_published = 1", "p.is_archived = 0"];
  const params = [];
  if (categorySlug && categorySlug !== "all") {
    whereClauses.push("c.slug = ?");
    params.push(categorySlug);
  }
  if (q) {
    whereClauses.push(
      `(LOWER(p.name_en) LIKE ? OR LOWER(p.name_rw) LIKE ? OR LOWER(p.short_description_en) LIKE ? OR LOWER(p.short_description_rw) LIKE ? OR LOWER(p.full_description_en) LIKE ? OR LOWER(c.name_en) LIKE ? OR LOWER(p.classification) LIKE ?)`
    );
    const pattern = `%${q}%`;
    params.push(pattern, pattern, pattern, pattern, pattern, pattern, pattern);
  }
  let orderSql = "p.is_featured DESC, p.updated_at DESC";
  if (sort === "price_asc") {
    orderSql = "CASE WHEN p.price_rwf IS NULL THEN 1 ELSE 0 END ASC, p.price_rwf ASC, p.name_en ASC";
  } else if (sort === "price_desc") {
    orderSql = "CASE WHEN p.price_rwf IS NULL THEN 1 ELSE 0 END ASC, p.price_rwf DESC, p.name_en ASC";
  } else if (sort === "newest") {
    orderSql = "p.created_at DESC";
  } else if (sort === "name") {
    orderSql = "p.name_en ASC";
  }
  const whereSql = whereClauses.join(" AND ");
  const countRow = db.prepare(
    `SELECT COUNT(*) as total
       FROM products p
       JOIN product_categories c ON p.category_id = c.id
       WHERE ${whereSql}`
  ).get(...params);
  const items = db.prepare(
    `SELECT p.*, c.name_en as category_name_en, c.name_rw as category_name_rw, c.slug as category_slug
       FROM products p
       JOIN product_categories c ON p.category_id = c.id
       WHERE ${whereSql}
       ORDER BY ${orderSql}
       LIMIT ? OFFSET ?`
  ).all(...params, limit, offset);
  res.json({
    items,
    total: countRow.total,
    page,
    limit,
    totalPages: Math.max(1, Math.ceil(countRow.total / limit))
  });
});
publicRouter.get("/products/:slug", (req, res) => {
  const db = getDb();
  const slug = sanitizePlainText(String(req.params.slug || ""), 120);
  if (!slug) {
    res.status(404).json({ error: "Product not found" });
    return;
  }
  const product = db.prepare(
    `SELECT p.*, c.name_en as category_name_en, c.name_rw as category_name_rw, c.slug as category_slug
       FROM products p
       JOIN product_categories c ON p.category_id = c.id
       WHERE p.slug = ? AND p.is_published = 1 AND p.is_archived = 0`
  ).get(slug);
  if (!product) {
    res.status(404).json({ error: "Product not found" });
    return;
  }
  const images = db.prepare("SELECT * FROM product_images WHERE product_id = ? ORDER BY sort_order ASC").all(product.id);
  const productFaqs = db.prepare(
    "SELECT * FROM faqs WHERE is_published = 1 AND (product_id = ? OR scope = ?) ORDER BY product_id DESC, sort_order ASC LIMIT 6"
  ).all(product.id, "general");
  const relatedProducts = db.prepare(
    `SELECT p.*, c.name_en as category_name_en, c.name_rw as category_name_rw, c.slug as category_slug
       FROM products p
       JOIN product_categories c ON p.category_id = c.id
       WHERE p.is_published = 1 AND p.is_archived = 0 AND p.id != ?
       ORDER BY CASE WHEN p.category_id = ? THEN 0 ELSE 1 END, p.is_featured DESC
       LIMIT 3`
  ).all(product.id, product.category_id);
  res.json({
    product,
    images,
    faqs: productFaqs,
    relatedProducts
  });
});
publicRouter.post("/product-requests", (req, res) => {
  const ip = getClientIp(req);
  const rate = submissionLimiter.check(`req:${ip}`);
  if (!rate.allowed) {
    res.status(429).json({
      errorCode: "RATE_LIMITED",
      error: `Too many requests. Please wait ${rate.retryAfterSeconds} seconds before trying again.`
    });
    return;
  }
  const body = req.body || {};
  if (typeof body.website_url === "string" && body.website_url.trim().length > 0) {
    res.status(400).json({ errorCode: "SPAM_REJECTED", error: "Submission rejected." });
    return;
  }
  const nameCheck = validateCustomerName(String(body.name || ""));
  if (!nameCheck.valid) {
    res.status(400).json({
      errorCode: `NAME_${nameCheck.errorCode}`,
      field: "name",
      error: "Please enter your full name (at least 2 characters)."
    });
    return;
  }
  const phoneCheck = validateAndNormalizeRwandaPhone(String(body.phone || ""));
  if (!phoneCheck.valid || !phoneCheck.normalized) {
    res.status(400).json({
      errorCode: `PHONE_${phoneCheck.errorCode}`,
      field: "phone",
      error: "Please enter a valid Rwandan phone number (e.g. 078 123 4567 or +250 781 234 567)."
    });
    return;
  }
  const emailCheck = validateOptionalEmail(String(body.email || ""));
  if (!emailCheck.valid) {
    res.status(400).json({
      errorCode: "INVALID_EMAIL",
      field: "email",
      error: "Please enter a valid email address or leave this field blank."
    });
    return;
  }
  if (body.consentProcessing !== true) {
    res.status(400).json({
      errorCode: "CONSENT_REQUIRED",
      field: "consentProcessing",
      error: "Please confirm consent so we can respond to your product request."
    });
    return;
  }
  const db = getDb();
  let resolvedProductId = null;
  let resolvedProductName = "General Product Inquiry";
  if (body.productId) {
    const prod = db.prepare("SELECT id, name_en FROM products WHERE id = ? AND is_published = 1 AND is_archived = 0").get(String(body.productId));
    if (!prod) {
      res.status(400).json({
        errorCode: "INVALID_PRODUCT",
        field: "productId",
        error: "The selected product is unavailable."
      });
      return;
    }
    resolvedProductId = prod.id;
    resolvedProductName = prod.name_en;
  }
  const message = sanitizePlainText(String(body.message || ""), 600);
  const sourcePage = sanitizePlainText(String(body.sourcePage || "/request"), 200) || "/request";
  const consentMarketing = body.consentMarketing === true ? 1 : 0;
  const ipHash = hashIp(ip);
  const now = (/* @__PURE__ */ new Date()).toISOString();
  const twoMinsAgo = new Date(Date.now() - 12e4).toISOString();
  const existingRecent = db.prepare(
    `SELECT reference_code, product_name_snapshot
       FROM product_requests
       WHERE phone_normalized = ?
         AND ((? IS NULL AND product_id IS NULL) OR product_id = ?)
         AND created_at >= ?
       ORDER BY created_at DESC LIMIT 1`
  ).get(phoneCheck.normalized, resolvedProductId, resolvedProductId, twoMinsAgo);
  let referenceCode;
  if (existingRecent) {
    referenceCode = existingRecent.reference_code;
    resolvedProductName = existingRecent.product_name_snapshot || resolvedProductName;
  } else {
    referenceCode = generateReferenceCode("NNR");
    const id = import_node_crypto3.default.randomUUID();
    db.prepare(
      `INSERT INTO product_requests (
        id, reference_code, customer_name, phone_normalized, phone_raw, customer_email,
        product_id, product_name_snapshot, message, source_page,
        consent_processing, consent_marketing, status, internal_notes, ip_hash,
        created_at, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1, ?, 'New', '', ?, ?, ?)`
    ).run(
      id,
      referenceCode,
      nameCheck.cleaned,
      phoneCheck.normalized,
      sanitizePlainText(String(body.phone || ""), 40),
      emailCheck.normalized,
      resolvedProductId,
      resolvedProductName,
      message,
      sourcePage,
      consentMarketing,
      ipHash,
      now,
      now
    );
  }
  const whatsappSetting = db.prepare("SELECT value FROM website_settings WHERE key = 'agent_whatsapp'").get();
  const phoneSetting = db.prepare("SELECT value FROM website_settings WHERE key = 'agent_phone'").get();
  const rawAgentWa = (whatsappSetting?.value || "").trim();
  const rawAgentPhone = (phoneSetting?.value || "").trim();
  const targetWaNumber = rawAgentWa || rawAgentPhone;
  const prefillText = `Hello NN Market Rwanda, my request reference is ${referenceCode}. Product: ${resolvedProductName}. Name: ${nameCheck.cleaned}.`;
  const whatsappUrl = targetWaNumber ? buildWhatsAppUrl(targetWaNumber, prefillText) : null;
  res.status(201).json({
    ok: true,
    referenceCode,
    productName: resolvedProductName,
    contactAuthorized: true,
    whatsappUrl,
    agentPhoneDisplay: rawAgentPhone || rawAgentWa || null
  });
});
publicRouter.post("/joining-applications", (req, res) => {
  const ip = getClientIp(req);
  const rate = submissionLimiter.check(`join:${ip}`);
  if (!rate.allowed) {
    res.status(429).json({
      errorCode: "RATE_LIMITED",
      error: `Too many applications submitted. Please wait ${rate.retryAfterSeconds} seconds.`
    });
    return;
  }
  const body = req.body || {};
  if (typeof body.website_url === "string" && body.website_url.trim().length > 0) {
    res.status(400).json({ errorCode: "SPAM_REJECTED", error: "Submission rejected." });
    return;
  }
  const nameCheck = validateCustomerName(String(body.fullName || ""));
  if (!nameCheck.valid) {
    res.status(400).json({
      errorCode: `NAME_${nameCheck.errorCode}`,
      field: "fullName",
      error: "Please enter your full name (at least 2 characters)."
    });
    return;
  }
  const phoneCheck = validateAndNormalizeRwandaPhone(String(body.phone || ""));
  if (!phoneCheck.valid || !phoneCheck.normalized) {
    res.status(400).json({
      errorCode: `PHONE_${phoneCheck.errorCode}`,
      field: "phone",
      error: "Please enter a valid Rwandan phone number (e.g. 078 123 4567 or +250 781 234 567)."
    });
    return;
  }
  const emailCheck = validateOptionalEmail(String(body.email || ""));
  if (!emailCheck.valid) {
    res.status(400).json({
      errorCode: "INVALID_EMAIL",
      field: "email",
      error: "Please enter a valid email address or leave this field blank."
    });
    return;
  }
  if (body.consentProcessing !== true) {
    res.status(400).json({
      errorCode: "CONSENT_REQUIRED",
      field: "consentProcessing",
      error: "Please confirm consent so our agent can assist with your joining inquiry."
    });
    return;
  }
  const db = getDb();
  const question = sanitizePlainText(String(body.question || ""), 600);
  const sourcePage = sanitizePlainText(String(body.sourcePage || "/join"), 200) || "/join";
  const consentMarketing = body.consentMarketing === true ? 1 : 0;
  const ipHash = hashIp(ip);
  const now = (/* @__PURE__ */ new Date()).toISOString();
  const twoMinsAgo = new Date(Date.now() - 12e4).toISOString();
  const existingRecent = db.prepare(
    `SELECT reference_code FROM joining_applications
       WHERE phone_normalized = ? AND created_at >= ?
       ORDER BY created_at DESC LIMIT 1`
  ).get(phoneCheck.normalized, twoMinsAgo);
  let referenceCode;
  if (existingRecent) {
    referenceCode = existingRecent.reference_code;
  } else {
    referenceCode = generateReferenceCode("NNJ");
    db.prepare(
      `INSERT INTO joining_applications (
        id, reference_code, full_name, phone_normalized, phone_raw, email,
        question, source_page, consent_processing, consent_marketing,
        status, referral_clicked, internal_notes, ip_hash, created_at, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, 1, ?, 'New', 0, '', ?, ?, ?)`
    ).run(
      import_node_crypto3.default.randomUUID(),
      referenceCode,
      nameCheck.cleaned,
      phoneCheck.normalized,
      sanitizePlainText(String(body.phone || ""), 40),
      emailCheck.normalized,
      question,
      sourcePage,
      consentMarketing,
      ipHash,
      now,
      now
    );
  }
  const referralRow = db.prepare("SELECT value FROM website_settings WHERE key = 'n_nutrition_referral_url'").get();
  const urlValidation = validateExternalReferralUrl(referralRow?.value || "");
  const referralUrl = urlValidation.valid && urlValidation.normalized ? urlValidation.normalized : null;
  const whatsappSetting = db.prepare("SELECT value FROM website_settings WHERE key = 'agent_whatsapp'").get();
  const phoneSetting = db.prepare("SELECT value FROM website_settings WHERE key = 'agent_phone'").get();
  const targetWa = (whatsappSetting?.value || "").trim() || (phoneSetting?.value || "").trim();
  const assistanceWhatsappUrl = targetWa ? buildWhatsAppUrl(
    targetWa,
    `Hello NN Market Rwanda, my joining inquiry reference is ${referenceCode}. Name: ${nameCheck.cleaned}. I would like guidance on joining N-Nutrition.`
  ) : null;
  res.status(201).json({
    ok: true,
    referenceCode,
    referralUrl,
    assistanceWhatsappUrl,
    externalNotice: true
  });
});
publicRouter.post("/joining-applications/:referenceCode/referral-click", (req, res) => {
  const db = getDb();
  const ref = sanitizePlainText(String(req.params.referenceCode || ""), 40);
  if (!ref) {
    res.status(400).json({ ok: false });
    return;
  }
  const now = (/* @__PURE__ */ new Date()).toISOString();
  db.prepare(
    `UPDATE joining_applications
     SET referral_clicked = 1,
         updated_at = ?
     WHERE reference_code = ?`
  ).run(now, ref);
  res.json({ ok: true });
});
var viewLimiter = new SlidingWindowRateLimiter(120, 5 * 60 * 1e3);
publicRouter.post("/analytics/view", (req, res) => {
  const ip = getClientIp(req);
  const rate = viewLimiter.check(`view:${ip}`);
  if (!rate.allowed) {
    res.status(204).end();
    return;
  }
  const body = req.body || {};
  const eventType = body.eventType === "product_view" ? "product_view" : "page_view";
  const cleanPath = sanitizePlainText(String(body.path || "/"), 200) || "/";
  const productSlug = sanitizePlainText(String(body.productSlug || ""), 120);
  if (cleanPath.startsWith("/admin")) {
    res.status(204).end();
    return;
  }
  const db = getDb();
  let productId = null;
  if (eventType === "product_view" && productSlug) {
    const prod = db.prepare("SELECT id FROM products WHERE slug = ? AND is_published = 1 AND is_archived = 0").get(productSlug);
    if (prod) {
      productId = prod.id;
    }
  }
  db.prepare(
    "INSERT INTO analytics_events (id, event_type, path, product_id, created_at) VALUES (?, ?, ?, ?, ?)"
  ).run(import_node_crypto3.default.randomUUID(), eventType, cleanPath, productId, (/* @__PURE__ */ new Date()).toISOString());
  res.status(204).end();
});
var public_default = publicRouter;

// server/routes/admin.ts
var import_express2 = require("express");
var import_node_crypto4 = __toESM(require("node:crypto"), 1);
var import_node_fs2 = __toESM(require("node:fs"), 1);
var import_node_path2 = __toESM(require("node:path"), 1);
var import_multer = __toESM(require("multer"), 1);

// shared/analytics.ts
function roundOneDecimal(value) {
  return Math.round(value * 10) / 10;
}
function computeFunnelMetrics(counts) {
  const viewDenominator = counts.productViews > 0 ? counts.productViews : counts.totalSiteViews;
  const requestConversionRate = viewDenominator > 0 ? roundOneDecimal(Math.min(100, counts.totalRequests / viewDenominator * 100)) : 0;
  const salesConversionRate = counts.totalRequests > 0 ? roundOneDecimal(counts.completedRequests / counts.totalRequests * 100) : 0;
  const referralClickRate = counts.totalApplications > 0 ? roundOneDecimal(counts.referralClickCount / counts.totalApplications * 100) : 0;
  const referralCompletionRate = counts.totalApplications > 0 ? roundOneDecimal(counts.completedApplications / counts.totalApplications * 100) : 0;
  return {
    requestConversionRate,
    salesConversionRate,
    referralClickRate,
    referralCompletionRate
  };
}

// server/routes/admin.ts
var import_node_os2 = __toESM(require("node:os"), 1);
var adminRouter = (0, import_express2.Router)();
var loginLimiter = new SlidingWindowRateLimiter(10, 15 * 60 * 1e3);
function resolveUploadsDir() {
  const preferred = process.env.VERCEL ? import_node_path2.default.join(import_node_os2.default.tmpdir(), "uploads") : import_node_path2.default.resolve(process.cwd(), "public", "uploads");
  try {
    import_node_fs2.default.mkdirSync(preferred, { recursive: true });
    import_node_fs2.default.accessSync(preferred, import_node_fs2.default.constants.W_OK);
    return preferred;
  } catch {
    const fallback = import_node_path2.default.join(import_node_os2.default.tmpdir(), "uploads");
    try {
      import_node_fs2.default.mkdirSync(fallback, { recursive: true });
    } catch {
    }
    return fallback;
  }
}
var storage = import_multer.default.diskStorage({
  destination: (_req, _file, cb) => {
    cb(null, resolveUploadsDir());
  },
  filename: (_req, file, cb) => {
    const ext = import_node_path2.default.extname(file.originalname || "").toLowerCase();
    const safeExt = [".jpg", ".jpeg", ".png", ".webp"].includes(ext) ? ext : ".jpg";
    const targetName = `product_${Date.now()}_${import_node_crypto4.default.randomBytes(6).toString("hex")}${safeExt}`;
    const uploadsDir = resolveUploadsDir();
    const resolved = import_node_path2.default.resolve(uploadsDir, targetName);
    if (!resolved.startsWith(uploadsDir + import_node_path2.default.sep)) {
      cb(new Error("Invalid upload path"), "");
      return;
    }
    cb(null, targetName);
  }
});
var upload = (0, import_multer.default)({
  storage,
  limits: { fileSize: 3 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    const allowedMimes = ["image/jpeg", "image/png", "image/webp"];
    if (allowedMimes.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error("Only JPG, PNG, and WebP images up to 3MB are allowed."));
    }
  }
});
function getBearerToken(req) {
  const auth = req.headers.authorization;
  if (!auth || !auth.startsWith("Bearer ")) return null;
  return auth.slice(7).trim();
}
function requireAdmin(req, res, next) {
  const token = getBearerToken(req);
  if (!token) {
    res.status(401).json({ error: "Authentication required" });
    return;
  }
  const payload = verifySessionToken(token);
  if (!payload) {
    res.status(401).json({ error: "Session expired or invalid" });
    return;
  }
  if (payload.userId === "env-admin") {
    req.adminUser = {
      id: "env-admin",
      email: payload.email,
      fullName: "Administrator",
      role: "admin"
    };
    next();
    return;
  }
  const db = getDb();
  const user = db.prepare(
    `SELECT u.id, u.email, u.full_name, u.phone_normalized, u.is_active, r.name as role_name
       FROM users u
       JOIN admin_roles r ON u.role_id = r.id
       WHERE u.id = ?`
  ).get(payload.userId);
  if (!user || user.is_active !== 1) {
    res.status(401).json({ error: "Account inactive or not found" });
    return;
  }
  req.adminUser = {
    id: user.id,
    email: user.email,
    fullName: user.full_name,
    phoneNormalized: user.phone_normalized,
    role: user.role_name
  };
  next();
}
adminRouter.get("/auth/status", (req, res) => {
  const db = getDb();
  const userCount = db.prepare("SELECT COUNT(*) as cnt FROM users").get().cnt;
  const hasEnvPasscode = Boolean((process.env.ADMIN_PASSCODE || "").trim());
  const needsSetup = userCount === 0 && !hasEnvPasscode;
  const adminLocked = isAdminLocked();
  const token = getBearerToken(req);
  let authenticated = false;
  let user;
  if (token) {
    const payload = verifySessionToken(token);
    if (payload) {
      if (payload.userId === "env-admin" && hasEnvPasscode) {
        authenticated = true;
        user = { id: "env-admin", email: payload.email, fullName: "Administrator", role: "admin" };
      } else {
        const dbUser = db.prepare(
          `SELECT u.id, u.email, u.full_name, u.phone_normalized, u.is_active, r.name as role_name
             FROM users u JOIN admin_roles r ON u.role_id = r.id
             WHERE u.id = ? AND u.is_active = 1`
        ).get(payload.userId);
        if (dbUser) {
          authenticated = true;
          user = {
            id: dbUser.id,
            email: dbUser.email,
            fullName: dbUser.full_name,
            phoneNormalized: dbUser.phone_normalized,
            role: dbUser.role_name
          };
        }
      }
    }
  }
  res.json({
    needsSetup,
    hasEnvPasscode,
    adminLocked,
    authenticated,
    user
  });
});
adminRouter.post("/auth/setup", (req, res) => {
  const db = getDb();
  const hasEnvPasscode = Boolean((process.env.ADMIN_PASSCODE || "").trim());
  const existingCount = db.prepare("SELECT COUNT(*) as cnt FROM users").get().cnt;
  if (existingCount > 0 || hasEnvPasscode) {
    res.status(409).json({ error: "Admin account has already been configured." });
    return;
  }
  const body = req.body || {};
  const fullName = sanitizePlainText(String(body.fullName || ""), 100);
  const email = sanitizePlainText(String(body.email || ""), 120).toLowerCase();
  const rawPhone = sanitizePlainText(String(body.phone || ""), 40);
  const password = String(body.password || "");
  if (fullName.length < 2) {
    res.status(400).json({ error: "Please enter your full name." });
    return;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    res.status(400).json({ error: "Please enter a valid email address." });
    return;
  }
  let phoneNormalized = "+250794144738";
  if (rawPhone) {
    const phoneCheck = validateAndNormalizeRwandaPhone(rawPhone);
    if (!phoneCheck.valid || !phoneCheck.normalized) {
      res.status(400).json({ error: "Please enter a valid Rwandan phone number." });
      return;
    }
    phoneNormalized = phoneCheck.normalized;
  }
  if (password.length < 6) {
    res.status(400).json({ error: "Password must be at least 6 characters long." });
    return;
  }
  const now = (/* @__PURE__ */ new Date()).toISOString();
  const userId = import_node_crypto4.default.randomUUID();
  const passwordHash = hashPassword(password);
  db.prepare(
    `INSERT INTO users (id, email, full_name, phone_normalized, password_hash, role_id, is_active, created_at, updated_at)
     VALUES (?, ?, ?, ?, ?, 'role-admin', 1, ?, ?)`
  ).run(userId, email, fullName, phoneNormalized, passwordHash, now, now);
  writeAuditLog(userId, "ADMIN_SETUP", "users", userId, { email });
  const token = createSessionToken({ userId, email, role: "admin" });
  res.status(201).json({
    ok: true,
    token,
    user: { id: userId, email, fullName, phoneNormalized, role: "admin" }
  });
});
adminRouter.post("/auth/login", (req, res) => {
  if (isAdminLocked()) {
    const ip = req.ip || req.socket.remoteAddress || "unknown";
    const rate = loginLimiter.check(`admin_login:${ip}`);
    if (!rate.allowed) {
      res.status(429).json({ error: `Too many login attempts. Wait ${rate.retryAfterSeconds}s.` });
      return;
    }
  }
  const body = req.body || {};
  const rawIdentifier = sanitizePlainText(String(body.identifier || body.email || ""), 120);
  const identifierEmail = rawIdentifier.toLowerCase();
  const phoneCheck = rawIdentifier ? validateAndNormalizeRwandaPhone(rawIdentifier) : { valid: false, normalized: null };
  const password = String(body.password || "");
  if (!password) {
    res.status(400).json({ error: "Password is required." });
    return;
  }
  if (verifyAdminPasscodeOverride(password)) {
    const token2 = createSessionToken({
      userId: "env-admin",
      email: identifierEmail || "generaskagiraneza@gmail.com",
      role: "admin"
    });
    res.json({
      ok: true,
      token: token2,
      user: {
        id: "env-admin",
        email: identifierEmail || "generaskagiraneza@gmail.com",
        fullName: "Administrator",
        role: "admin"
      }
    });
    return;
  }
  if (!rawIdentifier) {
    res.status(400).json({ error: "Email or phone number and password are required." });
    return;
  }
  const db = getDb();
  const user = db.prepare(
    `SELECT u.id, u.email, u.full_name, u.phone_normalized, u.password_hash, u.is_active, r.name as role_name
       FROM users u JOIN admin_roles r ON u.role_id = r.id
       WHERE u.email = ? OR (u.phone_normalized != '' AND u.phone_normalized = ?)`
  ).get(identifierEmail, phoneCheck.valid && phoneCheck.normalized ? phoneCheck.normalized : "__none__");
  if (!user || user.is_active !== 1 || !verifyPassword(password, user.password_hash)) {
    res.status(401).json({ error: "Invalid credentials." });
    return;
  }
  const token = createSessionToken({ userId: user.id, email: user.email, role: user.role_name });
  writeAuditLog(user.id, "ADMIN_LOGIN", "users", user.id, {});
  res.json({
    ok: true,
    token,
    user: {
      id: user.id,
      email: user.email,
      fullName: user.full_name,
      phoneNormalized: user.phone_normalized,
      role: user.role_name
    }
  });
});
adminRouter.post("/auth/prelive-enter", (_req, res) => {
  if (isAdminLocked()) {
    res.status(403).json({ error: "Direct pre-live access is locked in live mode. Please sign in with your password." });
    return;
  }
  const db = getDb();
  const dbUser = db.prepare(
    `SELECT u.id, u.email, u.full_name, u.phone_normalized, r.name as role_name
       FROM users u JOIN admin_roles r ON u.role_id = r.id
       WHERE u.is_active = 1
       ORDER BY u.created_at ASC LIMIT 1`
  ).get();
  if (!dbUser) {
    res.status(404).json({ error: "Admin user record not found." });
    return;
  }
  const token = createSessionToken({ userId: dbUser.id, email: dbUser.email, role: dbUser.role_name });
  writeAuditLog(dbUser.id, "ADMIN_PRELIVE_ENTER", "users", dbUser.id, {});
  res.json({
    ok: true,
    token,
    user: {
      id: dbUser.id,
      email: dbUser.email,
      fullName: dbUser.full_name,
      phoneNormalized: dbUser.phone_normalized,
      role: dbUser.role_name
    }
  });
});
adminRouter.use(requireAdmin);
adminRouter.put("/auth/credentials", (req, res) => {
  const db = getDb();
  const body = req.body || {};
  const fullName = sanitizePlainText(String(body.fullName || ""), 100);
  const email = sanitizePlainText(String(body.email || ""), 120).toLowerCase();
  const rawPhone = sanitizePlainText(String(body.phone || ""), 40);
  const newPassword = String(body.newPassword || "");
  if (fullName.length < 2) {
    res.status(400).json({ error: "Full name must be at least 2 characters." });
    return;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
    res.status(400).json({ error: "Please enter a valid admin email address." });
    return;
  }
  let phoneNormalized = req.adminUser?.phoneNormalized || "+250794144738";
  if (rawPhone) {
    const phoneCheck = validateAndNormalizeRwandaPhone(rawPhone);
    if (!phoneCheck.valid || !phoneCheck.normalized) {
      res.status(400).json({ error: "Please enter a valid Rwandan phone number (e.g. 0794144738)." });
      return;
    }
    phoneNormalized = phoneCheck.normalized;
  }
  if (newPassword && newPassword.length < 6) {
    res.status(400).json({ error: "New password must be at least 6 characters long." });
    return;
  }
  let targetId = req.adminUser?.id || "";
  if (targetId === "env-admin" || !targetId) {
    const firstUser = db.prepare("SELECT id FROM users WHERE is_active = 1 ORDER BY created_at ASC LIMIT 1").get();
    if (!firstUser) {
      res.status(404).json({ error: "No database admin record available to update." });
      return;
    }
    targetId = firstUser.id;
  }
  const conflict = db.prepare("SELECT id FROM users WHERE email = ? AND id != ?").get(email, targetId);
  if (conflict) {
    res.status(400).json({ error: "Another admin account already uses this email address." });
    return;
  }
  const now = (/* @__PURE__ */ new Date()).toISOString();
  if (newPassword) {
    const passwordHash = hashPassword(newPassword);
    db.prepare(
      "UPDATE users SET full_name = ?, email = ?, phone_normalized = ?, password_hash = ?, updated_at = ? WHERE id = ?"
    ).run(fullName, email, phoneNormalized, passwordHash, now, targetId);
  } else {
    db.prepare(
      "UPDATE users SET full_name = ?, email = ?, phone_normalized = ?, updated_at = ? WHERE id = ?"
    ).run(fullName, email, phoneNormalized, now, targetId);
  }
  writeAuditLog(targetId, "ADMIN_CREDENTIALS_UPDATED", "users", targetId, {
    email,
    passwordChanged: Boolean(newPassword)
  });
  res.json({
    ok: true,
    user: {
      id: targetId,
      email,
      fullName,
      phoneNormalized,
      role: "admin"
    }
  });
});
adminRouter.get("/overview", (_req, res) => {
  const db = getDb();
  const totalProducts = db.prepare("SELECT COUNT(*) as c FROM products WHERE is_archived = 0").get().c;
  const publishedProducts = db.prepare("SELECT COUNT(*) as c FROM products WHERE is_published = 1 AND is_archived = 0").get().c;
  const unavailableProducts = db.prepare(
    "SELECT COUNT(*) as c FROM products WHERE is_archived = 0 AND availability_status IN ('unavailable', 'out_of_stock')"
  ).get().c;
  const totalRequests = db.prepare("SELECT COUNT(*) as c FROM product_requests").get().c;
  const newRequests = db.prepare("SELECT COUNT(*) as c FROM product_requests WHERE status = 'New'").get().c;
  const contactedRequests = db.prepare("SELECT COUNT(*) as c FROM product_requests WHERE status = 'Contacted'").get().c;
  const completedRequests = db.prepare("SELECT COUNT(*) as c FROM product_requests WHERE status = 'Completed'").get().c;
  const totalApplications = db.prepare("SELECT COUNT(*) as c FROM joining_applications").get().c;
  const newApplications = db.prepare("SELECT COUNT(*) as c FROM joining_applications WHERE status = 'New'").get().c;
  const referralClickCount = db.prepare("SELECT COUNT(*) as c FROM joining_applications WHERE referral_clicked = 1").get().c;
  const completedApplications = db.prepare("SELECT COUNT(*) as c FROM joining_applications WHERE status = 'Completed'").get().c;
  const totalSiteViews = db.prepare("SELECT COUNT(*) as c FROM analytics_events").get().c;
  const productViews = db.prepare("SELECT COUNT(*) as c FROM analytics_events WHERE event_type = 'product_view'").get().c;
  const customerSummary = db.prepare(
    `SELECT
         COUNT(*) as totalCustomers,
         SUM(CASE WHEN total_touchpoints > 1 THEN 1 ELSE 0 END) as repeatCustomerCount,
         SUM(CASE WHEN latest_email != '' THEN 1 ELSE 0 END) as emailsCollectedCount
       FROM (
         SELECT
           phone_normalized,
           COUNT(*) as total_touchpoints,
           COALESCE(MAX(NULLIF(email, '')), '') as latest_email
         FROM (
           SELECT phone_normalized, customer_email as email FROM product_requests
           UNION ALL
           SELECT phone_normalized, email FROM joining_applications
         )
         GROUP BY phone_normalized
       )`
  ).get();
  const funnel = computeFunnelMetrics({
    totalSiteViews,
    productViews,
    totalRequests,
    completedRequests,
    totalApplications,
    referralClickCount,
    completedApplications
  });
  const topRequestedProducts = db.prepare(
    `SELECT
         product_name_snapshot as product_name,
         COUNT(*) as request_count,
         SUM(CASE WHEN status = 'Completed' THEN 1 ELSE 0 END) as completed_count
       FROM product_requests
       GROUP BY product_name_snapshot
       ORDER BY request_count DESC, completed_count DESC
       LIMIT 5`
  ).all();
  const recentAudit = db.prepare("SELECT * FROM audit_logs ORDER BY created_at DESC LIMIT 12").all();
  res.json({
    stats: {
      totalProducts,
      publishedProducts,
      unavailableProducts,
      totalRequests,
      newRequests,
      contactedRequests,
      completedRequests,
      totalApplications,
      newApplications,
      referralClickCount,
      completedApplications,
      totalSiteViews,
      productViews,
      totalCustomers: customerSummary?.totalCustomers || 0,
      repeatCustomerCount: customerSummary?.repeatCustomerCount || 0,
      emailsCollectedCount: customerSummary?.emailsCollectedCount || 0,
      ...funnel
    },
    topRequestedProducts,
    recentAudit
  });
});
function sanitizeImageUrl(raw) {
  const val = sanitizePlainText(String(raw || ""), 300).trim();
  if (!val) return "";
  if (val.startsWith("/uploads/") || val.startsWith("/src/assets/")) return val;
  if (/^https?:\/\/[^\s]+$/i.test(val)) return val;
  return "";
}
function parseGalleryImages(raw, fallbackMain) {
  const list = [];
  const seen = /* @__PURE__ */ new Set();
  const add = (candidate) => {
    const clean = sanitizeImageUrl(candidate);
    if (clean && !seen.has(clean) && list.length < 8) {
      seen.add(clean);
      list.push(clean);
    }
  };
  if (fallbackMain) add(fallbackMain);
  if (Array.isArray(raw)) {
    for (const item of raw) add(item);
  }
  return list;
}
function syncProductGallery(db, productId, gallery) {
  db.prepare("DELETE FROM product_images WHERE product_id = ?").run(productId);
  const now = (/* @__PURE__ */ new Date()).toISOString();
  const insert = db.prepare(
    "INSERT INTO product_images (id, product_id, image_url, alt_text, sort_order, created_at) VALUES (?, ?, ?, ?, ?, ?)"
  );
  gallery.forEach((url, idx) => {
    insert.run(`pimg-${import_node_crypto4.default.randomUUID().slice(0, 8)}`, productId, url, "", idx, now);
  });
}
function getGalleryMap(db) {
  const rows = db.prepare("SELECT product_id, image_url FROM product_images ORDER BY sort_order ASC, created_at ASC").all();
  const map = /* @__PURE__ */ new Map();
  for (const r of rows) {
    const arr = map.get(r.product_id) || [];
    arr.push(r.image_url);
    map.set(r.product_id, arr);
  }
  return map;
}
adminRouter.post("/upload", upload.single("image"), (req, res) => {
  if (!req.file) {
    res.status(400).json({ error: "No valid image uploaded." });
    return;
  }
  const url = `/uploads/${req.file.filename}`;
  writeAuditLog(req.adminUser?.id || null, "IMAGE_UPLOADED", "upload", req.file.filename, { url });
  res.status(201).json({ url });
});
adminRouter.post("/uploads", upload.array("images", 8), (req, res) => {
  const files = req.files || [];
  if (files.length === 0) {
    res.status(400).json({ error: "No valid images uploaded." });
    return;
  }
  const urls = files.map((f) => `/uploads/${f.filename}`);
  writeAuditLog(req.adminUser?.id || null, "IMAGES_UPLOADED", "upload", String(urls.length), { urls });
  res.status(201).json({ urls });
});
adminRouter.get("/products", (_req, res) => {
  const db = getDb();
  const rows = db.prepare(
    `SELECT p.*, c.name_en as category_name_en, c.slug as category_slug
       FROM products p
       JOIN product_categories c ON p.category_id = c.id
       ORDER BY p.is_archived ASC, p.updated_at DESC`
  ).all();
  const galleryMap = getGalleryMap(db);
  const items = rows.map((row) => {
    const imgs = galleryMap.get(row.id) || [];
    const merged = parseGalleryImages(imgs, row.main_image);
    return { ...row, gallery_images: merged };
  });
  res.json({ items });
});
adminRouter.post("/products", (req, res) => {
  const db = getDb();
  const body = req.body || {};
  const nameEn = sanitizePlainText(String(body.name_en || ""), 160);
  const nameRw = sanitizePlainText(String(body.name_rw || nameEn), 160);
  const categoryId = sanitizePlainText(String(body.category_id || ""), 80);
  if (!nameEn || !categoryId) {
    res.status(400).json({ error: "Product name and category are required." });
    return;
  }
  const catExists = db.prepare("SELECT id FROM product_categories WHERE id = ?").get(categoryId);
  if (!catExists) {
    res.status(400).json({ error: "Invalid category selected." });
    return;
  }
  let slug = slugify(String(body.slug || nameEn));
  if (!slug) slug = `product-${Date.now()}`;
  const slugConflict = db.prepare("SELECT id FROM products WHERE slug = ?").get(slug);
  if (slugConflict) {
    slug = `${slug}-${import_node_crypto4.default.randomBytes(2).toString("hex")}`;
  }
  const priceRaw = body.price_rwf;
  const priceRwf = priceRaw === null || priceRaw === void 0 || priceRaw === "" ? null : Number(priceRaw);
  if (priceRwf !== null && (Number.isNaN(priceRwf) || priceRwf < 0)) {
    res.status(400).json({ error: "Price must be a valid positive number in RWF." });
    return;
  }
  const explicitMain = sanitizeImageUrl(body.main_image);
  const galleryImages = parseGalleryImages(body.gallery_images, explicitMain);
  const finalMainImage = explicitMain || galleryImages[0] || "";
  const now = (/* @__PURE__ */ new Date()).toISOString();
  const id = `prod-${import_node_crypto4.default.randomUUID().slice(0, 8)}`;
  db.prepare(
    `INSERT INTO products (
      id, category_id, name_en, name_rw, slug,
      short_description_en, short_description_rw,
      full_description_en, full_description_rw,
      main_image, price_rwf, currency, quantity_label,
      ingredients_en, ingredients_rw, manufacturer_info,
      classification, availability_status, verification_status,
      is_featured, is_published, is_archived,
      seo_title, seo_description, created_at, updated_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'RWF', ?, ?, ?, ?, ?, ?, ?, ?, ?, 0, ?, ?, ?, ?)`
  ).run(
    id,
    categoryId,
    nameEn,
    nameRw,
    slug,
    sanitizePlainText(String(body.short_description_en || ""), 300),
    sanitizePlainText(String(body.short_description_rw || body.short_description_en || ""), 300),
    sanitizePlainText(String(body.full_description_en || ""), 2e3),
    sanitizePlainText(String(body.full_description_rw || body.full_description_en || ""), 2e3),
    finalMainImage,
    priceRwf,
    sanitizePlainText(String(body.quantity_label || ""), 120),
    sanitizePlainText(String(body.ingredients_en || ""), 1e3),
    sanitizePlainText(String(body.ingredients_rw || ""), 1e3),
    sanitizePlainText(String(body.manufacturer_info || ""), 300),
    sanitizePlainText(String(body.classification || "nutritional_supplement"), 60),
    sanitizePlainText(String(body.availability_status || "awaiting_confirmation"), 60),
    sanitizePlainText(String(body.verification_status || "awaiting_confirmation"), 60),
    body.is_featured ? 1 : 0,
    body.is_published ? 1 : 0,
    sanitizePlainText(String(body.seo_title || `${nameEn} | NN Market Rwanda`), 160),
    sanitizePlainText(String(body.seo_description || body.short_description_en || ""), 240),
    now,
    now
  );
  syncProductGallery(db, id, parseGalleryImages(galleryImages, finalMainImage));
  writeAuditLog(req.adminUser?.id || null, "PRODUCT_CREATED", "products", id, { nameEn, slug });
  const created = db.prepare("SELECT * FROM products WHERE id = ?").get(id);
  res.status(201).json({ product: { ...created, gallery_images: parseGalleryImages(galleryImages, finalMainImage) } });
});
adminRouter.put("/products/:id", (req, res) => {
  const db = getDb();
  const id = String(req.params.id || "");
  const existing = db.prepare("SELECT * FROM products WHERE id = ?").get(id);
  if (!existing) {
    res.status(404).json({ error: "Product not found." });
    return;
  }
  const body = req.body || {};
  const nameEn = sanitizePlainText(String(body.name_en || ""), 160);
  const nameRw = sanitizePlainText(String(body.name_rw || nameEn), 160);
  const categoryId = sanitizePlainText(String(body.category_id || ""), 80);
  if (!nameEn || !categoryId) {
    res.status(400).json({ error: "Product name and category are required." });
    return;
  }
  let slug = slugify(String(body.slug || nameEn));
  if (!slug) slug = `product-${id}`;
  const conflict = db.prepare("SELECT id FROM products WHERE slug = ? AND id != ?").get(slug, id);
  if (conflict) {
    res.status(400).json({ error: "Another product already uses this URL slug." });
    return;
  }
  const priceRaw = body.price_rwf;
  const priceRwf = priceRaw === null || priceRaw === void 0 || priceRaw === "" ? null : Number(priceRaw);
  if (priceRwf !== null && (Number.isNaN(priceRwf) || priceRwf < 0)) {
    res.status(400).json({ error: "Price must be a valid positive number in RWF." });
    return;
  }
  const explicitMain = sanitizeImageUrl(body.main_image);
  const hasGalleryField = Array.isArray(body.gallery_images);
  const galleryImages = parseGalleryImages(body.gallery_images, explicitMain);
  const finalMainImage = explicitMain || galleryImages[0] || "";
  const now = (/* @__PURE__ */ new Date()).toISOString();
  db.prepare(
    `UPDATE products SET
      category_id = ?, name_en = ?, name_rw = ?, slug = ?,
      short_description_en = ?, short_description_rw = ?,
      full_description_en = ?, full_description_rw = ?,
      main_image = ?, price_rwf = ?, quantity_label = ?,
      ingredients_en = ?, ingredients_rw = ?, manufacturer_info = ?,
      classification = ?, availability_status = ?, verification_status = ?,
      is_featured = ?, is_published = ?, is_archived = ?,
      seo_title = ?, seo_description = ?, updated_at = ?
     WHERE id = ?`
  ).run(
    categoryId,
    nameEn,
    nameRw,
    slug,
    sanitizePlainText(String(body.short_description_en || ""), 300),
    sanitizePlainText(String(body.short_description_rw || body.short_description_en || ""), 300),
    sanitizePlainText(String(body.full_description_en || ""), 2e3),
    sanitizePlainText(String(body.full_description_rw || body.full_description_en || ""), 2e3),
    finalMainImage,
    priceRwf,
    sanitizePlainText(String(body.quantity_label || ""), 120),
    sanitizePlainText(String(body.ingredients_en || ""), 1e3),
    sanitizePlainText(String(body.ingredients_rw || ""), 1e3),
    sanitizePlainText(String(body.manufacturer_info || ""), 300),
    sanitizePlainText(String(body.classification || "nutritional_supplement"), 60),
    sanitizePlainText(String(body.availability_status || "awaiting_confirmation"), 60),
    sanitizePlainText(String(body.verification_status || "awaiting_confirmation"), 60),
    body.is_featured ? 1 : 0,
    body.is_published ? 1 : 0,
    body.is_archived ? 1 : 0,
    sanitizePlainText(String(body.seo_title || `${nameEn} | NN Market Rwanda`), 160),
    sanitizePlainText(String(body.seo_description || ""), 240),
    now,
    id
  );
  if (hasGalleryField) {
    syncProductGallery(db, id, parseGalleryImages(galleryImages, finalMainImage));
  }
  writeAuditLog(req.adminUser?.id || null, "PRODUCT_UPDATED", "products", id, { nameEn, slug });
  const updated = db.prepare("SELECT * FROM products WHERE id = ?").get(id);
  const savedGallery = db.prepare("SELECT image_url FROM product_images WHERE product_id = ? ORDER BY sort_order ASC").all(id).map((r) => r.image_url);
  res.json({ product: { ...updated, gallery_images: parseGalleryImages(savedGallery, finalMainImage) } });
});
adminRouter.delete("/products/:id", (req, res) => {
  const db = getDb();
  const id = String(req.params.id || "");
  const existing = db.prepare("SELECT id, name_en FROM products WHERE id = ?").get(id);
  if (!existing) {
    res.status(404).json({ error: "Product not found." });
    return;
  }
  const reqCount = db.prepare("SELECT COUNT(*) as c FROM product_requests WHERE product_id = ?").get(id).c;
  if (reqCount > 0) {
    db.prepare("UPDATE products SET is_archived = 1, is_published = 0, updated_at = ? WHERE id = ?").run(
      (/* @__PURE__ */ new Date()).toISOString(),
      id
    );
    writeAuditLog(req.adminUser?.id || null, "PRODUCT_ARCHIVED", "products", id, { reason: "has_requests" });
    res.json({ ok: true, archived: true });
    return;
  }
  db.prepare("DELETE FROM products WHERE id = ?").run(id);
  writeAuditLog(req.adminUser?.id || null, "PRODUCT_DELETED", "products", id, { name: existing.name_en });
  res.json({ ok: true, deleted: true });
});
adminRouter.get("/categories", (_req, res) => {
  const db = getDb();
  const items = db.prepare(
    `SELECT c.*, COUNT(p.id) as product_count
       FROM product_categories c
       LEFT JOIN products p ON p.category_id = c.id AND p.is_archived = 0
       GROUP BY c.id
       ORDER BY c.sort_order ASC, c.name_en ASC`
  ).all();
  res.json({ items });
});
adminRouter.post("/categories", (req, res) => {
  const db = getDb();
  const body = req.body || {};
  const nameEn = sanitizePlainText(String(body.name_en || ""), 100);
  const nameRw = sanitizePlainText(String(body.name_rw || nameEn), 100);
  if (!nameEn) {
    res.status(400).json({ error: "Category name is required." });
    return;
  }
  const slug = slugify(String(body.slug || nameEn)) || `cat-${Date.now()}`;
  const conflict = db.prepare("SELECT id FROM product_categories WHERE slug = ?").get(slug);
  if (conflict) {
    res.status(400).json({ error: "Category slug already exists." });
    return;
  }
  const id = `cat-${import_node_crypto4.default.randomUUID().slice(0, 8)}`;
  const now = (/* @__PURE__ */ new Date()).toISOString();
  db.prepare(
    `INSERT INTO product_categories (id, name_en, name_rw, slug, description_en, description_rw, sort_order, is_active, created_at, updated_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
  ).run(
    id,
    nameEn,
    nameRw,
    slug,
    sanitizePlainText(String(body.description_en || ""), 400),
    sanitizePlainText(String(body.description_rw || ""), 400),
    Number(body.sort_order || 0),
    body.is_active === false ? 0 : 1,
    now,
    now
  );
  writeAuditLog(req.adminUser?.id || null, "CATEGORY_CREATED", "product_categories", id, { nameEn });
  res.status(201).json({ category: db.prepare("SELECT * FROM product_categories WHERE id = ?").get(id) });
});
adminRouter.put("/categories/:id", (req, res) => {
  const db = getDb();
  const id = String(req.params.id || "");
  const body = req.body || {};
  const nameEn = sanitizePlainText(String(body.name_en || ""), 100);
  const nameRw = sanitizePlainText(String(body.name_rw || nameEn), 100);
  if (!nameEn) {
    res.status(400).json({ error: "Category name is required." });
    return;
  }
  const slug = slugify(String(body.slug || nameEn));
  const conflict = db.prepare("SELECT id FROM product_categories WHERE slug = ? AND id != ?").get(slug, id);
  if (conflict) {
    res.status(400).json({ error: "Category slug already exists." });
    return;
  }
  db.prepare(
    `UPDATE product_categories SET name_en = ?, name_rw = ?, slug = ?, description_en = ?, description_rw = ?, sort_order = ?, is_active = ?, updated_at = ?
     WHERE id = ?`
  ).run(
    nameEn,
    nameRw,
    slug,
    sanitizePlainText(String(body.description_en || ""), 400),
    sanitizePlainText(String(body.description_rw || ""), 400),
    Number(body.sort_order || 0),
    body.is_active === false ? 0 : 1,
    (/* @__PURE__ */ new Date()).toISOString(),
    id
  );
  writeAuditLog(req.adminUser?.id || null, "CATEGORY_UPDATED", "product_categories", id, { nameEn });
  res.json({ category: db.prepare("SELECT * FROM product_categories WHERE id = ?").get(id) });
});
adminRouter.delete("/categories/:id", (req, res) => {
  const db = getDb();
  const id = String(req.params.id || "");
  const prodCount = db.prepare("SELECT COUNT(*) as c FROM products WHERE category_id = ?").get(id).c;
  if (prodCount > 0) {
    res.status(400).json({ error: "Reassign or archive products in this category before deleting it." });
    return;
  }
  db.prepare("DELETE FROM product_categories WHERE id = ?").run(id);
  writeAuditLog(req.adminUser?.id || null, "CATEGORY_DELETED", "product_categories", id, {});
  res.json({ ok: true });
});
adminRouter.get("/requests", (req, res) => {
  const db = getDb();
  const q = sanitizePlainText(String(req.query.q || ""), 100).toLowerCase();
  const status = sanitizePlainText(String(req.query.status || ""), 40);
  const where = ["1=1"];
  const params = [];
  if (status && status !== "all") {
    where.push("status = ?");
    params.push(status);
  }
  if (q) {
    where.push(
      "(LOWER(reference_code) LIKE ? OR LOWER(customer_name) LIKE ? OR LOWER(phone_normalized) LIKE ? OR LOWER(customer_email) LIKE ? OR LOWER(product_name_snapshot) LIKE ?)"
    );
    const p = `%${q}%`;
    params.push(p, p, p, p, p);
  }
  const rows = db.prepare(`SELECT * FROM product_requests WHERE ${where.join(" AND ")} ORDER BY created_at DESC LIMIT 200`).all(...params);
  const enriched = rows.map((row) => ({
    ...row,
    whatsapp_customer_url: buildWhatsAppUrl(
      row.phone_normalized,
      `Hello ${row.customer_name}, this is NN Market Rwanda following up on your request ${row.reference_code} (${row.product_name_snapshot}).`
    )
  }));
  res.json({ items: enriched });
});
adminRouter.patch("/requests/:id", (req, res) => {
  const db = getDb();
  const id = String(req.params.id || "");
  const body = req.body || {};
  const allowedStatuses = ["New", "Contacted", "Processing", "Completed", "Cancelled"];
  const status = String(body.status || "");
  if (!allowedStatuses.includes(status)) {
    res.status(400).json({ error: "Invalid status." });
    return;
  }
  const internalNotes = sanitizePlainText(String(body.internal_notes ?? ""), 2e3);
  const now = (/* @__PURE__ */ new Date()).toISOString();
  const existing = db.prepare("SELECT id FROM product_requests WHERE id = ?").get(id);
  if (!existing) {
    res.status(404).json({ error: "Request not found." });
    return;
  }
  db.prepare("UPDATE product_requests SET status = ?, internal_notes = ?, updated_at = ? WHERE id = ?").run(
    status,
    internalNotes,
    now,
    id
  );
  writeAuditLog(req.adminUser?.id || null, "REQUEST_STATUS_UPDATED", "product_requests", id, { status });
  res.json({ item: db.prepare("SELECT * FROM product_requests WHERE id = ?").get(id) });
});
adminRouter.get("/applications", (req, res) => {
  const db = getDb();
  const q = sanitizePlainText(String(req.query.q || ""), 100).toLowerCase();
  const status = sanitizePlainText(String(req.query.status || ""), 60);
  const where = ["1=1"];
  const params = [];
  if (status && status !== "all") {
    where.push("status = ?");
    params.push(status);
  }
  if (q) {
    where.push("(LOWER(reference_code) LIKE ? OR LOWER(full_name) LIKE ? OR LOWER(phone_normalized) LIKE ? OR LOWER(email) LIKE ?)");
    const p = `%${q}%`;
    params.push(p, p, p, p);
  }
  const rows = db.prepare(`SELECT * FROM joining_applications WHERE ${where.join(" AND ")} ORDER BY created_at DESC LIMIT 200`).all(...params);
  const enriched = rows.map((row) => ({
    ...row,
    whatsapp_customer_url: buildWhatsAppUrl(
      row.phone_normalized,
      `Hello ${row.full_name}, this is NN Market Rwanda following up on your N-Nutrition joining inquiry (${row.reference_code}).`
    )
  }));
  res.json({ items: enriched });
});
adminRouter.patch("/applications/:id", (req, res) => {
  const db = getDb();
  const id = String(req.params.id || "");
  const body = req.body || {};
  const allowedStatuses = [
    "New",
    "Contacted",
    "Referral link shared",
    "External application submitted",
    "Completed",
    "Not proceeding"
  ];
  const status = String(body.status || "");
  if (!allowedStatuses.includes(status)) {
    res.status(400).json({ error: "Invalid status." });
    return;
  }
  const internalNotes = sanitizePlainText(String(body.internal_notes ?? ""), 2e3);
  const now = (/* @__PURE__ */ new Date()).toISOString();
  const existing = db.prepare("SELECT id FROM joining_applications WHERE id = ?").get(id);
  if (!existing) {
    res.status(404).json({ error: "Application not found." });
    return;
  }
  db.prepare("UPDATE joining_applications SET status = ?, internal_notes = ?, updated_at = ? WHERE id = ?").run(
    status,
    internalNotes,
    now,
    id
  );
  writeAuditLog(req.adminUser?.id || null, "APPLICATION_STATUS_UPDATED", "joining_applications", id, { status });
  res.json({ item: db.prepare("SELECT * FROM joining_applications WHERE id = ?").get(id) });
});
adminRouter.get("/customers", (req, res) => {
  const db = getDb();
  const q = sanitizePlainText(String(req.query.q || ""), 100).toLowerCase();
  let sql = `SELECT
       phone_normalized,
       MAX(name) as latest_name,
       COALESCE(MAX(NULLIF(email, '')), '') as latest_email,
       SUM(req_cnt) as request_count,
       SUM(app_cnt) as application_count,
       MAX(marketing_opt_in) as marketing_opt_in,
       MAX(last_seen) as last_activity
     FROM (
       SELECT phone_normalized, customer_name as name, customer_email as email, 1 as req_cnt, 0 as app_cnt, consent_marketing as marketing_opt_in, created_at as last_seen
       FROM product_requests
       UNION ALL
       SELECT phone_normalized, full_name as name, email, 0 as req_cnt, 1 as app_cnt, consent_marketing as marketing_opt_in, created_at as last_seen
       FROM joining_applications
     )
     GROUP BY phone_normalized`;
  const params = [];
  if (q) {
    sql = `SELECT * FROM (${sql}) WHERE LOWER(latest_name) LIKE ? OR LOWER(phone_normalized) LIKE ? OR LOWER(latest_email) LIKE ?`;
    const pattern = `%${q}%`;
    params.push(pattern, pattern, pattern);
  }
  sql += " ORDER BY last_activity DESC";
  const rows = db.prepare(sql).all(...params);
  res.json({ items: rows });
});
adminRouter.delete("/customers/:phone", (req, res) => {
  const db = getDb();
  const rawPhone = decodeURIComponent(String(req.params.phone || ""));
  const check = validateAndNormalizeRwandaPhone(rawPhone);
  if (!check.valid || !check.normalized) {
    res.status(400).json({ error: "Invalid customer phone identifier." });
    return;
  }
  const deletedRequests = db.prepare("DELETE FROM product_requests WHERE phone_normalized = ?").run(check.normalized).changes;
  const deletedApplications = db.prepare("DELETE FROM joining_applications WHERE phone_normalized = ?").run(check.normalized).changes;
  if (deletedRequests === 0 && deletedApplications === 0) {
    res.status(404).json({ error: "Customer record not found." });
    return;
  }
  const phoneHash = hashIp(check.normalized);
  writeAuditLog(req.adminUser?.id || null, "CUSTOMER_DATA_DELETED", "customers", phoneHash, {
    deletedRequests,
    deletedApplications
  });
  res.json({ ok: true, deletedRequests, deletedApplications });
});
adminRouter.get("/content", (_req, res) => {
  const db = getDb();
  const items = db.prepare("SELECT * FROM website_content ORDER BY section ASC, key ASC").all();
  res.json({ items });
});
adminRouter.put("/content/:key", (req, res) => {
  const db = getDb();
  const key = sanitizePlainText(String(req.params.key || ""), 80);
  const body = req.body || {};
  const existing = db.prepare("SELECT * FROM website_content WHERE key = ?").get(key);
  if (!existing) {
    res.status(404).json({ error: "Content block not found." });
    return;
  }
  const allowedVerif = ["verified", "awaiting_confirmation", "not_available"];
  const verificationStatus = allowedVerif.includes(String(body.verification_status)) ? String(body.verification_status) : "awaiting_confirmation";
  db.prepare(
    `UPDATE website_content
     SET title_en = ?, title_rw = ?, body_en = ?, body_rw = ?, verification_status = ?, updated_at = ?
     WHERE key = ?`
  ).run(
    sanitizePlainText(String(body.title_en || ""), 240),
    sanitizePlainText(String(body.title_rw || ""), 240),
    sanitizePlainText(String(body.body_en || ""), 6e3),
    sanitizePlainText(String(body.body_rw || ""), 6e3),
    verificationStatus,
    (/* @__PURE__ */ new Date()).toISOString(),
    key
  );
  writeAuditLog(req.adminUser?.id || null, "CONTENT_UPDATED", "website_content", key, { verificationStatus });
  res.json({ item: db.prepare("SELECT * FROM website_content WHERE key = ?").get(key) });
});
adminRouter.get("/faqs", (_req, res) => {
  const db = getDb();
  const items = db.prepare("SELECT * FROM faqs ORDER BY scope ASC, sort_order ASC").all();
  res.json({ items });
});
adminRouter.post("/faqs", (req, res) => {
  const db = getDb();
  const body = req.body || {};
  const qEn = sanitizePlainText(String(body.question_en || ""), 300);
  const aEn = sanitizePlainText(String(body.answer_en || ""), 2e3);
  if (!qEn || !aEn) {
    res.status(400).json({ error: "Question and answer in English are required." });
    return;
  }
  const id = `faq-${import_node_crypto4.default.randomUUID().slice(0, 8)}`;
  const now = (/* @__PURE__ */ new Date()).toISOString();
  db.prepare(
    `INSERT INTO faqs (id, scope, product_id, question_en, question_rw, answer_en, answer_rw, sort_order, is_published, created_at, updated_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
  ).run(
    id,
    ["general", "joining", "product"].includes(String(body.scope)) ? String(body.scope) : "general",
    body.product_id ? String(body.product_id) : null,
    qEn,
    sanitizePlainText(String(body.question_rw || qEn), 300),
    aEn,
    sanitizePlainText(String(body.answer_rw || aEn), 2e3),
    Number(body.sort_order || 10),
    body.is_published === false ? 0 : 1,
    now,
    now
  );
  writeAuditLog(req.adminUser?.id || null, "FAQ_CREATED", "faqs", id, {});
  res.status(201).json({ item: db.prepare("SELECT * FROM faqs WHERE id = ?").get(id) });
});
adminRouter.put("/faqs/:id", (req, res) => {
  const db = getDb();
  const id = String(req.params.id || "");
  const body = req.body || {};
  const qEn = sanitizePlainText(String(body.question_en || ""), 300);
  const aEn = sanitizePlainText(String(body.answer_en || ""), 2e3);
  if (!qEn || !aEn) {
    res.status(400).json({ error: "Question and answer in English are required." });
    return;
  }
  db.prepare(
    `UPDATE faqs
     SET scope = ?, question_en = ?, question_rw = ?, answer_en = ?, answer_rw = ?, sort_order = ?, is_published = ?, updated_at = ?
     WHERE id = ?`
  ).run(
    ["general", "joining", "product"].includes(String(body.scope)) ? String(body.scope) : "general",
    qEn,
    sanitizePlainText(String(body.question_rw || qEn), 300),
    aEn,
    sanitizePlainText(String(body.answer_rw || aEn), 2e3),
    Number(body.sort_order || 10),
    body.is_published === false ? 0 : 1,
    (/* @__PURE__ */ new Date()).toISOString(),
    id
  );
  writeAuditLog(req.adminUser?.id || null, "FAQ_UPDATED", "faqs", id, {});
  res.json({ item: db.prepare("SELECT * FROM faqs WHERE id = ?").get(id) });
});
adminRouter.delete("/faqs/:id", (req, res) => {
  const db = getDb();
  const id = String(req.params.id || "");
  db.prepare("DELETE FROM faqs WHERE id = ?").run(id);
  writeAuditLog(req.adminUser?.id || null, "FAQ_DELETED", "faqs", id, {});
  res.json({ ok: true });
});
adminRouter.get("/settings", (_req, res) => {
  const db = getDb();
  const rows = db.prepare("SELECT key, value, is_private FROM website_settings").all();
  const settings = {};
  for (const r of rows) {
    settings[r.key] = r.value;
  }
  res.json({ settings });
});
adminRouter.put("/settings", (req, res) => {
  const db = getDb();
  const body = req.body?.settings || req.body || {};
  if (typeof body.n_nutrition_referral_url === "string") {
    const urlCheck = validateExternalReferralUrl(body.n_nutrition_referral_url);
    if (!urlCheck.valid) {
      res.status(400).json({ error: urlCheck.error || "Invalid referral URL." });
      return;
    }
    body.n_nutrition_referral_url = urlCheck.normalized;
  }
  for (const phoneKey of ["agent_phone", "agent_whatsapp"]) {
    if (typeof body[phoneKey] === "string" && body[phoneKey].trim().length > 0) {
      const check = validateAndNormalizeRwandaPhone(String(body[phoneKey]));
      if (!check.valid || !check.normalized) {
        res.status(400).json({ error: `Invalid Rwandan phone number for ${phoneKey}.` });
        return;
      }
      body[phoneKey] = check.normalized;
    }
  }
  const now = (/* @__PURE__ */ new Date()).toISOString();
  const privateKeys = /* @__PURE__ */ new Set([
    "agent_phone",
    "agent_whatsapp",
    "business_email",
    "n_nutrition_referral_url"
  ]);
  const upsert = db.prepare(`
    INSERT INTO website_settings (key, value, is_private, updated_at)
    VALUES (?, ?, ?, ?)
    ON CONFLICT(key) DO UPDATE SET value = excluded.value, is_private = excluded.is_private, updated_at = excluded.updated_at
  `);
  for (const [k, rawVal] of Object.entries(body)) {
    const cleanKey = sanitizePlainText(k, 80);
    if (!cleanKey) continue;
    const val = typeof rawVal === "string" ? rawVal.trim().slice(0, 1e3) : String(rawVal ?? "");
    upsert.run(cleanKey, val, privateKeys.has(cleanKey) ? 1 : 0, now);
  }
  writeAuditLog(req.adminUser?.id || null, "SETTINGS_UPDATED", "website_settings", "global", {
    keys: Object.keys(body)
  });
  res.json({ ok: true });
});
var admin_default = adminRouter;

// server/seo.ts
function escapeXml(str) {
  return (str || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;");
}
function getBaseUrl(req) {
  if (process.env.APP_URL && process.env.APP_URL !== "MY_APP_URL") {
    return process.env.APP_URL.replace(/\/$/, "");
  }
  const proto = req.headers["x-forwarded-proto"] || req.protocol || "http";
  const host = req.headers["x-forwarded-host"] || req.get("host") || "localhost:3000";
  return `${proto}://${host}`;
}
function handleRobotsTxt(req, res) {
  const baseUrl = getBaseUrl(req);
  const content = [
    "User-agent: *",
    "Allow: /",
    "Disallow: /admin",
    "Disallow: /api/",
    "Disallow: /request/confirmed",
    "Disallow: /join/confirmed",
    "",
    `Sitemap: ${baseUrl}/sitemap.xml`,
    ""
  ].join("\n");
  res.type("text/plain").send(content);
}
function handleSitemapXml(req, res) {
  const db = getDb();
  const baseUrl = getBaseUrl(req);
  const today = (/* @__PURE__ */ new Date()).toISOString().split("T")[0];
  const staticPaths = [
    { path: "/", priority: "1.0", changefreq: "weekly" },
    { path: "/products", priority: "0.9", changefreq: "daily" },
    { path: "/join", priority: "0.9", changefreq: "weekly" },
    { path: "/join/requirements", priority: "0.8", changefreq: "monthly" },
    { path: "/join/how-it-works", priority: "0.8", changefreq: "monthly" },
    { path: "/faq", priority: "0.7", changefreq: "monthly" },
    { path: "/about", priority: "0.7", changefreq: "monthly" },
    { path: "/contact", priority: "0.6", changefreq: "monthly" },
    { path: "/privacy-policy", priority: "0.4", changefreq: "yearly" },
    { path: "/terms", priority: "0.4", changefreq: "yearly" }
  ];
  const categories = db.prepare("SELECT slug, updated_at FROM product_categories WHERE is_active = 1").all();
  const products = db.prepare("SELECT slug, updated_at FROM products WHERE is_published = 1 AND is_archived = 0").all();
  const urls = [];
  for (const item of staticPaths) {
    urls.push(
      `  <url>
    <loc>${escapeXml(baseUrl + item.path)}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${item.changefreq}</changefreq>
    <priority>${item.priority}</priority>
  </url>`
    );
  }
  for (const cat of categories) {
    const lastmod = (cat.updated_at || today).split("T")[0];
    urls.push(
      `  <url>
    <loc>${escapeXml(`${baseUrl}/categories/${cat.slug}`)}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>`
    );
  }
  for (const prod of products) {
    const lastmod = (prod.updated_at || today).split("T")[0];
    urls.push(
      `  <url>
    <loc>${escapeXml(`${baseUrl}/products/${prod.slug}`)}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.85</priority>
  </url>`
    );
  }
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join("\n")}
</urlset>
`;
  res.type("application/xml").send(xml);
}

// server/app.ts
function createApp() {
  const app = (0, import_express3.default)();
  app.set("trust proxy", true);
  app.use((_req, res, next) => {
    res.setHeader("X-Content-Type-Options", "nosniff");
    res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
    next();
  });
  app.use(import_express3.default.json({ limit: "2mb" }));
  app.get("/api/health", (_req, res) => {
    res.json({ ok: true });
  });
  app.use(async (_req, _res, next) => {
    try {
      await ensureDbReady();
      next();
    } catch (err) {
      next(err);
    }
  });
  let uploadsDir = process.env.VERCEL ? import_node_path3.default.resolve("/tmp", "uploads") : import_node_path3.default.resolve(process.cwd(), "public", "uploads");
  try {
    import_node_fs3.default.mkdirSync(uploadsDir, { recursive: true });
  } catch {
    uploadsDir = import_node_path3.default.resolve("/tmp", "uploads");
    try {
      import_node_fs3.default.mkdirSync(uploadsDir, { recursive: true });
    } catch {
    }
  }
  app.use("/uploads", import_express3.default.static(uploadsDir, { maxAge: "7d" }));
  const srcAssetsDir = import_node_path3.default.resolve(process.cwd(), "src", "assets");
  if (import_node_fs3.default.existsSync(srcAssetsDir)) {
    app.use("/src/assets", import_express3.default.static(srcAssetsDir, { maxAge: "7d" }));
  }
  app.get("/robots.txt", handleRobotsTxt);
  app.get("/sitemap.xml", handleSitemapXml);
  app.use("/api/public", public_default);
  app.use("/api/admin", admin_default);
  app.use("/api", (_req, res) => {
    res.status(404).json({ error: "API endpoint not found" });
  });
  app.use((err, _req, res, _next) => {
    const isClientUploadError = err.name === "MulterError" || /allowed|upload path/i.test(err.message || "");
    const status = err.status || err.statusCode || (isClientUploadError ? 400 : 500);
    if (status >= 500) {
      console.error("Server error:", err);
    }
    res.status(status).json({ error: err.message || "Request error" });
  });
  return app;
}

// server/vercel-handler.ts
var appInstance = null;
async function handler(req, res) {
  await ensureDbReady();
  if (!appInstance) {
    appInstance = createApp();
  }
  return appInstance(req, res);
}
