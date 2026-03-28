export interface CropInfo {
  N: number;
  P: number;
  K: number;
  fert: string;
  price: number;
  eco: number;
}

export interface CropCategory {
  label: string;
  emoji: string;
  crops: Record<string, { name: string; emoji: string; hindi?: string }>;
}

export const cropCategories: CropCategory[] = [
  {
    label: "Cereals & Grains", emoji: "🌾",
    crops: {
      rice: { name: "Rice", emoji: "🌾", hindi: "Chawal" },
      wheat: { name: "Wheat", emoji: "🌿", hindi: "Gehun" },
      maize: { name: "Maize", emoji: "🌽", hindi: "Makka" },
      jowar: { name: "Sorghum", emoji: "🌾", hindi: "Jowar" },
      bajra: { name: "Pearl Millet", emoji: "🌾", hindi: "Bajra" },
      ragi: { name: "Finger Millet", emoji: "🌾", hindi: "Ragi" },
      barley: { name: "Barley", emoji: "🌾", hindi: "Jau" },
      oats: { name: "Oats", emoji: "🌾", hindi: "Jai" },
    },
  },
  {
    label: "Pulses", emoji: "🫘",
    crops: {
      chickpea: { name: "Chickpea", emoji: "🫘", hindi: "Chana" },
      pigeonpea: { name: "Pigeon Pea", emoji: "🫘", hindi: "Arhar" },
      blackgram: { name: "Black Gram", emoji: "🫘", hindi: "Urad" },
      greengram: { name: "Green Gram", emoji: "🫘", hindi: "Moong" },
      lentil: { name: "Lentil", emoji: "🫘", hindi: "Masoor" },
      kidneybeans: { name: "Kidney Bean", emoji: "🫘", hindi: "Rajma" },
      horsegram: { name: "Horse Gram", emoji: "🫘", hindi: "Kulthi" },
    },
  },
  {
    label: "Oilseeds", emoji: "🌻",
    crops: {
      groundnut: { name: "Groundnut", emoji: "🥜", hindi: "Moongphali" },
      mustard: { name: "Mustard", emoji: "🌼", hindi: "Sarson" },
      sunflower: { name: "Sunflower", emoji: "🌻" },
      soybean: { name: "Soybean", emoji: "🫘" },
      sesame: { name: "Sesame", emoji: "🌿", hindi: "Til" },
      castor: { name: "Castor", emoji: "🌿", hindi: "Arandi" },
      linseed: { name: "Linseed", emoji: "🌿", hindi: "Alsi" },
      safflower: { name: "Safflower", emoji: "🌼", hindi: "Kusum" },
    },
  },
  {
    label: "Cash Crops", emoji: "💰",
    crops: {
      sugarcane: { name: "Sugarcane", emoji: "🎋", hindi: "Ganna" },
      cotton: { name: "Cotton", emoji: "☁️", hindi: "Kapas" },
      jute: { name: "Jute", emoji: "🌿", hindi: "Pat" },
      tobacco: { name: "Tobacco", emoji: "🌿" },
    },
  },
  {
    label: "Vegetables", emoji: "🥬",
    crops: {
      tomato: { name: "Tomato", emoji: "🍅" },
      potato: { name: "Potato", emoji: "🥔", hindi: "Aloo" },
      onion: { name: "Onion", emoji: "🧅", hindi: "Pyaz" },
      brinjal: { name: "Brinjal", emoji: "🍆" },
      cauliflower: { name: "Cauliflower", emoji: "🥦" },
      cabbage: { name: "Cabbage", emoji: "🥬" },
      carrot: { name: "Carrot", emoji: "🥕" },
      spinach: { name: "Spinach", emoji: "🌿", hindi: "Palak" },
      okra: { name: "Okra", emoji: "🌿", hindi: "Bhindi" },
      bittergourd: { name: "Bitter Gourd", emoji: "🥒", hindi: "Karela" },
      pumpkin: { name: "Pumpkin", emoji: "🎃", hindi: "Kaddu" },
      beans: { name: "Beans", emoji: "🫘" },
      radish: { name: "Radish", emoji: "🌿", hindi: "Mooli" },
      drumstick: { name: "Drumstick", emoji: "🌿", hindi: "Sahjan" },
      ridgegourd: { name: "Ridge Gourd", emoji: "🥒", hindi: "Turai" },
      bottlegourd: { name: "Bottle Gourd", emoji: "🥒", hindi: "Lauki" },
      sweetpotato: { name: "Sweet Potato", emoji: "🍠", hindi: "Shakarkand" },
      greenpepper: { name: "Capsicum", emoji: "🫑", hindi: "Shimla Mirch" },
      ashgourd: { name: "Ash Gourd", emoji: "🥒", hindi: "Petha" },
    },
  },
  {
    label: "Fruits", emoji: "🍎",
    crops: {
      mango: { name: "Mango", emoji: "🥭", hindi: "Aam" },
      banana: { name: "Banana", emoji: "🍌", hindi: "Kela" },
      coconut: { name: "Coconut", emoji: "🥥", hindi: "Nariyal" },
      papaya: { name: "Papaya", emoji: "🍈", hindi: "Papita" },
      guava: { name: "Guava", emoji: "🍐", hindi: "Amrud" },
      pomegranate: { name: "Pomegranate", emoji: "🍎", hindi: "Anar" },
      grapes: { name: "Grapes", emoji: "🍇", hindi: "Angoor" },
      watermelon: { name: "Watermelon", emoji: "🍉", hindi: "Tarbooz" },
      orange: { name: "Orange", emoji: "🍊", hindi: "Santra" },
      lemon: { name: "Lemon", emoji: "🍋", hindi: "Nimbu" },
      apple: { name: "Apple", emoji: "🍎", hindi: "Seb" },
      pineapple: { name: "Pineapple", emoji: "🍍", hindi: "Ananas" },
      jackfruit: { name: "Jackfruit", emoji: "🍈", hindi: "Kathal" },
      sapota: { name: "Sapota", emoji: "🍐", hindi: "Chikoo" },
      custardapple: { name: "Custard Apple", emoji: "🍈", hindi: "Sitaphal" },
    },
  },
  {
    label: "Spices", emoji: "🌶️",
    crops: {
      turmeric: { name: "Turmeric", emoji: "🌿", hindi: "Haldi" },
      ginger: { name: "Ginger", emoji: "🫚", hindi: "Adrak" },
      chilli: { name: "Chilli", emoji: "🌶️", hindi: "Mirch" },
      garlic: { name: "Garlic", emoji: "🧄", hindi: "Lehsun" },
      cardamom: { name: "Cardamom", emoji: "🌿", hindi: "Elaichi" },
      blackpepper: { name: "Black Pepper", emoji: "🌿" },
      coriander: { name: "Coriander", emoji: "🌿", hindi: "Dhaniya" },
      cumin: { name: "Cumin", emoji: "🌿", hindi: "Jeera" },
      fenugreek: { name: "Fenugreek", emoji: "🌿", hindi: "Methi" },
      clove: { name: "Clove", emoji: "🌿", hindi: "Laung" },
      cinnamon: { name: "Cinnamon", emoji: "🌿", hindi: "Dalchini" },
      nutmeg: { name: "Nutmeg", emoji: "🌿", hindi: "Jaiphal" },
    },
  },
  {
    label: "Plantation Crops", emoji: "🍵",
    crops: {
      tea: { name: "Tea", emoji: "🍵", hindi: "Chai" },
      coffee: { name: "Coffee", emoji: "☕" },
      rubber: { name: "Rubber", emoji: "🌿" },
      arecanut: { name: "Areca Nut", emoji: "🌴", hindi: "Supari" },
      cashew: { name: "Cashew", emoji: "🥜", hindi: "Kaju" },
    },
  },
  {
    label: "Fiber & Fodder", emoji: "🌿",
    crops: {
      hemp: { name: "Hemp", emoji: "🌿" },
      flax: { name: "Flax", emoji: "🌿", hindi: "Alsi" },
      napiergrass: { name: "Napier Grass", emoji: "🌾" },
      lucerne: { name: "Lucerne", emoji: "🌿" },
      berseem: { name: "Berseem", emoji: "🌿" },
    },
  },
  {
    label: "Flowers", emoji: "🌺",
    crops: {
      rose: { name: "Rose", emoji: "🌹", hindi: "Gulab" },
      marigold: { name: "Marigold", emoji: "🌼", hindi: "Genda" },
      jasmine: { name: "Jasmine", emoji: "🌸", hindi: "Chameli" },
      tuberose: { name: "Tuberose", emoji: "🌸", hindi: "Rajnigandha" },
      chrysanthemum: { name: "Chrysanthemum", emoji: "🌼" },
    },
  },
];

export const cropData: Record<string, CropInfo> = {
  // Cereals & Grains
  rice:        { N:100, P:55,  K:65,  fert:'NPK 15-15-15 Compound',       price:20, eco:78 },
  wheat:       { N:120, P:60,  K:50,  fert:'Urea 46-0-0 + SSP 16%',       price:18, eco:72 },
  maize:       { N:140, P:65,  K:80,  fert:'NPK 20-10-10 Complex',         price:22, eco:75 },
  jowar:       { N:80,  P:40,  K:40,  fert:'NPK 17-17-17 Compound',        price:19, eco:80 },
  bajra:       { N:90,  P:45,  K:45,  fert:'Urea + DAP 18-46-0',           price:17, eco:79 },
  ragi:        { N:60,  P:30,  K:50,  fert:'NPK 14-35-14 Compound',        price:18, eco:82 },
  barley:      { N:80,  P:40,  K:40,  fert:'NPK 12-32-16 + Urea',          price:17, eco:77 },
  oats:        { N:70,  P:35,  K:35,  fert:'NPK 15-15-15 Compound',        price:18, eco:80 },
  // Pulses
  chickpea:    { N:25,  P:55,  K:40,  fert:'SSP 16% + MOP 60%',            price:16, eco:88 },
  pigeonpea:   { N:20,  P:50,  K:30,  fert:'DAP 18-46-0 + Potash',         price:17, eco:87 },
  blackgram:   { N:25,  P:50,  K:35,  fert:'SSP + MOP Blend',              price:15, eco:89 },
  greengram:   { N:20,  P:45,  K:30,  fert:'DAP 18-46-0 Starter',          price:15, eco:90 },
  lentil:      { N:25,  P:50,  K:30,  fert:'SSP 16% + Urea Minimal',       price:14, eco:88 },
  kidneybeans: { N:30,  P:55,  K:40,  fert:'NPK 10-26-26 + Rhizobium',     price:18, eco:86 },
  horsegram:   { N:18,  P:40,  K:25,  fert:'SSP 16% Minimal Dose',         price:13, eco:92 },
  // Oilseeds
  groundnut:   { N:25,  P:50,  K:60,  fert:'Gypsum + DAP 18-46-0',         price:20, eco:83 },
  mustard:     { N:100, P:45,  K:40,  fert:'Urea + SSP + MOP Blend',       price:17, eco:74 },
  sunflower:   { N:90,  P:60,  K:60,  fert:'NPK 12-32-16 Compound',        price:21, eco:76 },
  soybean:     { N:30,  P:60,  K:40,  fert:'DAP 18-46-0 + Potash',         price:20, eco:82 },
  sesame:      { N:45,  P:30,  K:30,  fert:'NPK 15-15-15 Low Dose',        price:16, eco:84 },
  castor:      { N:80,  P:40,  K:40,  fert:'Urea + SSP Blend',             price:18, eco:77 },
  linseed:     { N:50,  P:30,  K:20,  fert:'NPK 10-26-26 Starter',         price:15, eco:81 },
  safflower:   { N:60,  P:30,  K:30,  fert:'Urea + SSP Minimal',           price:15, eco:80 },
  // Cash Crops
  sugarcane:   { N:160, P:80,  K:110, fert:'NPK 15-7-28 + Micronutrients', price:25, eco:65 },
  cotton:      { N:100, P:55,  K:65,  fert:'NPK 18-18-18 Balanced',        price:23, eco:70 },
  jute:        { N:70,  P:30,  K:30,  fert:'Urea + SSP Blend',             price:16, eco:75 },
  tobacco:     { N:90,  P:30,  K:120, fert:'Low-N High-K Special Blend',   price:22, eco:60 },
  // Vegetables
  tomato:      { N:120, P:60,  K:100, fert:'NPK 19-19-19 + CaNO3',         price:28, eco:72 },
  potato:      { N:150, P:100, K:150, fert:'NPK 10-26-26 + Urea',          price:26, eco:68 },
  onion:       { N:100, P:50,  K:80,  fert:'NPK 15-15-15 + Sulphur',       price:24, eco:73 },
  brinjal:     { N:100, P:50,  K:80,  fert:'NPK 17-17-17 Compound',        price:23, eco:74 },
  cauliflower: { N:120, P:60,  K:80,  fert:'NPK 19-19-19 + Boron',         price:27, eco:71 },
  cabbage:     { N:110, P:55,  K:75,  fert:'NPK 15-15-15 + CaNO3',         price:25, eco:72 },
  carrot:      { N:80,  P:60,  K:80,  fert:'NPK 12-32-16 + Potash',        price:24, eco:76 },
  spinach:     { N:80,  P:40,  K:60,  fert:'Urea + SSP Blend',             price:20, eco:80 },
  okra:        { N:80,  P:40,  K:60,  fert:'NPK 15-15-15 Compound',        price:22, eco:78 },
  bittergourd: { N:70,  P:40,  K:60,  fert:'NPK 13-0-45 + DAP',            price:21, eco:79 },
  pumpkin:     { N:80,  P:50,  K:70,  fert:'NPK 15-15-15 + Compost',       price:20, eco:80 },
  beans:       { N:25,  P:50,  K:40,  fert:'DAP 18-46-0 Starter',          price:18, eco:85 },
  radish:      { N:60,  P:40,  K:50,  fert:'NPK 15-15-15 Light',           price:18, eco:82 },
  drumstick:   { N:40,  P:30,  K:40,  fert:'NPK 10-10-10 + Compost',       price:16, eco:85 },
  ridgegourd:  { N:60,  P:35,  K:50,  fert:'NPK 15-15-15 Compound',        price:19, eco:80 },
  bottlegourd: { N:60,  P:35,  K:50,  fert:'NPK 15-15-15 Compound',        price:19, eco:80 },
  sweetpotato: { N:60,  P:50,  K:100, fert:'NPK 10-26-26 + MOP',           price:20, eco:78 },
  greenpepper: { N:100, P:50,  K:80,  fert:'NPK 19-19-19 + CaNO3',         price:26, eco:73 },
  ashgourd:    { N:50,  P:30,  K:40,  fert:'NPK 12-12-17 Compound',        price:18, eco:82 },
  // Fruits
  mango:       { N:100, P:50,  K:100, fert:'NPK 8-8-16 Fruit Special',     price:30, eco:74 },
  banana:      { N:200, P:60,  K:300, fert:'NPK 13-0-45 + Urea Heavy',     price:28, eco:66 },
  coconut:     { N:100, P:40,  K:200, fert:'NPK 12-12-17 + Mg Blend',      price:26, eco:75 },
  papaya:      { N:120, P:60,  K:120, fert:'NPK 15-15-15 + Micronutrients',price:27, eco:73 },
  guava:       { N:80,  P:40,  K:80,  fert:'NPK 10-10-10 Orchard Blend',   price:24, eco:78 },
  pomegranate: { N:80,  P:40,  K:80,  fert:'NPK 12-6-22 Fruit Special',    price:29, eco:76 },
  grapes:      { N:90,  P:45,  K:90,  fert:'NPK 15-5-30 Vine Special',     price:32, eco:72 },
  watermelon:  { N:80,  P:40,  K:80,  fert:'NPK 15-15-15 + CaNO3',         price:22, eco:76 },
  orange:      { N:100, P:50,  K:80,  fert:'NPK 12-6-22 Citrus Special',   price:28, eco:75 },
  lemon:       { N:90,  P:45,  K:70,  fert:'NPK 12-6-22 Citrus Special',   price:27, eco:76 },
  apple:       { N:80,  P:40,  K:80,  fert:'NPK 10-10-10 Orchard Blend',   price:30, eco:77 },
  pineapple:   { N:80,  P:30,  K:120, fert:'NPK 12-6-22 + MOP',            price:25, eco:74 },
  jackfruit:   { N:60,  P:30,  K:60,  fert:'NPK 10-10-10 + Compost',       price:22, eco:80 },
  sapota:      { N:80,  P:40,  K:80,  fert:'NPK 10-10-10 Orchard Blend',   price:26, eco:78 },
  custardapple:{ N:60,  P:30,  K:60,  fert:'NPK 10-10-10 + Compost',       price:24, eco:80 },
  // Spices
  turmeric:    { N:120, P:60,  K:120, fert:'NPK 15-15-15 + Zinc Sulphate', price:26, eco:74 },
  ginger:      { N:100, P:50,  K:100, fert:'NPK 15-15-15 + Organic Matter',price:27, eco:75 },
  chilli:      { N:100, P:50,  K:80,  fert:'NPK 17-17-17 + CaNO3',         price:25, eco:73 },
  garlic:      { N:100, P:50,  K:80,  fert:'NPK 15-15-15 + Sulphur',       price:24, eco:74 },
  cardamom:    { N:60,  P:30,  K:60,  fert:'NPK 10-10-10 + Shade Compost', price:35, eco:82 },
  blackpepper: { N:60,  P:30,  K:60,  fert:'NPK 10-10-10 Vine Blend',      price:33, eco:81 },
  coriander:   { N:60,  P:30,  K:30,  fert:'Urea + SSP Minimal',           price:18, eco:83 },
  cumin:       { N:40,  P:20,  K:20,  fert:'DAP 18-46-0 Starter Dose',     price:17, eco:85 },
  fenugreek:   { N:25,  P:45,  K:30,  fert:'SSP 16% + DAP Minimal',        price:16, eco:87 },
  clove:       { N:50,  P:25,  K:50,  fert:'NPK 10-10-10 + Compost',       price:30, eco:84 },
  cinnamon:    { N:50,  P:25,  K:50,  fert:'NPK 10-10-10 Plantation',      price:28, eco:83 },
  nutmeg:      { N:50,  P:25,  K:50,  fert:'NPK 10-10-10 + Compost',       price:32, eco:82 },
  // Plantation
  tea:         { N:150, P:30,  K:60,  fert:'NPK 30-10-10 Tea Special',     price:35, eco:70 },
  coffee:      { N:100, P:40,  K:80,  fert:'NPK 15-15-15 + Mg Blend',      price:34, eco:72 },
  rubber:      { N:80,  P:30,  K:60,  fert:'NPK 10-10-10 + Mg Blend',      price:30, eco:73 },
  arecanut:    { N:100, P:40,  K:100, fert:'NPK 12-12-17 + Mg Blend',      price:28, eco:74 },
  cashew:      { N:60,  P:30,  K:60,  fert:'NPK 10-10-10 + Compost',       price:26, eco:78 },
  // Fiber & Fodder
  hemp:        { N:100, P:50,  K:60,  fert:'NPK 15-15-15 + Urea',          price:20, eco:75 },
  flax:        { N:50,  P:30,  K:20,  fert:'NPK 10-26-26 Starter',         price:15, eco:81 },
  napiergrass: { N:120, P:30,  K:50,  fert:'Urea Heavy + SSP',             price:14, eco:72 },
  lucerne:     { N:20,  P:50,  K:40,  fert:'SSP 16% + MOP',                price:16, eco:90 },
  berseem:     { N:20,  P:50,  K:30,  fert:'SSP 16% Minimal',              price:14, eco:91 },
  // Flowers
  rose:        { N:100, P:60,  K:80,  fert:'NPK 19-19-19 + Micro',         price:30, eco:74 },
  marigold:    { N:80,  P:50,  K:60,  fert:'NPK 15-15-15 Compound',        price:22, eco:78 },
  jasmine:     { N:60,  P:40,  K:60,  fert:'NPK 10-10-10 + Compost',       price:25, eco:80 },
  tuberose:    { N:80,  P:50,  K:80,  fert:'NPK 15-15-15 + Potash',        price:26, eco:77 },
  chrysanthemum:{ N:80, P:50,  K:60,  fert:'NPK 15-15-15 + CaNO3',         price:24, eco:78 },
};

export const stageMult: Record<string, number> = {
  seedling: 0.5,
  vegetative: 1.0,
  flowering: 0.8,
  fruiting: 0.6,
  harvest: 0.3,
};

export const growthStages = [
  { value: "seedling", label: "Seedling", emoji: "🌱" },
  { value: "vegetative", label: "Vegetative", emoji: "🌿" },
  { value: "flowering", label: "Flowering", emoji: "🌸" },
  { value: "fruiting", label: "Fruiting", emoji: "🍃" },
  { value: "harvest", label: "Pre-Harvest", emoji: "🌾" },
];
