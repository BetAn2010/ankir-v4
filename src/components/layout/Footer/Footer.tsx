import Link from "next/link";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Globe,
  Send,
  ChevronRight,
} from "lucide-react";

import Container from "../Container/Container";
import Logo from "../Logo/Logo";

const services = [
  "Вентиляція",
  "Кондиціонування",
  "Рекуперація",
  "Алмазне буріння",
];

const navigation = [
  {
    title: "Про компанію",
    href: "/about",
  },
  {
    title: "Послуги",
    href: "/services",
  },
  {
    title: "Портфоліо",
    href: "/portfolio",
  },
  {
    title: "Блог",
    href: "/blog",
  },
  {
    title: "Контакти",
    href: "/contacts",
  },
];

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-300">
      <Container>
        <div className="grid gap-14 py-20 md:grid-cols-2 xl:grid-cols-4">
          <div>
            <Logo />

            <p className="mt-6 leading-8 text-slate-400">
              АнКіР — професійне проєктування, монтаж та сервісне
              обслуговування систем вентиляції, кондиціонування,
              рекуперації та алмазного буріння.
            </p>

            <div className="mt-8 flex gap-4">
              <a
                href="#"
                className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-800 transition-all duration-300 hover:-translate-y-1 hover:bg-sky-600"
              >
                <Globe size={18} />
              </a>

              <a
                href="#"
                className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-800 transition-all duration-300 hover:-translate-y-1 hover:bg-sky-600"
              >
                <Send size={18} />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-bold text-white">
              Навігація
            </h3>

            <ul className="mt-6 space-y-4">
              {navigation.map((item) => (
                <li key={item.title}>
                  <Link
                    href={item.href}
                    className="flex items-center gap-2 transition hover:text-sky-400"
                  >
                    <ChevronRight size={16} />
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-bold text-white">
              Наші послуги
            </h3>

            <ul className="mt-6 space-y-4">
              {services.map((service) => (
                <li
                  key={service}
                  className="flex items-center gap-2"
                >
                  <ChevronRight
                    size={16}
                    className="text-sky-500"
                  />

                  {service}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-bold text-white">
              Контакти
            </h3>

            <div className="mt-6 space-y-6">
              <div className="flex gap-3">
                <Phone
                  size={18}
                  className="mt-1 text-sky-500"
                />

                <span>+38 (0XX) XXX-XX-XX</span>
              </div>

              <div className="flex gap-3">
                <Mail
                  size={18}
                  className="mt-1 text-sky-500"
                />

                <span>info@ankir.ua</span>
              </div>

              <div className="flex gap-3">
                <MapPin
                  size={18}
                  className="mt-1 text-sky-500"
                />

                <span>м. Київ, Україна</span>
              </div>

              <div className="flex gap-3">
                <Clock
                  size={18}
                  className="mt-1 text-sky-500"
                />

                <span>Пн–Пт: 09:00–18:00</span>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 border-t border-slate-800 py-8 text-sm text-slate-500 md:flex-row">
          <span>
            © {new Date().getFullYear()} АнКіР. Усі права захищені.
          </span>

          <span>
            Розроблено з ❤️ в Україні
          </span>
        </div>
      </Container>
    </footer>
  );
}