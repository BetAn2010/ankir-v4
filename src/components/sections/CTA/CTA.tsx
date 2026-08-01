import Container from "@/components/layout/Container/Container";
import Section from "@/components/ui/Section/Section";
import Button from "@/components/ui/Button/Button";

export default function CTA() {
  return (
    <Section className="bg-sky-600">
      <Container>
        <div className="mx-auto max-w-4xl text-center text-white">
          <h2 className="text-4xl font-black lg:text-5xl">
            Потрібна професійна система вентиляції?
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-sky-100">
            Залиште заявку, і ми безкоштовно проконсультуємо,
            допоможемо підібрати обладнання та підготуємо
            індивідуальну пропозицію.
          </p>

          <div className="mt-10 flex justify-center">
            <Button href="#contacts">
              Отримати консультацію
            </Button>
          </div>
        </div>
      </Container>
    </Section>
  );
}