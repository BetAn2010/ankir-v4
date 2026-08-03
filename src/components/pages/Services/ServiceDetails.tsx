import Container from "@/components/layout/Container/Container";
import Section from "@/components/ui/Section/Section";

import type { Service } from "@/types/service";

import ServiceAdvantages from "./ServiceAdvantages";

type Props = {
  service: Service;
};

export default function ServiceDetails({ service }: Props) {
  return (
    <>
      <Section>
        <Container>
          <div className="mx-auto max-w-4xl">
            <h1 className="text-5xl font-black text-slate-900">
              {service.title}
            </h1>

            <p className="mt-8 text-lg leading-8 text-slate-600">
              {service.description}
            </p>

            <div className="mt-12 rounded-3xl bg-slate-50 p-8">
              <h2 className="text-2xl font-bold text-slate-900">
                Що входить у послугу
              </h2>

              <ul className="mt-6 list-disc space-y-3 pl-6 text-slate-600">
                <li>Консультація спеціаліста</li>
                <li>Огляд об'єкта</li>
                <li>Підбір обладнання</li>
                <li>Проєктування</li>
                <li>Монтаж</li>
                <li>Пусконалагодження</li>
                <li>Гарантійне обслуговування</li>
              </ul>
            </div>
          </div>
        </Container>
      </Section>

      <ServiceAdvantages />
    </>
  );
}