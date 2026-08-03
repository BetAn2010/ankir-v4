import type { Metadata } from "next";

import AboutHero from "@/components/pages/About/AboutHero";
import About from "@/components/sections/About/About";
import Advantages from "@/components/sections/Advantages/Advantages";
import Statistics from "@/components/sections/Statistics/Statistics";
import Reviews from "@/components/sections/Reviews/Reviews";
import Contacts from "@/components/sections/Contacts/Contacts";

export const metadata: Metadata = {
  title: "Про компанію | АнКіР",
  description:
    "Інформація про компанію АнКіР, досвід роботи, переваги та реалізовані проєкти.",
};

export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <About />
      <Statistics />
      <Advantages />
      <Reviews />
      <Contacts />
    </>
  );
}