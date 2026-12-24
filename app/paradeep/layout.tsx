import { PropertyProvider } from "@/contexts/PropertyContext";
import { getPropertyContent } from "@/lib/properties";

export default function ParadeepLayout({ children }: { children: React.ReactNode }) {
  const content = getPropertyContent("paradeep");
  return <PropertyProvider value={content}>{children}</PropertyProvider>;
}