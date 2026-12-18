import type { Metadata, Viewport } from "next";
import { Sora } from "next/font/google";
import "./globals.css";

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-sora",
  display: "swap",
});

export const metadata: Metadata = {
  title: "NEXORA MOTION | Beyond The Drive.",
  description:
    "Showroom otomotif mewah NEXORA MOTION. Koleksi supercar pilihan, spesifikasi lengkap, dan layanan inquiry pribadi.",
};

export const viewport: Viewport = {
  themeColor: "#000000",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id" className={sora.variable}>
      <body className="font-sans">{children}</body>
    </html>
  );
}
