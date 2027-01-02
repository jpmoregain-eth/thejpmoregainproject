import Image from "next/image";
import { Star, BookOpen, Languages, MessageSquareText, Share2, Search, Heart } from "lucide-react";

const PLAY_URL = "https://play.google.com/store/apps/details?id=com.thejpmoregainproject.ayah";

const FEATURES = [
  {
    icon: BookOpen,
    title: "A verse every day",
    text: "Open the app to a new verse each day, in Arabic with its translation. Turn on a reminder at the time you choose.",
  },
  {
    icon: Languages,
    title: "Three languages",
    text: "Read the translation in English, Malay or Indonesian, and switch whenever you like.",
  },
  {
    icon: MessageSquareText,
    title: "Footnotes",
    text: "Tap More under a verse for the translators\u2019 notes, in English and Indonesian.",
  },
  {
    icon: Share2,
    title: "Share any verse",
    text: "Send a verse as an image or as text. Long verses continue over several images, so they stay easy to read.",
  },
  {
    icon: Search,
    title: "The whole Quran",
    text: "Browse all 114 surahs, or search every verse by its translation or Arabic text.",
  },
  {
    icon: Heart,
    title: "Save what stays with you",
    text: "Keep verses in your own collections, add a note, and build a daily reading streak.",
  },
];

const SCREENSHOTS = [
  { src: "/images/ayah-today.jpg", alt: "Today\u2019s verse in Arabic and English" },
  { src: "/images/ayah-footnotes.jpg", alt: "A verse with its footnote open" },
  { src: "/images/ayah-languages.jpg", alt: "Choosing English, Malay or Indonesian in Settings" },
  { src: "/images/ayah-share.jpg", alt: "Sharing a long verse as an image" },
  { src: "/images/ayah-saved.jpg", alt: "Saved verses in collections" },
  { src: "/images/ayah-search.jpg", alt: "Searching the Quran" },
];

export default function AyahPage() {
  return (
    <main className="min-h-screen bg-[#0a0a0a] text-white">
      <div className="max-w-4xl mx-auto px-6 py-8 pt-24">
        <div className="flex flex-col md:flex-row gap-8 items-start mb-12">
          <div className="w-48 h-48 shrink-0">
            <Image
              src="/images/ayah-app-icon.png"
              alt="Ayah App"
              width={192}
              height={192}
              className="rounded-xl w-full h-full object-cover"
            />
          </div>
          <div className="flex-1">
            <h1 className="text-4xl font-bold mb-4">Ayah</h1>
            <p className="text-xl text-zinc-400 mb-6">
              A verse of the Quran each day, in Arabic with an English, Malay or
              Indonesian translation.
            </p>
            <div className="flex flex-wrap gap-2 mb-6">
              {["Flutter", "Android", "Spirituality"].map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 bg-zinc-800 rounded-full text-sm text-zinc-300"
                >
                  {tag}
                </span>
              ))}
            </div>
            <a
              href={PLAY_URL}
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#c9a96e] text-black font-semibold rounded-lg hover:bg-[#b8985d] transition-colors"
            >
              <Star className="w-5 h-5" />
              Get it on Play Store
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {FEATURES.map(({ icon: Icon, title, text }) => (
            <div key={title} className="bg-zinc-900 rounded-xl p-6">
              <Icon className="w-8 h-8 text-[#c9a96e] mb-4" />
              <h3 className="text-xl font-semibold mb-2">{title}</h3>
              <p className="text-zinc-400">{text}</p>
            </div>
          ))}
        </div>

        <div className="mb-12">
          <h2 className="text-2xl font-bold mb-6">Screenshots</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {SCREENSHOTS.map(({ src, alt }) => (
              <div key={src} className="bg-zinc-900 rounded-xl overflow-hidden aspect-[9/16]">
                <Image
                  src={src}
                  alt={alt}
                  width={720}
                  height={1280}
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
          </div>
        </div>

        <div className="mb-12 bg-zinc-900 rounded-xl p-6">
          <h2 className="text-xl font-semibold mb-3">About the translations</h2>
          <p className="text-zinc-400 mb-4">
            The translations come from{" "}
            <a href="https://quranenc.com" className="text-[#c9a96e] hover:underline">
              QuranEnc.com
            </a>{" "}
            and are shown in full, with a credit under each verse.
          </p>
          <ul className="list-disc pl-5 space-y-1 text-zinc-400">
            <li>English: Rowwad Translation Center</li>
            <li>Malay: Abdullah Basumayyah</li>
            <li>Indonesian: Sabiq Company</li>
          </ul>
        </div>

        <div id="download" className="bg-zinc-900 rounded-xl p-8 text-center">
          <h2 className="text-2xl font-bold mb-4">Get Ayah</h2>
          <p className="text-zinc-400 mb-6">
            Available on Android. Download from the Play Store.
          </p>
          <a
            href={PLAY_URL}
            className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#c9a96e] text-black font-semibold rounded-lg hover:bg-[#b8985d] transition-colors"
          >
            <Star className="w-5 h-5" />
            Get it on Play Store
          </a>
        </div>

        <div className="mt-12 text-center text-zinc-500 text-sm">
          <p>Built with Flutter • Designed with care</p>
        </div>
      </div>
    </main>
  );
}
