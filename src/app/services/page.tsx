import type { Metadata } from "next";

import ServicesHero from "@/components/pages/Services/ServicesHero";
import ServicesGrid from "@/components/pages/Services/ServicesGrid";
import WorkProcess from "@/components/pages/Services/WorkProcess";

export const metadata: Metadata = {
  title: "Послуги | АнКіР",
  description:
    "Монтаж вентиляції, кондиціонування, рекуперації, проєктування та сервісне обслуговування інженерних систем.",
};

export default function ServicesPage() {
  return (
    <>
      <ServicesHero />
      <ServicesGrid />
      <WorkProcess />
    </>
  );
}