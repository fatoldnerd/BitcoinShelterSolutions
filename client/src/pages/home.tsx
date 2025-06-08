import { Navigation } from "@/components/navigation";
import { HeroSection } from "@/components/hero-section";
import { StatsSection } from "@/components/stats-section";
import { MissionSection } from "@/components/mission-section";
import { HowItWorksSection } from "@/components/how-it-works-section";
import { DonationSection } from "@/components/donation-section";
import { TransparencySection } from "@/components/transparency-section";
import { GetInvolvedSection } from "@/components/get-involved-section";
import { NewsletterSection } from "@/components/newsletter-section";
import { ContactSection } from "@/components/contact-section";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-soft-white">
      <Navigation />
      <HeroSection />
      <StatsSection />
      <MissionSection />
      <HowItWorksSection />
      <DonationSection />
      <TransparencySection />
      <GetInvolvedSection />
      <NewsletterSection />
      <ContactSection />
      <Footer />
    </div>
  );
}
