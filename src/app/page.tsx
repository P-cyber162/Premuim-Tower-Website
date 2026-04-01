import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import HeroSection from "@/components/home/HeroSection";
import HighlightsStrip from "@/components/home/HighlightsStrip";
import RoomsSection from "@/components/home/RoomsSection";
import StatsStrip from "@/components/home/StatsStrip";
import TestimonialsSection from "@/components/home/TestimonialsSection";
import CtaBanner from "@/components/home/CtaBanner";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <HighlightsStrip />
        <RoomsSection />
        <StatsStrip />
        <TestimonialsSection />
        <CtaBanner />
      </main>
      <Footer />
    </>
  );
}
