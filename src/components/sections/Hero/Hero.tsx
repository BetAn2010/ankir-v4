import Container from "@/components/layout/Container/Container";
import Badge from "@/components/ui/Badge/Badge";
import Button from "@/components/ui/Button/Button";
import Section from "@/components/ui/Section/Section";

export default function Hero() {
  return (
    <Section
      className="relative overflow-hidden bg-[url('/images/hero/hero.webp')] bg-cover bg-center py-0"
    >
      {/* Затемнення */}
      <div className="absolute inset-0 bg-slate-950/65" />

      <Container className="relative z-10 flex min-h-[85vh] items-center">
        <div className="max-w-3xl">

          <Badge>
            Професійні системи вентиляції
          </Badge>

          <h1 className="mt-8 text-5xl font-black leading-tight text-white lg:text-7xl">
            Проєктування, монтаж та сервіс вентиляції
          </h1>

          <p className="mt-8 max-w-2xl text-xl leading-9 text-slate-200">
            Проєктуємо сучасні системи вентиляції,
            рекуперації та кондиціонування для квартир,
            приватних будинків, офісів, ресторанів
            і промислових об'єктів.
          </p>

          <div className="mt-10 flex flex-wrap gap-5">
            <Button href="#contacts">
              Отримати консультацію
            </Button>

            <Button
              href="#portfolio"
              variant="secondary"
              className="border-white text-white hover:bg-white hover:text-slate-900"
            >
              Наші роботи
            </Button>
          </div>

        </div>
      </Container>
    </Section>
  );
}