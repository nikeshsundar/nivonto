import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import LogoCloud from "@/components/LogoCloud";
import HowItWorks from "@/components/HowItWorks";
import AgentTypes from "@/components/AgentTypes";
import Features from "@/components/Features";
import LiveDemo from "@/components/LiveDemo";
import Pricing from "@/components/Pricing";
import FAQ from "@/components/FAQ";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export default function Page() {
  return (
    <main className="relative">
      <Nav />
      <Hero />
      <LogoCloud />
      <HowItWorks />
      <AgentTypes />
      <Features />
      <LiveDemo />
      <Pricing />
      <FAQ />
      <CTA />
      <Footer />
    </main>
  );
}
