import Container from "@/components/layout/Container/Container";
import Section from "@/components/ui/Section/Section";
import Badge from "@/components/ui/Badge/Badge";

import AdvantageCard from "./AdvantageCard";
import { advantages } from "./advantagesData";

export default function Advantages() {
  return (
    <Section
      id="advantages"
      className="bg-slate-50"
    >
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <Badge>
            Наші переваги
          </Badge>

          <h2 className="mt-6 text-4xl font-black text-slate-900 lg:text-5xl">
            Чому клієнти обирають АнКіР
          </h2>

          <p className="mt-8 text-lg leading-8 text-slate-600">
            Ми пропонуємо комплексні рішення у сфері вентиляції,
            кондиціонування та рекуперації повітря, забезпечуючи
            професійний підхід на кожному етапі роботи.
          </p>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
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