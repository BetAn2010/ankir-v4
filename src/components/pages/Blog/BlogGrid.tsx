import Container from "@/components/layout/Container/Container";
import Section from "@/components/ui/Section/Section";

import { articles } from "@/data/articles";

import BlogCard from "./BlogCard";

export default function BlogGrid() {
  return (
    <Section>
      <Container>
        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {articles.map((article) => (
            <BlogCard
              key={article.slug}
              article={article}
            />
          ))}
        </div>
      </Container>
    </Section>
  );
}