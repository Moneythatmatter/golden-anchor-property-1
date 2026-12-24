import {
  Car,
  Coffee,
  Shirt,
  Tv,
  UtensilsCrossed,
  Wifi,
  type LucideIcon,
} from "lucide-react";
const iconMap: Record<string, LucideIcon> = {
  "TV Channels": Tv,
  "Tea & Coffee Maker": Coffee,
  "Room Service": UtensilsCrossed,
  "WiFi Internet": Wifi,
  "Laundry Service": Shirt,
  Parking: Car,
};

export function RoomAmenityIcon({
  label,
  className = "h-7 w-7",
}: {
  label: string;
  className?: string;
}) {
  const Icon = iconMap[label] ?? Wifi;
  return (
    <span className="flex h-12 w-12 items-center justify-center rounded-full border border-gold/25 bg-gold/10 text-gold-dark">
      <Icon className={className} strokeWidth={1.5} aria-hidden />
    </span>
  );
}