import {
  Wind,
  Snowflake,
  RefreshCw,
  DraftingCompass,
  CircleDot,
  Wrench,
} from "lucide-react";

export const services = [
  {
    slug: "ventilation",
    title: "Монтаж вентиляції",
    description:
      "Проєктування та монтаж припливно-витяжних систем вентиляції для квартир, будинків, офісів і комерційних приміщень.",
    image: "/images/services/ventilation.webp",
    icon: Wind,
  },
  {
    slug: "conditioning",
    title: "Кондиціонування",
    description:
      "Професійний монтаж, налаштування та сервіс сучасних кондиціонерів для житлових і комерційних об'єктів.",
    image: "/images/services/conditioning.webp",
    icon: Snowflake,
  },
  {
    slug: "recuperation",
    title: "Рекуперація",
    description:
      "Енергоефективні системи рекуперації повітря для комфортного мікроклімату та економії енергії.",
    image: "/images/services/recuperation.webp",
    icon: RefreshCw,
  },
  {
    slug: "diamond-drilling",
    title: "Алмазне буріння",
    description:
      "Точне алмазне буріння отворів у бетоні, цеглі та залізобетоні без зайвого пилу й пошкоджень.",
    image: "/images/services/diamond-drilling.webp",
    icon: CircleDot,
  },
  {
    slug: "design",
    title: "Проєктування",
    description:
      "Розробка інженерних проєктів вентиляції, кондиціонування та рекуперації відповідно до сучасних норм.",
    image: "/images/services/design.webp",
    icon: DraftingCompass,
  },
  {
    slug: "service",
    title: "Сервісне обслуговування",
    description:
      "Діагностика, очищення, ремонт і регулярне технічне обслуговування вентиляційного обладнання.",
    image: "/images/services/service.webp",
    icon: Wrench,
  },
];