import { ArrowRight, type LucideIcon } from "lucide-react";

type Props = {
  icon: LucideIcon;
  title: string;
  description: string;
};

export default function ServiceCard({
  icon: Icon,
  title,
  description,
}: Props) {
  return (
    <article
      className="
        group
        h-full
        rounded-3xl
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
      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-sky-100 transition-colors group-hover:bg-sky-600">
        <Icon
          size={32}
          className="text-sky-600 transition-colors group-hover:text-white"
        />
      </div>

      <h3 className="mt-6 text-2xl font-bold text-slate-900">
        {title}
      </h3>

      <p className="mt-4 leading-7 text-slate-600">
        {description}
      </p>

      <div className="mt-8 flex items-center gap-2 font-semibold text-sky-600 transition-all group-hover:gap-3">
        <span>Детальніше</span>
        <ArrowRight size={18} />
      </div>
    </article>
  );
}