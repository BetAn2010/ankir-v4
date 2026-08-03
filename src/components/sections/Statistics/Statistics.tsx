import Container from "@/components/layout/Container/Container";
import Section from "@/components/ui/Section/Section";
import Badge from "@/components/ui/Badge/Badge";

import StatisticCard from "./StatisticCard";
import { statistics } from "./statisticsData";

export default function Statistics() {
  return (
    <Section>
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <Badge>Компанія у цифрах</Badge>

          <h2 className="mt-6 text-4xl font-black text-slate-900 lg:text-5xl">
            Нам довіряють
          </h2>

          <p className="mt-8 text-lg leading-8 text-slate-600">
            За роки роботи ми реалізували сотні проєктів різної складності —
            від квартир до великих комерційних об'єктів.
          </p>
        </div>

        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {statistics.map((item) => (
            <StatisticCard
              key={item.title}
              {...item}
            />
          ))}
        </div>
      </Container>
    </Section>
  );
}