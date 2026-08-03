export interface Article {
  slug: string;
  title: string;
  description: string;
  content: string[];
  image: string;
  publishedAt: string;
  readingTime: number;
  category: string;
  author: string;
}