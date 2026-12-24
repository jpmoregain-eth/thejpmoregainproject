"use client";

import { useState } from "react";

const FAQS: [string, string][] = [
  ["Do I need an account?", "No. MY Lottery Results Checker works without any sign-up or account."],
  [
    "Which games are covered?",
    "3D, 4D, 5D and 6D results, 4D jackpots, and Lotto 6/50, 6/55, 6/58 and 8/36.",
  ],
  [
    "Why did my lucky numbers change?",
    "Cai Shen numbers reset at midnight each day. Changing your birthday, gender, colour or name also gives a new reading.",
  ],
  ["Why are there ads?", "Ads keep the app free — there is nothing to buy."],
  [
    "Can MY Lottery Results Checker predict winning numbers?",
    "No. MY Lottery Results Checker is an unofficial app for entertainment only. It is not affiliated with any lottery operator and does not sell tickets or place bets. You must be 18+ to play any lottery. Please play responsibly.",
  ],
];

export default function Faq() {
  const [open, setOpen] = useState(0);

  return (
    <div className="flex flex-col gap-2.5">
      {FAQS.map(([q, a], i) => {
        const isOpen = open === i;
        return (
          <div key={q} className="overflow-hidden rounded-[18px] border border-[#E6E4DC] bg-white">
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpen(isOpen ? -1 : i)}
              className="flex w-full cursor-pointer items-center justify-between gap-4 px-[22px] py-5 text-left text-[17px] font-extrabold text-[#00005F]"
            >
              <span>{q}</span>
              <span className="tmMono flex-none text-xl text-[#CC0000]">{isOpen ? "−" : "+"}</span>
            </button>
            {isOpen && (
              <div className="px-[22px] pb-5 text-base leading-[1.6] text-[#4A4A58] [text-wrap:pretty]">{a}</div>
            )}
          </div>
        );
      })}
    </div>
  );
}
