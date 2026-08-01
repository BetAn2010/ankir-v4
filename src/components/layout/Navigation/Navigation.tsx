"use client";

import Link from "next/link";

const navigation = [
  {
    title: "Головна",
    href: "/",
  },
  {
    title: "Послуги",
    href: "#services",
  },
  {
    title: "Переваги",
    href: "#advantages",
  },
  {
    title: "Портфоліо",
    href: "#portfolio",
  },
  {
    title: "Контакти",
    href: "#contacts",
  },
];

export default function Navigation() {
  return (
    <nav className="hidden items-center gap-8 lg:flex">
      {navigation.map((item) => (
        <Link
          key={item.title}
          href={item.href}
          className="font-medium text-slate-700 transition hover:text-sky-600"
        >
          {item.title}
        </Link>
      ))}
    </nav>
  );
}