"use client";

import { type FormEvent, useState } from "react";
import { product } from "@/content/product";
import Reveal from "@/components/Reveal";

type OrderPayload = {
  name: string;
  email: string;
  country: string;
  message: string;
};

function fieldValue(formData: FormData, key: keyof OrderPayload) {
  const value = formData.get(key);
  return typeof value === "string" ? value : "";
}

export default function OrderForm() {
  const [sent, setSent] = useState(false);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);

    const form = event.currentTarget;
    if (!form.reportValidity()) {
      return;
    }

    const formData = new FormData(form);
    const payload: OrderPayload = {
      name: fieldValue(formData, "name"),
      email: fieldValue(formData, "email"),
      country: fieldValue(formData, "country"),
      message: fieldValue(formData, "message"),
    };

    if (!product.formEndpoint) {
      setSent(true);
      return;
    }

    setPending(true);
    try {
      const response = await fetch(product.formEndpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error(`Request failed with ${response.status}`);
      }

      setSent(true);
    } catch {
      setError(`// ERROR_ Request failed. Please email ${product.ordersEmail}.`);
    } finally {
      setPending(false);
    }
  }

  return (
    <section className="sect order" id="order">
      <div className="wrap order-grid">
        <Reveal>
          <div className="eyebrow">Order</div>
          <h2>Get one on your wall.</h2>
          <p className="lede">
            Tell us where you are and we&apos;ll come back with price, shipping and lead time
            for your country. No payment now, no obligation.
          </p>
          <p className="order-note order-email">
            {"// PREFER EMAIL? "}
            {product.ordersEmail}
          </p>
        </Reveal>
        <Reveal>
          <form
            id="order-form"
            noValidate
            onSubmit={handleSubmit}
            className={sent ? "is-hidden" : undefined}
          >
            <div className="field">
              <label htmlFor="f-name">Name</label>
              <input id="f-name" name="name" type="text" autoComplete="name" required />
            </div>
            <div className="field">
              <label htmlFor="f-email">Email</label>
              <input id="f-email" name="email" type="email" autoComplete="email" required />
            </div>
            <div className="field">
              <label htmlFor="f-country">Country</label>
              <input id="f-country" name="country" type="text" autoComplete="country-name" required />
            </div>
            <div className="field">
              <label htmlFor="f-msg">
                Anything else <span>(optional)</span>
              </label>
              <textarea id="f-msg" name="message" placeholder="Mounting, panel size, quantity…" />
            </div>
            <button className="btn btn-primary" type="submit" disabled={pending}>
              Request order details
            </button>
            {error ? (
              <p className="order-error" role="alert">
                {error}
              </p>
            ) : null}
            <p className="order-note">We reply to every request. Your details go to us and nowhere else.</p>
          </form>
          <div className={`order-ok${sent ? " is-visible" : ""}`} id="order-ok">
            {"// RECEIVED_"}
            <br />
            <br />
            Thanks — we&apos;ll be in touch with price, shipping and lead time for your country.
          </div>
        </Reveal>
      </div>
    </section>
  );
}
