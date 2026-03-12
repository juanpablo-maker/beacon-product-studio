import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { CapabilitiesSection } from "@/components/CapabilitiesSection";
import { ServicesSection } from "@/components/ServicesSection";
import { WhyBeaconSection } from "@/components/WhyBeaconSection";
import { ProcessSection } from "@/components/ProcessSection";
import { CTASection } from "@/components/CTASection";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="main-content" tabIndex={-1}>
        <Hero />
        <CapabilitiesSection />
        <ServicesSection />
        <WhyBeaconSection />
        <ProcessSection />
        <CTASection />
        <Footer />
      </main>
    </>
  );
}
