type StepCardProps = {
  number: number;
  icon: React.ElementType;
  title: string;
  description: string;
};

export default function StepCard({
  number,
  icon: Icon,
  title,
  description,
}: StepCardProps) {
  return (
    <div className="relative rounded-3xl border border-slate-200 bg-white p-8 shadow-sm transition hover:-translate-y-2 hover:shadow-xl">
      <div className="absolute right-6 top-6 text-5xl font-black text-slate-100">
        {number}
      </div>

      <div className="mb-6 inline-flex rounded-2xl bg-sky-100 p-4">
        <Icon size={34} className="text-sky-600" />
      </div>

      <h3 className="text-2xl font-bold text-slate-900">
        {title}
      </h3>

      <p className="mt-4 leading-7 text-slate-600">
        {description}
      </p>
    </div>
  );
}