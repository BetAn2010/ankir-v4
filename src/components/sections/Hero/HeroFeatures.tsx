import { CheckCircle2 } from "lucide-react";

const features = [
  "Безкоштовний виїзд спеціаліста",
  "Проєктування під ключ",
  "Сертифіковане обладнання",
  "Гарантія на роботи",
];

export default function HeroFeatures() {
  return (
    <div className="mt-10 grid gap-4 sm:grid-cols-2">
      {features.map((feature) => (
        <div
          key={feature}
          className="flex items-center gap-3 rounded-xl bg-white/70 p-4 backdrop-blur"
        >
          <CheckCircle2
            size={22}
            className="text-sky-600"
          />

          <span className="font-medium text-slate-700">
            {feature}
          </span>
        </div>
      ))}
    </div>
  );
}