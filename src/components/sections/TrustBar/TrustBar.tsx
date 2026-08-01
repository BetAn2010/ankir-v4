import Container from "@/components/layout/Container/Container";

import { trustItems } from "./trustItems";

export default function TrustBar() {
  return (
    <section className="border-y border-slate-200 bg-white">
      <Container>
        <div className="grid gap-8 py-10 md:grid-cols-2 xl:grid-cols-4">
          {trustItems.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="flex items-start gap-4"
              >
                <div className="rounded-xl bg-sky-100 p-3">
                  <Icon
                    className="text-sky-600"
                    size={28}
                  />
                </div>

                <div>
                  <h3 className="font-semibold text-slate-900">
                    {item.title}
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}