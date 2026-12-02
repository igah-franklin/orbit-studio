/**
 * All copy and data for the Spices by VII site lives here, so the components stay presentational.
 *
 * PLACEHOLDERS — replace before launch: address, phone, email, opening hours, prices,
 * spice origins, social links and the menu itself.
 */

export const site = {
  name: "Spices by VII",
  tagline: "A modern kitchen built on seven spices and an open fire.",
  email: "hello@spicesbyvii.com",
  phone: "+00 000 000 0000",
  address: ["17 Saffron Row", "Old Town"],
  /** The restaurant's Google Maps listing. */
  mapUrl: "https://share.google/dtr676ZSEfwG1RSU6",
  social: [
    { label: "Instagram", href: "#" },
    { label: "TikTok", href: "#" },
  ],
};

export const nav = [
  { label: "Menu", href: "#menu" },
  { label: "The Blend", href: "#blend" },
  { label: "Experiences", href: "#experiences" },
  { label: "Visit", href: "#reserve" },
];

export const hero = {
  title: "Craving heat, smoke, saffron or comfort? Come hungry — Spices by VII.",
  words: ["Craving heat?", "Craving smoke?", "Craving saffron?", "Craving comfort?", "Craving more?"],
  sub: "Come hungry.",
  footnote: ["Kitchen · Bar · Private dining", "Open tonight from 5pm"],
};

export const marquee = [
  "Saffron",
  "Smoked paprika",
  "Green cardamom",
  "Sumac",
  "Grains of selim",
  "Star anise",
  "Scotch bonnet",
  "Fenugreek",
  "Black lime",
  "Long pepper",
];

export const story = {
  statement: ["Seven spices.", "One fire.", "A table that feels like home."],
  body: "Spices by VII is a kitchen where every plate starts at the spice rack. We toast, crack and grind by hand each morning, cook over charcoal each night, and serve it all to share — the way the best meals have always been eaten.",
  pillars: [
    {
      numeral: "I",
      title: "Sourced whole",
      text: "We buy spices whole, from growers we know by name, and keep them that way until the morning they're used.",
    },
    {
      numeral: "II",
      title: "Ground daily",
      text: "Every blend is toasted and milled in-house before service. Nothing sits in a jar long enough to fade.",
    },
    {
      numeral: "III",
      title: "Finished over fire",
      text: "Charcoal, smoke and patience. The grill is where spice turns into flavour.",
    },
  ],
  figures: [
    { value: "VII", label: "spices in the house blend" },
    { value: "I", label: "open charcoal fire" },
    { value: "0", label: "shortcuts" },
  ],
};

export type Spice = {
  name: string;
  note: string;
  origin: string;
  description: string;
  /** Swatch colour — the spice's natural tone. */
  color: string;
};

export const blend: Spice[] = [
  {
    name: "Cumin",
    note: "Earth & warmth",
    origin: "Rajasthan",
    description: "The foundation. Toasted until it crackles, it gives the blend its deep, savoury floor.",
    color: "#b07a3c",
  },
  {
    name: "Coriander",
    note: "Citrus & lift",
    origin: "Morocco",
    description: "Bright and floral, it lifts the heavier notes and keeps every bite tasting fresh.",
    color: "#c9a86a",
  },
  {
    name: "Cardamom",
    note: "Floral & cool",
    origin: "Kerala",
    description: "Green pods, cracked to order. A cool, perfumed thread running through the heat.",
    color: "#8fae5e",
  },
  {
    name: "Black pepper",
    note: "Heat & bite",
    origin: "Tellicherry",
    description: "Big, ripe berries with a slow, rounded heat rather than a sharp sting.",
    color: "#4a3b33",
  },
  {
    name: "Smoked paprika",
    note: "Smoke & sweetness",
    origin: "La Vera",
    description: "Oak-smoked peppers that echo our charcoal grill — the blend's glowing ember.",
    color: "#c2401d",
  },
  {
    name: "Clove",
    note: "Deep & resinous",
    origin: "Zanzibar",
    description: "Used with restraint. Just enough to give the blend its long, warm finish.",
    color: "#7a412a",
  },
  {
    name: "Grains of selim",
    note: "Musky & bright",
    origin: "West Africa",
    description: "Smoky pods with a eucalyptus snap. The secret most guests can't quite name.",
    color: "#94643f",
  },
];

export type Dish = {
  name: string;
  description: string;
  price: number;
  /** 0 – 3 */
  heat: 0 | 1 | 2 | 3;
  tags?: ("V" | "VG" | "GF")[];
  signature?: boolean;
};

export type MenuSection = { id: string; label: string; dishes: Dish[] };

export const menu: MenuSection[] = [
  {
    id: "small",
    label: "Small plates",
    dishes: [
      { name: "Charred okra", description: "Sumac yoghurt, puffed rice, curry leaf", price: 9, heat: 1, tags: ["V", "GF"] },
      { name: "Suya beef skewers", description: "Yaji spice, shaved red onion, tomato", price: 14, heat: 2, tags: ["GF"], signature: true },
      { name: "Saffron arancini", description: "Smoked aioli, aged parmesan", price: 11, heat: 0, tags: ["V"] },
      { name: "Tamarind wings", description: "Sticky tamarind glaze, toasted sesame, lime", price: 12, heat: 2 },
      { name: "Spiced lamb flatbread", description: "VII-spiced mince, pickled chilli, mint", price: 13, heat: 1 },
      { name: "Beetroot & black lime", description: "Whipped feta, dukkah, blood orange", price: 10, heat: 0, tags: ["V", "GF"] },
    ],
  },
  {
    id: "mains",
    label: "Mains",
    dishes: [
      { name: "Seven-spice lamb shoulder", description: "Slow-braised, VII jus, warm flatbread — for two", price: 58, heat: 1, signature: true },
      { name: "Coal-roasted sea bream", description: "Green chermoula, charred lemon, fennel", price: 28, heat: 1, tags: ["GF"] },
      { name: "Pepper-pot short rib", description: "Scotch bonnet, allspice, plantain mash", price: 30, heat: 3, tags: ["GF"] },
      { name: "Smoked aubergine", description: "Black garlic, pomegranate, freekeh", price: 22, heat: 1, tags: ["VG"] },
      { name: "Saffron chicken", description: "Grilled thigh, saffron butter, burnt onion", price: 25, heat: 0, tags: ["GF"] },
    ],
  },
  {
    id: "sides",
    label: "Sides",
    dishes: [
      { name: "Smoky jollof", description: "Cooked over the coals until the bottom catches", price: 7, heat: 1, tags: ["VG", "GF"] },
      { name: "Cumin carrots", description: "Date labneh, toasted seeds", price: 7, heat: 0, tags: ["V", "GF"] },
      { name: "Fried plantain", description: "Chilli honey, flaky salt", price: 6, heat: 1, tags: ["V", "GF"] },
      { name: "Flatbread", description: "Brushed with VII butter", price: 5, heat: 0, tags: ["V"] },
    ],
  },
  {
    id: "sweet",
    label: "Sweet",
    dishes: [
      { name: "Cardamom crème brûlée", description: "Burnt sugar, orange blossom", price: 10, heat: 0, tags: ["V", "GF"] },
      { name: "Chocolate & ancho tart", description: "Smoked sea salt, crème fraîche", price: 11, heat: 1, tags: ["V"], signature: true },
      { name: "Saffron & rose kulfi", description: "Pistachio, candied rose", price: 9, heat: 0, tags: ["V", "GF"] },
      { name: "Spiced pineapple", description: "Rum caramel, toasted coconut", price: 9, heat: 1, tags: ["VG", "GF"] },
    ],
  },
];

export const tasting = {
  title: "VII Courses",
  text: "Seven courses, one for each spice in the blend. Served to the whole table.",
  price: 75,
};

export const experiences = [
  {
    numeral: "I",
    title: "The Counter",
    text: "Eight seats facing the fire. Watch every plate leave the pass and talk spice with the cooks.",
    meta: "Walk-ins welcome",
    hue: "#e3a73f",
    image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1200&q=84",
  },
  {
    numeral: "II",
    title: "VII Courses",
    text: "Our tasting menu: seven courses, one for each spice in the blend, with optional pairings.",
    meta: "Thursday – Saturday",
    hue: "#e0562a",
    image: "https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=1200&q=84",
  },
  {
    numeral: "III",
    title: "The Spice Room",
    text: "A private room for up to eighteen, with a menu built around your table and your occasion.",
    meta: "By enquiry",
    hue: "#9b2f4b",
    image: "https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=1200&q=84",
  },
];

export const hours = [
  { days: "Monday", short: "Mon", time: "Closed" },
  { days: "Tuesday – Thursday", short: "Tue–Thu", time: "17:00 – 23:00" },
  { days: "Friday – Saturday", short: "Fri–Sat", time: "17:00 – 00:00" },
  { days: "Sunday", short: "Sun", time: "13:00 – 21:00" },
];

export const booking = {
  times: ["17:00", "17:30", "18:00", "18:30", "19:00", "19:30", "20:00", "20:30", "21:00", "21:30"],
  maxGuests: 8,
};
