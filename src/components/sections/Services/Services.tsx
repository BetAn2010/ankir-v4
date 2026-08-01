import Container from "@/components/layout/Container/Container";
import Section from "@/components/ui/Section/Section";
import Badge from "@/components/ui/Badge/Badge";

import ServiceCard from "./ServiceCard";
import { services } from "./servicesData";

export default function Services() {
  return (
    <Section id="services">
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <Badge>Наші послуги</Badge>

          <h2 className="mt-6 text-4xl font-black text-slate-900 lg:text-5xl">
            Комплексні рішення для вентиляції та кондиціонування
          </h2>

          <p className="mt-8 text-lg leading-8 text-slate-600">
            Ми виконуємо повний цикл робіт — від консультації та
            проєктування до монтажу, сервісу й гарантійного
            обслуговування.
          </p>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {services.map((service) => (
            <ServiceCard
              key={service.title}
              icon={service.icon}
              title={service.title}
              description={service.description}
            />
          ))}
        </div>
      </Container>
    </Section>
  );
}