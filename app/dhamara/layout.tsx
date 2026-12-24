import { PropertyProvider } from "@/contexts/PropertyContext";
import { getPropertyContent } from "@/lib/properties";

export default function DhamaraLayout({ children }: { children: React.ReactNode }) {
  const content = getPropertyContent("dhamara");
  return <PropertyProvider value={content}>{children}</PropertyProvider>;
}