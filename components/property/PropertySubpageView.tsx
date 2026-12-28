"use client";

import type { ComponentType } from "react";
import { PropertyAboutPage } from "@/components/PropertyAboutPage";
import { PropertyDiningPage } from "@/components/PropertyDiningPage";
import { PropertyRoomsPage } from "@/components/PropertyRoomsPage";
import { PropertyDiscoverPage } from "@/components/PropertyDiscoverPage";
import { PropertyVenuesPage } from "@/components/PropertyVenuesPage";

export type PropertySubpageVariant =
  | "rooms"
  | "dining"
  | "about"
  | "venues"
  | "discover";

const views: Record<PropertySubpageVariant, ComponentType> = {
  rooms: PropertyRoomsPage,
  dining: PropertyDiningPage,
  about: PropertyAboutPage,
  venues: PropertyVenuesPage,
  discover: PropertyDiscoverPage,
};

export function PropertySubpageView({ variant }: { variant: PropertySubpageVariant }) {
  const View = views[variant];
  return <View />;
}