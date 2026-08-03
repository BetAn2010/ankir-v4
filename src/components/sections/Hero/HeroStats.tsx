export default function HeroStats() {
  const stats = [
    {
      value: "10+",
      label: "років досвіду",
    },
    {
      value: "500+",
      label: "реалізованих об'єктів",
    },
    {
      value: "98%",
      label: "задоволених клієнтів",
    },
    {
      value: "5",
      label: "років гарантії",
    },
  ];

  return (
    <div className="mt-16 grid grid-cols-2 gap-6 lg:grid-cols-4">
      {stats.map((item) => (
        <div
          key={item.label}
          className="
            rounded-2xl
            border
            border-white/20
            bg-white/10
            p-6
            text-center
            backdrop-blur-md
            transition-all
            duration-300
            hover:bg-white/20
            hover:-translate-y-1
          "
        >
          <div className="text-4xl font-black text-white">
            {item.value}
          </div>

          <div className="mt-2 text-sm text-slate-200">
            {item.label}
          </div>
        </div>
      ))}
    </div>
  );
}