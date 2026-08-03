import Container from "@/components/layout/Container/Container";
import Section from "@/components/ui/Section/Section";

export default function AboutMission() {
  return (
    <Section className="bg-slate-50">
      <Container>
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="text-4xl font-black">
            Наша місія
          </h2>

          <p className="mt-8 text-xl leading-9 text-slate-600">
            Створювати комфортний та безпечний мікроклімат для життя і
            роботи, використовуючи сучасні технології вентиляції та
            кондиціонування.
          </p>
        </div>
      </Container>
    </Section>
  );
}