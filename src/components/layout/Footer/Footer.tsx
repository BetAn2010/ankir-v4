import Link from "next/link";

import Container from "@/components/layout/Container/Container";
import Logo from "@/components/layout/Logo/Logo";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 py-16 text-slate-300">
      <Container>
        <div className="grid gap-12 lg:grid-cols-4">

          <div>
            <Logo />

            <p className="mt-6 leading-7">
              Проєктування, монтаж та сервіс систем вентиляції,
              кондиціонування і рекуперації.
            </p>
          </div>

          <div>
            <h3 className="mb-5 text-lg font-bold text-white">
              Компанія
            </h3>

            <ul className="space-y-3">
              <li><Link href="/about">Про нас</Link></li>
              <li><Link href="/services">Послуги</Link></li>
              <li><Link href="/portfolio">Портфоліо</Link></li>
              <li><Link href="/contacts">Контакти</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="mb-5 text-lg font-bold text-white">
              Послуги
            </h3>

            <ul className="space-y-3">
              <li>Вентиляція</li>
              <li>Кондиціонування</li>
              <li>Рекуперація</li>
              <li>Проєктування</li>
            </ul>
          </div>

          <div>
            <h3 className="mb-5 text-lg font-bold text-white">
              Контакти
            </h3>

            <ul className="space-y-3">
              <li>📞 +38 (067) 000-00-00</li>
              <li>✉ info@ankir.ua</li>
              <li>📍 Київ</li>
            </ul>
          </div>

        </div>

        <div className="mt-12 border-t border-slate-700 pt-8 text-center text-sm">
          © {year} АнКіР. Усі права захищені.
        </div>
      </Container>
    </footer>
  );
}