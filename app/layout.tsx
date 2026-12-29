import type { Metadata, Viewport } from "next";
import { Bodoni_Moda, Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { groupSite } from "@/lib/group-content";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  style: ["normal", "italic"],
  weight: ["400", "500", "600", "700"],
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
  title: `${groupSite.groupName} | Hospitality across Odisha's coast`,
  description:
    "Hotel Golden Anchor — Paradeep and Dhamara. Maritime heritage hospitality, rooms, dining, and events shaped by the sea.",
  icons: {
    icon: "/images/logos/hotel-golden-anchor-logo.png",
    apple: "/images/logos/hotel-golden-anchor-logo.png",
  },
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