import {
  Wind,
  Snowflake,
  RefreshCw,
  PencilRuler,
  Wrench,
} from "lucide-react";

import type { Service } from "@/types/service";

export const services: Service[] = [
  {
    slug: "ventilation",
    icon: Wind,
    title: "Монтаж вентиляції",
    description:
      "Проєктування та монтаж припливно-витяжних систем вентиляції.",
  },
  {
    slug: "conditioning",
    icon: Snowflake,
    title: "Кондиціонування",
    description:
      "Підбір, встановлення та сервіс кондиціонерів.",
  },
  {
    slug: "recuperation",
    icon: RefreshCw,
    title: "Рекуперація",
    description:
      "Енергоефективні системи рекуперації повітря.",
  },
  {
    slug: "design",
    icon: PencilRuler,
    title: "Проєктування",
    description:
      "Розробка інженерних проєктів.",
  },
  {
    slug: "service",
    icon: Wrench,
    title: "Сервісне обслуговування",
    description:
      "Планове технічне обслуговування.",
  },
];