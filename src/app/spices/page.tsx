import { Grain } from "@/components/grain";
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
