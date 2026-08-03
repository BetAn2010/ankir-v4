import Container from "@/components/layout/Container/Container";
import Section from "@/components/ui/Section/Section";
import Badge from "@/components/ui/Badge/Badge";

export default function AboutHero() {
  return (
    <Section className="bg-slate-50">
      <Container>
        <div className="mx-auto max-w-4xl text-center">
          <Badge>Про компанію</Badge>

          <h1 className="mt-6 text-5xl font-black text-slate-900 lg:text-6xl">
            Професійні системи вентиляції та кондиціонування
          </h1>

          <p className="mt-8 text-xl leading-9 text-slate-600">
            Компанія «АнКіР» виконує проєктування, монтаж і сервісне
            обслуговування систем вентиляції, кондиціонування та
            рекуперації для житлових, комерційних і промислових об'єктів.
          </p>
        </div>
      </Container>
    </Section>
  );
}