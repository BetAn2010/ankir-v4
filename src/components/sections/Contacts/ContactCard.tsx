import { ReactNode } from "react";

type ContactCardProps = {
  icon: ReactNode;
  title: string;
  children: ReactNode;
};

export default function ContactCard({
  icon,
  title,
  children,
}: ContactCardProps) {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-sky-100 text-sky-600">
        {icon}
      </div>

      <h3 className="text-xl font-bold text-slate-900">
        {title}
      </h3>

      <div className="mt-3 text-slate-600 leading-7">
        {children}
      </div>
    </div>
  );
}