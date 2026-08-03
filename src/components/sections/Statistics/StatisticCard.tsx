import type { LucideIcon } from "lucide-react";

type Props = {
  icon: LucideIcon;
  value: string;
  title: string;
};

export default function StatisticCard({
  icon: Icon,
  value,
  title,
}: Props) {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-sm transition hover:-translate-y-2 hover:shadow-xl">
      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-sky-100">
        <Icon
          size={34}
          className="text-sky-600"
        />
      </div>

      <div className="mt-6 text-4xl font-black text-slate-900">
        {value}
      </div>

      <p className="mt-3 text-slate-600">
        {title}
      </p>
    </div>
  );
}