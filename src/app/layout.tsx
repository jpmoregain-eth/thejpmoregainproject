import type { Metadata } from "next";
import localFont from "next/font/local";
import Script from "next/script";
import "./globals.css";
import ConditionalShell from "@/components/ConditionalShell";

// Fonts are stored in src/fonts: fetching them from Google Fonts at build time fails on Vercel.
const inter = localFont({
  variable: "--font-inter",
  src: [
    { path: "../fonts/inter-latin-wght-normal.woff2", weight: "100 900", style: "normal" },
  ],
  display: "swap",
});

const jetbrainsMono = localFont({
  variable: "--font-jetbrains-mono",
  src: [
    { path: "../fonts/jetbrains-mono-latin-wght-normal.woff2", weight: "100 800", style: "normal" },
  ],
  display: "swap",
});

const spaceGrotesk = localFont({
  variable: "--font-space-grotesk",
  src: [
    { path: "../fonts/space-grotesk-latin-wght-normal.woff2", weight: "400 700", style: "normal" },
  ],
  display: "swap",
});

const archivo = localFont({
  variable: "--font-archivo",
  src: [
    { path: "../fonts/archivo-latin-wght-normal.woff2", weight: "500 800", style: "normal" },
  ],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "The JPMoreGain Project | Where Technology Meets Alpha",
    template: "%s | The JPMoreGain Project",
  },
  description:
    "Building AI-powered tools, platforms, and experiments at the intersection of technology, finance, and creativity. Founded in Singapore.",
  keywords: [
    "AI",
    "artificial intelligence",
    "technology",
    "Singapore",
    "machine learning",
    "web development",
    "Next.js",
    "portfolio",
  ],
  authors: [{ name: "Derek", url: "https://thejpmoregainproject.com" }],
  creator: "The JPMoreGain Project",
  publisher: "The JPMoreGain Project",
  openGraph: {
    type: "website",
    locale: "en_SG",
    url: "https://thejpmoregainproject.com",
    siteName: "The JPMoreGain Project",
    title: "The JPMoreGain Project | Where Technology Meets Alpha",
    description:
      "Building AI-powered tools, platforms, and experiments at the intersection of technology, finance, and creativity.",
    images: [
      {
        url: "/images/og-share.jpg",
        width: 1200,
        height: 630,
        alt: "The JPMoreGain Project",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    creator: "@jp_moregain",
    site: "@jp_moregain",
    title: "The JPMoreGain Project | Where Technology Meets Alpha",
    description:
      "Building AI-powered tools, platforms, and experiments at the intersection of technology, finance, and creativity.",
    images: ["/images/og-share.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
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
      className={`${inter.variable} ${jetbrainsMono.variable} ${archivo.variable} ${spaceGrotesk.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#0A0A0F] text-[#E5E5E5] bg-grid-pattern bg-noise">
        <ConditionalShell>{children}</ConditionalShell>
        <Script id="infolinks-vars" strategy="afterInteractive">
          {`var infolinks_pid = 3444508; var infolinks_wsid = 0;`}
        </Script>
        <Script
          src="//resources.infolinks.com/js/infolinks_main.js"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
