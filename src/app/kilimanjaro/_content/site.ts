import type { RestaurantContent } from "@/components/restaurant";
import { credits } from "./credits";

/**
 * Kilimanjaro, Kuje (Abuja, FCT).
 *
 * From public listings (verify before launch): located in Kuje, FCT 900105; casual dining with
 * Nigerian and international food; phone +234 805 049 8105; opens 7:30am (Monday hours listed
 * as 7:30am – 10pm — other days unconfirmed).
 * PLACEHOLDERS: menu items, prices, the plate builder options, social links.
 *
 * Kilimanjaro is a restaurant chain with its own brand identity; check with the brand
 * before publishing anything under its name.
 */

export const MAP_URL = "https://share.google/9FBljUDi26yRlKZqu";
export const PHONE = "+234 805 049 8105";
const TEL = `tel:${PHONE.replace(/\s/g, "")}`;

export const content: RestaurantContent = {
  name: "Kilimanjaro Kuje",
  wordmark: { primary: "Kilimanjaro", secondary: "Kuje", seal: "K" },
  nav: [
    { label: "Build a plate", href: "#plate" },
    { label: "Menu", href: "#menu" },
    { label: "Party orders", href: "#experiences" },
    { label: "Find us", href: "#visit" },
  ],

  hero: {
    title: "Jollof o'clock, lunch rush, chicken craving or a family feast? Kilimanjaro Kuje has got you.",
    words: ["Jollof o'clock?", "Lunch rush?", "Chicken craving?", "Family feast?", "Breakfast run?"],
    sub: "Kilimanjaro's got you.",
    footnote: ["Dine in · Takeaway · Breakfast", "Open from 7:30am"],
    primary: { label: "Call to order", href: TEL },
    secondary: { label: "See the menu", href: "#menu" },
    image: "/restaurants/kilimanjaro/hero.jpg",
  },

  marquee: [
    "Jollof rice",
    "Fried rice",
    "Grilled chicken",
    "Small chops",
    "Meat pie",
    "Plantain",
    "Moi moi",
    "Peppered turkey",
    "Coleslaw",
    "Chapman",
  ],

  story: {
    eyebrow: "In Kuje",
    statement: ["Hot food.", "Quick service.", "Kuje's favourite stop."],
    body: "Whether it's breakfast on the way to work, lunch with the team or a tray of small chops for the party, Kilimanjaro Kuje keeps the pots full and the queue moving — without cutting corners on taste.",
    pillars: [
      { title: "Cooked fresh, all day", text: "Rice, stews and grills made in batches through the day, so your plate is always hot." },
      { title: "Fast when you're busy", text: "Order at the counter, call ahead or grab a takeaway pack — in and out in minutes." },
      { title: "Room for everyone", text: "Seats for families and friends, with a menu that has something for every age." },
    ],
    image: { src: "/restaurants/kilimanjaro/story.jpg", alt: "Takeaway packs of jollof and fried rice, each with a piece of chicken", caption: "Packed hot, ready to go." },
  },

  menu: {
    eyebrow: "The menu",
    title: ["Something for", "everyone"],
    intro: "Prices are per portion. Ask at the counter about today's specials and combo deals.",
    currency: "₦",
    sections: [
      {
        id: "rice",
        label: "Rice & mains",
        image: { src: "/restaurants/kilimanjaro/rice.jpg", alt: "A bowl of jollof rice with chicken and a boiled egg" },
        dishes: [
          { name: "Jollof rice & chicken", description: "Smoky party jollof, quarter chicken, plantain", price: 4500, heat: 1, signature: true },
          { name: "Fried rice & turkey", description: "Mixed-veg fried rice, peppered turkey", price: 5200, heat: 1 },
          { name: "Ofada rice", description: "Local rice with ayamase green pepper stew", price: 4800, heat: 3 },
          { name: "Spaghetti bolognese", description: "Beef mince in rich tomato sauce", price: 3800 },
        ],
      },
      {
        id: "grills",
        label: "Grills & chicken",
        image: { src: "/restaurants/kilimanjaro/chicken.jpg", alt: "A plate of golden fried chicken pieces" },
        dishes: [
          { name: "Grilled chicken (half)", description: "Marinated overnight, flame-grilled", price: 6500, heat: 1, signature: true },
          { name: "Fried chicken (2 pcs)", description: "Crispy, seasoned, with a dip", price: 3500 },
          { name: "Peppered turkey wings", description: "Tossed in scotch bonnet sauce", price: 5500, heat: 2 },
          { name: "Suya beef", description: "Yaji-spiced, onions and tomato", price: 3000, heat: 2 },
        ],
      },
      {
        id: "chops",
        label: "Snacks & small chops",
        image: { src: "/restaurants/kilimanjaro/small-chops.jpg", alt: "A tray of small chops: spring rolls, samosas, puff-puff and skewers" },
        dishes: [
          { name: "Meat pie", description: "Flaky pastry, minced beef and potato", price: 1200 },
          { name: "Small chops platter", description: "Puff-puff, samosa, spring rolls, gizdodo", price: 6000, heat: 1 },
          { name: "Sausage roll", description: "Golden pastry, beef sausage", price: 1000 },
          { name: "Doughnut", description: "Sugar-dusted, soft centre", price: 800 },
        ],
      },
      {
        id: "drinks",
        label: "Drinks",
        image: { src: "/restaurants/kilimanjaro/drinks.jpg", alt: "A glass of deep red zobo on an outdoor table" },
        dishes: [
          { name: "Chapman", description: "The classic Nigerian cocktail, no alcohol", price: 2000 },
          { name: "Zobo", description: "Chilled hibiscus with ginger and pineapple", price: 1000 },
          { name: "Fresh juice", description: "Orange, pineapple or watermelon", price: 1800 },
          { name: "Soft drinks & water", description: "Assorted", price: 600 },
        ],
      },
    ],
    note: "Combos and family packs available — just ask.",
    feature: {
      seal: "4+",
      eyebrow: "Family pack",
      title: "Feast for four",
      text: "Jollof and fried rice, a whole grilled chicken, plantain, coleslaw and four drinks.",
      price: 25000,
      priceNote: "serves 4",
      href: TEL,
    },
  },

  experiences: {
    eyebrow: "More from us",
    title: ["Breakfast to", "big parties"],
    intro: "From your first meal of the day to the trays for your next celebration.",
    items: [
      {
        title: "Breakfast",
        text: "Eggs, sausages, beans, plantain and tea from 7:30am — the easy start to a Kuje morning.",
        meta: "From 7:30am",
        hue: "#ffc93c",
        image: "/restaurants/kilimanjaro/breakfast.jpg",
      },
      {
        title: "Party orders",
        text: "Coolers of jollof and fried rice, chicken and trays of small chops for birthdays and owambes.",
        meta: "Order ahead",
        hue: "#ff5a36",
        image: "/restaurants/kilimanjaro/party.jpg",
        href: TEL,
      },
      {
        title: "Office lunches",
        text: "Feeding the team? We'll pack and label every plate so lunch arrives sorted.",
        meta: "Weekdays",
        hue: "#7fe0a5",
        image: "/restaurants/kilimanjaro/office.jpg",
        href: TEL,
      },
    ],
  },

  visit: {
    eyebrow: "Find us",
    title: ["Come", "through"],
    intro: "Walk in, eat in or take away. For party orders and big groups, call ahead.",
    hours: [
      { days: "Monday – Sunday", short: "Daily", time: "07:30 – 22:00" },
    ],
    address: ["Kuje", "Abuja, FCT"],
    mapUrl: MAP_URL,
    phone: PHONE,
    actions: [
      { label: "Call to order", href: TEL },
      { label: "Get directions", href: MAP_URL },
    ],
  },

  footer: {
    signup: { title: ["Deals, first", "dibs."], text: "New combos and offers, straight to your inbox." },
    social: [
      { label: "Instagram", href: "#" },
      { label: "X / Twitter", href: "#" },
    ],
    credit: { label: "Designed & built by orbitstudio", href: "/" },
  },

  credits,
};

export type PlateOption = { id: string; name: string; price: number; color: string };
export type PlateStep = { id: "base" | "protein" | "side" | "drink"; label: string; options: PlateOption[] };

/** Options for the build-a-plate section (placeholder prices). */
export const plate: PlateStep[] = [
  {
    id: "base",
    label: "Base",
    options: [
      { id: "jollof", name: "Jollof rice", price: 2500, color: "#e2572b" },
      { id: "fried", name: "Fried rice", price: 2800, color: "#d9b44a" },
      { id: "ofada", name: "Ofada rice", price: 3000, color: "#b98b5e" },
      { id: "spag", name: "Spaghetti", price: 2200, color: "#e8c27a" },
    ],
  },
  {
    id: "protein",
    label: "Protein",
    options: [
      { id: "grilled", name: "Grilled chicken", price: 2500, color: "#a8522a" },
      { id: "fried-chicken", name: "Fried chicken", price: 2000, color: "#c98a3c" },
      { id: "turkey", name: "Peppered turkey", price: 3200, color: "#8f2e1c" },
      { id: "fish", name: "Fried fish", price: 2800, color: "#9c7a52" },
    ],
  },
  {
    id: "side",
    label: "Side",
    options: [
      { id: "plantain", name: "Plantain", price: 800, color: "#f2b234" },
      { id: "coleslaw", name: "Coleslaw", price: 600, color: "#e9ecd6" },
      { id: "moimoi", name: "Moi moi", price: 900, color: "#d97b4f" },
      { id: "salad", name: "Salad", price: 700, color: "#6fae4c" },
    ],
  },
  {
    id: "drink",
    label: "Drink",
    options: [
      { id: "chapman", name: "Chapman", price: 2000, color: "#d8402b" },
      { id: "zobo", name: "Zobo", price: 1000, color: "#7a1734" },
      { id: "juice", name: "Orange juice", price: 1800, color: "#f39a1e" },
      { id: "water", name: "Water", price: 400, color: "#a9d6f0" },
    ],
  },
];
