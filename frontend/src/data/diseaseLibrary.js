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

// Compact builder. Each pair is [English list, Telugu list].
const E = (id, cropId, type, name_en, name_te, match, symptoms, organic, fertilizer, prevention, chemical) => ({
  id, cropId, type, name_en, name_te, match,
  symptoms: { en: symptoms[0], te: symptoms[1] },
  organic_control: { en: organic[0], te: organic[1] },
  fertilizer_notes: { en: fertilizer[0], te: fertilizer[1] },
  prevention: { en: prevention[0], te: prevention[1] },
  chemical,
});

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

  // ================= Step 7: expanded entries (E helper: [English, Telugu] pairs) =================
  // ---- PADDY ----
  E("paddy-stem-borer", "paddy", "pest", "Yellow stem borer", "కాండం తొలుచు పురుగు",
    ["stem borer", "dead heart", "deadheart", "white ear", "whiteear", "కాండం తొలుచు", "తెల్ల కంకి", "మొవ్వు"],
    [["Young tillers dry at the centre and pull out easily (dead heart).", "Later, panicles turn white and empty (white ear)."],
     ["లేత పిలకల మధ్య ఆకు ఎండి, సులభంగా ఊడి వస్తుంది (డెడ్ హార్ట్).", "తర్వాత కంకులు తెల్లగా, గింజలు లేకుండా మారతాయి (తెల్ల కంకి)."]],
    [["Put pheromone traps and release Trichogramma egg cards as advised by your AEO.", "Remove egg masses and dead hearts; cut stubble close to the ground after harvest."],
     ["లింగాకర్షక బుట్టలు పెట్టి, AEO సూచన మేరకు ట్రైకోగ్రామా గుడ్డు కార్డులు వదలండి.", "గుడ్ల గుంపులు, ఎండిన మొవ్వులను తీసేయండి; కోత తర్వాత మొదళ్లను నేలకు దగ్గరగా కోయండి."]],
    [["Avoid heavy nitrogen; split urea into smaller doses."], ["అధిక నత్రజని వద్దు; యూరియాను చిన్న దఫాలుగా వేయండి."]],
    [["Transplant on time with recommended varieties; avoid staggered planting in the same area.", "Plough and flood stubble to kill resting larvae."],
     ["సిఫార్సు చేసిన రకాలతో సమయానికి నాటండి; ఒకే ప్రాంతంలో వేర్వేరు సమయాల్లో నాటవద్దు.", "మొదళ్లను దున్ని నీరు పెడితే నిద్రావస్థ పురుగులు చనిపోతాయి."]],
    { ingredients: ["cartap hydrochloride", "chlorantraniliprole"] }),
  E("paddy-bacterial-blight", "paddy", "disease", "Bacterial leaf blight", "బాక్టీరియా ఆకుమాడు తెగులు",
    ["bacterial leaf blight", "bacterial blight", "blb", "kresek", "ఆకుమాడు", "ఆకు మాడు"],
    [["Yellow wavy stripes from the leaf tip and edges that turn straw-coloured.", "Milky droplets on young lesions in the morning; leaves dry from the top."],
     ["ఆకు కొన, అంచుల నుంచి పసుపు రంగు ఉంగరాల చారలు; తర్వాత గడ్డి రంగులోకి మారతాయి.", "ఉదయం లేత మచ్చలపై పాల వంటి బిందువులు; ఆకులు పై నుంచి ఎండుతాయి."]],
    [["Drain the field and stop irrigation water flowing from affected plots to healthy ones.", "Do not clip seedling tips at transplanting."],
     ["నీరు తీసివేయండి; సోకిన మడుల నుంచి ఆరోగ్యమైన మడులకు నీరు పారనివ్వవద్దు.", "నాటేటప్పుడు నారు కొనలను కత్తిరించవద్దు."]],
    [["Stop extra nitrogen; give potash as recommended."], ["అదనపు నత్రజని ఆపండి; సిఫార్సు మేరకు పొటాష్ ఇవ్వండి."]],
    [["Use resistant varieties and clean seed; keep bunds free of weeds.", "Avoid flood-prone, poorly drained plots."],
     ["నిరోధక రకాలు, శుభ్రమైన విత్తనం వాడండి; గట్లపై కలుపు లేకుండా చూడండి.", "నీరు నిలిచే, నీటి పారుదల లేని మడులు మానండి."]],
    { ingredients: ["copper oxychloride", "streptomycin sulphate"], note_en: "Sprays give only limited control. Prevention matters most.", note_te: "పిచికారీతో నియంత్రణ పరిమితమే. నివారణే ముఖ్యం." }),
  E("paddy-leaf-folder", "paddy", "pest", "Leaf folder", "ఆకు చుట్టు పురుగు",
    ["leaf folder", "leaffolder", "ఆకు చుట్టు", "ఆకుచుట్టు"],
    [["Leaves folded lengthwise with a green larva inside.", "White scraped streaks on leaves; fields look whitish from a distance."],
     ["ఆకులు పొడవుగా మడిచి, లోపల ఆకుపచ్చ పురుగు ఉంటుంది.", "ఆకులపై తెల్లని గీకిన చారలు; పొలం దూరం నుంచి తెల్లగా కనిపిస్తుంది."]],
    [["Check 20 hills for folded leaves today; drag a rope over the crop to dislodge larvae.", "Conserve spiders and other natural enemies."],
     ["ఈరోజే 20 మొక్కల్లో మడిచిన ఆకులు చూడండి; తాడును పంటపై లాగి పురుగులను కిందపడేయండి.", "సాలీళ్లు, ఇతర మిత్ర పురుగులను కాపాడండి."]],
    [["Avoid excess nitrogen; it gives dark, soft leaves that attract the moth."], ["అధిక నత్రజని వద్దు; ముదురు పచ్చ, మెత్తని ఆకులను ఈ పురుగు ఇష్టపడుతుంది."]],
    [["Keep bunds clean of grasses; avoid early broad-spectrum sprays."], ["గట్లపై గడ్డి లేకుండా చూడండి; ముందుగా విస్తృత పురుగుమందులు వద్దు."]],
    { ingredients: ["chlorantraniliprole", "cartap hydrochloride"] }),
  E("paddy-zinc", "paddy", "deficiency", "Zinc deficiency (Khaira)", "జింక్ లోపం (ఖైరా)",
    ["zinc", "khaira", "జింక్", "ఖైరా"],
    [["Rusty brown spots on middle leaves 2-4 weeks after transplanting; plants stunted.", "Patchy, uneven growth in the field."],
     ["నాటిన 2-4 వారాలకు మధ్య ఆకులపై తుప్పు రంగు మచ్చలు; మొక్కలు గిడసబారతాయి.", "పొలంలో అక్కడక్కడా అసమానంగా పెరుగుదల."]],
    [["Drain the field for a few days and add organic manure."], ["కొన్ని రోజులు నీరు తీసివేసి సేంద్రియ ఎరువు వేయండి."]],
    [["Zinc sulphate is the usual correction, basal or as a foliar spray. Ask your AEO/KVK for the amount and timing.", "Do not mix zinc sulphate with phosphate fertilizers in the same tank."],
     ["సాధారణ పరిష్కారం జింక్ సల్ఫేట్ (దుక్కిలో లేదా పిచికారీ). పరిమాణం, సమయం కోసం AEO/KVK ను అడగండి.", "జింక్ సల్ఫేట్‌ను ఫాస్ఫేట్ ఎరువులతో ఒకే ట్యాంకులో కలపవద్దు."]],
    [["Apply zinc sulphate before transplanting on soils that showed the problem; use a soil test."], ["గతంలో సమస్య వచ్చిన నేలల్లో నాటే ముందు జింక్ సల్ఫేట్ వేయండి; భూసార పరీక్ష చేయించండి."]],
    { ingredients: [] }),

  // ---- COTTON ----
  E("cotton-mealybug", "cotton", "pest", "Mealybug", "పిండి నల్లి",
    ["mealybug", "mealy bug", "పిండి నల్లి", "పిండినల్లి"],
    [["White cottony masses on stems, leaves and bolls; plants stunted and sticky.", "Black sooty mould and ants moving on the plants."],
     ["కాండం, ఆకులు, కాయలపై తెల్లని దూది వంటి గుంపులు; మొక్కలు గిడసబారి జిగురుగా ఉంటాయి.", "నల్లని మసి, మొక్కలపై చీమల సంచారం కనిపిస్తాయి."]],
    [["Uproot and destroy heavily infested plants; remove weeds and hosts such as parthenium from bunds.", "Spray neem oil as per label on early patches."],
     ["బాగా సోకిన మొక్కలను పీకి నాశనం చేయండి; గట్లపై కలుపు, పార్థీనియం వంటి అతిథి మొక్కలను తొలగించండి.", "ప్రారంభ దశలో వేప నూనెను లేబుల్ ప్రకారం చల్లండి."]],
    [["Keep nutrition balanced; avoid too much nitrogen."], ["పోషకాలు సమతుల్యంగా ఇవ్వండి; నత్రజని ఎక్కువ వద్దు."]],
    [["Do not move tools or cattle from infested plots to clean ones.", "Control ants, which protect mealybugs."],
     ["సోకిన పొలాల నుంచి పనిముట్లు, పశువులను శుభ్రమైన పొలాలకు తీసుకెళ్లవద్దు.", "మీలీబగ్‌ను కాపాడే చీమలను అదుపు చేయండి."]],
    { ingredients: ["buprofezin", "thiamethoxam"] }),
  E("cotton-para-wilt", "cotton", "disease", "Para wilt (sudden wilt)", "పారావిల్ట్ (హఠాత్తుగా వడలడం)",
    ["para wilt", "parawilt", "sudden wilt", "పారావిల్ట్", "హఠాత్తుగా"],
    [["Plants wilt suddenly in a few days after heavy rain or irrigation following a dry spell.", "Leaves droop and drop while the plant may still look green."],
     ["పొడి వాతావరణం తర్వాత భారీ వర్షం లేదా నీటి తడి ఇచ్చాక కొద్ది రోజుల్లో మొక్కలు హఠాత్తుగా వడలిపోతాయి.", "ఆకులు వాలిపోయి రాలతాయి; మొక్క ఇంకా పచ్చగా కనిపించవచ్చు."]],
    [["Drain excess water at once and loosen the soil around plants when it is just workable.", "Give light irrigation in the next few days instead of heavy flooding."],
     ["అధిక నీటిని వెంటనే తీసివేయండి; నేల పదునైనప్పుడు మొక్కల చుట్టూ గుల్ల చేయండి.", "తర్వాత కొన్ని రోజులు భారీ తడికి బదులు తేలికపాటి తడి ఇవ్వండి."]],
    [["Do not add extra fertilizer to wilting plants; support recovery with drainage first."], ["వడలిన మొక్కలకు అదనపు ఎరువు వేయవద్దు; ముందు నీటి పారుదలతో కోలుకునేలా చేయండి."]],
    [["Improve drainage on black soils; avoid long dry spells followed by heavy water.", "Ask your AEO/KVK about tolerant hybrids and recovery steps for your area."],
     ["నల్లరేగడి నేలల్లో నీటి పారుదల మెరుగుపరచండి; చాలా రోజుల పొడి తర్వాత ఒకేసారి ఎక్కువ నీరు వద్దు.", "మీ ప్రాంతానికి తట్టుకునే హైబ్రిడ్లు, కోలుకునే చర్యల గురించి AEO/KVK ను అడగండి."]],
    { ingredients: [], note_en: "Recovery depends on drainage and soil moisture. Ask your AEO/KVK before any soil drench.", note_te: "కోలుకోవడం నీటి పారుదల, నేల తేమపై ఆధారపడుతుంది. మట్టిలో మందు పోయే ముందు AEO/KVK ను అడగండి." }),

  // ---- CHILLI ----
  E("chilli-powdery-mildew", "chilli", "disease", "Powdery mildew", "బూడిద తెగులు",
    ["powdery mildew", "mildew", "బూడిద తెగులు", "బూడిద"],
    [["White powdery patches on the underside of leaves with yellow spots on top.", "Leaves curl, yellow and drop; flowers and fruit set fall."],
     ["ఆకుల అడుగున తెల్లని పొడి మచ్చలు, పైన పసుపు మచ్చలు.", "ఆకులు ముడుచుకుని, పసుపుగా మారి రాలతాయి; పూత, కాత తగ్గుతుంది."]],
    [["Remove badly affected leaves; avoid crowding by keeping recommended spacing."], ["బాగా సోకిన ఆకులను తొలగించండి; సిఫార్సు చేసిన దూరం పాటించి దట్టంగా ఉండకుండా చూడండి."]],
    [["Avoid heavy nitrogen; give potash as recommended."], ["అధిక నత్రజని వద్దు; సిఫార్సు మేరకు పొటాష్ ఇవ్వండి."]],
    [["Check the underside of leaves every week in dry, warm weather with cool nights."], ["పొడి, వెచ్చని పగలు, చల్లని రాత్రుల వాతావరణంలో ప్రతి వారం ఆకుల అడుగు భాగం చూడండి."]],
    { ingredients: ["wettable sulphur", "hexaconazole"] }),
  E("chilli-wilt", "chilli", "disease", "Wilt and collar rot", "వడలు తెగులు, మొదలు కుళ్ళు",
    ["wilt", "collar rot", "root rot", "damping off", "వడలు", "మొదలు కుళ్ళు", "వేరు కుళ్ళు"],
    [["Plants wilt from the top, often in patches; the stem near the soil turns brown or rots.", "Roots are brown and the plant pulls out easily."],
     ["మొక్కలు పై నుంచి వడలుతాయి, తరచూ మడులుగా; నేల దగ్గర కాండం గోధుమ రంగులోకి మారి కుళ్లుతుంది.", "వేర్లు గోధుమ రంగులో ఉండి మొక్క సులభంగా ఊడి వస్తుంది."]],
    [["Uproot and destroy wilted plants with soil around roots; do not let water flow from sick to healthy rows.", "Use Trichoderma in the soil or with compost as per label."],
     ["వడిలిన మొక్కలను మట్టితో సహా పీకి నాశనం చేయండి; సోకిన వరుసల నుంచి ఆరోగ్యమైన వరుసలకు నీరు పారనివ్వవద్దు.", "ట్రైకోడెర్మాను లేబుల్ ప్రకారం నేలలో లేదా కంపోస్టుతో కలిపి వాడండి."]],
    [["No fertilizer cures wilt. Avoid waterlogging and give balanced nutrition to healthy plants."], ["ఏ ఎరువు వడలు తెగులును నయం చేయదు. నీరు నిలవకుండా చూసి, ఆరోగ్యమైన మొక్కలకు సమతుల్య పోషణ ఇవ్వండి."]],
    [["Raise seedlings on raised, well-drained nursery beds with treated seed.", "Rotate with cereals for 2-3 years."],
     ["ఎత్తైన, నీరు పోయే నారుమళ్లలో విత్తన శుద్ధి చేసిన విత్తనంతో నారు పెంచండి.", "2-3 ఏళ్లు ధాన్య పంటలతో పంట మార్పిడి చేయండి."]],
    { ingredients: [], note_en: "There is no reliable spray cure. Any soil drench should follow AEO/KVK advice and the product label.", note_te: "నమ్మదగిన పిచికారీ చికిత్స లేదు. మట్టిలో పోసే మందు AEO/KVK సలహా, లేబుల్ ప్రకారమే వాడండి." }),
  E("chilli-fruit-borer", "chilli", "pest", "Fruit borer", "కాయ తొలుచు పురుగు",
    ["fruit borer", "helicoverpa", "spodoptera", "caterpillar", "కాయ తొలుచు"],
    [["Round holes in green or ripe fruit with droppings; larvae inside or on the fruit.", "Flower buds and young fruits drop."],
     ["పచ్చి లేదా పండిన కాయలకు గుండ్రని రంధ్రాలు, విసర్జన; పురుగులు కాయ లోపల లేదా పైన ఉంటాయి.", "మొగ్గలు, లేత కాయలు రాలిపోతాయి."]],
    [["Pick and destroy damaged fruits and larvae; set pheromone traps.", "Use HaNPV or Bt as per label."],
     ["దెబ్బతిన్న కాయలను, పురుగులను ఏరి నాశనం చేయండి; లింగాకర్షక బుట్టలు పెట్టండి.", "HaNPV లేదా బీటీని లేబుల్ ప్రకారం వాడండి."]],
    [["Keep nutrition balanced; do not overuse nitrogen."], ["పోషకాలు సమతుల్యంగా ఇవ్వండి; నత్రజని అతిగా వద్దు."]],
    [["Grow marigold as a trap crop around the field.", "Deep ploughing after harvest exposes pupae."],
     ["పొలం చుట్టూ బంతిని ఎర పంటగా వేయండి.", "కోత తర్వాత లోతు దుక్కి చేస్తే కోశస్థ దశలు బయటపడతాయి."]],
    { ingredients: ["emamectin benzoate", "spinosad"] }),

  // ---- MAIZE ----
  E("maize-stem-borer", "maize", "pest", "Stem borer", "కాండం తొలుచు పురుగు",
    ["stem borer", "shot hole", "dead heart", "కాండం తొలుచు"],
    [["Small shot holes in young leaves, and dead heart in the central shoot.", "Stem tunnels with sawdust-like droppings."],
     ["లేత ఆకులపై చిన్న రంధ్రాలు; మధ్య మొవ్వు ఎండిపోతుంది (డెడ్ హార్ట్).", "కాండంలో సొరంగాలు, రంపపు పొట్టు వంటి విసర్జన."]],
    [["Release Trichogramma egg cards as advised by your AEO.", "Remove and destroy dead hearts; destroy stubble after harvest."],
     ["AEO సూచన మేరకు ట్రైకోగ్రామా గుడ్డు కార్డులు వదలండి.", "ఎండిన మొవ్వులను తీసి నాశనం చేయండి; కోత తర్వాత మొదళ్లను నాశనం చేయండి."]],
    [["Give recommended nitrogen in splits; strong plants tolerate damage better."], ["సిఫార్సు చేసిన నత్రజనిని దఫాలుగా ఇవ్వండి; బలమైన మొక్కలు నష్టాన్ని బాగా తట్టుకుంటాయి."]],
    [["Sow on time in the recommended window; avoid overlapping crops of different ages."], ["సిఫార్సు చేసిన సమయంలో విత్తండి; వేర్వేరు వయసుల పంటలు కలిసి ఉండకుండా చూడండి."]],
    { ingredients: ["chlorantraniliprole"], note_en: "Aim the spray or granules into the whorl as the label directs.", note_te: "లేబుల్ సూచన ప్రకారం పిచికారీని/గుళికలను గుండెలోకి వేయండి." }),
  E("maize-turcicum-blight", "maize", "disease", "Turcicum leaf blight", "ఆకు మాడు తెగులు (టర్సికం)",
    ["turcicum", "leaf blight", "northern leaf blight", "ఆకు మాడు", "టర్సికం"],
    [["Long cigar-shaped grey-green or tan lesions on leaves, starting on lower leaves.", "Lesions join and leaves dry; yield falls in humid weather."],
     ["ఆకులపై పొడవైన చుట్ట ఆకారపు బూడిద-పచ్చ లేదా గోధుమ మచ్చలు; ముందు కింది ఆకుల్లో మొదలవుతాయి.", "మచ్చలు కలిసి ఆకులు ఎండుతాయి; తేమ వాతావరణంలో దిగుబడి తగ్గుతుంది."]],
    [["Remove and destroy crop residue after harvest; avoid dense planting."], ["కోత తర్వాత పంట అవశేషాలను తొలగించి నాశనం చేయండి; దట్టంగా నాటవద్దు."]],
    [["Keep nitrogen and potash balanced; starved plants suffer more."], ["నత్రజని, పొటాష్ సమతుల్యంగా ఇవ్వండి; పోషకాలు లేని మొక్కలకు ఎక్కువ నష్టం."]],
    [["Choose tolerant hybrids and rotate with non-cereal crops."], ["తట్టుకునే హైబ్రిడ్లు ఎంచుకోండి; ధాన్యేతర పంటలతో పంట మార్పిడి చేయండి."]],
    { ingredients: ["mancozeb", "propiconazole"] }),
  E("maize-nitrogen", "maize", "deficiency", "Nitrogen deficiency", "నత్రజని లోపం",
    ["nitrogen", "v-shaped", "yellowing from tip", "నత్రజని"],
    [["V-shaped yellowing from the tip of the older, lower leaves toward the midrib.", "Pale, stunted plants and thin cobs."],
     ["కింది పాత ఆకుల కొన నుంచి మధ్య ఈనె వైపు V ఆకారంలో పసుపు రంగు.", "మొక్కలు పాలిపోయి, గిడసబారి, కంకులు సన్నగా ఉంటాయి."]],
    [["Add well-rotted manure in the next crop to improve the soil."], ["తర్వాతి పంటకు బాగా కుళ్లిన ఎరువు వేసి నేలను మెరుగుపరచండి."]],
    [["Urea in split doses is the usual correction; use the Fertilizer calculator for the split schedule.", "Apply when the soil has moisture, and do not apply before heavy rain."],
     ["సాధారణ పరిష్కారం యూరియాను దఫాలుగా వేయడం; దఫాల వివరాలకు ఎరువుల కాలిక్యులేటర్ చూడండి.", "నేలలో తేమ ఉన్నప్పుడే వేయండి; భారీ వర్షం ముందు వేయవద్దు."]],
    [["Follow the recommended split schedule; avoid waterlogging that washes nitrogen away."], ["సిఫార్సు చేసిన దఫాల ప్రకారం వేయండి; నత్రజనిని కొట్టుకుపోయేలా చేసే నీటి నిల్వ వద్దు."]],
    { ingredients: [] }),

  // ---- TOMATO ----
  E("tomato-late-blight", "tomato", "disease", "Late blight", "ఆలస్య ఆకు మాడు తెగులు (లేట్ బ్లైట్)",
    ["late blight", "phytophthora", "లేట్ బ్లైట్", "ఆలస్య ఆకు"],
    [["Large greasy, water-soaked dark patches on leaves and stems in cool, humid weather.", "White fuzzy growth under leaves; fruits get hard brown patches."],
     ["చల్లని, తేమ వాతావరణంలో ఆకులు, కాండంపై పెద్ద జిడ్డు, నీటి మచ్చలు.", "ఆకుల అడుగున తెల్లని బూజు; కాయలపై గట్టి గోధుమ మచ్చలు."]],
    [["Remove and destroy infected plants and fruits quickly; do not compost them.", "Avoid overhead watering and evening irrigation."],
     ["సోకిన మొక్కలు, కాయలను వెంటనే తీసి నాశనం చేయండి; కంపోస్టులో వేయవద్దు.", "పైనుంచి నీరు పోయడం, సాయంత్రం తడి ఇవ్వడం మానండి."]],
    [["Avoid heavy nitrogen; give balanced nutrients and potash."], ["నత్రజని ఎక్కువ వద్దు; సమతుల్య పోషకాలు, పొటాష్ ఇవ్వండి."]],
    [["Use healthy seedlings and stake plants for airflow.", "Watch the weather; cool and humid spells need weekly checks."],
     ["ఆరోగ్యమైన నారు వాడండి; గాలి ఆడేలా కర్రలు కట్టండి.", "వాతావరణం గమనించండి; చల్లని, తేమ రోజుల్లో వారానికోసారి పరిశీలించండి."]],
    { ingredients: ["metalaxyl + mancozeb", "cymoxanil + mancozeb"], note_en: "Rotate active ingredients; do not repeat the same one.", note_te: "క్రియాశీల పదార్థాలను మార్చి వాడండి; ఒకటే మళ్లీ మళ్లీ వాడవద్దు." }),
  E("tomato-leaf-curl-virus", "tomato", "disease", "Leaf curl virus", "ఆకు ముడత వైరస్",
    ["leaf curl", "tylcv", "curl virus", "ఆకు ముడత", "ముడత వైరస్"],
    [["Leaves curl upward, thicken and turn yellow at the edges; plants are stunted.", "Very few flowers and fruits."],
     ["ఆకులు పైకి ముడుచుకుని, మందంగా, అంచులు పసుపుగా మారతాయి; మొక్కలు గిడసబారతాయి.", "పూత, కాయలు చాలా తక్కువగా ఉంటాయి."]],
    [["Uproot and destroy infected plants early; the virus spreads by whitefly.", "Use yellow sticky traps and neem oil as per label."],
     ["సోకిన మొక్కలను ముందుగానే పీకి నాశనం చేయండి; వైరస్ తెల్ల దోమ ద్వారా వ్యాపిస్తుంది.", "పసుపు జిగురు అట్టలు, వేప నూనెను లేబుల్ ప్రకారం వాడండి."]],
    [["No fertilizer cures a virus; keep remaining plants well fed."], ["వైరస్‌ను ఏ ఎరువు నయం చేయదు; మిగతా మొక్కలకు సరైన పోషణ ఇవ్వండి."]],
    [["Raise seedlings under insect-proof net; choose resistant varieties.", "Remove weeds around the field."],
     ["నారును కీటక నిరోధక వలలో పెంచండి; నిరోధక రకాలు ఎంచుకోండి.", "పొలం చుట్టూ కలుపు తొలగించండి."]],
    { ingredients: ["diafenthiuron (whitefly vector only)"], note_en: "Sprays only reduce the whitefly that spreads the virus. They do not cure infected plants.", note_te: "పిచికారీ వైరస్ వ్యాపింపజేసే తెల్ల దోమను మాత్రమే తగ్గిస్తుంది. సోకిన మొక్కలను నయం చేయదు." }),
  E("tomato-blossom-end-rot", "tomato", "deficiency", "Blossom end rot (calcium shortage)", "పువ్వు చివర కుళ్ళు (కాల్షియం లోపం)",
    ["blossom end", "blossom-end", "calcium", "end rot", "కాల్షియం", "పువ్వు చివర"],
    [["Dark sunken leathery patch at the flower end of green fruit.", "Often after uneven watering or a dry spell."],
     ["పచ్చి కాయల పువ్వు వైపు చివర నల్లని నొక్కుకుపోయిన గట్టి మచ్చ.", "తరచూ నీటి తడి అసమానంగా ఇచ్చినప్పుడు లేదా పొడి వాతావరణం తర్వాత వస్తుంది."]],
    [["Water evenly and use mulch to hold soil moisture."], ["సమానంగా నీరు పెట్టి, మల్చింగ్ వేసి నేల తేమను నిలపండి."]],
    [["Calcium is usually present in soil; uneven moisture and too much nitrogen or potash stop its uptake.", "Ask your AEO/KVK before using a calcium foliar spray."],
     ["నేలలో కాల్షియం సాధారణంగా ఉంటుంది; అసమాన తేమ, ఎక్కువ నత్రజని/పొటాష్ దాని శోషణను అడ్డుకుంటాయి.", "కాల్షియం పిచికారీకి ముందు AEO/KVK ను అడగండి."]],
    [["Keep soil moisture steady and avoid over-fertilizing with nitrogen."], ["నేల తేమ స్థిరంగా ఉంచి, నత్రజనిని అతిగా వేయవద్దు."]],
    { ingredients: [] }),

  // ---- GROUNDNUT ----
  E("groundnut-rust", "groundnut", "disease", "Rust", "తుప్పు తెగులు",
    ["rust", "తుప్పు"],
    [["Orange-brown powdery pustules on the underside of leaves.", "Leaves dry and drop; pods are small."],
     ["ఆకుల అడుగున నారింజ-గోధుమ రంగు పొడి బొబ్బలు.", "ఆకులు ఎండి రాలతాయి; కాయలు చిన్నగా ఉంటాయి."]],
    [["Remove volunteer groundnut plants and crop residue after harvest."], ["కోత తర్వాత పొలంలో మిగిలిన వేరుశనగ మొక్కలు, అవశేషాలను తొలగించండి."]],
    [["Give gypsum at flowering as recommended."], ["పూత దశలో సిఫార్సు మేరకు జిప్సం వేయండి."]],
    [["Use tolerant varieties and treated seed; avoid sowing next to old groundnut."], ["తట్టుకునే రకాలు, శుద్ధి చేసిన విత్తనం వాడండి; పాత వేరుశనగ పక్కన విత్తవద్దు."]],
    { ingredients: ["chlorothalonil", "hexaconazole"] }),
  E("groundnut-leaf-miner", "groundnut", "pest", "Leaf miner", "ఆకు తొలుచు పురుగు",
    ["leaf miner", "leafminer", "ఆకు తొలుచు", "లీఫ్ మైనర్"],
    [["Brown blotches on leaflets; leaflets fold and the larva feeds inside.", "Fields look scorched in severe attack."],
     ["ఆకులపై గోధుమ రంగు మచ్చలు; ఆకులు మడిచి లోపల పురుగు తింటుంది.", "తీవ్రంగా ఉంటే పొలం కాలినట్లు కనిపిస్తుంది."]],
    [["Spray neem seed kernel extract early as per label; set light traps.", "Check 20 plants today."],
     ["ప్రారంభంలోనే వేప గింజల కషాయాన్ని లేబుల్ ప్రకారం చల్లండి; దీపపు బుట్టలు పెట్టండి.", "ఈరోజు 20 మొక్కలను పరిశీలించండి."]],
    [["Keep balanced nutrition; avoid excess nitrogen."], ["సమతుల్య పోషణ ఇవ్వండి; నత్రజని ఎక్కువ వద్దు."]],
    [["Grow border crops such as pearl millet; avoid very late sowing."], ["చుట్టూ సజ్జ వంటి సరిహద్దు పంటలు వేయండి; చాలా ఆలస్యంగా విత్తవద్దు."]],
    { ingredients: ["chlorantraniliprole", "spinosad"] }),
  E("groundnut-collar-rot", "groundnut", "disease", "Collar rot", "మొదలు కుళ్ళు తెగులు",
    ["collar rot", "aspergillus", "seedling rot", "మొదలు కుళ్ళు"],
    [["Seedlings wilt suddenly soon after emergence; the stem base is rotten and covered with black mould.", "Patches of missing plants."],
     ["మొలకెత్తిన కొద్ది రోజులకే మొక్కలు హఠాత్తుగా వడలుతాయి; కాండం మొదలు కుళ్లి నల్లని బూజుతో ఉంటుంది.", "పొలంలో అక్కడక్కడా మొక్కలు లేని ఖాళీలు."]],
    [["Uproot affected seedlings; use Trichoderma-treated seed or soil application as per label."], ["సోకిన మొలకలను పీకండి; ట్రైకోడెర్మా శుద్ధి చేసిన విత్తనం లేదా నేలలో వాడకం లేబుల్ ప్రకారం చేయండి."]],
    [["Add well-rotted organic manure before sowing."], ["విత్తే ముందు బాగా కుళ్లిన సేంద్రియ ఎరువు వేయండి."]],
    [["Treat seed before sowing, use healthy seed and avoid deep sowing in wet soil."], ["విత్తే ముందు విత్తన శుద్ధి చేయండి; ఆరోగ్యమైన విత్తనం వాడండి; తడి నేలలో లోతుగా విత్తవద్దు."]],
    { ingredients: ["thiram (seed treatment only)"], note_en: "Control is mainly by seed treatment and clean sowing.", note_te: "నియంత్రణ ప్రధానంగా విత్తన శుద్ధి, శుభ్రమైన విత్తనంతోనే." }),
  E("groundnut-calcium", "groundnut", "deficiency", "Calcium shortage (empty pods)", "కాల్షియం లోపం (తాలు కాయలు)",
    ["calcium", "pops", "empty pod", "unfilled", "కాల్షియం", "తాలు కాయలు"],
    [["Many pods are empty or have shrivelled kernels, and the pod wall looks dark inside.", "Common in dry soil at pod filling."],
     ["చాలా కాయలు తాలుగా లేదా ముడతలు పడిన గింజలతో ఉంటాయి; కాయ లోపలి గోడ నల్లగా ఉంటుంది.", "కాయ గట్టిపడే దశలో నేల పొడిగా ఉంటే ఎక్కువ."]],
    [["Keep soil moist in the pegging and pod-filling period."], ["ఊడలు దిగే, కాయ గట్టిపడే దశలో నేల తేమగా ఉంచండి."]],
    [["Gypsum at flowering and early pegging is the usual correction; ask your AEO/KVK for the amount.", "Keep the pod zone loose and moist."],
     ["పూత, ఊడలు దిగే దశలో జిప్సం వేయడం సాధారణ పరిష్కారం; పరిమాణం కోసం AEO/KVK ను అడగండి.", "కాయలు ఏర్పడే నేల గుల్లగా, తేమగా ఉంచండి."]],
    [["Apply gypsum on time every season on soils with low calcium."], ["కాల్షియం తక్కువ నేలల్లో ప్రతి సీజన్ సమయానికి జిప్సం వేయండి."]],
    { ingredients: [] }),

  // ---- RED GRAM ----
  E("redgram-sterility-mosaic", "redgram", "disease", "Sterility mosaic", "గొడ్డు తెగులు (మొజాయిక్)",
    ["sterility mosaic", "smd", "mosaic", "bushy", "గొడ్డు తెగులు", "మొజాయిక్"],
    [["Bushy, pale green plants with small, mottled leaves and no flowers or pods.", "Tiny mites are found on the underside of young leaves."],
     ["పొదలా పెరిగి, లేత పచ్చగా, చిన్న మచ్చల ఆకులతో ఉంటుంది; పూత, కాయలు ఉండవు.", "లేత ఆకుల అడుగున చిన్న నల్లులు ఉంటాయి."]],
    [["Uproot and destroy affected plants early, before the mites spread.", "Remove volunteer and ratoon plants from nearby fields."],
     ["నల్లులు వ్యాపించే ముందే సోకిన మొక్కలను పీకి నాశనం చేయండి.", "చుట్టుపక్కల పొలాల్లో మొలిచిన, మోడు మొక్కలను తొలగించండి."]],
    [["No fertilizer cures this virus disease."], ["ఏ ఎరువు ఈ వైరస్ తెగులును నయం చేయదు."]],
    [["Use resistant varieties and sow on time; do not grow red gram next to old red gram."], ["నిరోధక రకాలు వాడండి; సమయానికి విత్తండి; పాత కంది పక్కన కంది వేయవద్దు."]],
    { ingredients: ["wettable sulphur (mite vector only)"], note_en: "Sprays only reduce the mites that carry the virus. Infected plants do not recover.", note_te: "పిచికారీ వైరస్ మోసే నల్లులను మాత్రమే తగ్గిస్తుంది. సోకిన మొక్కలు కోలుకోవు." }),
  E("redgram-phytophthora-blight", "redgram", "disease", "Phytophthora blight", "ఫైటోఫ్తోరా ఎండు తెగులు",
    ["phytophthora", "blight", "stem blight", "ఫైటోఫ్తోరా"],
    [["Dark water-soaked lesions on the stem, often near the soil or a branch; plants break or dry above the lesion.", "Worse in waterlogged fields in young crops."],
     ["కాండంపై నేల దగ్గర లేదా కొమ్మ దగ్గర నీటి మచ్చలు; మచ్చ పైన మొక్క విరిగి లేదా ఎండిపోతుంది.", "చిన్న పంటలో నీరు నిలిచే పొలాల్లో ఎక్కువ."]],
    [["Drain the field quickly; remove affected plants."], ["నీటిని త్వరగా తీసివేయండి; సోకిన మొక్కలను తొలగించండి."]],
    [["No fertilizer corrects this; avoid excess water and keep balanced nutrition."], ["ఏ ఎరువు దీనిని సరిచేయదు; నీరు ఎక్కువ కాకుండా చూసి, సమతుల్య పోషణ ఇవ్వండి."]],
    [["Sow on raised beds or ridges in heavy soils; use tolerant varieties and treated seed."], ["బరువైన నేలల్లో ఎత్తైన మడులు/బోదెలపై విత్తండి; తట్టుకునే రకాలు, శుద్ధి చేసిన విత్తనం వాడండి."]],
    { ingredients: ["metalaxyl (seed treatment)"], note_en: "Seed treatment and drainage are the main control.", note_te: "విత్తన శుద్ధి, నీటి పారుదలే ప్రధాన నియంత్రణ." }),

  // ---- MANGO ----
  E("mango-mealybug", "mango", "pest", "Mealybug", "పిండి నల్లి",
    ["mealybug", "mealy bug", "పిండి నల్లి", "పిండినల్లి"],
    [["White cottony insects on flower panicles, young shoots and fruit stalks; flowers and fruits drop.", "Sticky honeydew and black sooty mould."],
     ["పూత గుత్తులు, లేత చిగుర్లు, కాయ తొడిమలపై తెల్లని దూది వంటి పురుగులు; పూత, పిందెలు రాలతాయి.", "జిగురు, నల్లని మసి ఏర్పడతాయి."]],
    [["Plough around trees in the dry season to expose eggs; tie a slippery polythene band on the trunk to stop nymphs climbing.", "Remove weeds and grass under the tree."],
     ["వేసవిలో చెట్ల చుట్టూ దున్ని గుడ్లను బయటపెట్టండి; పిల్ల పురుగులు పైకి ఎక్కకుండా కాండానికి జారే పాలిథిన్ పట్టీ కట్టండి.", "చెట్టు కింద కలుపు, గడ్డి తొలగించండి."]],
    [["No special fertilizer is needed; keep the tree healthy with balanced nutrition."], ["ప్రత్యేక ఎరువు అవసరం లేదు; సమతుల్య పోషణతో చెట్టును ఆరోగ్యంగా ఉంచండి."]],
    [["Start the trunk band before nymphs rise; check panicles weekly."], ["పిల్ల పురుగులు పైకి ఎక్కే ముందే కాండం పట్టీ కట్టండి; పూత గుత్తులను వారానికోసారి చూడండి."]],
    { ingredients: ["buprofezin"], note_en: "Do not spray insecticides on open flowers when bees are active.", note_te: "తేనెటీగలు తిరిగే సమయంలో విచ్చుకున్న పూలపై పురుగుమందులు చల్లవద్దు." }),
  E("mango-malformation", "mango", "disease", "Floral and vegetative malformation", "గుత్తి మొగ్గ తెగులు (మాల్‌ఫార్మేషన్)",
    ["malformation", "bunchy top", "bunchy", "మాల్‌ఫార్మేషన్", "మాల్ ఫార్మేషన్", "గుత్తి మొగ్గ"],
    [["Flower panicles become thick, crowded, and stay green with few or no fruits.", "Young shoots form tight bunches like a broom."],
     ["పూత గుత్తులు దట్టంగా, మందంగా, పచ్చగా ఉండి కాయలు ఉండవు లేదా చాలా తక్కువ.", "లేత చిగుర్లు చీపురులా దట్టమైన గుత్తులుగా ఏర్పడతాయి."]],
    [["Prune affected panicles and shoots 15-20 cm below the damage after harvest and burn them."], ["కోత తర్వాత దెబ్బతిన్న గుత్తులు, చిగుర్లను కింద 15-20 సెం.మీ. వరకు కత్తిరించి కాల్చండి."]],
    [["No fertilizer cures malformation; maintain balanced nutrition."], ["ఏ ఎరువు దీనిని నయం చేయదు; సమతుల్య పోషణ ఇవ్వండి."]],
    [["Use healthy planting material and remove affected parts every year.", "Ask your AEO/KVK for the local advice on growth-regulator sprays before using any."],
     ["ఆరోగ్యమైన మొక్కలు నాటండి; ప్రతి ఏటా సోకిన భాగాలను తొలగించండి.", "ఎదుగుదల నియంత్రకాల పిచికారీకి ముందు స్థానిక సలహా కోసం AEO/KVK ను అడగండి."]],
    { ingredients: [], note_en: "Control is by pruning and clean planting material. Ask your AEO/KVK about any spray.", note_te: "నియంత్రణ కత్తిరింపు, శుభ్రమైన మొక్కలతోనే. ఏదైనా పిచికారీకి AEO/KVK ను అడగండి." }),
  E("mango-fruit-fly", "mango", "pest", "Fruit fly", "పండు ఈగ",
    ["fruit fly", "fruitfly", "maggot", "పండు ఈగ", "పండుఈగ"],
    [["Ripening fruit has small puncture marks and soft, rotten patches; white maggots inside.", "Fruits drop early."],
     ["పండే కాయలపై చిన్న రంధ్రాలు, మెత్తని కుళ్లిన మచ్చలు; లోపల తెల్లని పురుగులు ఉంటాయి.", "కాయలు ముందే రాలతాయి."]],
    [["Collect and bury fallen and rotten fruits deep every few days.", "Hang methyl eugenol traps before fruits mature; cover fruits with bags where practical."],
     ["రాలిన, కుళ్లిన పండ్లను కొన్ని రోజులకోసారి ఏరి లోతుగా పాతిపెట్టండి.", "కాయలు ముదిరే ముందు మిథైల్ యూజినాల్ బుట్టలు వేలాడదీయండి; వీలైతే కాయలకు సంచులు తొడగండి."]],
    [["No special fertilizer is needed."], ["ప్రత్యేక ఎరువు అవసరం లేదు."]],
    [["Harvest on time and keep the orchard floor clean; neighbours should follow together."], ["సమయానికి కోసి, తోట నేలను శుభ్రంగా ఉంచండి; చుట్టుపక్కల రైతులు కూడా కలిసి పాటించాలి."]],
    { ingredients: [], note_en: "Traps, clean orchard and early harvest are the main control. Spraying ripe fruit is not advised.", note_te: "బుట్టలు, శుభ్రమైన తోట, ముందస్తు కోతే ప్రధాన నియంత్రణ. పండే కాయలపై పిచికారీ సిఫార్సు చేయరు." }),

  // ---- SWEET ORANGE / MOSAMBI ----
  E("sweet-orange-gummosis", "sweet-orange", "disease", "Gummosis (Phytophthora)", "జిగురు కారే తెగులు (గమ్మోసిస్)",
    ["gummosis", "foot rot", "gum", "phytophthora", "గమ్మోసిస్", "జిగురు కారే", "మొదలు కుళ్ళు"],
    [["Gum oozes from cracked bark near the ground; bark dies and turns dark.", "Leaves yellow and the tree declines slowly."],
     ["నేల దగ్గర బెరడు పగిలి జిగురు కారుతుంది; బెరడు చనిపోయి నల్లబడుతుంది.", "ఆకులు పసుపుగా మారి చెట్టు నెమ్మదిగా క్షీణిస్తుంది."]],
    [["Scrape the diseased bark with a clean knife, and paint the cut with a protectant paste as advised by your AEO.", "Keep the trunk base dry; do not let irrigation water touch it."],
     ["సోకిన బెరడును శుభ్రమైన కత్తితో గీకి, AEO సూచించిన రక్షణ లేపనం పూయండి.", "కాండం మొదలు పొడిగా ఉంచండి; తడి నీరు తగలనివ్వవద్దు."]],
    [["Avoid heavy nitrogen; give balanced organic manure."], ["నత్రజని ఎక్కువ వద్దు; సమతుల్య సేంద్రియ ఎరువు ఇవ్వండి."]],
    [["Plant on raised mounds with the graft union well above soil; use tolerant rootstock.", "Improve drainage and avoid ring irrigation touching the trunk."],
     ["అంటు కట్టిన భాగం నేలకు బాగా పైన ఉండేలా ఎత్తైన మడులపై నాటండి; తట్టుకునే వేరు మొక్క వాడండి.", "నీటి పారుదల మెరుగుపరచండి; కాండాన్ని తాకేలా నీరు పెట్టవద్దు."]],
    { ingredients: ["copper-based paste (Bordeaux or copper oxychloride)", "metalaxyl + mancozeb"], note_en: "Follow the product label and AEO advice for trunk paste and soil drench.", note_te: "కాండం లేపనం, మట్టిలో పోసే మందుకు లేబుల్, AEO సలహా పాటించండి." }),
  E("sweet-orange-psylla", "sweet-orange", "pest", "Citrus psylla", "సిట్రస్ సైలా (రసం పీల్చే పురుగు)",
    ["psylla", "citrus psylla", "sucking", "సైలా", "రసం పీల్చే"],
    [["Tiny insects sit on new flush; shoots twist, curl and dry.", "White waxy threads and honeydew on new leaves."],
     ["కొత్త చిగుర్లపై చిన్న పురుగులు; చిగుర్లు మెలికలు తిరిగి, ముడుచుకుని ఎండుతాయి.", "కొత్త ఆకులపై తెల్లని మైనపు దారాలు, జిగురు."]],
    [["Check new flush twice a week; prune and destroy heavily infested shoots.", "Spray neem oil on new flush as per label."],
     ["కొత్త చిగుర్లను వారానికి రెండుసార్లు చూడండి; బాగా సోకిన చిగుర్లను కత్తిరించి నాశనం చేయండి.", "కొత్త చిగుర్లపై వేప నూనెను లేబుల్ ప్రకారం చల్లండి."]],
    [["Do not push too much nitrogen; it forces new flushes the insect likes."], ["నత్రజని ఎక్కువ వద్దు; అది ఈ పురుగుకు ఇష్టమైన కొత్త చిగుర్లను ప్రేరేపిస్తుంది."]],
    [["Control psylla early because it spreads greening disease; plant only disease-free, certified saplings."], ["ఈ పురుగు గ్రీనింగ్ తెగులును వ్యాపింపజేస్తుంది కాబట్టి ముందే అదుపు చేయండి; తెగులు లేని ధ్రువీకరించిన మొక్కలే నాటండి."]],
    { ingredients: ["imidacloprid", "thiamethoxam"], note_en: "Do not spray on open flowers when bees are active.", note_te: "తేనెటీగలు తిరిగే సమయంలో విచ్చుకున్న పూలపై చల్లవద్దు." }),
  E("sweet-orange-zinc", "sweet-orange", "deficiency", "Zinc and micronutrient shortage", "జింక్, సూక్ష్మపోషక లోపం",
    ["zinc", "micronutrient", "little leaf", "mottle", "జింక్", "సూక్ష్మపోషక"],
    [["New leaves are small and narrow with yellow patches between green veins; twigs are short.", "Fruit is small."],
     ["కొత్త ఆకులు చిన్నవిగా, సన్నగా, పచ్చని ఈనెల మధ్య పసుపు మచ్చలతో ఉంటాయి; కొమ్మలు పొట్టిగా ఉంటాయి.", "కాయలు చిన్నవిగా ఉంటాయి."]],
    [["Add well-rotted farmyard manure around the tree drip line."], ["చెట్టు నీడ అంచు వద్ద బాగా కుళ్లిన పశువుల ఎరువు వేయండి."]],
    [["A foliar spray of zinc and other micronutrients on new flush is the usual correction; ask your AEO/KVK for the product, amount and timing.", "Do a soil or leaf test to confirm which nutrient is short."],
     ["కొత్త చిగుర్లపై జింక్, ఇతర సూక్ష్మపోషకాల పిచికారీ సాధారణ పరిష్కారం; మందు, పరిమాణం, సమయం కోసం AEO/KVK ను అడగండి.", "ఏ పోషకం తక్కువో తెలుసుకోవడానికి నేల లేదా ఆకు పరీక్ష చేయించండి."]],
    [["Include micronutrients in the yearly nutrition plan; test the soil regularly."], ["వార్షిక పోషక ప్రణాళికలో సూక్ష్మపోషకాలు చేర్చండి; నేలను క్రమం తప్పకుండా పరీక్షించండి."]],
    { ingredients: [] }),
  E("sweet-orange-greening", "sweet-orange", "disease", "Citrus greening (yellow shoot disease)", "గ్రీనింగ్ (పసుపు కొమ్మ తెగులు)",
    ["greening", "huanglongbing", "hlb", "yellow shoot", "గ్రీనింగ్", "పసుపు కొమ్మ"],
    [["One or more shoots turn yellow; leaves show uneven blotchy mottle that does not match veins.", "Lopsided, small, bitter fruit that stays green at the base; twig dieback."],
     ["ఒకటి రెండు కొమ్మలు పసుపుగా మారతాయి; ఈనెలకు సరిపోని అసమాన మచ్చల రంగు.", "వంకర, చిన్న, చేదు కాయలు; అడుగు భాగం పచ్చగా ఉంటుంది; కొమ్మలు ఎండుతాయి."]],
    [["Tell your AEO/KVK early; infected trees usually need to be removed so the disease does not spread.", "Control psylla on the rest of the orchard."],
     ["ముందుగానే AEO/KVK కు చెప్పండి; వ్యాప్తి ఆపడానికి సోకిన చెట్లను సాధారణంగా తొలగించాల్సి ఉంటుంది.", "తోట మిగతా భాగంలో సైలా పురుగును అదుపు చేయండి."]],
    [["Extra fertilizer only hides the symptoms for a short time; it does not cure the disease."], ["అదనపు ఎరువు కొంతకాలం లక్షణాలను మాత్రమే దాచుతుంది; తెగులును నయం చేయదు."]],
    [["Plant only certified disease-free saplings; control psylla; inspect shoots every month."], ["ధ్రువీకరించిన తెగులు లేని మొక్కలే నాటండి; సైలాను అదుపు చేయండి; ప్రతి నెలా చిగుర్లు పరిశీలించండి."]],
    { ingredients: [], note_en: "There is no cure. Confirm with your AEO/KVK before removing any tree.", note_te: "నయం చేసే చికిత్స లేదు. చెట్టును తొలగించే ముందు AEO/KVK తో నిర్ధారించుకోండి." }),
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