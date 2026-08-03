import Image from "next/image";
import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import { ArrowRight } from "lucide-react";

type Props = {
  slug: string;
  title: string;
  description: string;
  image: string;
  icon: LucideIcon;
};

export default function ServiceCard({
  slug,
  title,
  description,
  image,
  icon: Icon,
}: Props) {
  return (
    <article
      className="
        group
        overflow-hidden
        rounded-[28px]
        bg-white
        shadow-lg
        transition-all
        duration-500
        hover:-translate-y-2
        hover:shadow-2xl
      "
    >
      <Link href={`/services/${slug}`}>
        {/* Фото */}
        <div className="relative h-72 overflow-hidden">
          <Image
            src={image}
            alt={title}
            fill
            sizes="(max-width:768px)100vw,(max-width:1280px)50vw,33vw"
            className="object-cover transition-transform duration-700 group-hover:scale-110"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-900/20 to-transparent transition-all duration-500 group-hover:from-slate-950/90" />

          {/* Іконка */}
          <div className="absolute left-6 top-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/95 shadow-xl backdrop-blur">
            <Icon className="h-7 w-7 text-sky-600" />
          </div>

          {/* Назва поверх фото */}
          <div className="absolute bottom-6 left-6 right-6">
            <h3 className="text-2xl font-bold text-white drop-shadow-lg">
              {title}
            </h3>
          </div>
        </div>

        {/* Контент */}
        <div className="flex min-h-[230px] flex-col p-8">
          <p className="leading-8 text-slate-600">
            {description}
          </p>

          <div className="mt-auto pt-8">
            <span className="inline-flex items-center gap-3 font-semibold text-sky-600">
              Детальніше

              <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-2" />
            </span>
          </div>
        </div>
      </Link>
    </article>
  );
}