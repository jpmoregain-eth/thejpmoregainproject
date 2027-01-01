import type { Metadata } from "next";
import localFont from "next/font/local";

// Fonts are stored in src/fonts: fetching them from Google Fonts at build time fails on Vercel.
const cinzel = localFont({
  variable: "--font-poe-cinzel",
  src: [
    { path: "../../fonts/cinzel-latin-wght-normal.woff2", weight: "400 700", style: "normal" },
  ],
  display: "swap",
  adjustFontFallback: "Times New Roman",
});

const cinzelDecorative = localFont({
  variable: "--font-poe-deco",
  src: [
    { path: "../../fonts/cinzel-decorative-latin-700-normal.woff2", weight: "700", style: "normal" },
  ],
  display: "swap",
  adjustFontFallback: "Times New Roman",
});

const vt323 = localFont({
  variable: "--font-poe-pixel",
  src: [
    { path: "../../fonts/vt323-latin-400-normal.woff2", weight: "400", style: "normal" },
  ],
  display: "swap",
});

const TITLE = "Pathway of Eternity: Idle RPG — The JPMoreGain Project";
const DESCRIPTION =
  "An idle dungeon RPG in pixel art. Tap to strike, loot epic gear, craft your perfect build and see how deep you can go. Free on the App Store and Google Play.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: "https://thejpmoregainproject.com/pathway-of-eternity",
  },
  openGraph: {
    type: "website",
    url: "https://thejpmoregainproject.com/pathway-of-eternity",
    title: "Pathway of Eternity: Idle RPG",
    description: DESCRIPTION,
    images: [
      {
        url: "/images/pathway-of-eternity/feature.jpg",
        width: 1024,
        height: 500,
        alt: "Pathway of Eternity — a hero with a lantern at the start of an endless dungeon",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Pathway of Eternity: Idle RPG",
    description: DESCRIPTION,
    images: ["/images/pathway-of-eternity/feature.jpg"],
  },
};

export default function PathwayLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={`${cinzel.variable} ${cinzelDecorative.variable} ${vt323.variable}`}>
      {children}
    </div>
  );
}
