import Reveal from "@/components/Reveal";

const steps = [
  {
    number: "01",
    title: "Receive",
    copy: "The antenna and RTL-SDR tuner pick up 1090 MHz ADS-B broadcasts from every transponder-equipped aircraft in range.",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" strokeWidth="1.4">
        <path d="M12 21v-8m0 0l-5.5-9.5M12 13l5.5-9.5M4 3.5C5.8 6 8.7 7.6 12 7.6s6.2-1.6 8-4.1" />
      </svg>
    ),
  },
  {
    number: "02",
    title: "Decode",
    copy: "readsb — the decoder trusted by the big tracking networks — turns raw RF into identity, position and velocity, on the box.",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" strokeWidth="1.4">
        <path d="M4 17l4-10 3 7 2.5-4L16 14l4-8" />
      </svg>
    ),
  },
  {
    number: "03",
    title: "Rank",
    copy: "The display knows where it lives. Every aircraft is ranked by live distance from your location.",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" strokeWidth="1.4">
        <circle cx="12" cy="12" r="8.5" />
        <circle cx="12" cy="12" r="1.4" fill="var(--led-cyan)" />
        <path d="M12 12l5-3" />
      </svg>
    ),
  },
  {
    number: "04",
    title: "Display",
    copy: "The nearest aircraft renders to the LED matrix in your chosen layout. New nearest plane, instant switch.",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" strokeWidth="1.4">
        <rect x="3" y="6" width="18" height="12" rx="1.5" />
        <path d="M6.5 9.5h4M6.5 12.5h7M14.5 9.5h3" strokeLinecap="round" />
      </svg>
    ),
  },
];

export default function SignalPath() {
  return (
    <section className="sect" id="how" style={{ borderTop: "1px solid var(--line)" }}>
      <div className="wrap">
        <Reveal className="eyebrow">Signal path</Reveal>
        <Reveal>
          <h2>
            From thin air to your wall,
            <br />
            in four steps.
          </h2>
        </Reveal>
        <div className="chain">
          {steps.map((step) => (
            <Reveal className="step" key={step.number}>
              <div className="step-node">{step.icon}</div>
              <div className="step-num">{step.number}</div>
              <h3>{step.title}</h3>
              <p>{step.copy}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
