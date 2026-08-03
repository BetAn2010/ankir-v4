"use client";

import { useEffect, useState } from "react";

import Container from "../Container/Container";
import Logo from "../Logo/Logo";
import Navigation from "../Navigation/Navigation";

import HeaderButton from "./HeaderButton";
import MobileMenu from "./MobileMenu";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 60);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`
        fixed
        left-0
        top-0
        z-50
        w-full
        transition-all
        duration-500
        ${
          scrolled
            ? "bg-white/85 backdrop-blur-xl shadow-xl"
            : "bg-transparent"
        }
      `}
    >
      <Container>
        <div className="flex h-24 items-center justify-between">

          <Logo dark={scrolled} />

          <Navigation dark={scrolled} />

          <div className="flex items-center gap-4">
            <HeaderButton />
            <MobileMenu />
          </div>

        </div>
      </Container>
    </header>
  );
}