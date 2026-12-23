import { Metadata } from "next";
import Link from "next/link";
import DocPage, { DocSection } from "@/components/site/DocPage";

export const metadata: Metadata = {
  title: "Delete your RingCracker data",
  description:
    "How to request deletion of your RingCracker: Math Ring Puzzle player profile and its data.",
};

const EMAIL = "thejpmoregainproject@gmail.com";

export default function DeleteAccountPage() {
  return (
    <DocPage
      label="RingCracker"
      title="Delete your RingCracker data"
      lede="RingCracker: Math Ring Puzzle, by The JPMoreGain Project. Here is how to have your player profile and its data deleted."
      meta="Last updated: December 23, 2026"
    >
      <DocSection num={1} title="How to request deletion">
        <ol>
          <li>
            Email{" "}
            <a href={`mailto:${EMAIL}?subject=Delete%20my%20RingCracker%20data`}>{EMAIL}</a> with
            the subject &quot;Delete my RingCracker data&quot;.
          </li>
          <li>
            Include your player name exactly as it appears on the RingCracker leaderboard.
          </li>
          <li>We delete your data within 30 days and reply to confirm.</li>
        </ol>
        <p>
          You can also use Contact Us in the app&apos;s Settings, which opens an email to the same
          address. Uninstalling the app does not delete your profile, so please email us if you
          want it removed.
        </p>
      </DocSection>

      <DocSection num={2} title="What we delete">
        <ul>
          <li>Your player name</li>
          <li>Your trophies and level</li>
          <li>The random device ID linked to your profile</li>
          <li>Your place on the leaderboard</li>
        </ul>
      </DocSection>

      <DocSection num={3} title="What we keep">
        <p>
          Nothing linked to you. Ad data held by Google AdMob is controlled by Google; you can
          manage it in your Google account&apos;s ad settings or reset your advertising ID in your
          phone&apos;s settings. See our <Link href="/privacy">Privacy Policy</Link> for details.
        </p>
      </DocSection>
    </DocPage>
  );
}
