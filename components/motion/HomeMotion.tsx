"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { About } from "@/components/About";
import { CtaBanner } from "@/components/CtaBanner";
import { Dining } from "@/components/Dining";
import { FeatureCards } from "@/components/FeatureCards";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Heritage } from "@/components/Heritage";
import { Hero } from "@/components/Hero";
import { Location } from "@/components/Location";
import { Rooms } from "@/components/Rooms";
import { FloatingContact } from "@/components/FloatingContact";
import { ScrollToTop } from "@/components/ScrollToTop";
import { Testimonials } from "@/components/Testimonials";
import { Venues } from "@/components/Venues";
import { LoadingScreen } from "./LoadingScreen";
import {
  bindHeroParallax,
  initScrollAnimations,
  runHeroEntrance,
} from "./initScrollAnimations";

const INTRO_KEY = "golden-anchor-intro-seen";

function hasSeenIntro() {
  if (typeof window === "undefined") return false;
  return sessionStorage.getItem(INTRO_KEY) === "1";
}

export function HomeMotion() {
  // Keep first paint identical on server + client; sessionStorage is read in useEffect only.
  const [loading, setLoading] = useState(false);
  const [motionReady, setMotionReady] = useState(false);
  const heroRef = useRef<HTMLElement | null>(null);

  const handleLoadComplete = useCallback(() => {
    if (typeof window !== "undefined") {
      sessionStorage.setItem(INTRO_KEY, "1");
    }
    document.body.style.overflow = "";
    setLoading(false);
    setMotionReady(true);
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
    document.body.style.overflow = "";

    if (hasSeenIntro()) {
      setMotionReady(true);
      return;
    }

    setLoading(true);
  }, []);

  useEffect(() => {
    if (!motionReady) return;

    const hero = heroRef.current;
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
      gsap.killTweensOf(hero);
      document.body.style.overflow = "";
    };
  }, [motionReady]);

  return (
    <>
      {loading && <LoadingScreen onComplete={handleLoadComplete} />}
      <Header />
      <main data-motion-main>
        <Hero ref={heroRef} motionReady={motionReady} />
        <About />
        <FeatureCards />
        <Rooms />
        <Dining />
        <Venues />
        <Location />
        <Heritage />
        <Testimonials />
        <CtaBanner />
      </main>
      <Footer />
      <FloatingContact />
      <ScrollToTop />
    </>
  );
}