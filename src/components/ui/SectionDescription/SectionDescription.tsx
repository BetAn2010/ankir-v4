import { ReactNode } from "react";

type Props = {
  children: ReactNode;
  center?: boolean;
};

export default function SectionDescription({
  children,
  center = false,
}: Props) {
  return (
    <p
      className={`
        mt-8
        text-lg
        leading-8
        text-slate-600
        ${center ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}
      `}
    >
      {children}
    </p>
  );
}