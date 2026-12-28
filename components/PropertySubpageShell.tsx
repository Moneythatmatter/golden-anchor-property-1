import type { ReactNode } from "react";
import { FloatingContact } from "./FloatingContact";
import { Footer } from "./Footer";
import { Header } from "./Header";
import { ScrollToTop } from "./ScrollToTop";

/** Shared chrome for property subpages (rooms, dining, about, contact). */
export function PropertySubpageShell({ children }: { children: ReactNode }) {
  return (
    <>
      <Header />
      {children}
      <Footer />
      <FloatingContact />
      <ScrollToTop />
    </>
  );
}