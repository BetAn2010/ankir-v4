import Link from "next/link";
import type { ReactNode } from "react";

type FloatingButtonProps = {
  href: string;
  label: string;
  icon: ReactNode;
  className?: string;
};

export default function FloatingButton({
  href,
  label,
  icon,
  className = "",
}: FloatingButtonProps) {
  return (
    <Link
      href={href}
      aria-label={label}
      target="_blank"
      className={`flex h-14 w-14 items-center justify-center rounded-full bg-sky-600 text-white shadow-xl transition-all duration-300 hover:scale-110 hover:bg-sky-700 ${className}`}
    >
      {icon}
    </Link>
  );
}