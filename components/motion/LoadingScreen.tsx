"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import Image from "next/image";
import { siteLogo } from "@/lib/brand";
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
      const progress = { value: 0 };

      gsap.set([logo, label], { opacity: 1, y: 0, scale: 1 });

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
        .to(label, { y: -10, opacity: 0, duration: 0.3, ease: "power2.in" }, "<")
        .to(logo, { y: -14, opacity: 0, duration: 0.35, ease: "power2.in" }, "<0.05")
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
      <div data-loader-logo className="px-4">
        <Image
          src={siteLogo.src}
          alt={siteLogo.alt}
          width={siteLogo.width}
          height={siteLogo.height}
          className="h-auto w-[min(300px,86vw)] object-contain"
          priority
        />
      </div>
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