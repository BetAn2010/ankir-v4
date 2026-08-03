import Container from "@/components/layout/Container/Container";
import Section from "@/components/ui/Section/Section";
import Badge from "@/components/ui/Badge/Badge";

import ServiceCard from "./ServiceCard";

import { services } from "@/data/services";

export default function Services() {
  return (
    <Section
      id="services"
      className="bg-slate-50 py-24 lg:py-32"
    >
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <Badge>Наші послуги</Badge>

          <h2 className="mt-6 text-4xl font-black text-slate-900 lg:text-5xl">
            Комплексні рішення для дому та бізнесу
          </h2>

          <div className="mx-auto mt-6 h-1 w-24 rounded-full bg-sky-600" />

          <p className="mt-8 text-lg leading-8 text-slate-600">
            Компанія <strong>АнКіР</strong> виконує повний цикл робіт —
            від консультації та проєктування до монтажу, алмазного
            буріння, сервісного обслуговування й технічної підтримки.
            Ми працюємо з приватними будинками, квартирами,
            офісами, ресторанами та промисловими об'єктами.
          </p>
        </div>

        <div className="mt-20 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {services.map((service) => (
            <ServiceCard
              key={service.slug}
              slug={service.slug}
              title={service.title}
              description={service.description}
              image={service.image}
              icon={service.icon}
            />
          ))}
        </div>
      </Container>
    </Section>
  );
}