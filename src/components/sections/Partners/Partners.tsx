import Image from "next/image";

import Container from "@/components/layout/Container/Container";
import Section from "@/components/ui/Section/Section";
import Badge from "@/components/ui/Badge/Badge";

import { partners } from "./partnersData";

export default function Partners() {
  return (
    <Section className="bg-white">
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <Badge>Наші партнери</Badge>

          <h2 className="mt-6 text-4xl font-black text-slate-900 lg:text-5xl">
            Працюємо з провідними світовими брендами
          </h2>

          <p className="mt-8 text-lg leading-8 text-slate-600">
            Використовуємо обладнання перевірених виробників, що
            забезпечує високу якість, надійність та довговічність
            систем вентиляції.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-2 gap-8 md:grid-cols-3 lg:grid-cols-6">
          {partners.map((partner) => (
            <div
              key={partner.name}
              className="flex h-28 items-center justify-center rounded-2xl border border-slate-200 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              <Image
                src={partner.logo}
                alt={partner.name}
                width={140}
                height={60}
                className="h-auto w-auto object-contain"
              />
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}