import { product } from "@/content/product";
import PhotoSlot from "@/components/PhotoSlot";
import Reveal from "@/components/Reveal";

export default function Overview() {
  return (
    <section className="sect" id="overview">
      <div className="wrap split">
        <Reveal>
          <div className="eyebrow">Overview</div>
          <h2>A flight tracker you never have to open.</h2>
          <p>
            Every airliner overhead is constantly broadcasting who it is, where it&apos;s
            going and how fast it&apos;s moving.{" "}
            <strong>{product.productName} receives those signals with its own antenna</strong>,
            decodes them on the Raspberry Pi inside, and puts the nearest aircraft on your
            wall — callsign, route, altitude, speed and distance, the moment it&apos;s in
            range.
          </p>
          <p>
            It&apos;s built for people who look up: aviation enthusiasts, pilots, flight
            schools, plane spotters and anyone lucky enough to live under a flight path.
          </p>
        </Reveal>
        <PhotoSlot variant="front" />
      </div>
    </section>
  );
}
