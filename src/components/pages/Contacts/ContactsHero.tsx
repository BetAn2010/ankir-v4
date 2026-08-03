import Container from "@/components/layout/Container/Container";
import Section from "@/components/ui/Section/Section";
import Badge from "@/components/ui/Badge/Badge";

export default function ContactsHero() {
  return (
    <Section className="bg-slate-50">
      <Container>
        <div className="mx-auto max-w-4xl text-center">
          <Badge>Контакти</Badge>

          <h1 className="mt-6 text-5xl font-black text-slate-900 lg:text-6xl">
            Зв'яжіться з нами
          </h1>

          <p className="mt-8 text-xl leading-9 text-slate-600">
            Готові відповісти на ваші запитання, допомогти з вибором обладнання
            та підготувати індивідуальну комерційну пропозицію.
          </p>
        </div>
      </Container>
    </Section>
  );
}