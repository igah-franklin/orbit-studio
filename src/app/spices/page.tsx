import { Grain } from "@/components/grain";
import { MobileMenu } from "@/components/mobile-menu";
import { hours, nav, site } from "./_content/site";
import Wordmark from "./_components/wordmark";
import Blend from "./_components/blend";
import Experiences from "./_components/experiences";
import FloatingNav from "./_components/floating-nav";
import Hero from "./_components/hero";
import Marquee from "./_components/marquee";
import Menu from "./_components/menu";
import Reserve from "./_components/reserve";
import SiteFooter from "./_components/site-footer";
import Story from "./_components/story";

export default function SpicesPage() {
  return (
    <>
      <Grain />
      <FloatingNav />
      <MobileMenu
        brand={<Wordmark />}
        links={nav}
        cta={{ label: "Book a table", href: "#reserve" }}
        info={[
          { label: "Hours", lines: hours.filter((h) => h.time !== "Closed").map((h) => `${h.short} · ${h.time}`) },
          { label: "Find us", lines: [site.address.join(", ")] },
        ]}
      />
      <main>
        <Hero />
        <Marquee />
        <Story />
        <Blend />
        <Menu />
        <Experiences />
        <Reserve />
      </main>
      <SiteFooter />
    </>
  );
}
