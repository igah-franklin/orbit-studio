import type { Metadata } from "next";
import { Cormorant_Garamond } from "next/font/google";
import theme from "./_components/theme.module.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "The Peak&Light Restaurant — Good food. Warm light.",
  description: "Breakfast, long lunches and candle-lit dinners at The Peak&Light Restaurant. Reserve a table.",
};

export default function PeakAndLightLayout({ children }: LayoutProps<"/peak-and-light">) {
  return <div className={`${cormorant.variable} ${theme.site}`}>{children}</div>;
}
