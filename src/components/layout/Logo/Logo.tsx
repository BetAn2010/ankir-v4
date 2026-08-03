import Image from "next/image";
import Link from "next/link";

type LogoProps = {
  dark?: boolean;
};

export default function Logo({
  dark = false,
}: LogoProps) {
  return (
    <Link
      href="/"
      aria-label="АнКіР"
      className="flex items-center transition-transform duration-300 hover:scale-105"
    >
      <Image
        src={
          dark
            ? "/images/logo/logo-dark.webp"
            : "/images/logo/logo-white.webp"
        }
        alt="АнКіР"
        width={300}
        height={90}
        priority
        className="h-20 w-auto lg:h-24"
      />
    </Link>
  );
}