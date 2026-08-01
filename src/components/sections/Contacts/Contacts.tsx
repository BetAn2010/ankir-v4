import {
  Phone,
  Mail,
  MapPin,
  Clock,
} from "lucide-react";

import Container from "@/components/layout/Container/Container";
import Section from "@/components/ui/Section/Section";
import Badge from "@/components/ui/Badge/Badge";
import Button from "@/components/ui/Button/Button";

import ContactCard from "./ContactCard";

export default function Contacts() {
  return (
    <Section id="contacts">
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <Badge>Контакти</Badge>

          <h2 className="mt-6 text-4xl font-black text-slate-900 lg:text-5xl">
            Зв'яжіться з нами
          </h2>

          <p className="mt-8 text-lg leading-8 text-slate-600">
            Залиште заявку або зв'яжіться з нами будь-яким
            зручним способом.
          </p>
        </div>

        <div className="mt-16 grid gap-8 lg:grid-cols-2">
          <div className="space-y-6">

            <ContactCard
              icon={<Phone size={28} />}
              title="Телефон"
            >
              +38 (067) 000-00-00
            </ContactCard>

            <ContactCard
              icon={<Mail size={28} />}
              title="E-mail"
            >
              info@ankir.ua
            </ContactCard>

            <ContactCard
              icon={<MapPin size={28} />}
              title="Адреса"
            >
              м. Київ
            </ContactCard>

            <ContactCard
              icon={<Clock size={28} />}
              title="Графік роботи"
            >
              Пн–Пт: 09:00–18:00
            </ContactCard>

          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
            <h3 className="text-2xl font-bold text-slate-900">
              Залишити заявку
            </h3>

            <form className="mt-8 space-y-5">

              <input
                type="text"
                placeholder="Ваше ім'я"
                className="w-full rounded-xl border border-slate-300 px-5 py-4 outline-none focus:border-sky-500"
              />

              <input
                type="tel"
                placeholder="Телефон"
                className="w-full rounded-xl border border-slate-300 px-5 py-4 outline-none focus:border-sky-500"
              />

              <textarea
                rows={5}
                placeholder="Ваше повідомлення"
                className="w-full rounded-xl border border-slate-300 px-5 py-4 outline-none focus:border-sky-500"
              />

              <Button type="submit">
                Надіслати заявку
              </Button>

            </form>
          </div>
        </div>
      </Container>
    </Section>
  );
}