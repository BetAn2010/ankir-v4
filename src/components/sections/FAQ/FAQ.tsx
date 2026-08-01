import Container from "@/components/layout/Container/Container";
import Section from "@/components/ui/Section/Section";
import Badge from "@/components/ui/Badge/Badge";

import FAQItem from "./FAQItem";
import { faqData } from "./faqData";

export default function FAQ() {
  return (
    <Section id="faq" className="bg-slate-50">
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <Badge>FAQ</Badge>

          <h2 className="mt-6 text-4xl font-black text-slate-900 lg:text-5xl">
            Часті запитання
          </h2>

          <p className="mt-8 text-lg leading-8 text-slate-600">
            Відповіді на найпоширеніші питання наших клієнтів.
          </p>
        </div>

        <div className="mx-auto mt-16 max-w-4xl space-y-4">
          {faqData.map((item) => (
            <FAQItem
              key={item.question}
              question={item.question}
              answer={item.answer}
            />
          ))}
        </div>
      </Container>
    </Section>
  );
}