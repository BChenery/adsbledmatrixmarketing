import Reveal from "@/components/Reveal";

const faqs = [
  {
    question: "Do I need a subscription or an account?",
    answer:
      "No. You buy the box once. There's no account, no app store, no monthly fee. Software and database updates are free and install themselves.",
  },
  {
    question: "Does it need the internet to track aircraft?",
    answer:
      "No — that's the point. The aircraft data comes off the air, from the planes themselves, via the built-in receiver. Your Wi-Fi is only used for the settings web app, the setup wizard and automatic updates.",
  },
  {
    question: "Will it work where I live?",
    answer:
      "ADS-B at 1090 MHz is the worldwide standard, so the display works on every continent. Reception is line-of-sight: near an airport or under a flight path you'll see constant traffic, in quieter areas you'll mostly catch high-altitude cruisers. Antenna placement near a window helps a lot.",
  },
  {
    question: "Can I change what the display shows?",
    answer:
      "Yes. Thirteen preset layouts ship on the device, and the built-in drag-and-drop designer lets you build your own — choose fields, sizes, colours and logos, with a live preview in the browser.",
  },
  {
    question: "What if I move house or change my Wi-Fi?",
    answer:
      "The display falls back to its own setup hotspot whenever it can't reach your network. Connect to it from your phone, re-run the two-minute wizard, done.",
  },
  {
    question: "Is it legal to receive this data?",
    answer:
      "ADS-B is an open broadcast standard — aircraft transmit it unencrypted precisely so it can be received. Hobbyist receivers like this one are common worldwide and power the big flight-tracking networks. If you're unsure about local radio rules, check them, but for most countries this is uncontroversial.",
  },
  {
    question: "What about warranty and shipping?",
    answer:
      "[WARRANTY & SHIPPING — to be confirmed. Placeholder for returns window, warranty period, shipping regions and lead times.]",
  },
];

export default function Faq() {
  return (
    <section className="sect" id="faq">
      <div className="wrap">
        <Reveal className="eyebrow">FAQ</Reveal>
        <Reveal>
          <h2>Fair questions.</h2>
        </Reveal>
        <Reveal className="faq">
          {faqs.map((faq) => (
            <details key={faq.question}>
              <summary>{faq.question}</summary>
              <p>{faq.answer}</p>
            </details>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
