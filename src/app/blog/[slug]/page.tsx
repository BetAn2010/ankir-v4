import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";

import Container from "@/components/layout/Container/Container";
import Section from "@/components/ui/Section/Section";

import { articles } from "@/data/articles";

type Props = {
  params: Promise<{
    slug: string;
  }>;
};

export async function generateMetadata({
  params,
}: Props): Promise<Metadata> {
  const { slug } = await params;

  const article = articles.find((item) => item.slug === slug);

  if (!article) {
    return {
      title: "Статтю не знайдено | АнКіР",
    };
  }

  return {
    title: `${article.title} | АнКіР`,
    description: article.description,
  };
}

export default async function BlogArticlePage({
  params,
}: Props) {
  const { slug } = await params;

  const article = articles.find((item) => item.slug === slug);

  if (!article) {
    notFound();
  }

  return (
    <Section>
      <Container>
        <article className="mx-auto max-w-4xl">
          <span className="rounded-full bg-sky-100 px-4 py-2 text-sm font-semibold text-sky-700">
            {article.category}
          </span>

          <h1 className="mt-6 text-5xl font-black text-slate-900">
            {article.title}
          </h1>

          <div className="mt-6 flex flex-wrap gap-4 text-sm text-slate-500">
            <span>{article.publishedAt}</span>
            <span>•</span>
            <span>{article.readingTime} хв читання</span>
            <span>•</span>
            <span>{article.author}</span>
          </div>

          <div className="mt-10 overflow-hidden rounded-3xl">
            <Image
              src={article.image}
              alt={article.title}
              width={1600}
              height={900}
              priority
              className="w-full object-cover"
            />
          </div>

          <div className="prose prose-lg mt-12 max-w-none prose-slate">
            {article.content.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
        </article>
      </Container>
    </Section>
  );
}