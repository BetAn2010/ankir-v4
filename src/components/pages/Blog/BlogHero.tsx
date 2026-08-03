import Container from "@/components/layout/Container/Container";
import Section from "@/components/ui/Section/Section";
import Badge from "@/components/ui/Badge/Badge";

export default function BlogHero() {
  return (
    <Section className="bg-slate-50">
      <Container>
        <div className="mx-auto max-w-4xl text-center">
          <Badge>Блог</Badge>

          <h1 className="mt-6 text-5xl font-black text-slate-900 lg:text-6xl">
            Корисні статті та поради
          </h1>

          <p className="mt-8 text-xl leading-9 text-slate-600">
            Публікуємо матеріали про вентиляцію, кондиціонування,
            рекуперацію та сучасні інженерні рішення.
          </p>
        </div>
      </Container>
    </Section>
  );
}