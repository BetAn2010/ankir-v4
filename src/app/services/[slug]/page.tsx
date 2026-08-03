import type { Metadata } from "next";
import { notFound } from "next/navigation";

import ServiceDetails from "@/components/pages/Services/ServiceDetails";
import { services } from "@/data/services";

type Props = {
  params: Promise<{
    slug: string;
  }>;
};

export async function generateMetadata({
  params,
}: Props): Promise<Metadata> {
  const { slug } = await params;

  const service = services.find(
    (item) => item.slug === slug
  );

  if (!service) {
    return {
      title: "Послугу не знайдено | АнКіР",
    };
  }

  return {
    title: `${service.title} | АнКіР`,
    description: service.description,
    keywords: [
      service.title,
      "вентиляція",
      "кондиціонування",
      "рекуперація",
      "проєктування",
    ],
  };
}

export default async function ServicePage({
  params,
}: Props) {
  const { slug } = await params;

  const service = services.find(
    (item) => item.slug === slug
  );

  if (!service) {
    notFound();
  }

  return <ServiceDetails service={service} />;
}