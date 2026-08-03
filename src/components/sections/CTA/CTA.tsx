import Image from "next/image";

import Container from "@/components/layout/Container/Container";
import Button from "@/components/ui/Button/Button";

export default function CTA() {
  return (
    <section className="relative overflow-hidden py-24 lg:py-32">
      <Image
        src="/images/hero/hero.webp"
        alt="АнКіР"
        fill
        className="object-cover"
      />

      <div className="absolute inset-0 bg-slate-950/75" />

      <Container>
        <div className="relative z-10 mx-auto max-w-4xl text-center text-white">
          <span className="inline-flex rounded-full bg-sky-600 px-5 py-2 text-sm font-semibold">
            Безкоштовна консультація
          </span>

          <h2 className="mt-8 text-4xl font-black leading-tight lg:text-6xl">
            Готові розпочати свій проєкт?
          </h2>

          <p className="mx-auto mt-8 max-w-3xl text-lg leading-8 text-slate-200">
            Отримайте професійну консультацію, розрахунок вартості та
            індивідуальне рішення для вентиляції, кондиціонування,
            рекуперації або алмазного буріння.
          </p>

          <div className="mt-12 flex flex-wrap justify-center gap-5">
            <Button href="/contacts">
              Замовити консультацію
            </Button>

            <Button
              href="/portfolio"
              variant="secondary"
              className="border-white text-white hover:bg-white hover:text-slate-900"
            >
              Переглянути роботи
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}