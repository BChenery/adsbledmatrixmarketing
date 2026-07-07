import { product } from "@/content/product";

export default function Footer() {
  return (
    <footer>
      <div className="wrap foot">
        <div className="foot-l">
          {product.productName} &middot; open-source aircraft display &middot;{" "}
          <a href={product.githubUrl}>GitHub</a> &middot; MIT
        </div>
        <div className="foot-tag">
          for people who look up <b>&#9650;</b>
        </div>
      </div>
    </footer>
  );
}
