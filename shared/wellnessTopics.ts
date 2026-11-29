import type { Product } from '../src/types';

export interface WellnessTopicFaq {
  question_en: string;
  question_rw: string;
  answer_en: string;
  answer_rw: string;
}

export interface WellnessTopic {
  slug: string;
  categorySlug: string;
  title_en: string;
  title_rw: string;
  shortLabel_en: string;
  shortLabel_rw: string;
  seoTitle: string;
  seoDescription: string;
  summary_en: string;
  summary_rw: string;
  guidance_en: string;
  guidance_rw: string;
  commonSearches_en: string[];
  commonSearches_rw: string[];
  productSlugs: string[];
  faqs: WellnessTopicFaq[];
}

export const WELLNESS_TOPICS: WellnessTopic[] = [
  {
    slug: 'daily-nutrition',
    categorySlug: 'nutrition',
    title_en: 'Daily Nutrition & Cellular Wellness Supplements in Rwanda',
    title_rw: 'Imirire ya Buri Munsi n’Inyunganiramubiri mu Rwanda',
    shortLabel_en: 'Daily Nutrition',
    shortLabel_rw: 'Imirire ya Buri Munsi',
    seoTitle: 'Daily Nutrition Supplements in Rwanda (Chlorophyll, Omega 3, Collagen) | NN Market Rwanda',
    seoDescription:
      'Explore N-Nutrition daily nutrition supplements in Rwanda: Liquid Chlorophyll, Omega 3 Heart Health, and Multi Collagen with clear RWF prices.',
    summary_en:
      'Explore plant-derived daily nutrition supplements in Rwanda including Nutri Liquid Chlorophyll, purified Omega 3 Heart Health softgels, and 5-type Collagen Premium capsules.',
    summary_rw:
      'Reba inyunganiramubiri z’imirire ya buri munsi mu Rwanda zirimo Nutri Liquid Chlorophyll, Omega 3 Heart Health na Collagen Premium hamwe n’ibiciro muri RWF.',
    guidance_en:
      'People searching for daily nutrition support for low energy, blood cleansing, heart wellness, joints, skin hydration, and balanced cellular intake can review full ingredient labels and RWF prices below. Supplements complement meals and do not replace medical care.',
    guidance_rw:
      'Abashaka ubufasha ku mirire ya buri munsi, kongera amaraso, umuvuduko w’amaraso, ingingo n’uruhu bashobora kureba ibirimo buri gicuruzwa n’igiciro cyacyo muri RWF. Ntabwo bisimbura imiti yo kwa muganga.',
    commonSearches_en: [
      'Liquid chlorophyll blood detox Rwanda',
      'Omega 3 heart and cholesterol support Kigali',
      'Multi collagen joints, cartilage, hair & skin',
      'Daily antioxidant and cellular nutrition',
    ],
    commonSearches_rw: [
      'Kongera amaraso no gukura imyanda mu mubiri',
      'Omega 3 irinda umutima n’ibinure mu maraso',
      'Collagen y’ingingo, amagufa n’uruhu',
    ],
    productSlugs: ['nutri-liquid-chlorophyll', 'omega-3-heart-health', 'collagen-premium'],
    faqs: [
      {
        question_en: 'What daily nutrition products are available at NN Market Rwanda?',
        question_rw: 'Ni izihe nyunganiramubiri z’imirire ya buri munsi ziboneka kuri NN Market Rwanda?',
        answer_en:
          'We carry Nutri Liquid Chlorophyll (25,000 RWF), Omega 3 Heart Health 100 softgels (28,000 RWF), and Collagen Premium 60 capsules (35,000 RWF).',
        answer_rw:
          'Haboneka Nutri Liquid Chlorophyll (25,000 RWF), Omega 3 Heart Health (28,000 RWF) na Collagen Premium (35,000 RWF).',
      },
      {
        question_en: 'Are these supplements prescription medicines for treating diseases?',
        question_rw: 'Ese izi nyunganiramubiri ni imiti ivura indwara zo kwa muganga?',
        answer_en:
          'No. They are nutritional supplements intended to support daily dietary wellness alongside balanced nutrition. Consult a licensed clinician for medical diagnosis or treatment.',
        answer_rw:
          'Oya. Ni inyunganiramubiri zunganira imirire myiza ya buri munsi. Banza ugishe inama muganga ku ndwara zihariye.',
      },
    ],
  },
  {
    slug: 'digestive-wellness',
    categorySlug: 'digestive-wellness',
    title_en: 'Digestive Wellness, Constipation Relief & Colon Cleanse in Rwanda',
    title_rw: 'Ubuzima bw’Igogora, Kwituma Impatwe n’Isuku y’Amara mu Rwanda',
    shortLabel_en: 'Digestive Wellness',
    shortLabel_rw: 'Ubuzima bw’Igogora',
    seoTitle: 'Digestive Wellness & Colon Cleanse Capsules in Rwanda | NN Market Rwanda',
    seoDescription:
      'Discover herbal digestive wellness options in Rwanda including Colon Cleanse Advance Formula, Liquid Chlorophyll, and Turmeric Ginger Lemon Tea with RWF pricing.',
    summary_en:
      'Review herbal digestive support options in Rwanda crafted for comfortable bowel regularity, occasional constipation relief, bloating comfort, and gentle gut cleansing.',
    summary_rw:
      'Reba inyunganiramubiri zifasha mu igogora rinoze, kurinda kwituma impatwe, gusukura amara no korohereza igifu mu Rwanda.',
    guidance_en:
      'Colon Cleanse Capsule (Advance Formula, 30 capsules) is paired in everyday routines with adequate clean water, warm Golden Defense turmeric-ginger tea, and plant chlorophyll drops. Seek medical attention for persistent abdominal pain or severe digestive symptoms.',
    guidance_rw:
      'Colon Cleanse (ibinini 30) ikoreshwa hamwe no kunywa amazi menshi, icyayi cya Golden Defense n’igitonyanga cya Chlorophyll. Niba ufite uburibwe budashira mu nda, jya kwa muganga.',
    commonSearches_en: [
      'Constipation & irregular digestion support Rwanda',
      'Colon cleanse botanical capsules Kigali',
      'Bloating, gas & stomach comfort herbal options',
      'Gentle gut detox & weight balance routine',
    ],
    commonSearches_rw: [
      'Kwituma impatwe n’isuku y’amara',
      'Igifu kitanoza igogora no kubyimba inda',
      'Kuringaniza ibiro hamwe no kunywa amazi',
    ],
    productSlugs: ['colon-cleanse', 'nutri-liquid-chlorophyll', 'golden-defense-tea'],
    faqs: [
      {
        question_en: 'Which product supports occasional constipation and gut cleansing?',
        question_rw: 'Ni ikihe gicuruzwa gifasha ku kibazo cyo kwituma impatwe n’isuku y’amara?',
        answer_en:
          'Colon Cleanse Capsule Advance Formula (3x10 capsules, 24,000 RWF) is formulated to support regular elimination and digestive comfort when taken with sufficient water.',
        answer_rw:
          'Colon Cleanse Capsule (ibinini 30, 24,000 RWF) yifashishwa mu gusukura amara no kurinda kwituma impatwe hamwe no kunywa amazi ahagije.',
      },
      {
        question_en: 'Can I combine digestive tea with Colon Cleanse?',
        question_rw: 'Ese nshobora kunywa icyayi cya Golden Defense hamwe na Colon Cleanse?',
        answer_en:
          'Many adults take warm Golden Defense Tea (turmeric, ginger, and lemon) in the morning alongside adequate hydration. Ask a healthcare provider if you take regular medications.',
        answer_rw:
          'Abantu benshi banywa icyayi cya Golden Defense mu gitondo kuko kirimo tangawizi n’indimu. Vugana na muganga niba usanzwe ufata indi miti.',
      },
    ],
  },
  {
    slug: 'herbal-infusions',
    categorySlug: 'herbal-infusions',
    title_en: 'Herbal Infusions: Turmeric, Ginger & Lemon Tea in Rwanda',
    title_rw: 'Icyayi cy’Ibimera (Turmeric, Tangawizi n’Indimu) mu Rwanda',
    shortLabel_en: 'Herbal Infusions',
    shortLabel_rw: 'Icyayi cy’Ibimera',
    seoTitle: 'Golden Defense Herbal Tea (Turmeric + Ginger + Lemon) in Rwanda | NN Market Rwanda',
    seoDescription:
      'Explore additive-free Golden Defense Turmeric, Ginger & Lemon herbal infusion tea (60 tea bags, 18,000 RWF) in Kigali and across Rwanda.',
    summary_en:
      'Pure botanical herbal infusions blending turmeric curcumin, ginger root, and natural lemon for morning vitality, antioxidant intake, and everyday comfort.',
    summary_rw:
      'Icyayi cy’ibimera karemano kirimo turmeric, tangawizi n’indimu gitanga imbaraga za mu gitondo n’ubufasha ku budahangarwa.',
    guidance_en:
      'Golden Defense Tea comes in a 60-bag resealable pouch with zero trans fats and no synthetic additives—ideal for households in Kigali and across Rwanda looking for a warming daily wellness drink.',
    guidance_rw:
      'Icyayi cya Golden Defense gifite udufuka 60 kandi nta byongerwamo bya shimi birimo—cyiza mu rugo buri munsi mu gitondo cyangwa nimugoroba.',
    commonSearches_en: [
      'Turmeric ginger lemon tea Rwanda',
      'Antioxidant herbal tea Kigali',
      'Morning wellness drink without additives',
      'Natural warming ginger infusion',
    ],
    commonSearches_rw: [
      'Icyayi cya turmeric na tangawizi mu Rwanda',
      'Icyayi cyongera imbaraga mu gitondo',
      'Icyayi cy’ibimera kidafite shimi',
    ],
    productSlugs: ['golden-defense-tea', 'nutri-vitamin-c-zinc'],
    faqs: [
      {
        question_en: 'How many tea bags are inside Golden Defense Tea?',
        question_rw: 'Mu gipfunyika cya Golden Defense Tea habamo udufuka tungahe?',
        answer_en: 'Each resealable pouch contains 60 herbal tea bags of turmeric, ginger, and lemon for 18,000 RWF.',
        answer_rw: 'Buri gipfunyika kirimo udufuka 60 tw’icyayi ku giciro cya 18,000 RWF.',
      },
    ],
  },
  {
    slug: 'immune-mineral-essentials',
    categorySlug: 'immune-minerals',
    title_en: 'Immune Defense, Chronic Inflammation & Essential Minerals in Rwanda',
    title_rw: 'Ubudahangarwa, Kurwanya Ibibyimbye n’Imyunyu Ngugu mu Rwanda',
    shortLabel_en: 'Immune & Mineral Essentials',
    shortLabel_rw: 'Ubudahangarwa n’Imyunyu Ngugu',
    seoTitle: 'Vitamin C + Zinc & Magnesium B100 Supplements in Rwanda | NN Market Rwanda',
    seoDescription:
      'Compare Vitamin C + Zinc 1000mg effervescent tablets and Nutri B100 Magnesium + B-Complex capsules in Rwanda for immune defense, inflammation support, nerves, and sleep.',
    summary_en:
      'Targeted micronutrient formulas including Vitamin C + Zinc (1000mg + 10mg effervescent tablets) and Nutri B100 (500mg chelated Magnesium + B-Complex) to support immune defense, oxidative stress protection, nerves, muscles, and restful sleep.',
    summary_rw:
      'Inyunganiramubiri za Vitamini C 1000mg + Zinc 10mg na Nutri B100 (Magnesium 500mg + Vitamini B) zifasha kongera ubudahangarwa, kugabanya umunaniro, gukomeza imitsi no gusinzira neza.',
    guidance_en:
      'Suitable for adults seeking nutritional support for daily immunity, antioxidant cellular defense against modern lifestyle inflammation, muscle recovery, nervous system calm, and stamina. Always consult a physician for diagnosed inflammatory, cardiovascular, or metabolic conditions.',
    guidance_rw:
      'Zifasha abantu bashaka kongera ubudahangarwa, kurinda uturemangingo, gukomeza imikaya n’ubwonko no kugabanya amavunane. Banza uganire na muganga igihe ufite uburwayi buzwi.',
    commonSearches_en: [
      'Vitamin C 1000mg + Zinc effervescent tablets Kigali',
      'Antioxidant support for chronic inflammation lifestyle',
      'Magnesium 500mg + Vitamin B-Complex sleep & nerves',
      'Fatigue, muscle cramps & daily immunity booster Rwanda',
    ],
    commonSearches_rw: [
      'Vitamini C na Zinc yongera ubudahangarwa',
      'Magnesium na Vitamini B ku munaniro n’ibitotsi',
      'Kurinda imitsi n’imikaya no kugabanya amavunane',
    ],
    productSlugs: ['nutri-vitamin-c-zinc', 'nutri-b100', 'golden-defense-tea'],
    faqs: [
      {
        question_en: 'What is Vitamin C + Zinc used for?',
        question_rw: 'Vitamini C + Zinc ifasha iki umubiri?',
        answer_en:
          'Each effervescent tablet delivers 1000mg Vitamin C and 10mg Zinc to support normal immune defenses, collagen formation, antioxidant protection, and daily energy (20,000 RWF per tube of 20 tablets).',
        answer_rw:
          'Buri kinini kigira Vitamini C 1000mg na Zinc 10mg bifasha ubudahangarwa bw’umubiri, uruhu, imikaya n’imbaraga za buri munsi (20,000 RWF).',
      },
      {
        question_en: 'Who considers Nutri B100 Magnesium + B-Complex?',
        question_rw: 'Nutri B100 Magnesium + B-Complex ifasha bande?',
        answer_en:
          'Adults looking for chelated Magnesium 500mg + B-Complex support for bone strength, muscle relaxation, nerve function, red blood cell production, and restful sleep (23,000 RWF for 90 capsules).',
        answer_rw:
          'Ifasha abakuze bashaka gukomeza amagufa, imikaya, imitsi, kurema amaraso no gusinzira neza (23,000 RWF ku binini 90).',
      },
    ],
  },
  {
    slug: 'vitality-circulation',
    categorySlug: 'vitality-joint',
    title_en: 'Vitality, Blood Circulation & Vein Comfort Support in Rwanda',
    title_rw: 'Imbaraga z’Umubiri n’Imikorere Myiza y’Imitsi y’Amaraso mu Rwanda',
    shortLabel_en: 'Vitality & Circulation',
    shortLabel_rw: 'Imbaraga n’Imitsi y’Amaraso',
    seoTitle: 'Circulation, Veins, Stamina & Heart Supplements in Rwanda | NN Market Rwanda',
    seoDescription:
      'Browse Veine Integrity 500mg, Omega 3 Heart Health, Nutri Maca+ Extra Strength, and Quantum Biodisc in Rwanda with transparent RWF pricing.',
    summary_en:
      'Circulation, vascular comfort, and adult vitality formulas including Veine Integrity (500mg), Omega 3 Heart Health, Nutri Maca+ Extra Strength, and Quantum Biodisc.',
    summary_rw:
      'Ibicuruzwa bifasha imiyoboro y’amaraso, kurinda umutima, imbaraga z’umubiri n’imibereho myiza mu Rwanda.',
    guidance_en:
      'Review transparent ingredient labels for venous circulation support (legs & hemorrhoid comfort), cardiovascular omega-3 intake, and maca root stamina. For high blood pressure, heart disease, or persistent swelling/pain, always follow a doctor’s prescribed care plan.',
    guidance_rw:
      'Reba amakuru yuzuye kuri Veine Integrity, Omega 3 na Nutri Maca+. Niba ufite indwara y’umuvuduko w’amaraso cyangwa umutima, kurikiza inama za muganga.',
    commonSearches_en: [
      'Veine Integrity leg veins & hemorrhoid comfort Rwanda',
      'Blood circulation & cardiovascular omega 3 Kigali',
      'Maca extra strength adult stamina & fertility',
      'High triglyceride & blood flow nutritional support',
    ],
    commonSearches_rw: [
      'Veine Integrity ku ndwara y’imitsi na hemorrhoid',
      'Gufasha amaraso gutembera neza no kurinda umutima',
      'Nutri Maca+ yongera imbaraga n’uburumbuke',
    ],
    productSlugs: ['veine-integrity', 'omega-3-heart-health', 'nutri-maca-plus', 'quantum-biodisc'],
    faqs: [
      {
        question_en: 'What does Veine Integrity 500mg support?',
        question_rw: 'Veine Integrity 500mg ifasha iki?',
        answer_en:
          'Veine Integrity (60 capsules, 28,000 RWF) uses plant bioflavonoids designed to support venous tone, healthy blood circulation, and hemorrhoid comfort.',
        answer_rw:
          'Veine Integrity (ibinini 60, 28,000 RWF) ifasha imitsi y’amaraso gukora neza, koroshya imikorere y’amaraso no gufasha ku bibazo bya hemorrhoid.',
      },
    ],
  },
  {
    slug: 'womens-personal-care',
    categorySlug: 'womens-personal-care',
    title_en: "Women's Wellness, Fibroid & Fertility Support & Personal Hygiene in Rwanda",
    title_rw: 'Ubuzima bw’Umugore, Uburumbuke n’Isuku y’Umubiri mu Rwanda',
    shortLabel_en: "Women's & Personal Care",
    shortLabel_rw: 'Ubuzima bw’Umugore n’Isuku',
    seoTitle: "Women's Wellness, Fibroid Support, Fertility & Personal Care in Rwanda | NN Market Rwanda",
    seoDescription:
      'Shop N-Nutrition women’s care in Rwanda: Fibroid Tablet Candy, Indian Fertility Booster (Shatavari), Alpha Secret Anion Sanitary Napkins, SP-6 Toothpaste, and NutriSkin Soap.',
    summary_en:
      'Dedicated women’s herbal formulas and everyday family hygiene products: Fibroid Tablet Candy (60 tablets), Indian Fertility Booster (Shatavari 500mg), Alpha Secret Anion Sanitary Napkins, SP-6 Probiotic Toothpaste, and NutriSkin Niacinamide Soap.',
    summary_rw:
      'Ibicuruzwa byita ku buzima bw’umugore n’isuku ya buri munsi: Fibroid Tablet Candy, Indian Fertility Booster (Shatavari), cotex za Alpha Secret, umuti w’amenyo wa SP-6 n’isabune ya NutriSkin.',
    guidance_en:
      'Every bottle and box displays real high-resolution English, Kinyarwanda, and French labels plus exact RWF prices. Nutritional supplements are not replacements for medical gynecological exams or hospital treatment.',
    guidance_rw:
      'Buri gicuruzwa gifite amafoto asomeka neza n’ibiciro mu Mafaranganga y’u Rwanda. Inyunganiramubiri ntizisimbura isuzuma rya muganga w’abagore.',
    commonSearches_en: [
      'Fibroid Tablet Candy Ashoka Bark Vitex Rwanda',
      'Indian Fertility Booster Shatavari capsules Kigali',
      'Alpha Secret Anion sanitary pads 30P 10P 8P',
      'SP-6 probiotic toothpaste & NutriSkin niacinamide soap',
    ],
    commonSearches_rw: [
      'Ibinini by’ibimera ku bibazo bya fibroids n’imihango',
      'Shatavari yunganira uburumbuke bw’abagore',
      'Cotex za Alpha Secret zirinda bagiteri n’impumuro mbi',
    ],
    productSlugs: [
      'fibroid-tablet-candy',
      'indian-fertility-booster',
      'alpha-secret-sanitary-napkins',
      'sp6-probiotic-toothpaste',
      'nutriskin-niacinamide-soap',
    ],
    faqs: [
      {
        question_en: 'What is inside Fibroid Tablet Candy and Indian Fertility Booster?',
        question_rw: 'Mu gicuruzwa cya Fibroid Tablet Candy na Indian Fertility Booster habamo iki?',
        answer_en:
          'Fibroid Tablet Candy (32,000 RWF) combines Ashoka Bark, Vitex Berry, Black Cohosh, and Stevia Leaf. Indian Fertility Booster (30,000 RWF) provides 500mg vegetarian Shatavari (Asparagus Racemosus) extract per capsule.',
        answer_rw:
          'Fibroid Tablet Candy (32,000 RWF) irimo Ashoka Bark, Vitex Berry, Black Cohosh na Stevia. Indian Fertility Booster (30,000 RWF) irimo Shatavari 500mg.',
      },
      {
        question_en: 'Which Alpha Secret sanitary pad sizes are available?',
        question_rw: 'Ni ubuhe bwoko bwa cotex za Alpha Secret buboneka?',
        answer_en:
          'Alpha Secret Anion & Far Infrared packs come in 30P Panty Liner (green), 10P Day Use (pink), and 8P Night Use (blue) at 18,000 RWF.',
        answer_rw:
          'Ziboneka mu mapaki ya 30P Panty Liner (icyatsi), 10P Day Use (iroza) na 8P Night Use (ubururu) kuri 18,000 RWF.',
      },
    ],
  },
  {
    slug: 'womens-fibroid-fertility-support',
    categorySlug: 'womens-personal-care',
    title_en: "Women's Hormonal Harmony, Cycle Comfort & Fertility Support in Rwanda",
    title_rw: 'Imisemburo y’Umugore, Imihango myiza n’Uburumbuke mu Rwanda',
    shortLabel_en: 'Hormone & Fertility Support',
    shortLabel_rw: 'Imisemburo n’Uburumbuke',
    seoTitle: 'Fibroid Tablet Candy & Shatavari Fertility Support in Rwanda | NN Market Rwanda',
    seoDescription:
      'Explore botanical women’s wellness supplements in Rwanda—Fibroid Tablet Candy (Ashoka, Vitex, Black Cohosh) and Indian Fertility Booster (Shatavari 500mg) with clear RWF prices.',
    summary_en:
      'Natural plant-based support for women seeking menstrual comfort, uterine wellness, hormonal balance, and reproductive preparation alongside qualified gynecological care.',
    summary_rw:
      'Inyunganiramubiri zishingiye ku bimera zifasha abagore mu kuringaniza imisemburo, kugabanya ububabare mu mihango no gutegura uburumbuke.',
    guidance_en:
      'Compare Fibroid Tablet Candy (60 tablets, 32,000 RWF), Indian Fertility Booster Shatavari Extract (60 vegetarian capsules, 30,000 RWF), and Nutri Maca+ Extra Strength (60 capsules, 30,000 RWF). Always consult a gynecologist before starting supplements if pregnant, nursing, or under treatment.',
    guidance_rw:
      'Gereranya Fibroid Tablet Candy (32,000 RWF), Indian Fertility Booster (30,000 RWF) na Nutri Maca+ (30,000 RWF). Banza ugishe inama muganga igihe utwite cyangwa uri ku miti.',
    commonSearches_en: [
      'Herbal support for menstrual cramps & hormone balance Rwanda',
      'Shatavari Asparagus Racemosus fertility capsules Kigali',
      'Ashoka Bark & Vitex Berry women support tablets',
      'Maca + Shatavari reproductive wellness pair',
    ],
    commonSearches_rw: [
      'Imiti y’ibimera irinda ububabare mu mihango no gusukura umura',
      'Uburumbuke bw’abagore n’abagabo mu Rwanda',
      'Kuringaniza imisemburo y’umugore',
    ],
    productSlugs: ['fibroid-tablet-candy', 'indian-fertility-booster', 'nutri-maca-plus'],
    faqs: [
      {
        question_en: 'Can Fibroid Tablet Candy replace surgery or a doctor’s prescription?',
        question_rw: 'Ese Fibroid Tablet Candy isimbura ibitaro cyangwa imiti yanditswe na muganga?',
        answer_en:
          'No. It is a non-GMO botanical supplement formulated for wellness support. Confirmed fibroids or gynecological symptoms should always be evaluated by a licensed doctor.',
        answer_rw:
          'Oya. Ni inyunganiramubiri ikomoka ku bimera. Buri gihe isuzume kwa muganga w’indwara z’abagore ku bibazo bya fibroids.',
      },
    ],
  },
  {
    slug: 'skin-oral-hygiene-care',
    categorySlug: 'womens-personal-care',
    title_en: 'Skin Brightening, Probiotic Toothpaste & Daily Oral Hygiene in Rwanda',
    title_rw: 'Isuku y’Uruhu, Kurwanya Umunuko mu Kanwa n’Amenyo mu Rwanda',
    shortLabel_en: 'Skin & Oral Care',
    shortLabel_rw: 'Isuku y’Uruhu n’Amenyo',
    seoTitle: 'SP-6 Probiotic Toothpaste & NutriSkin Niacinamide Soap in Rwanda | NN Market Rwanda',
    seoDescription:
      'Find SP-6 Super Probiotic Toothpaste (15,000 RWF), NutriSkin Niacinamide Brightening Soap (15,000 RWF), and Chlorophyll fresh-breath drops in Kigali, Rwanda.',
    summary_en:
      'Gentle everyday hygiene solutions for clearer, brighter-looking skin, long-lasting mint breath freshness, natural teeth whitening, and probiotic gum support.',
    summary_rw:
      'Ibicuruzwa by’isuku bya buri munsi bikura umwanda n’amavuta ku ruhu, bikarwanya umunuko mu kanwa kandi bigatuma amenyo asa neza.',
    guidance_en:
      'See full Kinyarwanda and English packaging guides for SP-6 Super Probiotic Brightening Toothpaste (140g, 15,000 RWF), NutriSkin Niacinamide Soap (100g, 15,000 RWF), and Nutri Liquid Chlorophyll (25,000 RWF).',
    guidance_rw:
      'Reba amafoto asomeka kuri SP-6 Toothpaste (15,000 RWF), NutriSkin Soap (15,000 RWF) na Liquid Chlorophyll (25,000 RWF).',
    commonSearches_en: [
      'Bad breath & gum care probiotic toothpaste Rwanda',
      'Niacinamide Vitamin B3 brightening soap Kigali',
      'Gentle acne & oily skin cleansing bar',
      'Natural teeth whitening toothpaste Rwanda',
    ],
    commonSearches_rw: [
      'Umuti w’amenyo urwanya umunuko wo mu kanwa mu Rwanda',
      'Isabune ya Niacinamide isukura uruhu ikaruha urumuri',
      'Gukesha amenyo mu buryo karemano',
    ],
    productSlugs: ['sp6-probiotic-toothpaste', 'nutriskin-niacinamide-soap', 'nutri-liquid-chlorophyll'],
    faqs: [
      {
        question_en: 'What makes SP-6 Super Probiotic Toothpaste different?',
        question_rw: 'Umuti w’amenyo wa SP-6 urusha iki indi miti y’amenyo?',
        answer_en:
          'SP-6 pairs a 6-strain oral probiotic blend with refreshing mint in a 140g tube (15,000 RWF) to clean thoroughly, fight bad breath, and support bright teeth and healthy gums.',
        answer_rw:
          'SP-6 (140g, 15,000 RWF) ikozwe na probiyotike 6 na mint bisukura amenyo neza, bikayarinda kwangirika kandi bikarwanya impumuro mbi mu kanwa.',
      },
    ],
  },
];

/**
 * Rich English, Kinyarwanda, and French health-need search terms matched to real packaging details
 * so searching a specific health concern on NN Market Rwanda finds relevant items immediately.
 */
export const PRODUCT_HEALTH_KEYWORDS: Record<string, string[]> = {
  'nutri-vitamin-c-zinc': [
    'immune',
    'immunity',
    'ubudahangarwa',
    'inflammation',
    'arthritis',
    'joint',
    'digestive',
    'gastritis',
    'skin',
    'eczema',
    'fatigue',
    'energy',
    'antioxidant',
    'collagen',
    'cold',
    'flu',
    'vitamine c',
    'zinc',
    'umunaniro',
    'pills',
    'tablets',
  ],
  'nutri-liquid-chlorophyll': [
    'chlorophyll',
    'chrolophyll',
    'detox',
    'blood',
    'amaraso',
    'anemia',
    'kongera amaraso',
    'bad breath',
    'impumuro mbi',
    'ukanwa',
    'wounds',
    'ibisebe',
    'blood pressure',
    'umuvuduko',
    'imihango',
    'menstrual',
    'eyes',
    'amaso',
    'ears',
    'amatwi',
    'nutrition',
  ],
  'golden-defense-tea': [
    'tea',
    'icyayi',
    'turmeric',
    'ginger',
    'tangawizi',
    'lemon',
    'indimu',
    'antioxidant',
    'inflammation',
    'digestion',
    'immunity',
    'vitality',
    'morning',
    'metabolism',
  ],
  'fibroid-tablet-candy': [
    'fibroid',
    'fibroids',
    'uterus',
    'umura',
    'nyababyeyi',
    'hormone',
    'imisemburo',
    'menstrual',
    'period',
    'cramps',
    'imihango',
    'women',
    'abagore',
    'ashoka',
    'vitex',
    'black cohosh',
    'pills',
    'tablets',
  ],
  'indian-fertility-booster': [
    'fertility',
    'uburumbuke',
    'shatavari',
    'asparagus racemosus',
    'hormone',
    'imisemburo',
    'women',
    'pregnancy preparation',
    'fertilite',
    'reproductive',
    'capsules',
    'pills',
  ],
  'nutriskin-niacinamide-soap': [
    'skin',
    'uruhu',
    'niacinamide',
    'vitamin b3',
    'soap',
    'isabune',
    'brightening',
    'acne',
    'oily skin',
    'dark spots',
    'hyperpigmentation',
    'glycerin',
  ],
  'colon-cleanse': [
    'colon',
    'constipation',
    'kwituma impatwe',
    'impatwe',
    'digestion',
    'igogora',
    'igifu',
    'stomach',
    'bloating',
    'gut',
    'amara',
    'detox',
    'weight',
    'ibiro',
    'capsules',
    'pills',
  ],
  'nutri-b100': [
    'magnesium',
    'vitamin b',
    'b-complex',
    'sleep',
    'ibitotsi',
    'insomnia',
    'nerves',
    'imitsi',
    'brain',
    'ubwonko',
    'muscle',
    'imikaya',
    'bones',
    'amagufa',
    'blood cells',
    'amaraso',
    'fatigue',
    'umunaniro',
    'stress',
    'capsules',
  ],
  'omega-3-heart-health': [
    'omega',
    'omega 3',
    'heart',
    'umutima',
    'blood pressure',
    'hypertension',
    'umuvuduko',
    'cholesterol',
    'triglyceride',
    'ibinure',
    'circulation',
    'brain',
    'ubwonko',
    'softgels',
    'pills',
  ],
  'collagen-premium': [
    'collagen',
    'joints',
    'ingingo',
    'cartilage',
    'arthritis',
    'bone',
    'amagufa',
    'skin',
    'uruhu',
    'hair',
    'umusatsi',
    'nails',
    'inzara',
    'hyaluronic acid',
    'capsules',
  ],
  'veine-integrity': [
    'vein',
    'veins',
    'imitsi',
    'circulation',
    'amaraso',
    'hemorrhoid',
    'hemorrhoids',
    'varicose',
    'swelling',
    'legs',
    'heart',
    'umutima',
    'capsules',
  ],
  'nutri-maca-plus': [
    'maca',
    'stamina',
    'energy',
    'imbaraga',
    'fertility',
    'uburumbuke',
    'vitality',
    'endurance',
    'libido',
    'capsules',
    'pills',
  ],
  'sp6-probiotic-toothpaste': [
    'toothpaste',
    'amenyo',
    'umuti w amenyo',
    'teeth',
    'whitening',
    'bad breath',
    'umunuko',
    'ukanwa',
    'gums',
    'probiotic',
    'mint',
    'oral',
  ],
  'alpha-secret-sanitary-napkins': [
    'sanitary',
    'napkin',
    'pads',
    'cotex',
    'anion',
    'far infrared',
    'panty liner',
    'menstrual',
    'imihango',
    'odor',
    'bacteria',
    'bagiteri',
    'women',
  ],
  'quantum-biodisc': [
    'quantum',
    'biodisc',
    'ionic',
    'radiation',
    'imishwarara',
    'water',
    'phone',
    'wellness',
  ],
};

export function getWellnessTopicBySlug(slug: string): WellnessTopic | undefined {
  const clean = (slug || '').trim().toLowerCase();
  return WELLNESS_TOPICS.find((topic) => topic.slug === clean);
}

export function getWellnessTopicsForCategory(categorySlug: string): WellnessTopic[] {
  const clean = (categorySlug || '').trim().toLowerCase();
  if (!clean) return [];
  return WELLNESS_TOPICS.filter((topic) => topic.categorySlug === clean);
}

export function matchesProductHealthSearch(
  product: Pick<
    Product,
    | 'slug'
    | 'name_en'
    | 'name_rw'
    | 'short_description_en'
    | 'short_description_rw'
    | 'full_description_en'
    | 'full_description_rw'
    | 'ingredients_en'
    | 'ingredients_rw'
    | 'category_name_en'
    | 'category_name_rw'
    | 'classification'
  >,
  rawQuery: string
): boolean {
  const normalized = (rawQuery || '').trim().toLowerCase();
  if (!normalized) return true;

  const extraKeywords = PRODUCT_HEALTH_KEYWORDS[product.slug] || [];
  const haystack = [
    product.name_en,
    product.name_rw,
    product.short_description_en,
    product.short_description_rw,
    product.full_description_en,
    product.full_description_rw,
    product.ingredients_en,
    product.ingredients_rw,
    product.category_name_en || '',
    product.category_name_rw || '',
    product.classification,
    ...extraKeywords,
  ]
    .join(' ')
    .toLowerCase();

  if (haystack.includes(normalized)) return true;

  const tokens = normalized.split(/\s+/).filter((t) => t.length >= 3);
  if (tokens.length > 1) {
    return tokens.every((token) => haystack.includes(token));
  }
  return false;
}
