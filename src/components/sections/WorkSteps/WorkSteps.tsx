import Container from "@/components/layout/Container/Container";
import Section from "@/components/ui/Section/Section";
import Badge from "@/components/ui/Badge/Badge";

import StepCard from "./StepCard";
import { workSteps } from "./workStepsData";

export default function WorkSteps() {
  return (
    <Section id="steps" className="bg-slate-50">
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <Badge>Як ми працюємо</Badge>

          <h2 className="mt-6 text-4xl font-black text-slate-900 lg:text-5xl">
            Від заявки до запуску системи
          </h2>

          <p className="mt-8 text-lg leading-8 text-slate-600">
            Усі роботи виконуються поетапно — від консультації та
            проєктування до монтажу, налаштування та гарантійного
            супроводу.
          </p>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-2 xl:grid-cols-4">
          {workSteps.map((step, index) => (
            <StepCard
              key={step.title}
              number={index + 1}
              icon={step.icon}
              title={step.title}
              description={step.description}
            />
          ))}
        </div>
      </Container>
    </Section>
  );
}