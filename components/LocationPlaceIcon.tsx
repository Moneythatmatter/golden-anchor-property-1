import {
  Anchor,
  Bus,
  MapPin,
  Plane,
  TrainFront,
  Waves,
  type LucideIcon,
} from "lucide-react";

const iconMap: Record<string, LucideIcon> = {
  "Paradip Port": Anchor,
  "Dhamra Port": Anchor,
  "Sea Beach": Waves,
  "Paradeep Beach": Waves,
  "Paradeep Sea Beach": Waves,
  "Paradeep Lighthouse": MapPin,
  "Marine Aquarium": MapPin,
  "Railway Station": TrainFront,
  "Paradeep Railway Station": TrainFront,
  "Bus Stand": Bus,
  "Paradeep Port Trust Bus Stand": Bus,
  "Dhamra Bus Stand": Bus,
  Airport: Plane,
  "Bhubaneswar Airport": Plane,
  "Biju Patnaik International Airport, Bhubaneswar": Plane,
};

export function LocationPlaceIcon({ place }: { place: string }) {
  const Icon = iconMap[place] ?? MapPin;

  return (
    <span className="mx-auto mb-4 flex h-11 w-11 items-center justify-center rounded-full border border-gold/30 bg-gold/10 text-gold-light">
      <Icon className="h-5 w-5" strokeWidth={1.5} aria-hidden />
    </span>
  );
}