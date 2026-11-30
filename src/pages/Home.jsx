
import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";
import { HeroSection } from "../components/HeroSection";
import { InterestsSection } from "../components/InterestsSection";
import { JournalSection } from "../components/JournalSection";


export const Home = () => {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">

      <Navbar />

      <main>
        <HeroSection />
        <InterestsSection />
        <JournalSection />
      </main>

      <Footer />

    </div>
  );
};
