import Container from "@/components/layout/Container/Container";
import Section from "@/components/ui/Section/Section";
import Badge from "@/components/ui/Badge/Badge";

import ContactForm from "@/components/forms/ContactForm";
import { company } from "@/data/company";

export default function Contacts() {
  return (
    <Section id="contacts">
      <Container>
        <div className="grid gap-16 lg:grid-cols-2">
          <div>
            <Badge>Контакти</Badge>

            <h2 className="mt-6 text-4xl font-black text-slate-900">
              Зв'яжіться з нами
            </h2>

            <p className="mt-6 text-lg leading-8 text-slate-600">
              Залиште заявку через форму або зв'яжіться з нами будь-яким
              зручним способом. Ми допоможемо підібрати оптимальне рішення
              для вашого будинку, квартири чи комерційного об'єкта.
            </p>

            <div className="mt-10 space-y-8">
              <div>
                <p className="text-sm font-semibold uppercase tracking-wide text-slate-500">
                  Телефон
                </p>

                <a
                  href={`tel:${company.phone}`}
                  className="mt-2 block text-xl font-semibold text-slate-900 transition hover:text-sky-600"
                >
                  {company.phoneDisplay}
                </a>
              </div>

              <div>
                <p className="text-sm font-semibold uppercase tracking-wide text-slate-500">
                  Email
                </p>

                <a
                  href={`mailto:${company.email}`}
                  className="mt-2 block text-xl font-semibold text-slate-900 transition hover:text-sky-600"
                >
                  {company.email}
                </a>
              </div>

              <div>
                <p className="text-sm font-semibold uppercase tracking-wide text-slate-500">
                  Адреса
                </p>

                <p className="mt-2 text-lg text-slate-700">
                  {company.address}
                </p>
              </div>

              <div>
                <p className="text-sm font-semibold uppercase tracking-wide text-slate-500">
                  Графік роботи
                </p>

                <p className="mt-2 text-lg text-slate-700">
                  {company.workingHours}
                </p>
              </div>

              <div className="flex flex-wrap gap-4 pt-4">
                <a
                  href={company.telegram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-xl bg-sky-500 px-5 py-3 font-semibold text-white transition hover:bg-sky-600"
                >
                  Telegram
                </a>

                <a
                  href={company.viber}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-xl bg-purple-600 px-5 py-3 font-semibold text-white transition hover:bg-purple-700"
                >
                  Viber
                </a>

                <a
                  href={company.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-xl bg-green-600 px-5 py-3 font-semibold text-white transition hover:bg-green-700"
                >
                  WhatsApp
                </a>
              </div>
            </div>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
            <h3 className="text-2xl font-bold text-slate-900">
              Замовити консультацію
            </h3>

            <p className="mt-3 text-slate-600">
              Заповніть форму, і наш спеціаліст зв'яжеться з вами найближчим
              часом.
            </p>

            <div className="mt-8">
              <ContactForm />
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}