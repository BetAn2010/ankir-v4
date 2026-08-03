"use client";

import { Menu } from "lucide-react";

export default function MobileMenu() {
  return (
    <button
      className="
        flex
        h-12
        w-12
        items-center
        justify-center
        rounded-xl
        bg-white/10
        text-white
        backdrop-blur
        transition
        hover:bg-white/20
        lg:hidden
      "
      aria-label="Меню"
    >
      <Menu size={26} />
    </button>
  );
}