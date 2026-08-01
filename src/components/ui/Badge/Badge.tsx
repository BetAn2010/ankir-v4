import type { ReactNode } from "react";

type BadgeProps = {
  children: ReactNode;
  className?: string;
};

export default function Badge({
  children,
  className = "",
}: BadgeProps) {
  return (
    <span
      className={`inline-flex rounded-full bg-sky-100 px-5 py-2 text-sm font-semibold text-sky-700 ${className}`}
    >
      {children}
    </span>
  );
}