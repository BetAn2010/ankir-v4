"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

import Container from "@/components/layout/Container/Container";
import Section from "@/components/ui/Section/Section";
import Badge from "@/components/ui/Badge/Badge";

import { faq } from "@/data/faq";

export default function FAQ() {
  const [opened, setOpened] = useState<number | null>(0);

  return (
    <Section id="faq">
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <Badge>FAQ</Badge>

          <h2 className="mt-6 text-4xl font-black text-slate-900 lg:text-5xl">
            Поширені запитання
          </h2>

          <p className="mt-8 text-lg leading-8 text-slate-600">
            Відповіді на найпоширеніші питання наших клієнтів.
          </p>
        </div>

        <div className="mx-auto mt-16 max-w-4xl space-y-4">
          {faq.map((item, index) => {
            const isOpen = opened === index;

            return (
              <div
                key={item.question}
                className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
              >
                <button
                  type="button"
                  onClick={() =>
                    setOpened(isOpen ? null : index)
                  }
                  className="flex w-full items-center justify-between p-6 text-left"
                  aria-expanded={isOpen}
                >
                  <span className="text-lg font-semibold text-slate-900">
                    {item.question}
                  </span>

                  <ChevronDown
                    size={22}
                    className={`transition duration-300 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                <div
                  className={`grid transition-all duration-300 ${
                    isOpen
                      ? "grid-rows-[1fr]"
                      : "grid-rows-[0fr]"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-6 pb-6 leading-8 text-slate-600">
                      {item.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}