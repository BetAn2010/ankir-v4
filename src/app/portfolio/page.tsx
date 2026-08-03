import type { Metadata } from "next";

import PortfolioHero from "@/components/pages/Portfolio/PortfolioHero";
import Portfolio from "@/components/sections/Portfolio/Portfolio";

export const metadata: Metadata = {
  title: "Портфоліо | АнКіР",
  description:
    "Приклади реалізованих проєктів вентиляції, кондиціонування, рекуперації та проєктування.",
};

export default function PortfolioPage() {
  return (
    <>
      <PortfolioHero />
      <Portfolio />
    </>
  );
}