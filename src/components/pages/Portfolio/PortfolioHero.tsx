import Container from "@/components/layout/Container/Container";
import Section from "@/components/ui/Section/Section";
import Badge from "@/components/ui/Badge/Badge";

export default function PortfolioHero() {
  return (
    <Section className="bg-slate-50">
      <Container>
        <div className="mx-auto max-w-4xl text-center">
          <Badge>Портфоліо</Badge>

          <h1 className="mt-6 text-5xl font-black text-slate-900 lg:text-6xl">
            Реалізовані проєкти
          </h1>

          <p className="mt-8 text-xl leading-9 text-slate-600">
            Ми реалізували десятки проєктів вентиляції, кондиціонування,
            рекуперації та інженерних систем для житлових, комерційних й
            промислових об'єктів.
          </p>
        </div>
      </Container>
    </Section>
  );
}