import type { RestaurantContent } from "@/components/restaurant";
import { credits } from "./credits";

/**
 * The Peak&Light Restaurant.
 *
 * Confirmed: the name and the Google Maps listing (mapUrl).
 * PLACEHOLDERS — no public details were found, so replace before launch: menu, prices,
 * opening hours, address, phone, email, social links and the "moments" of the day.
 */

export const MAP_URL = "https://share.google/9e3Zi0esRjUj6yuIN";

export const content: RestaurantContent = {
  name: "The Peak&Light Restaurant",
  wordmark: { primary: "Peak&Light", secondary: "Restaurant", seal: "P&L" },
  nav: [
    { label: "Our day", href: "#day" },
    { label: "Menu", href: "#menu" },
    { label: "Occasions", href: "#experiences" },
    { label: "Visit", href: "#visit" },
  ],

  hero: {
    title: "Early breakfast, a long lunch, golden hour or dinner for two — The Peak&Light Restaurant will keep a light on.",
    words: ["Early breakfast?", "Long lunch?", "Golden hour?", "Dinner for two?", "Celebrating?"],
    sub: "We'll keep a light on.",
    footnote: ["Breakfast · Lunch · Dinner", "Reservations open"],
    primary: { label: "Reserve a table", href: "#visit" },
    secondary: { label: "See the menu", href: "#menu" },
    image: "/restaurants/peak-and-light/mains.jpg",
  },

  marquee: [
    "Peppered snail",
    "Grilled croaker",
    "Seafood okra",
    "Chapman",
    "Smoky jollof",
    "Ribeye & pepper sauce",
    "Asun",
    "Coconut rice",
    "Fresh pastries",
    "Zobo spritz",
  ],

  story: {
    eyebrow: "Our room",
    statement: ["Good food.", "Warm light.", "Room to linger."],
    body: "Peak&Light is built for the hours that matter — an unhurried breakfast before a big day, a lunch that runs long, a dinner you'll talk about after. Nigerian classics and continental plates, cooked to order and served by people who are glad you came.",
    pillars: [
      { title: "Cooked to order", text: "Nothing waits under a lamp. Every plate is made when you order it, the way it should be." },
      { title: "From the market", text: "Fresh fish, peppers and greens bought close to home and cooked the same day." },
      { title: "Hospitality first", text: "Quiet corners for meetings, big tables for families, and a team that remembers how you like it." },
    ],
    image: { src: "/restaurants/peak-and-light/story.jpg", alt: "A plated steak with roasted vegetables and sauce on a white plate", caption: "Plated with care." },
  },

  menu: {
    eyebrow: "The menu",
    title: ["From our", "kitchen"],
    intro: "Nigerian favourites beside continental classics. Ask about today's catch and the chef's specials.",
    currency: "₦",
    sections: [
      {
        id: "starters",
        label: "Starters",
        image: { src: "/restaurants/peak-and-light/starters.jpg", alt: "Spiced grilled meat with pepper sauce and sliced red onion" },
        dishes: [
          { name: "Peppered snail", description: "Slow-cooked in rich pepper sauce, sweet onions", price: 9500, heat: 2, signature: true },
          { name: "Asun", description: "Smoked goat, chopped and tossed in scotch bonnet", price: 7500, heat: 3 },
          { name: "Prawn cocktail", description: "Tiger prawns, Marie Rose, little gem", price: 8500 },
          { name: "Pepper soup", description: "Catfish or goat, scent leaf, uziza", price: 6500, heat: 2 },
        ],
      },
      {
        id: "mains",
        label: "Mains",
        image: { src: "/restaurants/peak-and-light/mains.jpg", alt: "Grilled steak sliced on a wooden board with orange slices" },
        dishes: [
          { name: "Grilled croaker", description: "Whole fish, charred peppers, plantain or chips", price: 18000, heat: 1, signature: true },
          { name: "Ribeye steak", description: "Pepper sauce or garlic butter, roast potatoes", price: 24000 },
          { name: "Seafood pasta", description: "Prawns, calamari, tomato, chilli, basil", price: 15000, heat: 1 },
          { name: "Chicken supreme", description: "Pan-roasted, creamy mushroom sauce, greens", price: 13500 },
        ],
      },
      {
        id: "nigerian",
        label: "Nigerian classics",
        image: { src: "/restaurants/peak-and-light/nigerian.jpg", alt: "A mound of jollof rice ringed with fried plantain" },
        dishes: [
          { name: "Smoky party jollof", description: "With grilled chicken, plantain and coleslaw", price: 9000, heat: 1 },
          { name: "Seafood okra", description: "Prawns, fish and periwinkle, with eba or semo", price: 14000, heat: 1 },
          { name: "Coconut rice", description: "With peppered turkey and plantain", price: 9500, heat: 1 },
          { name: "Efo riro", description: "Spinach stew, assorted meats, pounded yam", price: 11000, heat: 2 },
        ],
      },
      {
        id: "sweet",
        label: "Desserts & drinks",
        image: { src: "/restaurants/peak-and-light/dessert.jpg", alt: "A chocolate fondant on a white plate" },
        dishes: [
          { name: "Chocolate fondant", description: "Warm centre, vanilla ice cream", price: 6500 },
          { name: "Fruit platter", description: "Pineapple, watermelon, pawpaw, mint", price: 4500 },
          { name: "Chapman", description: "The house version, tall and cold", price: 3500 },
          { name: "Zobo spritz", description: "Hibiscus, ginger, citrus, soda", price: 3000 },
        ],
      },
    ],
    note: "Tell us about allergies — we'll look after you.",
    feature: {
      seal: "P&L",
      eyebrow: "For two",
      title: "Sunset dinner",
      text: "Three courses at golden hour, with a candle on the table and a corner kept for you.",
      price: 45000,
      priceNote: "for two",
      href: "#visit",
    },
  },

  experiences: {
    eyebrow: "Occasions",
    title: ["Every reason", "to gather"],
    intro: "Tell us what you're celebrating and we'll set the table for it.",
    items: [
      {
        title: "Breakfast meetings",
        text: "Quiet tables, good coffee and a full breakfast before the day gets loud.",
        meta: "Mornings",
        hue: "#e8b04f",
        image: "/restaurants/peak-and-light/breakfast.jpg",
      },
      {
        title: "Celebrations",
        text: "Birthdays, anniversaries and proposals. Cake, candles and a little theatre if you want it.",
        meta: "By arrangement",
        hue: "#f3a6b8",
        image: "/restaurants/peak-and-light/celebrations.jpg",
      },
      {
        title: "Private dining",
        text: "Your group, your menu. Ideal for family gatherings and company dinners.",
        meta: "Enquire for groups",
        hue: "#a9c4d8",
        image: "/restaurants/peak-and-light/private.jpg",
      },
    ],
  },

  visit: {
    eyebrow: "Visit",
    title: ["Reserve", "a table"],
    intro: "Request a table below and we'll confirm with you. Walk-ins are always welcome when there's room.",
    hours: [
      { days: "Monday – Thursday", short: "Mon–Thu", time: "08:00 – 22:00" },
      { days: "Friday – Saturday", short: "Fri–Sat", time: "08:00 – 23:00" },
      { days: "Sunday", short: "Sun", time: "10:00 – 22:00" },
    ],
    mapUrl: MAP_URL,
    booking: {
      times: ["12:00", "13:00", "14:00", "18:00", "18:30", "19:00", "19:30", "20:00", "20:30", "21:00"],
      maxGuests: 10,
      largeGroup: { label: "Ask about private dining", href: "#experiences" },
    },
  },

  footer: {
    signup: { title: ["Specials &", "first tables."], text: "Seasonal menus and events, a few times a year." },
    social: [
      { label: "Instagram", href: "#" },
      { label: "WhatsApp", href: "#" },
    ],
    credit: { label: "Designed & built by orbitstudio", href: "/" },
  },

  credits,
};

/** The four moments of the Peak&Light day, for the day-arc section. */
export const moments = [
  {
    id: "morning",
    label: "First light",
    time: "From 8am",
    title: "Breakfast, unhurried",
    text: "Fresh pastries, eggs your way, akara and pap, and coffee that keeps coming.",
    serving: ["Full breakfast", "Akara & pap", "Pastries", "Fresh juice"],
    angle: 20,
  },
  {
    id: "midday",
    label: "High sun",
    time: "12 – 4pm",
    title: "Lunch that runs long",
    text: "Grills, rice and soups for the table. Business lunches and catch-ups welcome.",
    serving: ["Smoky jollof", "Seafood okra", "Grilled croaker", "Chapman"],
    angle: 90,
  },
  {
    id: "golden",
    label: "Golden hour",
    time: "5 – 7pm",
    title: "The best light in town",
    text: "Small plates and long drinks while the day softens.",
    serving: ["Peppered snail", "Asun", "Zobo spritz", "Mocktails"],
    angle: 160,
  },
  {
    id: "night",
    label: "Last light",
    time: "7pm – late",
    title: "Dinner by candlelight",
    text: "Steaks, whole fish and dessert to share. Stay as long as you like.",
    serving: ["Ribeye steak", "Sunset dinner for two", "Chocolate fondant"],
    angle: 90,
  },
] as const;
