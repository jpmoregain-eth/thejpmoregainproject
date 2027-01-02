import "./pathway.css";

const PLAY_URL =
  "https://play.google.com/store/apps/details?id=com.thejpmoregainproject.pathwayofeternity";
const APP_STORE_URL = "https://apps.apple.com/app/pathway-of-eternity-idle-rpg/id6835594653";
const SUPPORT_EMAIL = "moregainjp@gmail.com";
const IMG = "/images/pathway-of-eternity";

const FEATURES = [
  {
    icon: "sword.png",
    title: "Tap. Strike. Descend.",
    text: "Tap to strike while your gear fights on its own. Face more than 300 monsters across 20 dungeon regions, each with its own factions, curses and mighty Guardians.",
  },
  {
    icon: "uber.png",
    title: "Face the Uber bosses",
    text: "Every 100 stages a gate boss bars the road, with three waves and a signature move. Beat it for a Legendary, a lasting gift and a trophy.",
  },
  {
    icon: "rival.png",
    title: "Duel your rival",
    text: "Garrick Vale wants the same road you do. He may block your way once per journey. Beat him in 30 seconds and take his purse.",
  },
  {
    icon: "ui_bag.png",
    title: "Hunt Legendary loot",
    text: "Six gear slots, up to six bonus stats per item and ten tiers each. 24 Legendary items to find on the road, each with a power that changes how you play.",
  },
  {
    icon: "ui_forge.png",
    title: "Craft your perfect gear",
    text: "Add, swap, reroll and lock stats at the Forge, gamble with a Touch of Eternity, and reinforce your best pieces all the way to +10.",
  },
  {
    icon: "ui_glyphs.png",
    title: "Socket glyphs",
    text: "Collect 26 carved glyphs, raise their rank and set them in your gear. Some of them wake a hidden power when worn together.",
  },
  {
    icon: "hearth.png",
    title: "Bring the heroes home",
    text: "Rescue the 20 lost heroes of Dorcha East. Each brings a permanent gift, and you can send them on expeditions for loot and stories.",
  },
  {
    icon: "ui_shrine.png",
    title: "Grow stronger forever",
    text: "Return to the town of Dorcha East, earn Eternity Shards and unlock 39 permanent blessings. Every journey makes the next one stronger.",
  },
  {
    icon: "ui_daily.png",
    title: "Something new each week",
    text: "A Weekly Trial with a fresh twist every Monday, daily check-in rewards, and seasonal festivals with their own stage and boss.",
  },
  {
    icon: "wisp_gold.png",
    title: "Surprises on the road",
    text: "Catch Ember Wisps for bursts of damage, gold and luck. Step through rare portals, open treasure chests and watch out for Mimics and ambushes.",
  },
  {
    icon: "ui_setout.png",
    title: "Progress while away",
    text: "Your hero keeps fighting while the game is closed. Come back to new loot, deeper stages and the story of what happened.",
  },
  {
    icon: "ui_bestiary.png",
    title: "Lore and feats",
    text: "A Bestiary full of faction histories, wandering characters with tales of the Pathway, and more than 1,000 feats to earn.",
  },
];

// Lunar New Year shows until the event ends in the game (20 February 2027, the
// player's own date). The page is rebuilt once a day, so it goes away by itself.
export const revalidate = 86400;
const LUNAR_ENDS = Date.UTC(2027, 1, 21, 12);

const LUNAR = [
  { icon: "lunar_token.png", text: "Find a Moon Token past stage 100, up to one a day." },
  { icon: "lunar_gate.png", text: "Open the Moon Gate in town, clear the Lantern Festival and meet the Golden Ram." },
  { icon: "lunar_lantern.png", text: "Your first clear brings a new Legendary, a title and a trophy." },
  { icon: "lunar_envelope.png", text: "From 6 February, a red envelope for every player, whatever your stage." },
];

const SHOTS = [
  "Tap to strike in an endless dungeon",
  "Legendary loot with powers that change how you play",
  "Face an Uber boss every 100 stages",
  "Duel your rival, Garrick Vale",
  "Rescue the 20 heroes of Dorcha East",
  "Return to the town of Dorcha East",
  "Craft and reinforce your gear",
  "39 permanent blessings",
  "Progress while you're away",
];

const FAQ = [
  {
    q: "Is it free?",
    a: "Yes. Pathway of Eternity is free to play and supported by ads. There are no purchases.",
  },
  {
    q: "Do I need an account or internet?",
    a: "No account is needed and the game plays offline. Your progress is saved on your device; ads need an internet connection.",
  },
  {
    q: "How do I move my hero to a new phone?",
    a: "Open Settings → Your save → Export and copy (or share) your save code. On the new phone, install the game and use Settings → Your save → Import.",
  },
  {
    q: "How do I start over?",
    a: "Settings → Your save → Reset. Export your save code first if you might want your hero back.",
  },
  {
    q: "Is it on iPhone and iPad?",
    a: "Yes. Get it on the App Store for iPhone and iPad, or on Google Play for Android phones and tablets.",
  },
];

function PlayButton() {
  return (
    <a className="poe-btn poe-btn-play" href={PLAY_URL} target="_blank" rel="noopener noreferrer">
      <svg viewBox="0 0 24 24" aria-hidden="true" className="poe-btn-icon">
        <path d="M3.6 2.3c-.3.3-.5.8-.5 1.4v16.6c0 .6.2 1.1.5 1.4l.1.1 9.3-9.3v-.2L3.7 2.2l-.1.1z" fill="#00d7fe" />
        <path d="M16.1 15.6 13 12.5v-.2l3.1-3.1.1.1 3.7 2.1c1 .6 1 1.6 0 2.2l-3.7 2.1-.1-.1z" fill="#ffbc00" />
        <path d="m16.2 15.5-3.2-3.2-9.4 9.4c.4.4.9.4 1.6.1l11-6.3" fill="#ef4a5f" />
        <path d="M16.2 9.1 5.2 2.8c-.7-.4-1.2-.3-1.6.1l9.4 9.4 3.2-3.2z" fill="#00f076" />
      </svg>
      <span>
        <small>Get it on</small>
        Google Play
      </span>
    </a>
  );
}

function AppStoreButton() {
  return (
    <a className="poe-btn poe-btn-play" href={APP_STORE_URL} target="_blank" rel="noopener noreferrer">
      <svg viewBox="0 0 24 24" aria-hidden="true" className="poe-btn-icon">
        <path
          fill="currentColor"
          d="M16.4 12.6c0-2.4 2-3.6 2.1-3.6-1.1-1.7-2.9-1.9-3.5-1.9-1.5-.2-2.9.9-3.7.9-.8 0-1.9-.9-3.2-.8-1.6 0-3.1 1-4 2.4-1.7 3-.4 7.4 1.2 9.8.8 1.2 1.8 2.5 3 2.4 1.2 0 1.7-.8 3.1-.8 1.5 0 1.9.8 3.2.8 1.3 0 2.1-1.2 2.9-2.4.9-1.4 1.3-2.7 1.3-2.8 0 0-2.4-1-2.4-4zM14 5.4c.7-.8 1.1-1.9 1-3-1 0-2.1.7-2.8 1.5-.6.7-1.2 1.8-1 2.9 1.1.1 2.1-.6 2.8-1.4z"
        />
      </svg>
      <span>
        <small>Download on the</small>
        App Store
      </span>
    </a>
  );
}

export default function PathwayOfEternityPage() {
  const lunar = new Date().getTime() < LUNAR_ENDS;
  return (
    <div className="poe">
      {/* Hero */}
      <section className="poe-hero" style={{ backgroundImage: `url(${IMG}/hero.jpg)` }}>
        <div className="poe-hero-shade" />
        <div className="poe-wrap poe-hero-inner">
          <img className="poe-icon" src={`${IMG}/icon.png`} alt="Pathway of Eternity app icon" width={112} height={112} />
          <h1 className="poe-title">
            Pathway<span>of</span>Eternity
          </h1>
          <p className="poe-tagline">How far will you walk?</p>
          <p className="poe-lead">
            An idle dungeon RPG in hand-crafted pixel art. Tap to strike, loot epic gear, craft your
            perfect build and push deeper with every journey.
          </p>
          <div className="poe-ctas">
            <PlayButton />
            <AppStoreButton />
          </div>
          <p className="poe-meta">Free · Offline play · No account needed · iPhone, iPad & Android</p>
        </div>
      </section>

      {/* Lunar New Year (until LUNAR_ENDS) */}
      {lunar && (
        <section className="poe-band poe-lunar" style={{ backgroundImage: `url(${IMG}/lunar-new-year.jpg)` }}>
          <div className="poe-band-shade" />
          <div className="poe-wrap poe-band-inner">
            <h2 className="poe-h2">Lunar New Year</h2>
            <p>6 January to 20 February 2027. Dorcha East is dressed in red and gold.</p>
            <ul className="poe-lunar-list">
              {LUNAR.map((l) => (
                <li key={l.icon}>
                  <img src={`${IMG}/icons/${l.icon}`} alt="" width={56} height={56} />
                  <span>{l.text}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* Features */}
      <section className="poe-section">
        <div className="poe-wrap">
          <h2 className="poe-h2">An endless descent</h2>
          <div className="poe-grid">
            {FEATURES.map((f) => (
              <article className="poe-card" key={f.title}>
                <img src={`${IMG}/icons/${f.icon}`} alt="" width={56} height={56} />
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Screenshots */}
      <section className="poe-section poe-section-dark">
        <div className="poe-wrap">
          <h2 className="poe-h2">Screenshots</h2>
        </div>
        <div className="poe-shots" tabIndex={0} aria-label="Screenshots, scroll sideways">
          {lunar && (
            <img src={`${IMG}/shot-lunar.jpg`} alt="Lunar New Year: the Lantern Festival" width={270} height={480} loading="lazy" />
          )}
          {SHOTS.map((alt, i) => (
            <img key={alt} src={`${IMG}/shot-${i + 1}.jpg`} alt={alt} width={270} height={480} loading="lazy" />
          ))}
        </div>
      </section>

      {/* Dorcha East band */}
      <section className="poe-band" style={{ backgroundImage: `url(${IMG}/dorcha-east.jpg)` }}>
        <div className="poe-band-shade" />
        <div className="poe-wrap poe-band-inner">
          <h2 className="poe-h2">Return to Dorcha East</h2>
          <p>
            Between journeys, the town at the mouth of the Pathway waits: the Shrine for permanent
            blessings, the Forge for crafting, the Hearth where rescued heroes gather, a Bank for your best
            gear and a Wishing Well for spare gold.
          </p>
          <div className="poe-ctas poe-ctas-center">
            <PlayButton />
            <AppStoreButton />
          </div>
        </div>
      </section>

      {/* FAQ + support */}
      <section className="poe-section" id="support">
        <div className="poe-wrap poe-narrow">
          <h2 className="poe-h2">Questions & support</h2>
          <div className="poe-faq">
            {FAQ.map((f) => (
              <details key={f.q}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
          <div className="poe-support">
            <h3>Need help?</h3>
            <p>
              Found a bug, lost progress or have an idea? Email us and we&apos;ll get back to you.
            </p>
            <a className="poe-btn poe-btn-gold" href={`mailto:${SUPPORT_EMAIL}?subject=Pathway%20of%20Eternity%20support`}>
              {SUPPORT_EMAIL}
            </a>
            <p className="poe-small">
              <a href="/privacy">Privacy policy</a> · <a href="/terms">Terms</a>
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
