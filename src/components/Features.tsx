import Reveal from "@/components/Reveal";

const features = [
  {
    title: "Visual layout designer",
    copy: "Drag-and-drop designer in the built-in web app. Put exactly what you want on the panel and preview it live in your browser.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" strokeWidth="1.4">
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <path d="M3 9h18M9 21V9" />
        <path d="M13.5 14l2 2 3.5-3.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: "Five-minute setup",
    copy: "First boot opens a setup wizard on your phone. Location, Wi-Fi, layout — done. No keyboard, no code, no soldering.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" strokeWidth="1.4">
        <path d="M5 12.5a10 10 0 0114 0M8 15.5a6 6 0 018 0" strokeLinecap="round" />
        <circle cx="12" cy="19" r="1.2" fill="var(--led-cyan)" />
      </svg>
    ),
  },
  {
    title: "Onboard aircraft database",
    copy: "Registration, aircraft type, operator and airline logos — enriched locally on the device, no cloud lookups.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" strokeWidth="1.4">
        <ellipse cx="12" cy="6" rx="8" ry="3" />
        <path d="M4 6v6c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6" />
      </svg>
    ),
  },
  {
    title: "Night mode",
    copy: "Automatically dims on your schedule. Full brightness by day, a quiet glow after bedtime.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" strokeWidth="1.4">
        <path d="M20 14.5A8.5 8.5 0 119.5 4 7 7 0 0020 14.5z" />
      </svg>
    ),
  },
  {
    title: "Updates itself",
    copy: "Checks for software and database updates daily, installs them in the background and keeps a rollback on the device.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" strokeWidth="1.4">
        <path
          d="M20 11a8 8 0 10-2.3 6.3M20 11V5m0 6h-6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    title: "Multi-aircraft cycling",
    copy: "Rotate through the closest few aircraft, or switch to a compact list view when the sky gets busy.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" strokeWidth="1.4">
        <rect x="3" y="4" width="13" height="8" rx="1.2" />
        <rect x="8" y="12" width="13" height="8" rx="1.2" />
      </svg>
    ),
  },
];

export default function Features() {
  return (
    <section className="sect" id="features">
      <div className="wrap">
        <Reveal className="eyebrow">Features</Reveal>
        <Reveal>
          <h2>Consumer-ready, not a weekend kit.</h2>
        </Reveal>
        <Reveal>
          <p className="lede">Everything is set up from a browser. If you can join a Wi-Fi network, you can run this.</p>
        </Reveal>
        <div className="feat-grid">
          {features.map((feature) => (
            <Reveal className="feat" key={feature.title}>
              {feature.icon}
              <h3>{feature.title}</h3>
              <p>{feature.copy}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
