import type { Metadata } from "next";
import localFont from "next/font/local";

// Fonts are stored in src/fonts: fetching them from Google Fonts at build time fails on Vercel.
const cormorantGaramond = localFont({
  variable: "--font-cormorant",
  src: [
    { path: "../../fonts/cormorant-garamond-latin-wght-normal.woff2", weight: "300 500", style: "normal" },
    { path: "../../fonts/cormorant-garamond-latin-wght-italic.woff2", weight: "300 500", style: "italic" },
  ],
  display: "swap",
  adjustFontFallback: "Times New Roman",
});

const jost = localFont({
  variable: "--font-jost",
  src: [
    { path: "../../fonts/jost-latin-wght-normal.woff2", weight: "200 500", style: "normal" },
  ],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Jing — Quiet your mind, one night at a time",
  description:
    "Jing is a sleep and focus companion: immersive soundscapes, gentle countdown sessions, and nothing that interrupts you.",
  alternates: {
    canonical: "https://thejpmoregainproject.com/jing",
  },
  openGraph: {
    type: "website",
    url: "https://thejpmoregainproject.com/jing",
    title: "Jing — Quiet your mind, one night at a time",
    description:
      "Jing is a sleep and focus companion: immersive soundscapes, gentle countdown sessions, and nothing that interrupts you.",
    images: [
      {
        url: "/images/jing/jingphone2.png",
        width: 1242,
        height: 2688,
        alt: "Jing app — choose your night",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Jing — Quiet your mind, one night at a time",
    description:
      "Jing is a sleep and focus companion: immersive soundscapes, gentle countdown sessions, and nothing that interrupts you.",
    images: ["/images/jing/jingphone2.png"],
  },
};

export default function JingLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={`${cormorantGaramond.variable} ${jost.variable}`}>
      {children}
    </div>
  );
}
