import { cropCategories } from "./crops";

// Curated offline reference. NO doses or mixing rates are stored on purpose:
// doses come from the product label or the AEO/KVK. Active ingredients are
// commonly used options only. Have an AEO/KVK review every entry before release,
// and remove any ingredient that becomes banned or restricted.
// Fields: each text field is { en: [...], te: [...] } unless noted.

export const SAFETY = {
  en: [
    "Confirm the problem with your AEO/ADA/KVK before spraying.",
    "Use only products registered for this crop and follow the label for dose, waiting period and re-entry time.",
    "Wear gloves, a mask and full sleeves. Do not spray against the wind, and keep children and animals away.",
    "Never mix products unless the label allows it. Rotate active ingredients to slow resistance.",
    "Do not spray insecticides on open flowers when bees are active.",
  ],
  te: [
    "పిచికారీకి ముందు సమస్యను మీ AEO/ADA/KVK తో నిర్ధారించుకోండి.",
    "ఈ పంటకు నమోదైన మందులనే వాడండి. మోతాదు, వేచి ఉండాల్సిన కాలం, పొలంలోకి వెళ్లే సమయం కోసం లేబుల్ పాటించండి.",
    "చేతి తొడుగులు, మాస్క్, పూర్తి చేతుల దుస్తులు ధరించండి. గాలికి ఎదురుగా పిచికారీ చేయవద్దు. పిల్లలు, పశువులను దూరంగా ఉంచండి.",
    "లేబుల్ అనుమతిస్తే తప్ప మందులను కలపవద్దు. నిరోధకత రాకుండా క్రియాశీల పదార్థాలను మార్చి వాడండి.",
    "తేనెటీగలు తిరిగే సమయంలో పూలపై పురుగుమందులు చల్లవద్దు.",
  ],
};

export const ISSUES = [
  // ---------------- PADDY ----------------
  {
    id: "paddy-blast", cropId: "paddy", type: "disease",
    name_en: "Blast", name_te: "అగ్గి తెగులు",
    match: ["blast", "neck blast", "leaf blast", "అగ్గి తెగులు", "అగ్గితెగులు"],
    symptoms: {
      en: ["Spindle-shaped leaf spots with grey centre and brown edge.", "Neck turns dark and breaks, giving empty or chaffy grains."],
      te: ["ఆకులపై కుదురు ఆకారపు మచ్చలు; మధ్యలో బూడిద రంగు, అంచున గోధుమ రంగు.", "కంకి మెడ నల్లబడి విరిగిపోతుంది; గింజలు తాలుగా మారతాయి."],
    },
    organic_control: {
      en: ["Remove badly affected plants and stubble; keep bunds free of weeds.", "Spray a Pseudomonas fluorescens formulation as per its label where available."],
      te: ["బాగా దెబ్బతిన్న మొక్కలను, మొదళ్లను తొలగించండి; గట్లపై కలుపు లేకుండా చూడండి.", "అందుబాటులో ఉంటే సూడోమోనాస్ ఫ్లోరెసెన్స్ మందును లేబుల్ ప్రకారం పిచికారీ చేయండి."],
    },
    fertilizer_notes: {
      en: ["Avoid extra urea while the disease is spreading; apply nitrogen in splits.", "Do not skip potash; balanced potash makes plants tougher."],
      te: ["తెగులు వ్యాపిస్తున్నప్పుడు అదనపు యూరియా వేయవద్దు; నత్రజనిని దఫాలుగా వేయండి.", "పొటాష్ తప్పక వేయండి; సమతుల్య పొటాష్ మొక్కను బలంగా ఉంచుతుంది."],
    },
    prevention: {
      en: ["Use recommended resistant or tolerant varieties and treated seed.", "Avoid very late planting and dense nurseries."],
      te: ["సిఫార్సు చేసిన నిరోధక రకాలు, విత్తన శుద్ధి వాడండి.", "బాగా ఆలస్యంగా నాటడం, దట్టమైన నారుమళ్లు మానండి."],
    },
    chemical: { ingredients: ["tricyclazole", "isoprothiolane", "kasugamycin"] },
  },
  {
    id: "paddy-sheath-blight", cropId: "paddy", type: "disease",
    name_en: "Sheath blight", name_te: "పొట్టకుళ్ళు తెగులు",
    match: ["sheath blight", "sheath rot", "పొట్టకుళ్ళు", "పొట్ట కుళ్ళు"],
    symptoms: {
      en: ["Oval greenish-grey spots on leaf sheaths near the water line.", "Spots join and climb up; in bad cases the crop lodges."],
      te: ["నీటి మట్టం దగ్గర ఆకు తొడిమలపై అండాకారపు ఆకుపచ్చ-బూడిద మచ్చలు.", "మచ్చలు కలిసి పైకి పాకుతాయి; తీవ్రమైతే పంట పడిపోతుంది."],
    },
    organic_control: {
      en: ["Drain the field for a few days and reduce plant density if possible.", "Remove weeds and floating debris from the field."],
      te: ["కొన్ని రోజులు నీరు తీసివేయండి; వీలైతే మొక్కల సాంద్రత తగ్గించండి.", "కలుపు, తేలియాడే చెత్తను తొలగించండి."],
    },
    fertilizer_notes: {
      en: ["Cut back excess nitrogen; split urea into smaller doses."],
      te: ["అధిక నత్రజని తగ్గించండి; యూరియాను చిన్న దఫాలుగా వేయండి."],
    },
    prevention: {
      en: ["Follow recommended spacing and avoid continuous deep water.", "Plough in or remove stubble after harvest."],
      te: ["సిఫార్సు చేసిన దూరం పాటించండి; నిరంతరం లోతు నీరు నిలపవద్దు.", "కోత తర్వాత మొదళ్లను దున్నేయండి లేదా తొలగించండి."],
    },
    chemical: { ingredients: ["hexaconazole", "validamycin", "propiconazole"] },
  },
  {
    id: "paddy-bph", cropId: "paddy", type: "pest",
    name_en: "Brown planthopper (BPH)", name_te: "దోమపోటు (గోధుమ రంగు దోమ)",
    match: ["brown planthopper", "bph", "planthopper", "hopperburn", "దోమపోటు", "దోమ పోటు"],
    symptoms: {
      en: ["Insects gather at the plant base just above the water.", "Circular yellow-brown drying patches (hopper burn) appear."],
      te: ["నీటి పైన మొక్క మొదట్లో పురుగులు గుంపులుగా ఉంటాయి.", "గుండ్రని పసుపు-గోధుమ రంగు ఎండిన మచ్చలు (హాపర్ బర్న్) కనిపిస్తాయి."],
    },
    organic_control: {
      en: ["Check the base of 10 hills today; drain the field or make alternate wide rows to open the crop.", "Spray neem oil only in the early stage, as per its label."],
      te: ["ఈరోజే 10 మొక్కల మొదళ్లను పరిశీలించండి; నీరు తీసివేయండి లేదా వరుసల మధ్య ఖాళీ ఇవ్వండి.", "ప్రారంభ దశలో మాత్రమే వేప నూనెను లేబుల్ ప్రకారం పిచికారీ చేయండి."],
    },
    fertilizer_notes: {
      en: ["Avoid heavy nitrogen; it attracts more hoppers."],
      te: ["ఎక్కువ నత్రజని వేయవద్దు; అది దోమలను ఆకర్షిస్తుంది."],
    },
    prevention: {
      en: ["Do not spray insecticides too early; it kills natural enemies such as spiders.", "Sow or plant at the recommended time with tolerant varieties."],
      te: ["చాలా ముందుగా పురుగుమందులు చల్లవద్దు; అవి సాలీళ్ల వంటి మిత్ర పురుగులను చంపుతాయి.", "సిఫార్సు చేసిన సమయంలో, తట్టుకునే రకాలతో నాటండి."],
    },
    chemical: { ingredients: ["pymetrozine", "dinotefuran", "triflumezopyrim"], note_en: "Aim the spray at the plant base.", note_te: "పిచికారీని మొక్క మొదలుకు గురిపెట్టండి." },
  },

  // ---------------- COTTON ----------------
  {
    id: "cotton-pbw", cropId: "cotton", type: "pest",
    name_en: "Pink bollworm", name_te: "గులాబీ రంగు కాయ తొలుచు పురుగు",
    match: ["pink bollworm", "bollworm", "గులాబీ రంగు", "గులాబీ పురుగు", "కాయ తొలుచు"],
    symptoms: {
      en: ["Flowers with petals twisted together (rosette flowers).", "Bolls with small holes; pink larvae and damaged lint inside."],
      te: ["రెక్కలు కలిసిపోయిన పూలు (రోజెట్ పూలు).", "కాయలకు చిన్న రంధ్రాలు; లోపల గులాబీ రంగు పురుగు, దెబ్బతిన్న దూది."],
    },
    organic_control: {
      en: ["Set pheromone traps and count moths every few days.", "Collect and destroy rosette flowers and damaged bolls."],
      te: ["లింగాకర్షక బుట్టలు పెట్టి, కొన్ని రోజులకోసారి మోత్‌లను లెక్కించండి.", "రోజెట్ పూలు, దెబ్బతిన్న కాయలను ఏరి నాశనం చేయండి."],
    },
    fertilizer_notes: {
      en: ["Do not push late nitrogen; long-duration growth prolongs attack."],
      te: ["ఆలస్యంగా నత్రజని వేయవద్దు; పంట ఎక్కువకాలం పచ్చగా ఉంటే పురుగు ఎక్కువకాలం ఉంటుంది."],
    },
    prevention: {
      en: ["Follow the recommended sowing window and avoid very long-duration crops.", "After the last picking, remove stalks and do not stack them near the field."],
      te: ["సిఫార్సు చేసిన విత్తే కాలం పాటించండి; చాలా దీర్ఘకాలిక పంట వద్దు.", "చివరి తీత తర్వాత కర్రలను తొలగించండి; పొలం దగ్గర పోగు చేయవద్దు."],
    },
    chemical: { ingredients: ["emamectin benzoate", "spinosad"] },
  },
  {
    id: "cotton-sucking", cropId: "cotton", type: "pest",
    name_en: "Sucking pests (whitefly, jassid, aphid)", name_te: "రసం పీల్చే పురుగులు (తెల్ల దోమ, పచ్చ దోమ, పేనుబంక)",
    match: ["whitefly", "white fly", "jassid", "aphid", "thrips", "sucking pest", "తెల్ల దోమ", "పచ్చ దోమ", "పేనుబంక", "రసం పీల్చే"],
    symptoms: {
      en: ["Leaves curl, turn yellow or red at the edges, and feel sticky.", "Tiny insects sit on the underside of leaves."],
      te: ["ఆకులు ముడుచుకుంటాయి, అంచులు పసుపు లేదా ఎరుపుగా మారతాయి, జిగురుగా ఉంటాయి.", "ఆకుల అడుగున చిన్న పురుగులు ఉంటాయి."],
    },
    organic_control: {
      en: ["Put yellow sticky traps and check 20 plants today.", "Spray neem oil or neem seed kernel extract as per its label."],
      te: ["పసుపు రంగు జిగురు అట్టలు పెట్టండి; ఈరోజు 20 మొక్కలను పరిశీలించండి.", "వేప నూనె లేదా వేప గింజల కషాయాన్ని లేబుల్ ప్రకారం పిచికారీ చేయండి."],
    },
    fertilizer_notes: {
      en: ["Balance nitrogen and potash; lack of potash worsens leaf reddening."],
      te: ["నత్రజని, పొటాష్ సమతుల్యంగా వేయండి; పొటాష్ లోపం ఆకు ఎర్రబారడాన్ని పెంచుతుంది."],
    },
    prevention: {
      en: ["Remove weeds and alternate host plants around the field.", "Avoid early broad-spectrum sprays that kill natural enemies."],
      te: ["పొలం చుట్టూ కలుపు, ప్రత్యామ్నాయ అతిథి మొక్కలను తొలగించండి.", "మిత్ర పురుగులను చంపే మందులను ముందుగా చల్లవద్దు."],
    },
    chemical: { ingredients: ["flonicamid", "diafenthiuron"] },
  },
  {
    id: "cotton-magnesium", cropId: "cotton", type: "deficiency",
    name_en: "Leaf reddening (magnesium / potash shortage)", name_te: "ఆకు ఎర్రబారడం (మెగ్నీషియం / పొటాష్ లోపం)",
    match: ["reddening", "red leaf", "magnesium", "leaf reddening", "ఎర్రబారడం", "ఆకు ఎర్ర", "మెగ్నీషియం"],
    symptoms: {
      en: ["Older leaves turn red or purple between the veins in the boll stage.", "Leaves dry and drop early."],
      te: ["కాయ దశలో పాత ఆకులు ఈనెల మధ్య ఎరుపు లేదా ఊదా రంగులోకి మారతాయి.", "ఆకులు ఎండి ముందే రాలిపోతాయి."],
    },
    organic_control: {
      en: ["Add well-rotted farmyard manure where possible and keep moisture even."],
      te: ["వీలైతే బాగా కుళ్లిన పశువుల ఎరువు వేసి, తేమ సమంగా ఉంచండి."],
    },
    fertilizer_notes: {
      en: ["Foliar magnesium sulphate is the usual correction; ask your AEO/KVK for the concentration and timing.", "Check that potash (MOP) was applied in the recommended split doses."],
      te: ["సాధారణ పరిష్కారం మెగ్నీషియం సల్ఫేట్ పిచికారీ; గాఢత, సమయం కోసం AEO/KVK ను అడగండి.", "పొటాష్ (MOP) సిఫార్సు చేసిన దఫాల్లో వేశారో లేదో చూసుకోండి."],
    },
    prevention: {
      en: ["Follow a soil-test based fertilizer plan and do not skip potash."],
      te: ["భూసార పరీక్ష ఆధారంగా ఎరువులు వేయండి; పొటాష్ మానవద్దు."],
    },
    chemical: { ingredients: [] },
  },

  // ---------------- CHILLI ----------------
  {
    id: "chilli-thrips-mite", cropId: "chilli", type: "pest",
    name_en: "Leaf curl (thrips and mites)", name_te: "ఆకు ముడత (తామర పురుగులు, ఎర్ర నల్లి)",
    match: ["leaf curl", "curl", "thrips", "mite", "mites", "murda", "ఆకు ముడత", "ముడత", "తామర", "నల్లి"],
    symptoms: {
      en: ["Leaves curl upward or downward, become leathery and small.", "Flowers and buds drop; fine silvery or bronze marks on leaves."],
      te: ["ఆకులు పైకి లేదా కిందికి ముడుచుకుని, గట్టిగా, చిన్నగా మారతాయి.", "పూలు, మొగ్గలు రాలిపోతాయి; ఆకులపై వెండి లేదా రాగి రంగు గీతలు."],
    },
    organic_control: {
      en: ["Put blue sticky traps and check the underside of young leaves today.", "Spray neem oil as per label; remove heavily curled shoots."],
      te: ["నీలి రంగు జిగురు అట్టలు పెట్టండి; ఈరోజు లేత ఆకుల అడుగు భాగం పరిశీలించండి.", "వేప నూనెను లేబుల్ ప్రకారం పిచికారీ చేయండి; బాగా ముడుచుకున్న చిగుర్లను తీసేయండి."],
    },
    fertilizer_notes: {
      en: ["Avoid heavy nitrogen; it gives soft growth that pests prefer.", "Give recommended potash and micronutrients when the plant recovers."],
      te: ["ఎక్కువ నత్రజని వేయవద్దు; లేత ఎదుగుదలను పురుగులు ఇష్టపడతాయి.", "మొక్క కోలుకున్నాక సిఫార్సు చేసిన పొటాష్, సూక్ష్మపోషకాలు ఇవ్వండి."],
    },
    prevention: {
      en: ["Grow a border of maize or sorghum; use virus-free healthy seedlings.", "Rotate with non-solanaceous crops."],
      te: ["చుట్టూ మొక్కజొన్న లేదా జొన్న సరిహద్దు పంట వేయండి; ఆరోగ్యవంతమైన నారు వాడండి.", "టమాటా, వంకాయ వంటి పంటలు కాకుండా వేరే పంటలతో పంట మార్పిడి చేయండి."],
    },
    chemical: { ingredients: ["spinosad (thrips)", "spiromesifen or abamectin (mites)"] },
  },
  {
    id: "chilli-anthracnose", cropId: "chilli", type: "disease",
    name_en: "Anthracnose and fruit rot (dieback)", name_te: "కాయకుళ్ళు, కొమ్మ ఎండు తెగులు",
    match: ["anthracnose", "fruit rot", "dieback", "die back", "కాయకుళ్ళు", "కొమ్మ ఎండు", "ఎండు తెగులు"],
    symptoms: {
      en: ["Sunken dark spots on ripe fruit; fruits turn straw-coloured.", "Twigs dry from the tip downward."],
      te: ["పండిన కాయలపై నొక్కుకుపోయిన నల్లని మచ్చలు; కాయలు గడ్డి రంగులోకి మారతాయి.", "కొమ్మలు కొన నుంచి కిందికి ఎండుతాయి."],
    },
    organic_control: {
      en: ["Pick and burn affected fruits and dry twigs; do not leave them in the field.", "Use Trichoderma in the soil or Pseudomonas spray as per label."],
      te: ["దెబ్బతిన్న కాయలు, ఎండిన కొమ్మలను ఏరి కాల్చండి; పొలంలో వదలవద్దు.", "ట్రైకోడెర్మా (నేలలో) లేదా సూడోమోనాస్ పిచికారీని లేబుల్ ప్రకారం వాడండి."],
    },
    fertilizer_notes: {
      en: ["Keep nitrogen moderate and give potash; well-fed plants resist better."],
      te: ["నత్రజని మితంగా వేసి, పొటాష్ ఇవ్వండి; బాగా పోషించిన మొక్క తట్టుకుంటుంది."],
    },
    prevention: {
      en: ["Use healthy seed and seed treatment; avoid overhead irrigation and standing water.", "Harvest fruits on time."],
      te: ["ఆరోగ్యవంతమైన విత్తనం, విత్తన శుద్ధి వాడండి; పైనుంచి నీరు పెట్టడం, నీరు నిలవడం మానండి.", "కాయలను సమయానికి కోయండి."],
    },
    chemical: { ingredients: ["mancozeb", "azoxystrobin", "propiconazole"] },
  },

  // ---------------- MAIZE ----------------
  {
    id: "maize-fall-armyworm", cropId: "maize", type: "pest",
    name_en: "Fall armyworm", name_te: "కత్తెర పురుగు (ఫాల్ ఆర్మీవార్మ్)",
    match: ["fall armyworm", "armyworm", "faw", "కత్తెర పురుగు", "కత్తెర"],
    symptoms: {
      en: ["Ragged holes and window-like scraping on young leaves.", "Sawdust-like droppings inside the whorl; larvae hide in the whorl."],
      te: ["లేత ఆకులపై రంధ్రాలు, కిటికీల వంటి గీకిన మచ్చలు.", "కాండపు గుండెలో రంపపు పొట్టు వంటి విసర్జన; పురుగులు గుండెలో దాక్కుంటాయి."],
    },
    organic_control: {
      en: ["Check 20 plants in the morning; crush egg masses and larvae by hand.", "Spray neem seed kernel extract early, or use Metarhizium or Bt as per label."],
      te: ["ఉదయం 20 మొక్కలను చూసి, గుడ్ల గుంపులు, పురుగులను చేతితో నలిపేయండి.", "వేప గింజల కషాయాన్ని ముందుగానే పిచికారీ చేయండి, లేదా మెటారైజియం/బీటీని లేబుల్ ప్రకారం వాడండి."],
    },
    fertilizer_notes: {
      en: ["Give recommended nitrogen in splits so plants recover new leaves; do not overdo it."],
      te: ["కొత్త ఆకులు వచ్చేలా సిఫార్సు చేసిన నత్రజనిని దఫాలుగా వేయండి; అతిగా వేయవద్దు."],
    },
    prevention: {
      en: ["Sow on time together with neighbours; avoid staggered sowing.", "Put pheromone traps at the start and use seed treatment."],
      te: ["చుట్టుపక్కల రైతులతో కలిసి సమయానికి విత్తండి; వేర్వేరు సమయాల్లో విత్తవద్దు.", "ఆరంభంలోనే లింగాకర్షక బుట్టలు పెట్టండి; విత్తన శుద్ధి చేయండి."],
    },
    chemical: { ingredients: ["emamectin benzoate", "spinetoram", "chlorantraniliprole"], note_en: "Spray into the whorl early in the morning or evening. Late whorl or tassel stage sprays are not effective.", note_te: "ఉదయం లేదా సాయంత్రం గుండెలోకి పిచికారీ చేయండి. ఆలస్యంగా (కంకి దశలో) పిచికారీ వల్ల ఫలితం తక్కువ." },
  },
  {
    id: "maize-zinc", cropId: "maize", type: "deficiency",
    name_en: "Zinc deficiency", name_te: "జింక్ లోపం",
    match: ["zinc", "white bud", "జింక్"],
    symptoms: {
      en: ["Pale yellow or white bands on young leaves along the midrib.", "Short plants with short gaps between nodes."],
      te: ["లేత ఆకులపై మధ్య ఈనె వెంబడి లేత పసుపు లేదా తెల్లని పట్టీలు.", "మొక్కలు పొట్టిగా, కణుపుల మధ్య దూరం తక్కువగా ఉంటాయి."],
    },
    organic_control: {
      en: ["Add well-rotted farmyard manure in the next crop to improve soil."],
      te: ["వచ్చే పంటకు బాగా కుళ్లిన పశువుల ఎరువు వేసి నేలను మెరుగుపరచండి."],
    },
    fertilizer_notes: {
      en: ["Zinc sulphate is the usual correction; a foliar spray gives quick recovery. Ask your AEO/KVK for the amount and timing.", "Do not mix zinc sulphate with phosphate fertilizers in the same tank or heap."],
      te: ["సాధారణ పరిష్కారం జింక్ సల్ఫేట్; ఆకులపై పిచికారీతో త్వరగా కోలుకుంటుంది. పరిమాణం, సమయం కోసం AEO/KVK ను అడగండి.", "జింక్ సల్ఫేట్‌ను ఫాస్ఫేట్ ఎరువులతో ఒకే ట్యాంకులో లేదా కుప్పలో కలపవద్దు."],
    },
    prevention: {
      en: ["Apply zinc sulphate as basal based on soil test, especially after paddy."],
      te: ["భూసార పరీక్ష ఆధారంగా, ముఖ్యంగా వరి తర్వాత, జింక్ సల్ఫేట్‌ను దుక్కిలో వేయండి."],
    },
    chemical: { ingredients: [] },
  },

  // ---------------- TOMATO ----------------
  {
    id: "tomato-early-blight", cropId: "tomato", type: "disease",
    name_en: "Early blight", name_te: "ఆకు మాడు తెగులు (ఎర్లీ బ్లైట్)",
    match: ["early blight", "alternaria", "ఆకు మాడు", "ఎర్లీ బ్లైట్"],
    symptoms: {
      en: ["Brown round spots with rings like a target, first on old leaves.", "Leaves yellow and fall; dark sunken spots near fruit stalk."],
      te: ["పాత ఆకులపై వలయాలతో గోధుమ రంగు గుండ్రని మచ్చలు.", "ఆకులు పసుపుగా మారి రాలతాయి; కాయ తొడిమ దగ్గర నల్లని మచ్చలు."],
    },
    organic_control: {
      en: ["Remove and destroy the lowest infected leaves today.", "Mulch the soil and water at the base, not on leaves."],
      te: ["ఈరోజే అడుగు భాగంలోని తెగులు సోకిన ఆకులను తీసి నాశనం చేయండి.", "నేలపై మల్చింగ్ వేయండి; ఆకులపై కాకుండా మొదట్లో నీరు పెట్టండి."],
    },
    fertilizer_notes: {
      en: ["Keep plants well fed with balanced nutrients; hungry plants get blight faster."],
      te: ["సమతుల్య పోషకాలు ఇవ్వండి; పోషకాలు లేని మొక్కలకు తెగులు త్వరగా సోకుతుంది."],
    },
    prevention: {
      en: ["Rotate with non-solanaceous crops for 2-3 years and stake the plants.", "Use healthy seedlings and seed treatment."],
      te: ["2-3 ఏళ్లు టమాటా కుటుంబం కాని పంటలతో మార్పిడి చేయండి; మొక్కలకు కర్రలు కట్టండి.", "ఆరోగ్యవంతమైన నారు, విత్తన శుద్ధి వాడండి."],
    },
    chemical: { ingredients: ["mancozeb", "chlorothalonil", "azoxystrobin"] },
  },
  {
    id: "tomato-fruit-borer", cropId: "tomato", type: "pest",
    name_en: "Fruit borer", name_te: "కాయ తొలుచు పురుగు",
    match: ["fruit borer", "helicoverpa", "pod borer", "caterpillar", "కాయ తొలుచు"],
    symptoms: {
      en: ["Round holes in fruit; the larva is partly inside.", "Fruit rots from the hole."],
      te: ["కాయలకు గుండ్రని రంధ్రాలు; పురుగు కొంత లోపల ఉంటుంది.", "రంధ్రం నుంచి కాయ కుళ్లిపోతుంది."],
    },
    organic_control: {
      en: ["Pick and destroy damaged fruits and larvae.", "Set pheromone traps; use HaNPV or Bt as per label."],
      te: ["దెబ్బతిన్న కాయలు, పురుగులను ఏరి నాశనం చేయండి.", "లింగాకర్షక బుట్టలు పెట్టండి; HaNPV లేదా బీటీని లేబుల్ ప్రకారం వాడండి."],
    },
    fertilizer_notes: {
      en: ["Keep nutrition balanced; do not overuse nitrogen."],
      te: ["పోషకాలు సమతుల్యంగా ఇవ్వండి; నత్రజని అతిగా వేయవద్దు."],
    },
    prevention: {
      en: ["Plant marigold as a trap crop around the field.", "Deep ploughing after harvest exposes pupae."],
      te: ["పొలం చుట్టూ బంతిని ఎర పంటగా వేయండి.", "కోత తర్వాత లోతు దుక్కి చేస్తే కోశస్థ దశలు బయటపడతాయి."],
    },
    chemical: { ingredients: ["emamectin benzoate", "spinosad"] },
  },

  // ---------------- MANGO ----------------
  {
    id: "mango-powdery-hopper", cropId: "mango", type: "disease",
    name_en: "Powdery mildew and hoppers (flowering)", name_te: "బూడిద తెగులు, తామర పురుగులు/తేనె మంచు పురుగులు (పూత దశ)",
    match: ["powdery mildew", "mildew", "hopper", "mango hopper", "బూడిద తెగులు", "తేనె మంచు"],
    symptoms: {
      en: ["White powder on flower spikes and young fruit; flowers drop.", "Sticky honeydew and black sooty mould from hoppers."],
      te: ["పూత గుత్తులు, లేత కాయలపై తెల్లని పొడి; పూత రాలిపోతుంది.", "పురుగుల వల్ల జిగురు, నల్లని మసి ఏర్పడుతుంది."],
    },
    organic_control: {
      en: ["Check flower spikes at morning; prune crowded inner branches after harvest.", "Use neem oil only when flowers are not fully open."],
      te: ["ఉదయం పూత గుత్తులను పరిశీలించండి; కోత తర్వాత దట్టమైన లోపలి కొమ్మలను కత్తిరించండి.", "పూర్తిగా పూత విచ్చుకోనప్పుడే వేప నూనె వాడండి."],
    },
    fertilizer_notes: {
      en: ["Do not give extra nitrogen during flowering."],
      te: ["పూత సమయంలో అదనపు నత్రజని వేయవద్దు."],
    },
    prevention: {
      en: ["Prune and open the tree canopy after harvest.", "Plan sprays before full bloom, not during it."],
      te: ["కోత తర్వాత చెట్టు కొమ్మలను కత్తిరించి గాలి ఆడేలా చేయండి.", "పూర్తి పూత సమయంలో కాకుండా ముందే పిచికారీ ప్రణాళిక వేసుకోండి."],
    },
    chemical: { ingredients: ["wettable sulphur or hexaconazole (mildew)", "imidacloprid (hoppers, not during full bloom)"] },
  },
  {
    id: "mango-anthracnose", cropId: "mango", type: "disease",
    name_en: "Anthracnose", name_te: "ఆంత్రాక్నోస్ (కాయ మచ్చ తెగులు)",
    match: ["anthracnose", "black spot", "ఆంత్రాక్నోస్", "కాయ మచ్చ"],
    symptoms: {
      en: ["Dark sunken spots on leaves, flowers and ripe fruit.", "Blossoms turn black and drop in wet weather."],
      te: ["ఆకులు, పూలు, పండిన కాయలపై నల్లని నొక్కుకుపోయిన మచ్చలు.", "తడి వాతావరణంలో పూత నల్లబడి రాలిపోతుంది."],
    },
    organic_control: {
      en: ["Collect and burn fallen leaves and dry twigs.", "Avoid bruising fruit at harvest."],
      te: ["రాలిన ఆకులు, ఎండు కొమ్మలను ఏరి కాల్చండి.", "కోత సమయంలో కాయలకు దెబ్బలు తగలకుండా చూడండి."],
    },
    fertilizer_notes: {
      en: ["Give balanced fertilizer after harvest; avoid excess nitrogen."],
      te: ["కోత తర్వాత సమతుల్య ఎరువులు ఇవ్వండి; అధిక నత్రజని వద్దు."],
    },
    prevention: {
      en: ["Prune dead wood; keep the orchard clean and well ventilated."],
      te: ["ఎండు కొమ్మలు కత్తిరించండి; తోటను శుభ్రంగా, గాలి ఆడేలా ఉంచండి."],
    },
    chemical: { ingredients: ["carbendazim", "mancozeb", "copper oxychloride"] },
  },

  // ---------------- MOSAMBI / SWEET ORANGE ----------------
  {
    id: "sweet-orange-canker", cropId: "sweet-orange", type: "disease",
    name_en: "Citrus canker", name_te: "నిమ్మజాతి క్యాంకర్ (గజ్జి తెగులు)",
    match: ["canker", "citrus canker", "క్యాంకర్", "గజ్జి తెగులు"],
    symptoms: {
      en: ["Raised corky brown spots with a yellow ring on leaves, twigs and fruit.", "Heavy leaf and fruit drop in wet weather."],
      te: ["ఆకులు, కొమ్మలు, కాయలపై పసుపు వలయంతో ఉబ్బిన గరుకు గోధుమ మచ్చలు.", "తడి వాతావరణంలో ఆకులు, కాయలు ఎక్కువగా రాలతాయి."],
    },
    organic_control: {
      en: ["Prune and burn affected twigs; do not compost them.", "Disinfect pruning tools between trees."],
      te: ["సోకిన కొమ్మలను కత్తిరించి కాల్చండి; ఎరువుగా చేయవద్దు.", "చెట్టు చెట్టుకూ మధ్య కత్తెర, కత్తులను శుభ్రపరచండి."],
    },
    fertilizer_notes: {
      en: ["Keep nitrogen moderate to avoid too many soft shoots."],
      te: ["లేత చిగుర్లు ఎక్కువ రాకుండా నత్రజని మితంగా వేయండి."],
    },
    prevention: {
      en: ["Use disease-free planting material; control leaf miner, whose tunnels let canker in.", "Make windbreaks around the orchard."],
      te: ["తెగులు లేని మొక్కలు నాటండి; ఆకు తొలుచు పురుగును అదుపు చేయండి, దాని సొరంగాల్లోంచి తెగులు ప్రవేశిస్తుంది.", "తోట చుట్టూ గాలి అడ్డు వరుసలు వేయండి."],
    },
    chemical: { ingredients: ["copper oxychloride", "streptomycin sulphate"] },
  },
  {
    id: "sweet-orange-leaf-miner", cropId: "sweet-orange", type: "pest",
    name_en: "Citrus leaf miner", name_te: "ఆకు తొలుచు పురుగు (లీఫ్ మైనర్)",
    match: ["leaf miner", "leafminer", "leaf-miner", "ఆకు తొలుచు", "లీఫ్ మైనర్"],
    symptoms: {
      en: ["Silvery winding tunnels on young leaves; leaves curl and twist."],
      te: ["లేత ఆకులపై వెండి రంగు వంకర సొరంగాలు; ఆకులు ముడుచుకుని వంకరగా మారతాయి."],
    },
    organic_control: {
      en: ["Remove and destroy heavily affected young shoots.", "Spray neem oil on new flushes as per label."],
      te: ["బాగా దెబ్బతిన్న లేత చిగుర్లను తీసి నాశనం చేయండి.", "కొత్త చిగుర్లపై వేప నూనెను లేబుల్ ప్రకారం పిచికారీ చేయండి."],
    },
    fertilizer_notes: {
      en: ["Avoid too much nitrogen that forces many soft flushes."],
      te: ["లేత చిగుర్లను ఎక్కువగా ప్రేరేపించే అధిక నత్రజని వద్దు."],
    },
    prevention: {
      en: ["Time pruning so new flushes do not all appear at once; inspect nursery plants."],
      te: ["కొత్త చిగుర్లన్నీ ఒకేసారి రాకుండా కత్తిరింపు సమయం చూసుకోండి; నారు మొక్కలను పరిశీలించండి."],
    },
    chemical: { ingredients: ["spinosad", "imidacloprid"] },
  },

  // ---------------- RED GRAM ----------------
  {
    id: "redgram-pod-borer", cropId: "redgram", type: "pest",
    name_en: "Pod borer (Helicoverpa)", name_te: "కాయ తొలుచు పురుగు (శనగపచ్చ పురుగు)",
    match: ["pod borer", "helicoverpa", "gram caterpillar", "pod fly", "కాయ తొలుచు", "శనగపచ్చ"],
    symptoms: {
      en: ["Green larvae feed on flower buds and young pods; round holes in pods.", "Droppings on leaves and flowers."],
      te: ["పచ్చని పురుగులు మొగ్గలు, లేత కాయలను తింటాయి; కాయలకు గుండ్రని రంధ్రాలు.", "ఆకులు, పూలపై విసర్జన కనిపిస్తుంది."],
    },
    organic_control: {
      en: ["Set pheromone traps and bird perches; shake plants and count larvae.", "Use HaNPV, Bt or neem seed kernel extract as per label."],
      te: ["లింగాకర్షక బుట్టలు, పక్షి స్థావరాలు పెట్టండి; మొక్కలను ఊపి పురుగులను లెక్కించండి.", "HaNPV, బీటీ లేదా వేప గింజల కషాయాన్ని లేబుల్ ప్రకారం వాడండి."],
    },
    fertilizer_notes: {
      en: ["Pulses need little nitrogen; give phosphate basal as recommended."],
      te: ["పప్పు జాతులకు నత్రజని తక్కువ చాలు; సిఫార్సు మేరకు భాస్వరం దుక్కిలో వేయండి."],
    },
    prevention: {
      en: ["Grow marigold or sorghum borders and intercrop as advised.", "Deep ploughing in summer."],
      te: ["బంతి లేదా జొన్న సరిహద్దు పంటలు, సిఫార్సు చేసిన అంతర పంటలు వేయండి.", "వేసవిలో లోతు దుక్కి చేయండి."],
    },
    chemical: { ingredients: ["emamectin benzoate", "indoxacarb"] },
  },
  {
    id: "redgram-wilt", cropId: "redgram", type: "disease",
    name_en: "Fusarium wilt", name_te: "ఎండు తెగులు (వడలు తెగులు)",
    match: ["wilt", "fusarium", "ఎండు తెగులు", "వడలు", "వాడు తెగులు"],
    symptoms: {
      en: ["Plants yellow and dry in patches; stem cut shows dark brown streaks inside.", "Roots look normal but plant dies suddenly."],
      te: ["మొక్కలు మడులుగా పసుపుగా మారి ఎండిపోతాయి; కాండం చీరితే లోపల గోధుమ గీతలు.", "వేర్లు సాధారణంగా కనిపించినా మొక్క హఠాత్తుగా చనిపోతుంది."],
    },
    organic_control: {
      en: ["Remove and destroy wilted plants; do not irrigate from affected patches to healthy ones.", "Use Trichoderma in the soil or as seed treatment."],
      te: ["వడలిన మొక్కలను తీసి నాశనం చేయండి; సోకిన ప్రాంతం నుంచి ఆరోగ్యమైన ప్రాంతానికి నీరు పారనివ్వవద్దు.", "ట్రైకోడెర్మాను నేలలో లేదా విత్తన శుద్ధికి వాడండి."],
    },
    fertilizer_notes: {
      en: ["No fertilizer cures wilt; keep balanced nutrition and avoid waterlogging."],
      te: ["ఏ ఎరువు కూడా ఈ తెగులును నయం చేయదు; సమతుల్య పోషణ ఇచ్చి నీరు నిలవకుండా చూడండి."],
    },
    prevention: {
      en: ["Use wilt-resistant varieties and rotate with cereals such as sorghum.", "Treat seed before sowing."],
      te: ["ఎండు తెగులును తట్టుకునే రకాలు వాడండి; జొన్న వంటి ధాన్య పంటలతో మార్పిడి చేయండి.", "విత్తే ముందు విత్తన శుద్ధి చేయండి."],
    },
    chemical: { ingredients: ["carbendazim or thiram (seed treatment only)"], note_en: "There is no reliable spray cure for wilt. Prevention is the main control.", note_te: "ఈ తెగులుకు పిచికారీతో నమ్మదగిన చికిత్స లేదు. నివారణే ముఖ్యం." },
  },

  // ---------------- GROUNDNUT ----------------
  {
    id: "groundnut-tikka", cropId: "groundnut", type: "disease",
    name_en: "Tikka leaf spot", name_te: "టిక్కా ఆకు మచ్చ తెగులు",
    match: ["tikka", "leaf spot", "early leaf spot", "late leaf spot", "టిక్కా", "ఆకు మచ్చ"],
    symptoms: {
      en: ["Round dark brown to black spots with a yellow ring on leaves.", "Leaves yellow and drop, leaving bare stems."],
      te: ["ఆకులపై పసుపు వలయంతో గుండ్రని గోధుమ-నలుపు మచ్చలు.", "ఆకులు పసుపుగా మారి రాలి, కాండాలు మాత్రమే మిగులుతాయి."],
    },
    organic_control: {
      en: ["Remove affected crop residue after harvest; do not leave it in the field.", "Spray neem seed kernel extract early as per label."],
      te: ["కోత తర్వాత సోకిన పంట అవశేషాలను పొలంలో వదలకుండా తొలగించండి.", "ప్రారంభంలో వేప గింజల కషాయాన్ని లేబుల్ ప్రకారం పిచికారీ చేయండి."],
    },
    fertilizer_notes: {
      en: ["Give gypsum at flowering as recommended; it helps pod filling and calcium."],
      te: ["పూత దశలో సిఫార్సు మేరకు జిప్సం వేయండి; ఇది కాయ గట్టిపడటానికి, కాల్షియంకు మేలు."],
    },
    prevention: {
      en: ["Use treated seed and tolerant varieties; intercrop with red gram as advised.", "Avoid sowing groundnut after groundnut."],
      te: ["శుద్ధి చేసిన విత్తనం, తట్టుకునే రకాలు వాడండి; సిఫార్సు మేరకు కంది అంతర పంటగా వేయండి.", "వేరుశనగ తర్వాత వేరుశనగ వేయవద్దు."],
    },
    chemical: { ingredients: ["chlorothalonil", "mancozeb", "hexaconazole"] },
  },
  {
    id: "groundnut-iron", cropId: "groundnut", type: "deficiency",
    name_en: "Iron deficiency (chlorosis)", name_te: "ఇనుము లోపం (ఆకు పసుపు రంగు)",
    match: ["iron", "chlorosis", "yellowing", "ఇనుము", "పసుపు రంగు"],
    symptoms: {
      en: ["Young leaves turn yellow or white while veins stay green.", "Common in calcareous or alkaline soil and waterlogged patches."],
      te: ["ఈనెలు పచ్చగా ఉండి, లేత ఆకులు పసుపు లేదా తెల్లగా మారతాయి.", "సున్నపు, క్షార నేలల్లో లేదా నీరు నిలిచే చోట ఎక్కువ."],
    },
    organic_control: {
      en: ["Improve drainage and add well-rotted farmyard manure."],
      te: ["నీరు పోయేలా చేసి, బాగా కుళ్లిన పశువుల ఎరువు వేయండి."],
    },
    fertilizer_notes: {
      en: ["Foliar ferrous sulphate is the usual correction; ask your AEO/KVK for the concentration and repeat timing.", "Do not confuse with nitrogen shortage: check whether young leaves are affected first."],
      te: ["సాధారణ పరిష్కారం ఫెర్రస్ సల్ఫేట్ పిచికారీ; గాఢత, మళ్లీ వేసే సమయం కోసం AEO/KVK ను అడగండి.", "నత్రజని లోపంతో కలవరపడవద్దు: ముందుగా లేత ఆకులే దెబ్బతిన్నాయో చూడండి."],
    },
    prevention: {
      en: ["Avoid waterlogging; apply organic matter regularly and test the soil."],
      te: ["నీరు నిలవకుండా చూడండి; సేంద్రియ ఎరువులు క్రమం తప్పకుండా వేసి, భూసార పరీక్ష చేయించండి."],
    },
    chemical: { ingredients: [] },
  },

  // ---------------- BRINJAL ----------------
  {
    id: "brinjal-shoot-fruit-borer", cropId: "brinjal", type: "pest",
    name_en: "Shoot and fruit borer", name_te: "కాండం, కాయ తొలుచు పురుగు",
    match: ["shoot and fruit borer", "shoot borer", "fruit borer", "brinjal borer", "కాండం తొలుచు", "కాయ తొలుచు"],
    symptoms: {
      en: ["Young shoots droop and wither; fruit has small entry holes with droppings.", "Fruits become unmarketable."],
      te: ["లేత కొమ్మలు వాడిపోయి వడలుతాయి; కాయలకు చిన్న రంధ్రాలు, విసర్జన ఉంటాయి.", "కాయలు అమ్ముడుపోని స్థితికి వస్తాయి."],
    },
    organic_control: {
      en: ["Clip and destroy wilted shoots and bored fruits every few days.", "Set pheromone traps and spray neem seed kernel extract as per label."],
      te: ["వాడిన కొమ్మలను, రంధ్రాలున్న కాయలను కొన్ని రోజులకోసారి కత్తిరించి నాశనం చేయండి.", "లింగాకర్షక బుట్టలు పెట్టి, వేప గింజల కషాయాన్ని లేబుల్ ప్రకారం చల్లండి."],
    },
    fertilizer_notes: {
      en: ["Avoid heavy nitrogen; balanced feeding gives firmer shoots."],
      te: ["ఎక్కువ నత్రజని వద్దు; సమతుల్య పోషణతో కొమ్మలు గట్టిగా ఉంటాయి."],
    },
    prevention: {
      en: ["Remove old crop residue and rotate with non-solanaceous crops.", "Grow a border of maize or marigold."],
      te: ["పాత పంట అవశేషాలు తొలగించండి; వంకాయ కుటుంబం కాని పంటలతో మార్పిడి చేయండి.", "చుట్టూ మొక్కజొన్న లేదా బంతి వేయండి."],
    },
    chemical: { ingredients: ["emamectin benzoate", "chlorantraniliprole"] },
  },
  {
    id: "brinjal-bacterial-wilt", cropId: "brinjal", type: "disease",
    name_en: "Bacterial wilt", name_te: "బాక్టీరియా వడలు తెగులు",
    match: ["bacterial wilt", "wilt", "వడలు", "బాక్టీరియా"],
    symptoms: {
      en: ["Whole plant wilts suddenly while leaves are still green.", "Cut stem placed in water releases milky threads."],
      te: ["ఆకులు పచ్చగా ఉండగానే మొక్క మొత్తం హఠాత్తుగా వడలిపోతుంది.", "కాండపు ముక్కను నీటిలో ఉంచితే పాల వంటి దారాలు వస్తాయి."],
    },
    organic_control: {
      en: ["Uproot and destroy wilted plants with soil around roots.", "Improve drainage; do not let irrigation water flow from sick to healthy rows."],
      te: ["వడిలిన మొక్కలను వేర్ల చుట్టూ మట్టితో సహా తీసి నాశనం చేయండి.", "నీరు పోయేలా చూడండి; సోకిన వరుసల నుంచి ఆరోగ్యమైన వరుసలకు నీరు పారనివ్వవద్దు."],
    },
    fertilizer_notes: {
      en: ["No fertilizer cures it; add organic matter and keep soil pH balanced as advised."],
      te: ["ఏ ఎరువు దీనిని నయం చేయదు; సేంద్రియ ఎరువు వేసి, సూచన మేరకు నేల pH సమతుల్యంగా ఉంచండి."],
    },
    prevention: {
      en: ["Rotate with cereals for 2-3 years; use resistant varieties or grafted seedlings where available.", "Raise seedlings in clean, healthy soil."],
      te: ["2-3 ఏళ్లు ధాన్య పంటలతో మార్పిడి చేయండి; అందుబాటులో ఉంటే నిరోధక రకాలు, అంటు కట్టిన నారు వాడండి.", "శుభ్రమైన, ఆరోగ్యమైన మట్టిలో నారు పెంచండి."],
    },
    chemical: { ingredients: [], note_en: "There is no reliable chemical cure. Prevention and crop rotation are the main control.", note_te: "నమ్మదగిన రసాయన చికిత్స లేదు. నివారణ, పంట మార్పిడే ముఖ్యం." },
  },

  // ---------------- OKRA ----------------
  {
    id: "okra-yvmv", cropId: "okra", type: "disease",
    name_en: "Yellow vein mosaic virus", name_te: "పసుపు ఈనె మొజాయిక్ వైరస్",
    match: ["yellow vein mosaic", "yvmv", "mosaic", "yellow vein", "పసుపు ఈనె", "మొజాయిక్", "ఈనె"],
    symptoms: {
      en: ["Veins turn bright yellow; leaves later turn pale yellow overall.", "Fruits are small, pale and hard."],
      te: ["ఈనెలు ప్రకాశవంతమైన పసుపుగా మారి, తర్వాత ఆకు మొత్తం పాలిపోతుంది.", "కాయలు చిన్నగా, పాలిపోయి, గట్టిగా ఉంటాయి."],
    },
    organic_control: {
      en: ["Uproot and destroy infected plants early; the virus spreads by whitefly.", "Use yellow sticky traps and spray neem oil as per label to reduce whiteflies."],
      te: ["వైరస్ తెల్ల దోమ ద్వారా వ్యాపిస్తుంది; సోకిన మొక్కలను ముందుగానే తీసి నాశనం చేయండి.", "తెల్ల దోమను తగ్గించడానికి పసుపు జిగురు అట్టలు, వేప నూనెను లేబుల్ ప్రకారం వాడండి."],
    },
    fertilizer_notes: {
      en: ["No fertilizer cures a virus; keep plants well fed so new growth stays strong."],
      te: ["వైరస్‌ను ఏ ఎరువు నయం చేయదు; కొత్త ఎదుగుదల బలంగా ఉండేలా పోషకాలు ఇవ్వండి."],
    },
    prevention: {
      en: ["Choose resistant or tolerant varieties; remove weeds that host whitefly.", "Avoid sowing okra next to older okra or cotton."],
      te: ["నిరోధక లేదా తట్టుకునే రకాలు ఎంచుకోండి; తెల్ల దోమకు ఆశ్రయమిచ్చే కలుపును తొలగించండి.", "పాత బెండ లేదా పత్తి పక్కన బెండ వేయవద్దు."],
    },
    chemical: { ingredients: ["spiromesifen or diafenthiuron (whitefly vector only)"], note_en: "Sprays only reduce the insect that spreads the virus. They do not cure infected plants.", note_te: "పిచికారీ వైరస్ వ్యాపింపజేసే పురుగును మాత్రమే తగ్గిస్తుంది. సోకిన మొక్కలను నయం చేయదు." },
  },
  {
    id: "okra-jassid", cropId: "okra", type: "pest",
    name_en: "Jassids and aphids", name_te: "పచ్చ దోమ, పేనుబంక",
    match: ["jassid", "aphid", "hopper", "sucking", "పచ్చ దోమ", "పేనుబంక"],
    symptoms: {
      en: ["Leaf edges turn yellow, curl downward and turn brown (hopper burn).", "Sticky leaves with small insects on the underside."],
      te: ["ఆకుల అంచులు పసుపుగా మారి, కిందికి ముడుచుకుని, గోధుమ రంగులోకి మారతాయి.", "ఆకులు జిగురుగా ఉండి, అడుగున చిన్న పురుగులు కనిపిస్తాయి."],
    },
    organic_control: {
      en: ["Check the underside of 20 leaves today; spray neem oil as per label.", "Use yellow sticky traps."],
      te: ["ఈరోజు 20 ఆకుల అడుగు భాగం పరిశీలించండి; వేప నూనెను లేబుల్ ప్రకారం చల్లండి.", "పసుపు జిగురు అట్టలు వాడండి."],
    },
    fertilizer_notes: {
      en: ["Keep nitrogen moderate; lush soft growth attracts more insects."],
      te: ["నత్రజని మితంగా వేయండి; లేతగా పచ్చగా ఉండే పెరుగుదల ఎక్కువ పురుగులను ఆకర్షిస్తుంది."],
    },
    prevention: {
      en: ["Use tolerant varieties; keep the field free of weeds."],
      te: ["తట్టుకునే రకాలు వాడండి; పొలాన్ని కలుపు లేకుండా ఉంచండి."],
    },
    chemical: { ingredients: ["thiamethoxam", "flonicamid"] },
  },
];

const norm = (s) => String(s || "").toLowerCase().replace(/\s+/g, " ").trim();

// English crop name or crop id -> crop id, using the crop catalog.
export function cropIdFromName(name) {
  const n = norm(name);
  if (!n) return null;
  for (const g of cropCategories) {
    for (const c of g.crops) {
      if (c.id === n || norm(c.en) === n || norm(c.te) === n) return c.id;
    }
  }
  return null;
}

export function cropLabel(cropId, language) {
  for (const g of cropCategories) {
    const c = g.crops.find((x) => x.id === cropId);
    if (c) return language === "te" ? c.te : c.en;
  }
  return cropId;
}

export const LIBRARY_CROPS = [...new Set(ISSUES.map((i) => i.cropId))];

// Best curated entry for an AI diagnosis. Needs the crop to be known; when it is
// not known, only an unambiguous single match is returned.
export function findIssue(diseaseText, crop) {
  const text = norm(diseaseText);
  if (!text) return null;
  const cropId = cropIdFromName(crop);
  const scored = ISSUES.filter((i) => !cropId || i.cropId === cropId)
    .map((i) => {
      const hit = [i.name_en, i.name_te, ...i.match].filter((k) => text.includes(norm(k)));
      return { issue: i, score: hit.reduce((m, k) => Math.max(m, norm(k).length), 0) };
    })
    .filter((x) => x.score >= 4)
    .sort((a, b) => b.score - a.score);
  if (!scored.length) return null;
  if (!cropId && scored.length > 1 && scored[0].score === scored[1].score) return null;
  return scored[0].issue;
}

export function searchIssues(query, cropId, type) {
  const q = norm(query);
  return ISSUES.filter((i) => (!cropId || i.cropId === cropId) && (!type || i.type === type)).filter((i) => {
    if (!q) return true;
    const hay = norm([i.name_en, i.name_te, ...i.match, cropLabel(i.cropId, "en"), cropLabel(i.cropId, "te")].join(" "));
    return hay.includes(q);
  });
}