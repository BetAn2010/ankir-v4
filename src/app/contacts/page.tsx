import type { Metadata } from "next";

import ContactsHero from "@/components/pages/Contacts/ContactsHero";
import Contacts from "@/components/sections/Contacts/Contacts";

export const metadata: Metadata = {
  title: "Контакти | АнКіР",
  description:
    "Контактна інформація компанії АнКіР. Телефон, email, форма зворотного зв'язку та консультація.",
};

export default function ContactsPage() {
  return (
    <>
      <ContactsHero />
      <Contacts />
    </>
  );
}