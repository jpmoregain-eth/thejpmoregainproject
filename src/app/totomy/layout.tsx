import type { Metadata } from "next";
import { Archivo, Noto_Sans_SC } from "next/font/google";
import "./totomy.css";

const archivo = Archivo({
  variable: "--font-totomy-archivo",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  display: "swap",
});

const notoSansSC = Noto_Sans_SC({
  variable: "--font-totomy-noto-sc",
  weight: ["500", "700", "900"],
  display: "swap",
  preload: false,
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
  return <div className={`${archivo.variable} ${notoSansSC.variable}`}>{children}</div>;
}
