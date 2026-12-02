/**
 * Content contract for a restaurant site built with the restaurant kit.
 * Everything is plain data so it can cross from server pages into client components.
 * A title given as [plain, emphasis] renders the second part in the accent style.
 */

export type Link = { label: string; href: string };
export type Title = readonly [plain: string, emphasis?: string];

/** A photo served from /public. Credit it in `credits` if its licence asks for attribution. */
export type Photo = { src: string; alt: string };

/** Attribution for a third-party photo (e.g. CC BY-SA from Wikimedia Commons). */
export type Credit = { subject: string; author: string; license: string; licenseUrl?: string; source: string };

export type Heading = {
  eyebrow: string;
  title: Title;
  intro?: string;
};

export type Dish = {
  name: string;
  description: string;
  price: number;
  /** 0 – 3 chillies */
  heat?: 0 | 1 | 2 | 3;
  tags?: readonly string[];
  signature?: boolean;
};

export type MenuSection = { id: string; label: string; dishes: readonly Dish[]; image?: Photo };

export type Hours = { days: string; short: string; time: string };

export type RestaurantContent = {
  name: string;
  wordmark: {
    primary: string;
    secondary?: string;
    /** Short mark for the compact nav seal, e.g. "P&L". */
    seal: string;
  };
  nav: readonly Link[];

  hero: {
    /** Full sentence for screen readers. */
    title: string;
    words: readonly string[];
    sub: string;
    footnote: readonly [string, string];
    primary: Link;
    secondary?: Link;
    /** Optional background photo URL; without one the hero is a plain glow. */
    image?: string;
  };

  marquee: readonly string[];

  story: {
    eyebrow: string;
    statement: readonly string[];
    body: string;
    pillars: readonly { title: string; text: string }[];
    /** Optional photo (URL) shown beside the body copy. */
    image?: { src: string; alt: string; caption?: string };
  };

  menu: Heading & {
    /** Prefix for prices, e.g. "₦". */
    currency: string;
    sections: readonly MenuSection[];
    /** Legend entries for tags used in the menu, e.g. { tag: "V", label: "Vegetarian" }. */
    tags?: readonly { tag: string; label: string }[];
    note?: string;
    feature?: {
      seal: string;
      eyebrow: string;
      title: string;
      text: string;
      price?: number;
      priceNote?: string;
      href: string;
    };
  };

  experiences: Heading & {
    items: readonly {
      title: string;
      text: string;
      meta: string;
      /** Accent colour for the card artwork. */
      hue: string;
      /** Optional photo URL; without one the card shows abstract artwork. */
      image?: string;
      href?: string;
    }[];
  };

  visit: Heading & {
    hours: readonly Hours[];
    address?: readonly string[];
    mapUrl: string;
    phone?: string;
    email?: string;
    /** Table requests. Omit for walk-in / order-at-counter restaurants. */
    booking?: { times: readonly string[]; maxGuests: number; largeGroup?: Link };
    /** Shown in place of the booking form when there is none. */
    actions?: readonly Link[];
  };

  footer: {
    signup: { title: Title; text: string };
    social: readonly Link[];
    credit: Link;
  };

  /** Photo attributions, listed in the footer. */
  credits?: readonly Credit[];
};
