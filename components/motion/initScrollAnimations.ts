import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { prefersReducedMotion } from "@/lib/motion";

let registered = false;

function registerScrollTrigger() {
  if (!registered) {
    gsap.registerPlugin(ScrollTrigger);
    registered = true;
  }
}

export function initScrollAnimations() {
  if (typeof window === "undefined") return () => undefined;
  if (prefersReducedMotion()) return () => undefined;

  registerScrollTrigger();

  const ctx = gsap.context(() => {
    gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
      const speed = Number(el.dataset.parallax) || 0.2;
      gsap.to(el, {
        yPercent: speed * 100,
        ease: "none",
        scrollTrigger: {
          trigger: el.closest("[data-parallax-root]") ?? el.parentElement,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });
    });

    gsap.utils.toArray<HTMLElement>("[data-scroll-section]").forEach((section) => {
      const items = section.querySelectorAll<HTMLElement>("[data-scroll-item]");
      const targets = items.length ? items : [section];

      gsap.fromTo(
        targets,
        { y: 36, immediateRender: false },
        {
          y: 0,
          duration: 0.75,
          ease: "power3.out",
          stagger: 0.08,
          scrollTrigger: {
            trigger: section,
            start: "top 92%",
            toggleActions: "play none none reverse",
          },
        },
      );
    });

    gsap.utils.toArray<HTMLElement>("[data-text-reveal]").forEach((el) => {
      const lines = gsap.utils.toArray<HTMLElement>("[data-text-line]", el);
      if (!lines.length) return;

      gsap.set(lines, { yPercent: 100 });

      gsap.to(lines, {
        yPercent: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: "power4.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: el,
          start: "top 88%",
          toggleActions: "play none none none",
          once: true,
        },
      });
    });
  });

  const refresh = () => ScrollTrigger.refresh();
  refresh();
  requestAnimationFrame(refresh);
  window.setTimeout(refresh, 300);

  return () => {
    ctx.revert();
    ScrollTrigger.refresh();
  };
}

export function runHeroEntrance(hero: HTMLElement | null) {
  if (!hero || prefersReducedMotion()) return () => undefined;

  registerScrollTrigger();

  const ctx = gsap.context(() => {
    const badge = hero.querySelector("[data-hero-badge]");
    const lines = hero.querySelectorAll<HTMLElement>("[data-hero-line]");
    const sub = hero.querySelector("[data-hero-sub]");
    const ctas = hero.querySelectorAll<HTMLElement>("[data-hero-cta]");
    const stats = hero.querySelector("[data-hero-stats]");

    gsap.set(badge, { y: 0, autoAlpha: 1 });
    gsap.set(lines, { yPercent: 0, autoAlpha: 1 });
    gsap.set(sub, { y: 0, autoAlpha: 1 });
    gsap.set(stats, { y: 0, autoAlpha: 1 });
    gsap.set(ctas, { y: 0, autoAlpha: 1 });

    const tl = gsap.timeline({ defaults: { ease: "power4.out" } });
    if (badge)
      tl.from(badge, {
        y: 20,
        autoAlpha: 0,
        duration: 0.55,
        clearProps: "opacity,visibility,transform",
      });
    if (lines.length)
      tl.from(
        lines,
        {
          yPercent: 120,
          autoAlpha: 0,
          duration: 0.85,
          stagger: 0.12,
          clearProps: "opacity,visibility,transform",
        },
        badge ? "-=0.2" : 0,
      );
    if (sub)
      tl.from(
        sub,
        { y: 24, autoAlpha: 0, duration: 0.7, clearProps: "opacity,visibility,transform" },
        "-=0.45",
      );
    if (stats)
      tl.from(
        stats,
        { y: 32, autoAlpha: 0, duration: 0.7, clearProps: "opacity,visibility,transform" },
        "-=0.35",
      );
    if (ctas.length)
      tl.from(
        ctas,
        {
          y: 20,
          autoAlpha: 0,
          duration: 0.55,
          stagger: 0.1,
          clearProps: "opacity,visibility,transform",
        },
        "-=0.4",
      );
  }, hero);

  return () => {
    ctx.revert();
  };
}

export function bindHeroParallax(hero: HTMLElement | null) {
  if (!hero || prefersReducedMotion()) return () => undefined;

  registerScrollTrigger();

  const ctx = gsap.context(() => {
    const media = hero.querySelector<HTMLElement>("[data-hero-media]");
    const image = media?.querySelector("img");

    if (image) {
      gsap.set(image, { clearProps: "transform" });
      gsap.fromTo(
        image,
        { scale: 1.05, yPercent: -3 },
        {
          scale: 1.05,
          yPercent: 3,
          ease: "none",
          scrollTrigger: {
            trigger: hero,
            start: "top top",
            end: "bottom top",
            scrub: true,
            invalidateOnRefresh: true,
          },
        },
      );
    }
  }, hero);

  return () => {
    ctx.revert();
    const media = hero.querySelector<HTMLElement>("[data-hero-media]");
    const image = media?.querySelector("img");
    if (image) gsap.set(image, { clearProps: "transform" });
  };
}