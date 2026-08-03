import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";

import Container from "@/components/layout/Container/Container";
import Section from "@/components/ui/Section/Section";
import LightboxGallery from "@/components/common/LightboxGallery/LightboxGallery";

import { portfolio } from "@/components/sections/Portfolio/portfolioData";

type Props = {
  params: Promise<{
    slug: string;
  }>;
};

export async function generateMetadata({
  params,
}: Props): Promise<Metadata> {
  const { slug } = await params;

  const project = portfolio.find((item) => item.slug === slug);

  if (!project) {
    return {
      title: "Проєкт не знайдено | АнКіР",
    };
  }

  return {
    title: `${project.title} | АнКіР`,
    description: project.description,
  };
}

export default async function PortfolioProjectPage({
  params,
}: Props) {
  const { slug } = await params;

  const project = portfolio.find((item) => item.slug === slug);

  if (!project) {
    notFound();
  }

  return (
    <>
      <Section>
        <Container>
          <div className="mx-auto max-w-5xl">

            <span className="rounded-full bg-sky-100 px-4 py-2 text-sm font-semibold text-sky-700">
              {project.category}
            </span>

            <h1 className="mt-6 text-5xl font-black text-slate-900">
              {project.title}
            </h1>

            <p className="mt-8 text-lg leading-8 text-slate-600">
              {project.description}
            </p>

            <div className="mt-12 overflow-hidden rounded-3xl">
              <Image
                src={project.coverImage}
                alt={project.title}
                width={1600}
                height={900}
                className="w-full object-cover"
                priority
              />
            </div>
          </div>
        </Container>
      </Section>

      <Section className="bg-slate-50">
        <Container>
          <div className="grid gap-8 md:grid-cols-3">
            {project.results.map((result) => (
              <div
                key={result.title}
                className="rounded-3xl bg-white p-8 text-center shadow-sm"
              >
                <p className="text-4xl font-black text-sky-600">
                  {result.value}
                </p>

                <p className="mt-3 text-slate-600">
                  {result.title}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <div className="mx-auto max-w-5xl">
            <h2 className="text-4xl font-black text-slate-900">
              Галерея
            </h2>

            <div className="mt-12">
              <LightboxGallery images={project.gallery} />
            </div>
          </div>
        </Container>
      </Section>

      <Section className="bg-slate-50">
        <Container>
          <div className="mx-auto max-w-5xl">
            <h2 className="text-4xl font-black text-slate-900">
              Використані технології
            </h2>

            <div className="mt-10 flex flex-wrap gap-4">
              {project.technologies.map((technology) => (
                <span
                  key={technology}
                  className="rounded-full border border-sky-200 bg-white px-5 py-3 font-medium text-sky-700"
                >
                  {technology}
                </span>
              ))}
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}