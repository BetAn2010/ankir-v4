export interface PortfolioImage {
  src: string;
  alt: string;
}

export interface PortfolioResult {
  title: string;
  value: string;
}

export interface Portfolio {
  slug: string;

  title: string;

  shortDescription: string;

  description: string;

  category:
    | "Вентиляція"
    | "Кондиціонування"
    | "Рекуперація"
    | "Проєктування";

  coverImage: string;

  gallery: PortfolioImage[];

  technologies: string[];

  results: PortfolioResult[];

  completedAt: string;

  client?: string;

  location?: string;

  featured: boolean;
}