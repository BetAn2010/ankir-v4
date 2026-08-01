import Image from "next/image";

import Container from "@/components/layout/Container/Container";
import Section from "@/components/ui/Section/Section";
import Button from "@/components/ui/Button/Button";
import Badge from "@/components/ui/Badge/Badge";

export default function About() {
  return (
    <Section id="about" className="bg-slate-50">
      <Container>
        <div className="grid items-center gap-16 lg:grid-cols-2">
          {/* Фото */}
          <div className="relative overflow-hidden rounded-3xl shadow-xl">
            <Image
              src="/images/hero/hero.webp"
              alt="Про компанію АнКіР"
              width={900}
              height={700}
              className="h-full w-full object-cover"
            />
          </div>

          {/* Текст */}
          <div>
            <Badge>Про компанію</Badge>

            <h2 className="mt-6 text-4xl font-black leading-tight text-slate-900 lg:text-5xl">
              Більше 10 років створюємо сучасні системи вентиляції
            </h2>

            <p className="mt-8 text-lg leading-8 text-slate-600">
              Компанія «АнКіР» спеціалізується на проєктуванні,
              монтажі, сервісному обслуговуванні вентиляції,
              кондиціонування та систем рекуперації повітря.
            </p>

            <p className="mt-6 text-lg leading-8 text-slate-600">
              Ми працюємо як із приватними замовниками, так і з
              комерційними та промисловими об'єктами, забезпечуючи
              високу якість виконання робіт та використання сучасного
              обладнання.
            </p>

            <div className="mt-10">
              <Button href="/about">
                Детальніше про компанію
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}