import type { Metadata } from "next";
import { Bricolage_Grotesque } from "next/font/google";
import theme from "./_components/theme.module.css";

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Kilimanjaro Kuje — Jollof, grills and breakfast in Kuje, Abuja",
  description: "Rice, grills, small chops and breakfast at Kilimanjaro in Kuje, Abuja. Dine in or take away.",
};

export default function KilimanjaroLayout({ children }: LayoutProps<"/kilimanjaro">) {
  return <div className={`${bricolage.variable} ${theme.site}`}>{children}</div>;
}
