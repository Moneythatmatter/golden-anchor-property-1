import type { Metadata } from "next";
import { ContactPage } from "@/components/ContactPage";
import { FloatingContact } from "@/components/FloatingContact";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { ScrollToTop } from "@/components/ScrollToTop";
import { site } from "@/lib/content";

export const metadata: Metadata = {
  title: `Contact | ${site.name}`,
  description: `Contact ${site.name} in Puri for room bookings, events, and enquiries.`,
};

export default function ContactRoute() {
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