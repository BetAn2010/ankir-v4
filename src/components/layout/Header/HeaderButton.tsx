import Link from "next/link";

export default function HeaderButton() {
  return (
    <Link
      href="/contacts"
      className="
        hidden
        lg:inline-flex
        items-center
        justify-center
        rounded-2xl
        bg-gradient-to-r
        from-sky-600
        to-cyan-500
        px-7
        py-4
        font-semibold
        text-white
        shadow-lg
        shadow-sky-500/20
        transition-all
        duration-300
        hover:-translate-y-1
        hover:shadow-xl
        hover:shadow-sky-500/40
      "
    >
      Замовити консультацію
    </Link>
  );
}