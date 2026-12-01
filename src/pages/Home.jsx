
import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";
import { HeroSection } from "../components/HeroSection";
import { InterestsSection } from "../components/InterestsSection";
import { JournalSection } from "../components/JournalSection";
import { ProjectsSection } from "../components/ProjectsSection";
import { AboutSection } from "../components/AboutSection";
import { ContactSection } from "../components/ContactSection";


export const Home = () => {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">

      <Navbar />

      <main>
        <HeroSection />
        <InterestsSection />
        <JournalSection />
        <ProjectsSection />
        <AboutSection />
        <ContactSection />

      </main>

      <Footer />

    </div>
  );
};
