import {
  Coffee,
  Refrigerator,
  Shirt,
  Tv,
  UtensilsCrossed,
  Wifi,
  type LucideIcon,
} from "lucide-react";
import type { roomAmenities } from "@/lib/content";

const iconMap: Record<(typeof roomAmenities)[number], LucideIcon> = {
  "TV Channels": Tv,
  "Tea & Coffee Maker": Coffee,
  "Mini Fridge": Refrigerator,
  "WiFi Internet": Wifi,
  "Laundry Service": Shirt,
  "Room Dining": UtensilsCrossed,
};

export function RoomAmenityIcon({
  label,
  className = "h-7 w-7",
}: {
  label: (typeof roomAmenities)[number];
  className?: string;
}) {
  const Icon = iconMap[label] ?? Wifi;
  return (
    <span className="flex h-12 w-12 items-center justify-center rounded-full border border-gold/25 bg-gold/10 text-gold-dark">
      <Icon className={className} strokeWidth={1.5} aria-hidden />
    </span>
  );
}