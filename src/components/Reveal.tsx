"use client";

import { type ReactNode, type Ref, useEffect, useRef } from "react";

type RevealTag = "div" | "figure" | "dl";

type RevealProps = {
  as?: RevealTag;
  className?: string;
  children: ReactNode;
};

export default function Reveal({
  as = "div",
  className,
  children,
}: RevealProps) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) {
      return undefined;
    }

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      node.classList.add("in");
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const classes = ["reveal", className ?? ""].filter(Boolean).join(" ");

  if (as === "figure") {
    return (
      <figure ref={ref as Ref<HTMLElement>} className={classes}>
        {children}
      </figure>
    );
  }

  if (as === "dl") {
    return (
      <dl ref={ref as Ref<HTMLDListElement>} className={classes}>
        {children}
      </dl>
    );
  }

  return (
    <div ref={ref as Ref<HTMLDivElement>} className={classes}>
      {children}
    </div>
  );
}
