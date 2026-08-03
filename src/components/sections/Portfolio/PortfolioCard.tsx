import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";

type Props = {
  slug: string;
  title: string;
  category: string;
  location: string;
  image: string;
  description: string;
};

export default function PortfolioCard({
  slug,
  title,
  category,
  location,
  image,
  description,
}: Props) {
  return (
    <article className="group overflow-hidden rounded-[28px] bg-white shadow-lg transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl">
      <Link href={`/portfolio/${slug}`}>
        <div className="relative h-72 overflow-hidden">
          <Image
            src={image}
            alt={title}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-110"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

          <span className="absolute left-6 top-6 rounded-full bg-sky-600 px-4 py-2 text-sm font-semibold text-white">
            {category}
          </span>

          <h3 className="absolute bottom-6 left-6 right-6 text-2xl font-bold text-white">
            {title}
          </h3>
        </div>

        <div className="flex min-h-[220px] flex-col p-8">
          <div className="flex items-center gap-2 text-sm text-slate-500">
            <MapPin className="h-4 w-4" />
            {location}
          </div>

          <p className="mt-5 leading-8 text-slate-600">
            {description}
          </p>

          <span className="mt-auto flex items-center gap-2 pt-8 font-semibold text-sky-600">
            Переглянути проєкт
            <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-2" />
          </span>
        </div>
      </Link>
    </article>
  );
}