import type { ReactNode } from "react";
import { Grain } from "@/components/grain";
import { MobileMenu } from "@/components/mobile-menu";
import Experiences from "./experiences";
import FloatingNav from "./floating-nav";
import Hero from "./hero";
import { toRoman } from "./lib/roman";
import Marquee from "./marquee";
import Menu from "./menu";
import SiteFooter from "./site-footer";
import Story from "./story";
import type { RestaurantContent } from "./types";
import Visit from "./visit";
import Wordmark from "./wordmark";

type Props = {
  content: RestaurantContent;
  /** The restaurant's own interactive section, shown between the story and the menu. Number its heading "II". */
  signature?: ReactNode;
};

/** Hours, location and phone for the foot of the mobile menu. */
function menuInfo({ visit }: RestaurantContent) {
  return [
    { label: "Hours", lines: visit.hours.map((h) => `${h.short} · ${h.time}`) },
    { label: "Find us", lines: visit.address?.length ? [visit.address.join(", ")] : ["See Google Maps"] },
    ...(visit.phone ? [{ label: "Call", lines: [visit.phone] }] : []),
  ];
}

/**
 * A full restaurant site from content: hero → ribbon → story → signature → menu → experiences → visit.
 * Wrap it in a layout that applies the restaurant's theme class (see each restaurant's theme.module.css).
 */
export default function RestaurantPage({ content, signature }: Props) {
  // Number sections in order, so the sequence stays intact with or without a signature section.
  const order = ["story", ...(signature ? ["signature"] : []), "menu", "experiences", "visit"];
  const numeral = (key: string) => toRoman(order.indexOf(key) + 1);

  return (
    <>
      <Grain />
      <FloatingNav name={content.name} mark={content.wordmark} nav={content.nav} cta={content.hero.primary} />
      <MobileMenu
        brand={<Wordmark mark={content.wordmark} name={content.name} />}
        links={content.nav}
        cta={content.hero.primary}
        info={menuInfo(content)}
      />
      <main>
        <Hero content={content} />
        <Marquee items={content.marquee} label={`What's cooking at ${content.name}`} />
        <Story story={content.story} numeral={numeral("story")} />
        {signature}
        <Menu menu={content.menu} numeral={numeral("menu")} />
        <Experiences experiences={content.experiences} numeral={numeral("experiences")} fallbackHref="#visit" />
        <Visit visit={content.visit} numeral={numeral("visit")} />
      </main>
      <SiteFooter content={content} />
    </>
  );
}
