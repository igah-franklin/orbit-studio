import type { Metadata } from "next";
import { DM_Serif_Display } from "next/font/google";
import theme from "./_components/theme.module.css";

const dmSerif = DM_Serif_Display({
  variable: "--font-dm-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "NicoDelish Restaurant — Nigerian home cooking",
  description: "Soups, swallows, rice and pepper soup cooked the way home does it. NicoDelish Restaurant, Nigeria.",
};

export default function NicoDelishLayout({ children }: LayoutProps<"/nicodelish">) {
  return <div className={`${dmSerif.variable} ${theme.site}`}>{children}</div>;
}
