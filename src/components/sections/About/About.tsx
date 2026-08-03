import Image from "next/image";

import Container from "@/components/layout/Container/Container";
import Section from "@/components/ui/Section/Section";
import Badge from "@/components/ui/Badge/Badge";
import Button from "@/components/ui/Button/Button";

export default function About() {
  return (
    <Section
      id="about"
      className="bg-white py-24 lg:py-32"
    >
      <Container>
        <div className="grid items-center gap-20 lg:grid-cols-2">
          <div className="relative">
            <Image
              src="/images/portfolio/production.webp"
              alt="Компанія АнКіР"
              width={700}
              height={800}
              className="rounded-[32px] object-cover shadow-2xl"
            />

            <div className="absolute -bottom-8 -right-8 rounded-3xl bg-sky-600 p-8 text-white shadow-2xl">
              <div className="text-5xl font-black">15+</div>

              <div className="mt-2 text-sm uppercase tracking-wider">
                років досвіду
              </div>
            </div>
          </div>

          <div>
            <Badge>Про компанію</Badge>

            <h2 className="mt-6 text-4xl font-black leading-tight text-slate-900 lg:text-5xl">
              Професійні інженерні рішення для сучасних будівель
            </h2>

            <div className="mt-6 h-1 w-24 rounded-full bg-sky-600" />

            <p className="mt-8 text-lg leading-8 text-slate-600">
              Компанія <strong>АнКіР</strong> спеціалізується на
              проєктуванні, монтажі та сервісному обслуговуванні
              систем вентиляції, кондиціонування, рекуперації та
              алмазного буріння.
            </p>

            <p className="mt-6 leading-8 text-slate-600">
              Ми реалізуємо проєкти будь-якої складності для
              приватних будинків, квартир, офісів, ресторанів,
              медичних закладів, навчальних установ та промислових
              підприємств.
            </p>

            <div className="mt-10 grid gap-6 sm:grid-cols-2">
              <div className="rounded-2xl bg-slate-50 p-6">
                <div className="text-3xl font-black text-sky-600">
                  700+
                </div>

                <div className="mt-2 text-slate-600">
                  Реалізованих проєктів
                </div>
              </div>

              <div className="rounded-2xl bg-slate-50 p-6">
                <div className="text-3xl font-black text-sky-600">
                  500+
                </div>

                <div className="mt-2 text-slate-600">
                  Постійних клієнтів
                </div>
              </div>

              <div className="rounded-2xl bg-slate-50 p-6">
                <div className="text-3xl font-black text-sky-600">
                  100%
                </div>

                <div className="mt-2 text-slate-600">
                  Гарантія якості
                </div>
              </div>

              <div className="rounded-2xl bg-slate-50 p-6">
                <div className="text-3xl font-black text-sky-600">
                  24/7
                </div>

                <div className="mt-2 text-slate-600">
                  Сервісна підтримка
                </div>
              </div>
            </div>

            <div className="mt-12">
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