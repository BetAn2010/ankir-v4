import Container from "@/components/layout/Container/Container";
import Section from "@/components/ui/Section/Section";

export default function AboutStory() {
  return (
    <Section>
      <Container>
        <div className="grid gap-16 lg:grid-cols-2 lg:items-center">
          <div>
            <h2 className="text-4xl font-black">
              Наша історія
            </h2>

            <p className="mt-6 leading-8 text-slate-600">
              Ми реалізуємо проєкти будь-якої складності для квартир,
              приватних будинків, офісів, ресторанів та промислових
              об'єктів.
            </p>

            <p className="mt-6 leading-8 text-slate-600">
              Використовуємо сучасне обладнання та працюємо відповідно до
              чинних будівельних норм України.
            </p>
          </div>

          <div className="aspect-[4/3] rounded-3xl bg-slate-200" />
        </div>
      </Container>
    </Section>
  );
}