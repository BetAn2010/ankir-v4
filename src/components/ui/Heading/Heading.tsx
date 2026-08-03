import { ReactNode } from "react";

type Props = {
  children: ReactNode;
  center?: boolean;
};

export default function Heading({
  children,
  center = false,
}: Props) {
  return (
    <h2
      className={`
        text-4xl
        font-black
        leading-tight
        text-slate-900
        lg:text-5xl
        ${center ? "text-center" : ""}
      `}
    >
      {children}
    </h2>
  );
}