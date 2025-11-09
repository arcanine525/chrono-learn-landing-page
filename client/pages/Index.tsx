import Hero from "@/components/landing/Hero";
import ScienceCredibility from "@/components/landing/ScienceCredibility";
import ChromotypeShowcase from "@/components/landing/ChromotypeShowcase";
import Solution from "@/components/landing/Solution";
import SocialProof from "@/components/landing/SocialProof";
import FAQ from "@/components/landing/FAQ";
import FinalCTA from "@/components/landing/FinalCTA";

export default function Index() {
  return (
    <div className="w-full min-h-screen bg-white">
  <Hero />
      <ScienceCredibility />
      <ChromotypeShowcase />
      <Solution />
      <SocialProof />
      <FAQ />
      <FinalCTA />
    </div>
  );
}
