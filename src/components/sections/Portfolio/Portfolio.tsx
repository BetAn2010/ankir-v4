import Container from "@/components/layout/Container/Container";
import Section from "@/components/ui/Section/Section";
import Badge from "@/components/ui/Badge/Badge";

import LightboxGallery from "@/components/common/LightboxGallery/LightboxGallery";
import { portfolioImages } from "./portfolioData";

export default function Portfolio() {
  return (
    <Section id="portfolio">
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <Badge>Портфоліо</Badge>

          <h2 className="mt-6 text-4xl font-black text-slate-900 lg:text-5xl">
            Наші виконані проєкти
          </h2>

          <p className="mt-8 text-lg leading-8 text-slate-600">
            Ознайомтеся з прикладами реалізованих систем вентиляції,
            кондиціонування та рекуперації для квартир, приватних будинків,
            офісів і комерційних приміщень.
          </p>
        </div>

        <div className="mt-16">
          <LightboxGallery images={portfolioImages} />
        </div>
      </Container>
    </Section>
  );
}