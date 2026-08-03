import Container from "@/components/layout/Container/Container";
import Section from "@/components/ui/Section/Section";

const values = [
  "Якість",
  "Надійність",
  "Професіоналізм",
  "Сучасні технології",
];

export default function AboutValues() {
  return (
    <Section>
      <Container>
        <h2 className="text-center text-4xl font-black">
          Наші цінності
        </h2>

        <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {values.map((value) => (
            <div
              key={value}
              className="rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-sm"
            >
              <h3 className="text-xl font-bold">{value}</h3>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}