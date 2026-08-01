import Container from "@/components/layout/Container/Container";
import Section from "@/components/ui/Section/Section";
import Badge from "@/components/ui/Badge/Badge";

import PortfolioCard from "./PortfolioCard";
import { portfolioData } from "./portfolioData";

export default function Portfolio() {
  return (
    <Section id="portfolio">
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <Badge>Наші роботи</Badge>

          <h2 className="mt-6 text-4xl font-black text-slate-900 lg:text-5xl">
            Реалізовані проєкти
          </h2>

          <p className="mt-8 text-lg leading-8 text-slate-600">
            Ми успішно реалізували десятки проєктів вентиляції,
            кондиціонування та рекуперації для приватних будинків,
            квартир, офісів і комерційних об'єктів.
          </p>
        </div>

        <div className="mt-16 grid gap-8 lg:grid-cols-3">
          {portfolioData.map((item) => (
            <PortfolioCard
              key={item.title}
              title={item.title}
              image={item.image}
            />
          ))}
        </div>
      </Container>
    </Section>
  );
}