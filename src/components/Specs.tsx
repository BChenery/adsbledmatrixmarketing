import type { ReactNode } from "react";
import Reveal from "@/components/Reveal";

type Spec = {
  term: string;
  value: ReactNode;
};

const specs: Spec[] = [
  {
    term: "Display",
    value: (
      <>
        256 &times; 128 RGB LED matrix <span>&middot; four P2 HUB75 panels</span>
      </>
    ),
  },
  { term: "Compute", value: "Raspberry Pi 4" },
  {
    term: "Receiver",
    value: (
      <>
        RTL-SDR USB tuner <span>+ 1090 MHz antenna</span>
      </>
    ),
  },
  {
    term: "Decoder",
    value: (
      <>
        readsb <span>&middot; running entirely on-device</span>
      </>
    ),
  },
  {
    term: "Control",
    value: (
      <>
        Web app on your home network <span>&middot; adsb-display.local</span>
      </>
    ),
  },
  {
    term: "Setup",
    value: (
      <>
        Captive-portal Wi-Fi wizard <span>&middot; works from any phone</span>
      </>
    ),
  },
  {
    term: "Aircraft data",
    value: (
      <>
        Onboard database <span>&middot; registration, type, operator, airline logos</span>
      </>
    ),
  },
  {
    term: "Updates",
    value: (
      <>
        Daily over-the-air <span>&middot; automatic rollback kept on-device</span>
      </>
    ),
  },
  { term: "Power", value: "5 V supply" },
  {
    term: "Software",
    value: (
      <>
        Open source <span>&middot; MIT licensed, on GitHub</span>
      </>
    ),
  },
];

export default function Specs() {
  return (
    <section className="sect specs-section" id="specs">
      <div className="wrap">
        <Reveal className="eyebrow">Specifications</Reveal>
        <Reveal>
          <h2>Under the bezel.</h2>
        </Reveal>
        <Reveal as="dl" className="specs">
          {specs.map((spec) => (
            <div className="spec-row" key={spec.term}>
              <dt>{spec.term}</dt>
              <dd>{spec.value}</dd>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
