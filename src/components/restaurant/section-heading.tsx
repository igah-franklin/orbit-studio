import { Reveal } from "@/components/reveal";
import Title from "./title";
import type { Heading } from "./types";
import ui from "./ui.module.css";

/** Numbered heading: “II — eyebrow” over a large display title, with an optional intro beside it. */
export default function SectionHeading({ numeral, heading, id }: { numeral: string; heading: Heading; id: string }) {
  return (
    <div className={ui.heading}>
      <Reveal className={ui.headingMain}>
        <span className={ui.eyebrow}>
          <span className={ui.numeral}>{numeral}</span>
          {heading.eyebrow}
        </span>
        <h2 className={ui.title} id={id}>
          <Title value={heading.title} />
        </h2>
      </Reveal>
      {heading.intro && (
        <Reveal delay={120} className={ui.lede}>
          <p>{heading.intro}</p>
        </Reveal>
      )}
    </div>
  );
}
