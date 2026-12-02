import type { RestaurantContent } from "@/components/restaurant";
import { credits } from "./credits";

/**
 * NicoDelish Restaurant, Nigeria.
 *
 * Confirmed: the name and the Google Maps listing (mapUrl). Public listings place it in the
 * Abuja area, but no street address was found, so the site links to the map instead.
 * PLACEHOLDERS — replace before launch: menu, prices, hours, phone, social links, soup pairings.
 */

export const MAP_URL = "https://share.google/MtfUTIWw9DmuVPwD1";

export const content: RestaurantContent = {
  name: "NicoDelish Restaurant",
  wordmark: { primary: "NicoDelish", secondary: "Restaurant", seal: "ND" },
  nav: [
    { label: "Soups", href: "#soups" },
    { label: "Menu", href: "#menu" },
    { label: "Catering", href: "#experiences" },
    { label: "Visit", href: "#visit" },
  ],

  hero: {
    title: "Craving egusi, pepper soup or Sunday rice? The pot is on at NicoDelish.",
    words: ["Craving egusi?", "Pepper soup night?", "Missing home?", "Sunday rice?", "Swallow time?"],
    sub: "The pot is on.",
    footnote: ["Soups · Swallows · Rice · Grills", "Dine in & takeaway"],
    primary: { label: "Find us", href: "#visit" },
    secondary: { label: "See the menu", href: "#menu" },
    image: "/restaurants/nicodelish/hero.jpg",
  },

  marquee: [
    "Egusi",
    "Ogbono",
    "Afang",
    "Banga",
    "Oha",
    "Goat meat pepper soup",
    "Pounded yam",
    "Jollof rice",
    "Fried plantain",
    "Zobo",
  ],

  story: {
    eyebrow: "Our kitchen",
    statement: ["Cooked slow.", "Served warm.", "Just like home."],
    body: "NicoDelish is Nigerian home cooking without the shortcuts — soups simmered for hours, swallows pounded and turned to order, and pepper soup that clears the head. Come hungry, eat well, and leave feeling like family.",
    pillars: [
      { title: "Soups with patience", text: "Every pot is built the long way: stock first, then palm oil, then the leaves, then time." },
      { title: "Fresh every day", text: "Meat, fish and vegetables bought fresh and cooked the same day. When a pot is finished, it's finished." },
      { title: "Generous portions", text: "Nobody leaves hungry. Plates are sized for real appetites, the way they are at home." },
    ],
    image: { src: "/restaurants/nicodelish/story.jpg", alt: "Egusi soup with assorted meat beside a mound of pounded yam", caption: "Soup, swallow, satisfied." },
  },

  menu: {
    eyebrow: "The menu",
    title: ["Home-style", "favourites"],
    intro: "Soups come with your choice of swallow and protein. Ask what's in the pot today.",
    currency: "₦",
    sections: [
      {
        id: "soups",
        label: "Soups & swallows",
        image: { src: "/restaurants/nicodelish/soups.jpg", alt: "Afang soup in clay bowls served with pounded yam on a wooden board" },
        dishes: [
          { name: "Egusi soup", description: "Melon seed, spinach, assorted meat — with pounded yam", price: 5500, heat: 1, signature: true },
          { name: "Ogbono soup", description: "Draw soup with beef, fish and stockfish — with eba", price: 5000, heat: 1 },
          { name: "Afang soup", description: "Afang and water leaf, periwinkle, beef — with fufu", price: 6000, heat: 1 },
          { name: "Banga soup", description: "Palm-fruit soup, catfish, beletete — with starch", price: 6500, heat: 2 },
          { name: "Oha soup", description: "Oha leaves, cocoyam, ogiri — with semo", price: 6000, heat: 1 },
        ],
      },
      {
        id: "rice",
        label: "Rice & beans",
        image: { src: "/restaurants/nicodelish/rice.jpg", alt: "Ofada rice with ayamase sauce, boiled egg and moi moi on a wooden tray" },
        dishes: [
          { name: "Jollof rice", description: "Smoky party-style, with chicken and plantain", price: 4500, heat: 1, signature: true },
          { name: "Fried rice", description: "With liver, prawns and turkey", price: 5000 },
          { name: "Ofada & ayamase", description: "Local rice, green pepper stew, assorted", price: 5500, heat: 3 },
          { name: "Beans & plantain", description: "Ewa agoyin, fried dodo", price: 3500, heat: 2 },
        ],
      },
      {
        id: "pepper",
        label: "Pepper soup & grills",
        image: { src: "/restaurants/nicodelish/pepper-soup.jpg", alt: "A bowl of assorted meat pepper soup" },
        dishes: [
          { name: "Goat meat pepper soup", description: "Uziza, scent leaf, plenty of heat", price: 5000, heat: 3, signature: true },
          { name: "Catfish pepper soup", description: "Whole point-and-kill catfish", price: 9000, heat: 3 },
          { name: "Asun", description: "Smoked, peppered goat meat", price: 4500, heat: 3 },
          { name: "Grilled fish", description: "Croaker with pepper sauce and chips", price: 12000, heat: 2 },
        ],
      },
      {
        id: "drinks",
        label: "Drinks",
        image: { src: "/restaurants/nicodelish/drinks.jpg", alt: "A glass of deep red zobo on an outdoor table" },
        dishes: [
          { name: "Zobo", description: "Hibiscus, ginger, pineapple — made fresh", price: 1000 },
          { name: "Kunu", description: "Chilled millet drink, lightly spiced", price: 1000 },
          { name: "Chapman", description: "The classic, cold and bright", price: 2000 },
          { name: "Palm wine", description: "Fresh, when we can get it", price: 1500 },
        ],
      },
    ],
    note: "Every soup comes with one swallow — extra swallows available.",
    feature: {
      seal: "Sun",
      eyebrow: "Every Sunday",
      title: "Sunday rice",
      text: "Jollof or fried rice, chicken, plantain, moi moi and salad — the family table, without the washing up.",
      price: 6500,
      priceNote: "per plate",
      href: "#visit",
    },
  },

  experiences: {
    eyebrow: "Beyond the table",
    title: ["For every", "occasion"],
    intro: "From a quick lunch to feeding the whole party.",
    items: [
      {
        title: "Lunch on the go",
        text: "Soup and swallow, rice or pepper soup, packed hot to take back to the office.",
        meta: "Takeaway",
        hue: "#f2862e",
        image: "/restaurants/nicodelish/takeaway.jpg",
      },
      {
        title: "Family Sundays",
        text: "Big tables, big pots and Sunday rice. Bring everyone — we'll make room.",
        meta: "Sundays",
        hue: "#f3c969",
        image: "/restaurants/nicodelish/sunday.jpg",
      },
      {
        title: "Party catering",
        text: "Coolers of jollof, trays of small chops and pots of soup for your owambe.",
        meta: "Order ahead",
        hue: "#a9b8ff",
        image: "/restaurants/nicodelish/catering.jpg",
      },
    ],
  },

  visit: {
    eyebrow: "Visit",
    title: ["Come", "and eat"],
    intro: "Walk in and eat in, or take it home. For party catering, get in touch a few days ahead.",
    hours: [
      { days: "Monday – Saturday", short: "Mon–Sat", time: "09:00 – 21:00" },
      { days: "Sunday", short: "Sun", time: "12:00 – 20:00" },
    ],
    mapUrl: MAP_URL,
    actions: [
      { label: "Get directions", href: MAP_URL },
      { label: "See the menu", href: "#menu" },
    ],
  },

  footer: {
    signup: { title: ["What's in", "the pot?"], text: "Weekly specials and catering offers." },
    social: [
      { label: "Instagram", href: "#" },
      { label: "Facebook", href: "#" },
    ],
    credit: { label: "Designed & built by orbitstudio", href: "/" },
  },

  credits,
};

/** Soups and their best swallows, for the pairing section. */
export const soups = [
  {
    id: "egusi",
    name: "Egusi",
    region: "Across Nigeria",
    text: "Ground melon seeds simmered in palm oil with leafy greens and assorted meat. Nutty, rich and comforting.",
    color: "#e2a23b",
    image: "/restaurants/nicodelish/egusi.jpg",
    swallows: ["Pounded yam", "Eba", "Semo"],
    heat: 1,
  },
  {
    id: "ogbono",
    name: "Ogbono",
    region: "South-East",
    text: "Wild mango seed gives it that famous draw. Earthy, silky and perfect for pulling with a morsel.",
    color: "#8a6a2f",
    image: "/restaurants/nicodelish/ogbono.jpg",
    swallows: ["Eba", "Fufu", "Amala"],
    heat: 1,
  },
  {
    id: "afang",
    name: "Afang",
    region: "Akwa Ibom & Cross River",
    text: "Shredded afang leaves and water leaf with periwinkle. Deep green, generous and full of flavour.",
    color: "#3f6b2a",
    image: "/restaurants/nicodelish/afang.jpg",
    swallows: ["Fufu", "Pounded yam", "Eba"],
    heat: 1,
  },
  {
    id: "banga",
    name: "Banga",
    region: "Niger Delta",
    text: "Palm-fruit cream cooked with catfish and beletete spice. Fragrant, bright and a little smoky.",
    color: "#c2461b",
    image: "/restaurants/nicodelish/banga.jpg",
    swallows: ["Starch", "Eba", "Pounded yam"],
    heat: 2,
  },
  {
    id: "pepper",
    name: "Pepper soup",
    region: "Everywhere, any time",
    text: "A clear, fiery broth with uziza and scent leaf. Goat meat or catfish — and no swallow needed.",
    color: "#b5622a",
    image: "/restaurants/nicodelish/pepper-soup.jpg",
    swallows: ["Agidi", "White rice", "On its own"],
    heat: 3,
  },
] as const;
