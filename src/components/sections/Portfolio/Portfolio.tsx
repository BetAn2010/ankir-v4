import Container from "@/components/layout/Container/Container";
import Section from "@/components/ui/Section/Section";
import Badge from "@/components/ui/Badge/Badge";

import PortfolioCard from "./PortfolioCard";

import { portfolio } from "@/data/portfolio";

export default function Portfolio() {
  return (
    <Section
      id="portfolio"
      className="bg-white py-24 lg:py-32"
    >
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <Badge>Наші роботи</Badge>

          <h2 className="mt-6 text-4xl font-black text-slate-900 lg:text-5xl">
            Реалізовані проєкти
          </h2>

          <div className="mx-auto mt-6 h-1 w-24 rounded-full bg-sky-600" />

          <p className="mt-8 text-lg leading-8 text-slate-600">
            За роки роботи компанія АнКіР реалізувала сотні проєктів
            вентиляції, кондиціонування, рекуперації та алмазного
            буріння для приватних, комерційних і промислових об'єктів.
          </p>
        </div>

        <div className="mt-20 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {portfolio.map((project) => (
            <PortfolioCard
              key={project.slug}
              slug={project.slug}
              title={project.title}
              category={project.category}
              location={project.location}
              image={project.image}
              description={project.description}
            />
          ))}
        </div>
      </Container>
    </Section>
  );
}