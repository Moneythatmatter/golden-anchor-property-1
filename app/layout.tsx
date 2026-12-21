import type { Metadata } from "next";
import { Bodoni_Moda, Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { site } from "@/lib/content";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

const bodoni = Bodoni_Moda({
  variable: "--font-stat",
  subsets: ["latin"],
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: `${site.name} | Best boutique hotel in Puri`,
  description:
    "Luxury boutique hotel in Puri near Jagannath Temple and the Bay of Bengal. Elegant rooms, rooftop dining, and grand celebration hall.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${playfair.variable} ${jakarta.variable} ${bodoni.variable} antialiased`}
    >
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}