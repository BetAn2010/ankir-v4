type Props = {
  icon: React.ElementType;
  title: string;
  description: string;
};

export default function ServiceCard({
  icon: Icon,
  title,
  description,
}: Props) {
  return (
    <div className="group rounded-3xl border border-slate-200 bg-white p-8 transition-all duration-300 hover:-translate-y-2 hover:border-sky-500 hover:shadow-xl">
      <div className="mb-6 inline-flex rounded-2xl bg-sky-100 p-4">
        <Icon
          size={34}
          className="text-sky-600"
        />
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