export const cropCategories = [
  {
    id: "Grains", en: "Grains", te: "ధాన్య పంటలు",
    crops: [
      { id: "paddy", en: "Paddy / Rice", te: "వరి", keywords: "rice paddy వరి mpr jsr" },
      { id: "maize", en: "Maize", te: "మొక్కజొన్న", keywords: "corn maize మొక్కజొన్న" },
      { id: "sorghum", en: "Sorghum / Jowar", te: "జొన్న", keywords: "jowar sorghum జొన్న" },
      { id: "millet", en: "Pearl millet / Bajra", te: "సజ్జ", keywords: "bajra millet సజ్జ" },
    ],
  },
  {
    id: "Commercial", en: "Commercial", te: "వాణిజ్య పంటలు",
    crops: [
      { id: "cotton", en: "Cotton", te: "పత్తి", keywords: "cotton పత్తి" },
      { id: "sugarcane", en: "Sugarcane", te: "చెరకు", keywords: "sugarcane చెరకు" },
      { id: "soybean", en: "Soybean", te: "సోయాబీన్", keywords: "soybean సోయాబీన్" },
    ],
  },
  {
    id: "Pulses & Oilseeds", en: "Pulses & Oilseeds", te: "పప్పు & నూనెగింజల పంటలు",
    crops: [
      { id: "redgram", en: "Red gram / Pigeon pea", te: "కందులు", keywords: "toor pigeon pea red gram కందులు" },
      { id: "greengram", en: "Green gram / Mung bean", te: "పెసలు", keywords: "mung green gram పెసలు" },
      { id: "blackgram", en: "Black gram / Urad", te: "మినుములు", keywords: "urad black gram మినుములు" },
      { id: "chickpea", en: "Chickpea / Bengal gram", te: "శనగలు", keywords: "chickpea bengal gram శనగలు" },
      { id: "groundnut", en: "Groundnut", te: "వేరుశనగ", keywords: "peanut groundnut వేరుశనగ" },
      { id: "sesame", en: "Sesame", te: "నువ్వులు", keywords: "sesame నువ్వులు" },
      { id: "sunflower", en: "Sunflower", te: "పొద్దుతిరుగుడు", keywords: "sunflower పొద్దుతిరుగుడు" },
    ],
  },
  {
    id: "Fruits", en: "Fruits", te: "పండ్ల తోటలు",
    crops: [
      { id: "sweet-orange", en: "Sweet Orange / Mosambi / Battai", te: "బత్తాయి (Sweet Orange)", keywords: "mosambi sweet orange battai బత్తాయి" },
      { id: "mango", en: "Mango", te: "మామిడి", keywords: "mango మామిడి" },
      { id: "banana", en: "Banana", te: "అరటి", keywords: "banana అరటి" },
      { id: "guava", en: "Guava", te: "జామ", keywords: "guava జామ" },
      { id: "papaya", en: "Papaya", te: "బొప్పాయి", keywords: "papaya బొప్పాయి" },
      { id: "pomegranate", en: "Pomegranate", te: "దానిమ్మ", keywords: "pomegranate దానిమ్మ" },
      { id: "grapes", en: "Grapes", te: "ద్రాక్ష", keywords: "grapes ద్రాక్ష" },
      { id: "watermelon", en: "Watermelon", te: "పుచ్చకాయ", keywords: "watermelon పుచ్చకాయ" },
    ],
  },
  {
    id: "Vegetables", en: "Vegetables", te: "కూరగాయలు",
    crops: [
      { id: "tomato", en: "Tomato", te: "టమాటా", keywords: "tomato టమాటా" },
      { id: "chilli", en: "Chilli", te: "మిరప", keywords: "chilli pepper మిరప" },
      { id: "brinjal", en: "Brinjal / Eggplant", te: "వంకాయ", keywords: "brinjal eggplant వంకాయ" },
      { id: "okra", en: "Okra / Lady's finger", te: "బెండకాయ", keywords: "okra lady finger బెండకాయ" },
      { id: "onion", en: "Onion", te: "ఉల్లిపాయ", keywords: "onion ఉల్లిపాయ" },
      { id: "cucurbits", en: "Cucurbits (pumpkin, gourds)", te: "గుమ్మడి / దోస జాతులు", keywords: "pumpkin cucumber gourds" },
      { id: "leafy", en: "Leafy vegetables", te: "ఆకుకూరలు", keywords: "leafy greens spinach ఆకుకూరలు" },
    ],
  },
  {
    id: "Spices", en: "Spices", te: "సుగంధ ద్రవ్యాలు",
    crops: [
      { id: "turmeric", en: "Turmeric", te: "పసుపు", keywords: "turmeric పసుపు" },
      { id: "ginger", en: "Ginger", te: "అల్లం", keywords: "ginger అల్లం" },
      { id: "coriander", en: "Coriander", te: "ధనియాలు", keywords: "coriander ధనియాలు" },
    ],
  },
  { id: "Other", en: "Other", te: "ఇతర పంట", crops: [] },
];

export const popularCrops = ["paddy", "cotton", "chilli", "maize", "redgram", "sweet-orange"];
