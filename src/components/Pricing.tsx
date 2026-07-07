import { product } from "@/content/product";
import Reveal from "@/components/Reveal";

export default function Pricing() {
  return (
    <section className="sect price-section" id="pricing">
      <div className="wrap price-wrap">
        <Reveal className="eyebrow">One-time purchase</Reveal>
        <Reveal>
          <h2>Buy it once. Watch it forever.</h2>
        </Reveal>
        <Reveal className="price-card">
          <div className="price">{product.price}</div>
          <div className="price-once">once &middot; no subscription, ever</div>
          <ul className="inc">
            <li>Fully assembled {product.productName} display</li>
            <li>RTL-SDR receiver + 1090 MHz antenna</li>
            <li>Power supply</li>
            <li>Lifetime software &amp; database updates</li>
          </ul>
          <a className="btn btn-primary" href="#order">
            Order yours
          </a>
          <div className="price-foot">{"// ships worldwide · final box contents confirmed at checkout"}</div>
        </Reveal>
      </div>
    </section>
  );
}
