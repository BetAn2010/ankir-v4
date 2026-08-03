import Container from "@/components/layout/Container/Container";
import Section from "@/components/ui/Section/Section";

const steps = [
  "Консультація",
  "Виїзд на об'єкт",
  "Проєктування",
  "Монтаж",
  "Перевірка системи",
  "Передача об'єкта",
];

export default function WorkProcess() {
  return (
    <Section className="bg-slate-50">
      <Container>
        <h2 className="text-center text-4xl font-black">
          Як ми працюємо
        </h2>

        <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {steps.map((step, index) => (
            <div
              key={step}
              className="rounded-3xl bg-white p-8 shadow-sm"
            >
              <div className="text-5xl font-black text-sky-600">
                {index + 1}
              </div>

              <h3 className="mt-6 text-2xl font-bold">
                {step}
              </h3>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}