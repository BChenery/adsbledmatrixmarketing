import Reveal from "@/components/Reveal";

const layouts = [
  {
    src: "/layouts/flight-tracker.png",
    alt: "Flight tracker layout",
    caption: "Flight tracker",
  },
  {
    src: "/layouts/data-dump.png",
    alt: "Data dump layout",
    caption: "Data dump",
  },
  {
    src: "/layouts/pilot-view.png",
    alt: "Pilot view layout",
    caption: "Pilot view",
  },
  {
    src: "/layouts/route-focus.png",
    alt: "Route focus layout",
    caption: "Route focus",
  },
  {
    src: "/layouts/split-detail-list.png",
    alt: "Split detail and list layout",
    caption: "Split detail + list",
  },
  {
    src: "/layouts/minimal.png",
    alt: "Minimal layout",
    caption: "Minimal",
  },
];

export default function LayoutGallery() {
  return (
    <section className="sect" id="layouts" style={{ borderTop: "1px solid var(--line)" }}>
      <div className="wrap">
        <Reveal className="eyebrow">Layouts</Reveal>
        <Reveal>
          <h2>Thirteen layouts out of the box.</h2>
        </Reveal>
        <Reveal>
          <p className="lede">
            These are real renders from the layout engine, not concept art. Use them as-is,
            tweak them, or build your own from scratch in the designer.
          </p>
        </Reveal>
        <div className="gal">
          {layouts.map((layout) => (
            <Reveal as="figure" className="tile" key={layout.src}>
              <img src={layout.src} alt={layout.alt} width="256" height="128" />
              <figcaption>{layout.caption}</figcaption>
            </Reveal>
          ))}
        </div>
        <Reveal>
          <p className="gal-note">
            {"// 7 more presets on the device "}
            <b>&middot;</b>
            {" unlimited custom layouts in the designer"}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
