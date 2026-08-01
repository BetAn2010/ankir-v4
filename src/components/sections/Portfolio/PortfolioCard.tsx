import Image from "next/image";

type PortfolioCardProps = {
  title: string;
  image: string;
};

export default function PortfolioCard({
  title,
  image,
}: PortfolioCardProps) {
  return (
    <div className="group overflow-hidden rounded-3xl bg-white shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl">
      <div className="relative h-72 overflow-hidden">
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover transition duration-500 group-hover:scale-110"
        />
      </div>

      <div className="p-6">
        <h3 className="text-2xl font-bold text-slate-900">
          {title}
        </h3>
      </div>
    </div>
  );
}