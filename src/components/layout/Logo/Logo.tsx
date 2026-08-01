import Image from "next/image";
import Link from "next/link";

export default function Logo() {
  return (
    <Link
      href="/"
      className="flex items-center"
      aria-label="АнКіР"
    >
      <Image
        src="/images/logo/logo.webp"
        alt="АнКіР"
        width={180}
        height={52}
        priority
        className="h-12 w-auto"
      />
    </Link>
  );
}