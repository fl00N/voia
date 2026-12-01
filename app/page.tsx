import { Faq } from "@/components/home/faq";
import { FinalCta } from "@/components/home/final-cta";
import { Hero } from "@/components/home/hero";
import { HowItWorks } from "@/components/home/how-it-works";
import { Menu } from "@/components/home/menu";
import { SiteFooter } from "@/components/home/site-footer";
import { SiteHeader } from "@/components/home/site-header";
import { VoiceSection } from "@/components/home/voice-section";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main className="flex-1">
        <Hero />
        <Menu />
        <HowItWorks />
        <VoiceSection />
        <Faq />
        <FinalCta />
      </main>
      <SiteFooter />
    </>
  );
}
