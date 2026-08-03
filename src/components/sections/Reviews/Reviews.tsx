import Container from "@/components/layout/Container/Container";
import Section from "@/components/ui/Section/Section";
import Badge from "@/components/ui/Badge/Badge";

import ReviewCard from "./ReviewCard";
import { reviews } from "./reviewsData";

export default function Reviews() {
  return (
    <Section id="reviews">
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <Badge>Відгуки</Badge>

          <h2 className="mt-6 text-4xl font-black text-slate-900 lg:text-5xl">
            Що говорять наші клієнти
          </h2>

          <p className="mt-8 text-lg leading-8 text-slate-600">
            Ми цінуємо довіру кожного клієнта та прагнемо до високої якості виконання робіт.
          </p>
        </div>

        <div className="mt-16 flex gap-6 overflow-x-auto pb-4 snap-x snap-mandatory">
          {reviews.map((review) => (
            <div key={review.name} className="snap-start">
              <ReviewCard {...review} />
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}