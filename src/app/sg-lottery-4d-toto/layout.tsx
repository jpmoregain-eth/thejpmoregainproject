import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "SG Lottery Results Checker - The JPMoreGain Project",
  description:
    "SG Lottery Results Checker - an unofficial app for 4D and TOTO results in Singapore, past draws, and a numbers lab.",
  alternates: {
    canonical: "https://thejpmoregainproject.com/sg-lottery-4d-toto",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
