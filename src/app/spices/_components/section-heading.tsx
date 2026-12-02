import type { ReactNode } from "react";
import { Reveal } from "@/components/reveal";
import ui from "./ui.module.css";

type Props = {
  numeral: string;
  eyebrow: string;
  title: ReactNode;
  /** Sits to the right of the title on wide screens. */
  aside?: ReactNode;
  id?: string;
};

/** Numbered section heading: “II — The blend” eyebrow over a large serif title. */
export default function SectionHeading({ numeral, eyebrow, title, aside, id }: Props) {
  return (
    <div className={ui.heading}>
      <Reveal>
        <span className={ui.eyebrow}>
          <span className={ui.numeral}>{numeral}</span>
          {eyebrow}
        </span>
        <h2 className={ui.title} id={id}>
          {title}
        </h2>
      </Reveal>
      {aside && <Reveal delay={120}>{aside}</Reveal>}
    </div>
  );
}
