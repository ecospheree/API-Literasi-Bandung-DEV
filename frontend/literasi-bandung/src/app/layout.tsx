import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import { Toaster } from "react-hot-toast";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Literasi Bandung — Peta Ruang Literasi",
    template: "%s | Literasi Bandung",
  },
  description:
    "Temukan perpustakaan, taman bacaan, book cafe, dan ruang literasi di seluruh Kota Bandung dalam satu peta interaktif.",
  keywords: ["perpustakaan Bandung", "ruang literasi", "peta buku", "book cafe Bandung"],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id">
      <body>
        <Navbar />
        {children}
        <Toaster position="bottom-center" />
      </body>
    </html>
  );
}
