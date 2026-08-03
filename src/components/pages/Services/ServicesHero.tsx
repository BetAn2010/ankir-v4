import Container from "@/components/layout/Container/Container";
import Section from "@/components/ui/Section/Section";
import Badge from "@/components/ui/Badge/Badge";

export default function ServicesHero() {
  return (
    <Section>
      <Container>
        <div className="mx-auto max-w-4xl text-center">
          <Badge>Послуги</Badge>

          <h1 className="mt-6 text-5xl font-black text-slate-900 lg:text-6xl">
            Комплексні рішення для вентиляції та кондиціонування
          </h1>

          <p className="mt-8 text-xl leading-9 text-slate-600">
            Виконуємо проєктування, монтаж і сервісне обслуговування
            інженерних систем для житлових та комерційних об'єктів.
          </p>
        </div>
      </Container>
    </Section>
  );
}