import type { Metadata } from "next";
import "../styles/index.css";

export const metadata: Metadata = {
  title: "Passie-automotive | Occasions in Zutphen",
  description:
    "Betrouwbare occasions van alle merken in Zutphen. Saab-specialist met ruime ervaring in BMW en Volvo. Bezichtiging uitsluitend op afspraak.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="nl">
      <body>{children}</body>
    </html>
  );
}
