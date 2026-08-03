import { Star } from "lucide-react";

type Props = {
  name: string;
  company: string;
  rating: number;
  text: string;
};

export default function ReviewCard({
  name,
  company,
  rating,
  text,
}: Props) {
  return (
    <div className="min-w-[340px] rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
      <div className="mb-4 flex">
        {Array.from({ length: rating }).map((_, index) => (
          <Star
            key={index}
            size={18}
            className="fill-yellow-400 text-yellow-400"
          />
        ))}
      </div>

      <p className="leading-7 text-slate-600">
        "{text}"
      </p>

      <div className="mt-6">
        <div className="font-bold text-slate-900">
          {name}
        </div>

        <div className="text-sm text-slate-500">
          {company}
        </div>
      </div>
    </div>
  );
}