import type { Metadata } from "next";
import {
  Cormorant_Garamond,
  Playfair_Display,
  Caveat,
  Patrick_Hand,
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

const patrickHand = Patrick_Hand({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-marker",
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
  title: "2027 Vision Board — Becoming Her",
  description:
    "An interactive digital scrapbook collage vision board for 2027 & before 2028: wellness, dream travel, academics, finance, and becoming her.",
  keywords: [
    "2027 vision board",
    "manifestation collage",
    "dream life",
    "scrapbook vision board",
    "goals before 2028",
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
      className={`${cormorant.variable} ${playfair.variable} ${caveat.variable} ${patrickHand.variable} ${pinyon.variable} ${dmSans.variable} scroll-smooth antialiased`}
    >
      <body className="min-h-screen bg-[#344236] text-[#FAF6EB] font-sans selection:bg-[#EFE088] selection:text-[#243026] overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
