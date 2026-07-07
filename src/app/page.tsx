import Faq from "@/components/Faq";
import Features from "@/components/Features";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import LayoutGallery from "@/components/LayoutGallery";
import Nav from "@/components/Nav";
import OrderForm from "@/components/OrderForm";
import Overview from "@/components/Overview";
import PhotoSlot from "@/components/PhotoSlot";
import Pricing from "@/components/Pricing";
import SignalPath from "@/components/SignalPath";
import Specs from "@/components/Specs";

export default function Home() {
  return (
    <>
      <Nav />
      <Hero />
      <Overview />
      <SignalPath />
      <Features />
      <LayoutGallery />
      <section className="sect photo-band">
        <div className="wrap">
          <PhotoSlot variant="wall" />
        </div>
      </section>
      <Specs />
      <Pricing />
      <Faq />
      <OrderForm />
      <Footer />
    </>
  );
}
