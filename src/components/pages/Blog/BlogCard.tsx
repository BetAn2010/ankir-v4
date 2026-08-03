import Image from "next/image";
import Link from "next/link";

import type { Article } from "@/types/article";

type Props = {
  article: Article;
};

export default function BlogCard({ article }: Props) {
  return (
    <Link
      href={`/blog/${article.slug}`}
      className="group overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-2 hover:shadow-xl"
    >
      <Image
        src={article.image}
        alt={article.title}
        width={700}
        height={420}
        className="aspect-video w-full object-cover transition duration-500 group-hover:scale-105"
      />

      <div className="p-6">
        <span className="rounded-full bg-sky-100 px-3 py-1 text-sm font-semibold text-sky-700">
          {article.category}
        </span>

        <h2 className="mt-4 text-2xl font-bold text-slate-900">
          {article.title}
        </h2>

        <p className="mt-4 text-slate-600">
          {article.description}
        </p>

        <div className="mt-6 flex items-center justify-between text-sm text-slate-500">
          <span>{article.publishedAt}</span>
          <span>{article.readingTime} хв</span>
        </div>
      </div>
    </Link>
  );
}