import { SEO } from "../components/SEO";
import { HeroSection } from "../components/HeroSection";
import { InterestsSection } from "../components/InterestsSection";
import { JournalSection } from "../components/JournalSection";
import { ProjectsSection } from "../components/ProjectsSection";
import { AboutSection } from "../components/AboutSection";
import { ContactSection } from "../components/ContactSection";

export const Home = () => {
  return (
    <>
      <SEO
        description="Explore Sarsha Paris's professional journey across e-commerce, software engineering and agriculture, including digital projects, industry insights and continuous learning."
        path="/"
      />

      <HeroSection />
      <InterestsSection />
      <JournalSection />
      <ProjectsSection />
      <AboutSection />
      <ContactSection />
    </>
  );
};