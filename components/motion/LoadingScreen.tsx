"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { site } from "@/lib/content";
import { prefersReducedMotion } from "@/lib/motion";

type LoadingScreenProps = {
  onComplete: () => void;
};

export function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  useLayoutEffect(() => {
    const root = rootRef.current;
    const bar = barRef.current;
    const label = labelRef.current;
    if (!root || !bar || !label) {
      onCompleteRef.current();
      return;
    }

    if (prefersReducedMotion()) {
      gsap.set(root, { autoAlpha: 0, pointerEvents: "none" });
      onCompleteRef.current();
      return;
    }

    document.body.style.overflow = "hidden";

    let cancelled = false;
    let done = false;
    const finish = () => {
      if (done || cancelled) return;
      done = true;
      document.body.style.overflow = "";
      onCompleteRef.current();
    };

    const ctx = gsap.context(() => {
      const logo = root.querySelector("[data-loader-logo]");
      const title = root.querySelector("[data-loader-title]");
      const copy = root.querySelector("[data-loader-copy]");
      const progress = { value: 0 };

      gsap.set([logo, title, copy, label], { opacity: 1, y: 0, scale: 1 });

      const setProgress = (ratio: number) => {
        const p = Math.min(100, Math.round(ratio * 100));
        label.textContent = `${p}%`;
        gsap.set(bar, { scaleX: ratio, transformOrigin: "left center" });
      };

      gsap.set(bar, { scaleX: 0, transformOrigin: "left center" });
      setProgress(0);

      const tl = gsap.timeline({ onComplete: finish });

      tl.fromTo(
          logo,
          { scale: 0.75, opacity: 0 },
          { scale: 1, opacity: 1, duration: 0.55, ease: "power3.out", immediateRender: false },
          0,
        )
        .fromTo(
          title,
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.5, ease: "power3.out", immediateRender: false },
          0.12,
        )
        .fromTo(
          copy,
          { y: 16, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.45, ease: "power3.out", immediateRender: false },
          0.22,
        )
        .to(
          progress,
          {
            value: 1,
            duration: 1.35,
            ease: "power2.inOut",
            onUpdate: () => setProgress(progress.value),
          },
          0.35,
        )
        .to(bar, { opacity: 0, duration: 0.2 })
        .to([copy, label], { y: -10, opacity: 0, duration: 0.3, stagger: 0.04, ease: "power2.in" }, "<")
        .to([logo, title], { y: -14, opacity: 0, duration: 0.35, stagger: 0.05, ease: "power2.in" }, "<0.05")
        .to(root, { yPercent: -100, duration: 0.85, ease: "power4.inOut" })
        .set(root, { pointerEvents: "none" });
    }, root);

    return () => {
      cancelled = true;
      ctx.revert();
      document.body.style.overflow = "";
      if (!done) onCompleteRef.current();
    };
  }, []);

  return (
    <div
      ref={rootRef}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-olive-dark text-cream"
      aria-live="polite"
      aria-busy="true"
    >
      <div
        data-loader-logo
        className="flex h-16 w-16 items-center justify-center rounded-full border border-cream/25 bg-cream/10"
      >
        <span className="font-serif text-2xl text-gold-light">G</span>
      </div>
      <p
        data-loader-title
        className="mt-6 font-serif text-2xl tracking-wide text-cream sm:text-3xl"
      >
        {site.name}
      </p>
      <p
        data-loader-copy
        className="mt-2 text-xs tracking-[0.35em] text-cream/50 uppercase"
      >
        {site.tagline}
      </p>
      <div className="mt-10 h-px w-48 overflow-hidden rounded-full bg-cream/15 sm:w-52">
        <div ref={barRef} className="h-full w-full origin-left bg-gold" />
      </div>
      <span
        ref={labelRef}
        className="mt-4 font-mono text-xs tabular-nums text-gold-light"
      >
        0%
      </span>
    </div>
  );
}