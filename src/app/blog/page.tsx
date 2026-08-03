import type { Metadata } from "next";

import BlogHero from "@/components/pages/Blog/BlogHero";
import BlogGrid from "@/components/pages/Blog/BlogGrid";

export const metadata: Metadata = {
  title: "Блог | АнКіР",
  description:
    "Корисні статті про вентиляцію, кондиціонування, рекуперацію та сучасні інженерні рішення.",
};

export default function BlogPage() {
  return (
    <>
      <BlogHero />
      <BlogGrid />
    </>
  );
}