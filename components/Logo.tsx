"use client";

import Image from "next/image";
import { useOptionalPropertyContent } from "@/contexts/PropertyContext";
import { siteLogo } from "@/lib/brand";

type LogoProps = {
  variant?: "header" | "footer";
  /** @deprecated Logo is shared across group and property pages */
  brand?: "group" | "property";
};

type LogoAsset = {
  src: string;
  alt: string;
  width: number;
  height: number;
  headerScale?: number;
};

export function Logo({ variant = "header" }: LogoProps) {
  const property = useOptionalPropertyContent();
  const footer = variant === "footer";
  const usePropertyLogo = !footer && property?.site.logo;
  const logo: LogoAsset = usePropertyLogo ? property.site.logo! : siteLogo;
  const headerScale = footer ? 1 : (logo.headerScale ?? 1);

  const imageClass = footer ? "logo-footer" : "logo-header";

  return (
    <span
      className={footer ? "inline-flex shrink-0 items-center" : "logo-header-slot"}
    >
      <Image
        src={logo.src}
        alt={logo.alt}
        width={logo.width}
        height={logo.height}
        className={imageClass}
        style={
          !footer && headerScale !== 1
            ? {
                transform: `scale(${headerScale})`,
                transformOrigin: "left center",
              }
            : undefined
        }
        priority={!footer}
      />
      <span className="sr-only">{logo.alt}</span>
    </span>
  );
}