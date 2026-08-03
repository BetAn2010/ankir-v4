import Image from "next/image";

import Container from "@/components/layout/Container/Container";
import Badge from "@/components/ui/Badge/Badge";
import Button from "@/components/ui/Button/Button";

import HeroStats from "./HeroStats";

import { hero } from "@/data/hero";

export default function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden">
      {/* Фонове фото */}
      <Image
        src="/images/hero/hero.webp"
        alt="Професійні системи вентиляції АнКіР"
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />

      {/* Затемнення */}
      <div className="absolute inset-0 bg-gradient-to-r from-slate-950/80 via-slate-900/55 to-slate-900/20" />

      {/* Контент */}
      <div className="relative z-10 flex min-h-screen items-center">
        <Container>
          <div className="max-w-3xl pt-36 pb-24">

            <Badge className="bg-sky-600/90 text-white backdrop-blur">
              {hero.badge}
            </Badge>

            <h1 className="mt-8 text-5xl font-black leading-tight text-white md:text-6xl xl:text-7xl">
              {hero.title}
            </h1>

            <p className="mt-8 max-w-2xl text-xl leading-9 text-slate-200">
              {hero.description}
            </p>

            <div className="mt-10 flex flex-wrap gap-6 text-base font-medium text-white">
              <div className="flex items-center gap-2">
                <span className="text-sky-400">✓</span>
                Проєктування
              </div>

              <div className="flex items-center gap-2">
                <span className="text-sky-400">✓</span>
                Монтаж
              </div>

              <div className="flex items-center gap-2">
                <span className="text-sky-400">✓</span>
                Сервісне обслуговування
              </div>
            </div>

            <div className="mt-12 flex flex-wrap gap-5">
              <Button href={hero.primaryButton.href}>
                {hero.primaryButton.title}
              </Button>

              <Button
                href={hero.secondaryButton.href}
                variant="secondary"
                className="border-white bg-white/10 text-white backdrop-blur-md hover:bg-white hover:text-slate-900"
              >
                {hero.secondaryButton.title}
              </Button>
            </div>

            <HeroStats />

          </div>
        </Container>
      </div>
    </section>
  );
}