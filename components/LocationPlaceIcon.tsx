import {
  Bus,
  Landmark,
  Plane,
  Sun,
  TrainFront,
  Waves,
  type LucideIcon,
} from "lucide-react";
import type { distances } from "@/lib/content";

const iconMap: Record<(typeof distances)[number]["place"], LucideIcon> = {
  "Lord Jagannath Temple": Landmark,
  "Sea Beach": Waves,
  "Railway Station": TrainFront,
  "Bus Stand": Bus,
  Airport: Plane,
  "Konark Sun Temple": Sun,
};

export function LocationPlaceIcon({
  place,
}: {
  place: (typeof distances)[number]["place"];
}) {
  const Icon = iconMap[place] ?? Landmark;

  return (
    <span className="mx-auto mb-4 flex h-11 w-11 items-center justify-center rounded-full border border-gold/30 bg-gold/10 text-gold-light">
      <Icon className="h-5 w-5" strokeWidth={1.5} aria-hidden />
    </span>
  );
}