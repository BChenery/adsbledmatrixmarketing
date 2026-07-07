import { product } from "@/content/product";
import LedPanel from "@/components/LedPanel";
import StatsStrip from "@/components/StatsStrip";

export default function Hero() {
  return (
    <header className="hero" id="top">
      <div className="wrap">
        <div className="eyebrow">Live ADS-B &middot; 1090 MHz &middot; No subscription</div>
        <h1>
          Know what&apos;s <span className="cy">overhead.</span>
        </h1>
        <p className="hero-sub">
          <strong>{product.productName}</strong> is a wall-mounted LED display that
          listens to aircraft transponder broadcasts and shows the nearest plane in real
          time. Decoded on the box, straight off the air.{" "}
          <strong>No app, no API, no monthly fee.</strong>
        </p>
        <div className="hero-ctas">
          <a className="btn btn-primary" href="#order">
            Order yours
          </a>
          <a className="btn btn-ghost" href="#layouts">
            Explore layouts
          </a>
        </div>
        <LedPanel />
        <StatsStrip />
      </div>
    </header>
  );
}
