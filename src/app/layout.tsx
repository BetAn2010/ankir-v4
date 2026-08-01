import type { Metadata } from "next";
import "./globals.css";

import Header from "@/components/layout/Header/Header";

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

      </body>
    </html>
  );
}