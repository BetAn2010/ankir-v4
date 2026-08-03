import { LucideIcon } from "lucide-react";

type Props = {
  icon: LucideIcon;
  title: string;
  description: string;
};

export default function AdvantageCard({
  icon: Icon,
  title,
  description,
}: Props) {
  return (
    <article
      className="
        group
        rounded-[28px]
        border
        border-slate-200
        bg-white
        p-8
        shadow-sm
        transition-all
        duration-300
        hover:-translate-y-2
        hover:border-sky-600
        hover:shadow-xl
      "
    >
      <div
        className="
          flex
          h-16
          w-16
          items-center
          justify-center
          rounded-2xl
          bg-sky-100
          text-sky-600
          transition
          group-hover:bg-sky-600
          group-hover:text-white
        "
      >
        <Icon size={34} />
      </div>

      <h3 className="mt-8 text-2xl font-bold text-slate-900">
        {title}
      </h3>

      <p className="mt-5 leading-8 text-slate-600">
        {description}
      </p>
    </article>
  );
}