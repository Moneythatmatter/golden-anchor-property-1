import type { Metadata } from "next";
import { ContactPage } from "@/components/ContactPage";
import { FloatingContact } from "@/components/FloatingContact";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { ScrollToTop } from "@/components/ScrollToTop";
import { propertyContactMetadata } from "@/lib/properties/metadata";

export const metadata: Metadata = propertyContactMetadata("dhamara");

export default function DhamaraContactPage() {
  return (
    <>
      <Header />
      <ContactPage />
      <Footer />
      <FloatingContact />
      <ScrollToTop />
    </>
  );
}