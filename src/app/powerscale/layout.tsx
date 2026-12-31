import type { Metadata } from "next";
import localFont from "next/font/local";
import { ToggleProvider } from "./_components/ToggleContext";
import { PowerScaleTopBar } from "./_components/PowerScaleTopBar";
import { PowerScaleSidebar } from "./_components/PowerScaleSidebar";
import "./_components/ps-styles.css";

// Fonts are stored in src/fonts: fetching them from Google Fonts at build time fails on Vercel.
const ibmPlexMono = localFont({
  variable: "--ps-font-display",
  src: [
    { path: "../../fonts/ibm-plex-mono-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "../../fonts/ibm-plex-mono-latin-500-normal.woff2", weight: "500", style: "normal" },
    { path: "../../fonts/ibm-plex-mono-latin-600-normal.woff2", weight: "600", style: "normal" },
  ],
  display: "swap",
});

const ibmPlexSans = localFont({
  variable: "--ps-font-body",
  src: [
    { path: "../../fonts/ibm-plex-sans-latin-wght-normal.woff2", weight: "400 600", style: "normal" },
    { path: "../../fonts/ibm-plex-sans-latin-wght-italic.woff2", weight: "400 600", style: "italic" },
  ],
  display: "swap",
});

const ibmPlexMonoCode = localFont({
  variable: "--ps-font-mono",
  src: [
    { path: "../../fonts/ibm-plex-mono-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "../../fonts/ibm-plex-mono-latin-500-normal.woff2", weight: "500", style: "normal" },
  ],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "PowerScale Knowledge Hub",
    template: "%s · PowerScale Knowledge Hub",
  },
  description:
    "A free, practitioner-built resource covering Dell PowerScale (Isilon) -- the why, when, and how of the full storage lifecycle.",
};

export default function PowerScaleLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ToggleProvider>
      <div
        className={`ps-root ${ibmPlexMono.variable} ${ibmPlexSans.variable} ${ibmPlexMonoCode.variable}`}
      >
        <PowerScaleTopBar />
        <div className="ps-body">
          <PowerScaleSidebar />
          <main className="ps-page">{children}</main>
        </div>
      </div>
    </ToggleProvider>
  );
}
