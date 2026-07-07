import { product } from "@/content/product";

function wordmark() {
  if (product.productName === "[PRODUCT_NAME]") {
    return (
      <>
        [PRODUCT_<b>NAME</b>]
      </>
    );
  }

  return product.productName;
}

export default function Nav() {
  return (
    <nav>
      <div className="nav-in">
        <a className="wordmark" href="#top">
          {wordmark()}
        </a>
        <div className="nav-links">
          <a href="#how">How it works</a>
          <a href="#features">Features</a>
          <a href="#layouts">Layouts</a>
          <a href="#specs">Specs</a>
          <a href="#pricing">Pricing</a>
          <a href="#faq">FAQ</a>
        </div>
        <a className="btn btn-primary nav-cta" href="#order">
          Order
        </a>
      </div>
    </nav>
  );
}
