import type { Metadata } from "next";
import "./globals.css";

import Header from "@/components/layout/Header/Header";
import Footer from "@/components/layout/Footer/Footer";
import FloatingButtons from "@/components/common/FloatingButtons/FloatingButtons";
import BackToTop from "@/components/common/BackToTop/BackToTop";
import FaqSchema from "@/components/seo/FaqSchema";

export const metadata: Metadata = {
  title: "АнКіР",
  description: "Професійні системи вентиляції",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="uk">
      <body>

        <Header />

        {children}

        <BackToTop />

        <FloatingButtons />

        <Footer />

        <FaqSchema />

      </body>
    </html>
  );
}