import type { Metadata } from "next";
import {
  Cormorant_Garamond,
  Playfair_Display,
  Caveat,
  Pinyon_Script,
  DM_Sans,
} from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const caveat = Caveat({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-handwriting",
  display: "swap",
});

const pinyon = Pinyon_Script({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-script",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Becoming Her — My Dream Life Vision Board",
  description:
    "A curated digital scrapbook, Pinterest-inspired vision board, and personal manifestation journal celebrating wellness, travel, ambition, and the dream life on its way.",
  keywords: [
    "vision board",
    "manifestation journal",
    "dream life",
    "feminine aesthetic",
    "digital scrapbook",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${playfair.variable} ${caveat.variable} ${pinyon.variable} ${dmSans.variable} scroll-smooth antialiased`}
    >
      <body className="min-h-screen bg-[#6D93BC] text-[#2F4B78] font-sans selection:bg-[#FCE3EC] selection:text-[#2F4B78] overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
