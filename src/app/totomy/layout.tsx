import type { Metadata } from "next";
import localFont from "next/font/local";
import "@fontsource-variable/noto-sans-sc";
import "./totomy.css";

// Fonts are stored in src/fonts: fetching them from Google Fonts at build time fails on Vercel.
const archivo = localFont({
  variable: "--font-totomy-archivo",
  src: [
    { path: "../../fonts/archivo-latin-wght-normal.woff2", weight: "400 900", style: "normal" },
  ],
  display: "swap",
});

const TITLE = "MY Lottery Results Checker — unofficial 3D to 6D and Lotto results for Malaysia";
const DESCRIPTION =
  "MY Lottery Results Checker: an unofficial app for 3D to 6D and Lotto results in Malaysia, Sifu bet scoring and daily lucky numbers read by 财神. For entertainment only.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: "https://thejpmoregainproject.com/totomy",
  },
  openGraph: {
    type: "website",
    url: "https://thejpmoregainproject.com/totomy",
    title: TITLE,
    description: DESCRIPTION,
    images: [{ url: "/images/my-lottery-icon.png", width: 512, height: 512, alt: "MY Lottery Results Checker" }],
  },
};

export default function TotoMYLayout({ children }: { children: React.ReactNode }) {
  return <div className={archivo.variable}>{children}</div>;
}
