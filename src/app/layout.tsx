import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import "material-symbols/outlined.css";

const geistSans = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Copyright Free Music for Videos by Real Artists • Thematic",
  description:
    "The easiest way to get copyright-free music from real artists for videos. Trusted by 1M+ creators, free to use, and better music than any production library ✌️",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable}`}>
      <body>{children}</body>
    </html>
  );
}
