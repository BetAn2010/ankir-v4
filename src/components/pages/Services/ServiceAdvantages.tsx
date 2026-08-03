import Container from "@/components/layout/Container/Container";
import Section from "@/components/ui/Section/Section";
import { CheckCircle2 } from "lucide-react";

const advantages = [
  "Сучасне енергоефективне обладнання",
  "Індивідуальне проєктування",
  "Монтаж відповідно до ДБН",
  "Гарантія на роботи та обладнання",
  "Сервісне обслуговування",
  "Досвід реалізації об'єктів будь-якої складності",
];

export default function ServiceAdvantages() {
  return (
    <Section className="bg-slate-50">
      <Container>
        <div className="mx-auto max-w-4xl">
          <h2 className="text-4xl font-black text-slate-900 text-center">
            Чому обирають нас
          </h2>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {advantages.map((item) => (
              <div
                key={item}
                className="flex items-start gap-4 rounded-2xl bg-white p-6 shadow-sm"
              >
                <CheckCircle2
                  className="mt-1 text-sky-600"
                  size={24}
                />

                <p className="text-lg text-slate-700">
                  {item}
                </p>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}