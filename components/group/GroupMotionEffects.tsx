"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  bindHeroParallax,
  initScrollAnimations,
  runHeroEntrance,
} from "@/components/motion/initScrollAnimations";

export function GroupMotionEffects() {
  useEffect(() => {
    const hero = document.getElementById("group-hero");
    const cleanupEntrance = runHeroEntrance(hero);
    const cleanupParallax = bindHeroParallax(hero);

    let cleanupScroll = initScrollAnimations();

    const onLoad = () => {
      cleanupScroll?.();
      ScrollTrigger.refresh();
      cleanupScroll = initScrollAnimations();
    };
    window.addEventListener("load", onLoad);

    return () => {
      window.removeEventListener("load", onLoad);
      cleanupEntrance?.();
      cleanupParallax?.();
      cleanupScroll?.();
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  return null;
}