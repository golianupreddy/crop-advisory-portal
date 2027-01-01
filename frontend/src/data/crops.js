// Saved advisories store the English name, so never rename existing crops.
const parse = (rows) => rows.split("\n").map((row) => {
  const [id, en, te, keywords] = row.split("|");
  return { id, en, te, keywords };
});

export const cropCategories = [
  { id: "Grains", en: "Grains", te: "ధాన్య పంటలు", crops: parse(`paddy|Paddy / Rice|వరి|vari dhan mpr jsr
maize|Maize|మొక్కజొన్న|corn mokkajonna
sorghum|Sorghum / Jowar|జొన్న|jonna
millet|Pearl millet / Bajra|సజ్జ|sajja
ragi|Finger millet / Ragi|రాగులు|ragulu
wheat|Wheat|గోధుమ|godhuma gehu`) },
  { id: "Commercial", en: "Commercial", te: "వాణిజ్య పంటలు", crops: parse(`cotton|Cotton|పత్తి|patti kapas
sugarcane|Sugarcane|చెరకు|cheraku
tobacco|Tobacco|పొగాకు|pogaku
castor|Castor|ఆముదం|amudam
oilpalm|Oil palm|ఆయిల్ పామ్|palm oil
coconut|Coconut|కొబ్బరి|kobbari`) },
  { id: "Pulses & Oilseeds", en: "Pulses & Oilseeds", te: "పప్పు & నూనెగింజల పంటలు", crops: parse(`soybean|Soybean|సోయాబీన్|soya
redgram|Red gram / Pigeon pea|కందులు|toor tur kandi
greengram|Green gram / Mung bean|పెసలు|moong pesalu
blackgram|Black gram / Urad|మినుములు|minumulu
chickpea|Chickpea / Bengal gram|శనగలు|chana senagalu
groundnut|Groundnut|వేరుశనగ|peanut verusenaga
sesame|Sesame|నువ్వులు|til nuvvulu
sunflower|Sunflower|పొద్దుతిరుగుడు|poddutirugudu
safflower|Safflower|కుసుమ|kusuma kardi
mustard|Mustard|ఆవాలు|avalu sarson`) },
  { id: "Fruits", en: "Fruits", te: "పండ్ల తోటలు", crops: parse(`mango|Mango|మామిడి|mamidi
sweet-orange|Sweet Orange / Mosambi / Battai|బత్తాయి (Sweet Orange)|mosambi battai
banana|Banana|అరటి|arati
guava|Guava|జామ|jama
papaya|Papaya|బొప్పాయి|boppayi
pomegranate|Pomegranate|దానిమ్మ|danimma anar
grapes|Grapes|ద్రాక్ష|draksha
watermelon|Watermelon|పుచ్చకాయ|puchakaya
muskmelon|Muskmelon|ఖర్బూజ|kharbuja
sapota|Sapota / Chikoo|సపోటా|chiku
custard-apple|Custard apple|సీతాఫలం|sitaphal seethaphalam
dragon-fruit|Dragon fruit|డ్రాగన్ ఫ్రూట్|kamalam pitaya
lemon|Lemon / Lime|నిమ్మ|nimma citrus
jackfruit|Jackfruit|పనస|panasa
fig|Fig|అంజీర్|anjeer
apple|Apple|ఆపిల్|seb
ber|Ber|రేగు|regu jujube`) },
  { id: "Vegetables", en: "Vegetables", te: "కూరగాయలు", crops: parse(`tomato|Tomato|టమాటా|tamata
chilli|Chilli|మిరప|mirchi mirapa pepper
brinjal|Brinjal / Eggplant|వంకాయ|vankaya
okra|Okra / Lady's finger|బెండకాయ|bhindi bendakaya
onion|Onion|ఉల్లిపాయ|ulli
potato|Potato|బంగాళాదుంప|aloo alugadda ఆలుగడ్డ
cabbage|Cabbage|క్యాబేజీ|gobi
cauliflower|Cauliflower|కాలీఫ్లవర్|gobi
carrot|Carrot|క్యారెట్|gajar
beetroot|Beetroot|బీట్‌రూట్|beet
radish|Radish|ముల్లంగి|mullangi
ridge-gourd|Ridge gourd|బీరకాయ|beerakaya
bottle-gourd|Bottle gourd|సొరకాయ|sorakaya anapakaya
bitter-gourd|Bitter gourd|కాకరకాయ|kakarakaya karela
snake-gourd|Snake gourd|పొట్లకాయ|potlakaya
pumpkin|Pumpkin|గుమ్మడికాయ|gummadi
cucumber|Cucumber|దోసకాయ|keera dosakaya
french-beans|French beans|ఫ్రెంచ్ బీన్స్|beans
cluster-beans|Cluster beans|గోరుచిక్కుడు|guar goruchikkudu
field-beans|Field beans|చిక్కుడు|chikkudu dolichos
cowpea|Cowpea|అలసంద|bobbarlu alasanda బొబ్బర్లు
drumstick|Drumstick|మునగకాయ|munagakaya moringa
spinach|Spinach / Palak|పాలకూర|palakura
amaranthus|Amaranthus|తోటకూర|thotakura
gongura|Sorrel leaves / Gongura|గోంగూర|gongura
mint|Mint|పుదీనా|pudina
curry-leaves|Curry leaves|కరివేపాకు|karivepaku
cucurbits|Cucurbits (pumpkin, gourds)|గుమ్మడి / దోస జాతులు|gourds
leafy|Leafy vegetables|ఆకుకూరలు|greens`) },
  { id: "Spices", en: "Spices", te: "సుగంధ ద్రవ్యాలు", crops: parse(`turmeric|Turmeric|పసుపు|pasupu haldi
ginger|Ginger|అల్లం|allam
garlic|Garlic|వెల్లుల్లి|vellulli
coriander|Coriander|ధనియాలు|kothimeera dhaniya కొత్తిమీర`) },
  { id: "Flowers", en: "Flowers", te: "పూల పంటలు", crops: parse(`marigold|Marigold|బంతి|banthi
jasmine|Jasmine|మల్లె|malle
chrysanthemum|Chrysanthemum|చామంతి|chamanthi`) },
  { id: "Other", en: "Other", te: "ఇతర పంట", crops: [] },
];

export const popularCrops = ["paddy", "cotton", "chilli", "maize", "redgram", "sweet-orange"];