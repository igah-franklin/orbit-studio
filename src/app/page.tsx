import { Grain } from "@/components/grain";
import Contact from "./_landing/contact";
import OrbitHero from "./_landing/orbit-hero";
import styles from "./_landing/landing.module.css";

export default function Home() {
  return (
    <div className={styles.site}>
      <Grain />
      <OrbitHero />
      <Contact />
    </div>
  );
}
