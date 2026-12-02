import type { Metadata } from "next";
import { Fraunces } from "next/font/google";
import ui from "./_components/ui.module.css";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["opsz", "SOFT"],
});

export const metadata: Metadata = {
  title: "Spices by VII — Seven spices. One fire.",
  description: "A modern kitchen built on seven spices and an open fire. Small plates, the VII tasting menu and private dining.",
};

export default function SpicesLayout({ children }: LayoutProps<"/spices">) {
  return <div className={`${fraunces.variable} ${ui.site}`}>{children}</div>;
}
