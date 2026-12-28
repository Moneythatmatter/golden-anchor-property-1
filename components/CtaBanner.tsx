"use client";

import { usePropertyContent } from "@/contexts/PropertyContext";
import { PropertyPageCta } from "./PropertyPageCta";

export function CtaBanner() {
  const { ctaBanner } = usePropertyContent();

  return (
    <PropertyPageCta
      id="book"
      title={ctaBanner.title}
      titleAccent={ctaBanner.titleAccent}
      line1={ctaBanner.line1}
      line2={ctaBanner.line2}
      primaryCta={ctaBanner.primaryCta}
      secondaryCta={ctaBanner.secondaryCta}
    />
  );
}