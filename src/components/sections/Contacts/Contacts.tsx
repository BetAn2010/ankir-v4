import {
  Phone,
  Mail,
  MapPin,
  Clock,
} from "lucide-react";

import Container from "@/components/layout/Container/Container";
import Section from "@/components/ui/Section/Section";
import Badge from "@/components/ui/Badge/Badge";

import ContactCard from "./ContactCard";
import ContactForm from "@/components/forms/ContactForm";
import GoogleMap from "@/components/common/GoogleMap/GoogleMap";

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
            Заповніть форму або зв'яжіться з нами будь-яким зручним способом.
            Ми відповімо найближчим часом.
          </p>
        </div>

        <div className="mt-16 grid gap-10 lg:grid-cols-2">
          {/* Контактна інформація */}
          <div className="space-y-6">
            <ContactCard
              icon={<Phone size={28} />}
              title="Телефон"
            >
              <a
                href="tel:+380670000000"
                className="transition hover:text-sky-600"
              >
                +38 (067) 000-00-00
              </a>
            </ContactCard>

            <ContactCard
              icon={<Mail size={28} />}
              title="E-mail"
            >
              <a
                href="mailto:info@ankir.ua"
                className="transition hover:text-sky-600"
              >
                info@ankir.ua
              </a>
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
              Понеділок – П'ятниця
              <br />
              09:00 – 18:00
            </ContactCard>
          </div>

          {/* Форма */}
          <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
            <h3 className="text-2xl font-bold text-slate-900">
              Залишити заявку
            </h3>

            <p className="mt-3 text-slate-600">
              Заповніть форму, і наш спеціаліст зв'яжеться з вами для
              консультації та підбору оптимального рішення.
            </p>

            <div className="mt-8">
              <ContactForm />
            </div>
          </div>
        </div>

        {/* Google Maps */}
        <GoogleMap />
      </Container>
    </Section>
  );
}