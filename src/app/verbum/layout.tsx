import type { Metadata } from "next";
import localFont from "next/font/local";

// Fonts are stored in src/fonts: fetching them from Google Fonts at build time fails on Vercel.
const ebGaramond = localFont({
  variable: "--font-eb-garamond",
  src: [
    { path: "../../fonts/eb-garamond-latin-wght-normal.woff2", weight: "400 500", style: "normal" },
    { path: "../../fonts/eb-garamond-latin-wght-italic.woff2", weight: "400 500", style: "italic" },
  ],
  display: "swap",
  adjustFontFallback: "Times New Roman",
});

const workSans = localFont({
  variable: "--font-work-sans",
  src: [
    { path: "../../fonts/work-sans-latin-wght-normal.woff2", weight: "300 500", style: "normal" },
  ],
  display: "swap",
});

const TITLE = "Verbum — Daily Bible Verse in Latin & English";
const DESCRIPTION = "Daily Bible verse in Latin Vulgate & King James — 66 books, 30,000+ verses.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: {
    canonical: "https://thejpmoregainproject.com/verbum",
  },
  openGraph: {
    type: "website",
    url: "https://thejpmoregainproject.com/verbum",
    title: TITLE,
    description: DESCRIPTION,
    images: [{ url: "/images/verbum/og.jpg", width: 1200, height: 630, alt: "Verbum — The Word" }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/images/verbum/og.jpg"],
  },
};

export default function VerbumLayout({ children }: { children: React.ReactNode }) {
  return <div className={`${ebGaramond.variable} ${workSans.variable}`}>{children}</div>;
}
