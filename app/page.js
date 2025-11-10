import Navigation from "./components/Navigation";
import Hero from "./components/Hero";
import ExperienceTimeline from "./components/ExperienceTimeline";
import ProjectsShowcase from "./components/ProjectsShowcase";
import TechStack from "./components/TechStack";
import ProcessArchitect from "./components/ProcessArchitect";
import HighlightsMosaic from "./components/HighlightsMosaic";
import CallToAction from "./components/CallToAction";
import SiteFooter from "./components/SiteFooter";

export default function Home() {
  return (
    <main className="page-shell">
      <Navigation />
      <Hero />
      <ProjectsShowcase />
      <HighlightsMosaic />
      <ExperienceTimeline />
      <TechStack />
      <ProcessArchitect />
      <CallToAction />
      <SiteFooter />
    </main>
  );
}
