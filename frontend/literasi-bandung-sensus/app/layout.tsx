import type { Metadata } from "next";
import { Toaster } from "react-hot-toast";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sensus Jejaring Literasi Bandung 2026",
  description:
    "Formulir pendataan tahunan Aliansi Perpustakaan Independen untuk memetakan agenda, kebutuhan, dan aspirasi seluruh anggota dan mitra jejaring literasi Bandung.",
  keywords: ["sensus literasi", "literasi Bandung", "perpustakaan", "komunitas buku"],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id">
      <body>
        {children}
        <Toaster position="bottom-center" />
      </body>
    </html>
  );
}
