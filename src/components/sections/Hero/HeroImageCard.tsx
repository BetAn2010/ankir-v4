import Image from "next/image";

export default function HeroImageCard() {
  return (
    <div className="relative">
      <div className="overflow-hidden rounded-[32px] border border-white/60 bg-white p-4 shadow-2xl backdrop-blur">
        <Image
          src="/images/hero/hero.webp"
          alt="Монтаж систем вентиляції"
          width={900}
          height={700}
          priority
          className="rounded-[24px] object-cover"
        />
      </div>

      <div className="absolute -bottom-8 -left-8 rounded-2xl bg-white p-6 shadow-xl">
        <div className="text-3xl font-black text-sky-600">
          700+
        </div>

        <div className="text-sm text-slate-600">
          успішних проєктів
        </div>
      </div>

      <div className="absolute -right-8 top-12 rounded-2xl bg-white p-6 shadow-xl">
        <div className="text-3xl font-black text-sky-600">
          15+
        </div>

        <div className="text-sm text-slate-600">
          років досвіду
        </div>
      </div>
    </div>
  );
}