import { HeroSection } from "../components/HeroSection";
import { InterestsSection } from "../components/InterestsSection";
import { JournalSection } from "../components/JournalSection";
import { ProjectsSection } from "../components/ProjectsSection";
import { AboutSection } from "../components/AboutSection";
import { ContactSection } from "../components/ContactSection";

export const Home = () => {
  return (
    <>
      <HeroSection />
      <InterestsSection />
      <JournalSection />
      <ProjectsSection />
      <AboutSection />
      <ContactSection />
    </>
  );
};