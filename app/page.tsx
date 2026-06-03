import { AcademySection } from "@/components/sections/AcademySection";
import { ContactSection } from "@/components/sections/ContactSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { JamNightsSection } from "@/components/sections/JamNightsSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { TrustBanner } from "@/components/sections/TrustBanner";
import { LiquidBackground } from "@/components/animations/LiquidBackground";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";

export default function HomePage() {
  return (
    <main className="relative min-h-screen bg-slate-950">
      <LiquidBackground />
      <Navbar />
      <HeroSection />
      <TrustBanner />
      <ServicesSection />
      <AcademySection />
      <JamNightsSection />
      <ContactSection />
      <Footer />
    </main>
  );
}
