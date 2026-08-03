"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

type NavigationProps = {
  dark?: boolean;
};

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

export default function Navigation({
  dark = false,
}: NavigationProps) {
  const pathname = usePathname();

  return (
    <nav className="hidden lg:flex items-center gap-10">
      {navigation.map((item) => {
        const active = pathname === item.href;

        return (
          <Link
            key={item.title}
            href={item.href}
            className={`
              relative
              text-[17px]
              font-semibold
              transition-all
              duration-300

              ${
                dark
                  ? "text-slate-800 hover:text-sky-600"
                  : "text-white hover:text-sky-300"
              }

              ${
                active
                  ? "text-sky-500"
                  : ""
              }

              after:absolute
              after:left-0
              after:-bottom-2
              after:h-[2px]
              after:w-0
              after:bg-sky-500
              after:transition-all
              after:duration-300
              hover:after:w-full
            `}
          >
            {item.title}
          </Link>
        );
      })}
    </nav>
  );
}