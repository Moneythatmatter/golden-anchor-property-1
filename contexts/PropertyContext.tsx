"use client";

import { createContext, useContext, type ReactNode } from "react";
import type { PropertyContent } from "@/lib/properties";

const PropertyContext = createContext<PropertyContent | null>(null);

export function PropertyProvider({
  value,
  children,
}: {
  value: PropertyContent;
  children: ReactNode;
}) {
  return (
    <PropertyContext.Provider value={value}>{children}</PropertyContext.Provider>
  );
}

export function usePropertyContent(): PropertyContent {
  const ctx = useContext(PropertyContext);
  if (!ctx) {
    throw new Error("usePropertyContent must be used within PropertyProvider");
  }
  return ctx;
}

export function useOptionalPropertyContent(): PropertyContent | null {
  return useContext(PropertyContext);
}