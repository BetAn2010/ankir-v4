import Container from "@/components/layout/Container/Container";
import Section from "@/components/ui/Section/Section";
import Badge from "@/components/ui/Badge/Badge";

import AdvantageCard from "./AdvantageCard";

import { advantages } from "./advantagesData";

export default function Advantages() {
  return (
    <Section
      className="bg-slate-100 py-24 lg:py-32"
    >
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <Badge>Чому обирають нас</Badge>

          <h2 className="mt-6 text-4xl font-black text-slate-900 lg:text-5xl">
            Наші переваги
          </h2>

          <div className="mx-auto mt-6 h-1 w-24 rounded-full bg-sky-600" />

          <p className="mt-8 text-lg leading-8 text-slate-600">
            Ми пропонуємо комплексний підхід — від першої консультації до
            завершення монтажу та подальшого сервісного обслуговування.
          </p>
        </div>

        <div className="mt-20 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {advantages.map((item) => (
            <AdvantageCard
              key={item.title}
              icon={item.icon}
              title={item.title}
              description={item.description}
            />
          ))}
        </div>
      </Container>
    </Section>
  );
}