import { FloatingContact } from "../FloatingContact";
import { ScrollToTop } from "../ScrollToTop";
import { GroupMotionEffects } from "./GroupMotionEffects";
import { AboutPage } from "./AboutPage";
import { BlogPage } from "./BlogPage";
import { DiningExperiences } from "./DiningExperiences";
import { GroupContactPage } from "./GroupContactPage";
import { GroupFooter } from "./GroupFooter";
import { GroupHeader } from "./GroupHeader";
import { GroupTestimonials } from "./GroupTestimonials";
import { Hero } from "./Hero";
import { Legacy } from "./Legacy";
import { Properties } from "./Properties";
import { StayKinds } from "./StayKinds";

export type GroupPage = "home" | "about" | "contact" | "blog";

type GroupHomeProps = {
  page?: GroupPage;
  /** @deprecated use page="about" */
  showAboutPage?: boolean;
};

function GroupPageMain({ page }: { page: GroupPage }) {
  switch (page) {
    case "about":
      return <AboutPage />;
    case "contact":
      return <GroupContactPage />;
    case "blog":
      return <BlogPage />;
    default:
      return (
        <>
          <Hero />
          <Legacy />
          <Properties />
          <StayKinds />
          <DiningExperiences />
          <GroupTestimonials />
        </>
      );
  }
}

export function GroupHome({ page = "home", showAboutPage = false }: GroupHomeProps) {
  const resolved: GroupPage = showAboutPage ? "about" : page;

  if (resolved !== "home") {
    return (
      <>
        <GroupHeader />
        <main data-motion-main>
          <GroupMotionEffects />
          <GroupPageMain page={resolved} />
        </main>
        <GroupFooter />
        <FloatingContact contacts="group" />
        <ScrollToTop />
      </>
    );
  }

  return (
    <>
      <GroupHeader />
      <main data-motion-main>
        <GroupMotionEffects />
        <GroupPageMain page="home" />
      </main>
      <GroupFooter />
      <FloatingContact contacts="group" />
      <ScrollToTop />
    </>
  );
}