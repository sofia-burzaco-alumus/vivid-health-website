import Hero from "@/components/sections/Hero";
import ProblemSolution from "@/components/sections/ProblemSolution";
import HowItWorks from "@/components/sections/HowItWorks";
import Metrics from "@/components/sections/Metrics";
import ProductsOverview from "@/components/sections/ProductsOverview";
import WhyVivid from "@/components/sections/WhyVivid";
import CTABanner from "@/components/sections/CTABanner";

export default function HomePage() {
  return (
    <>
      <Hero />
      <ProblemSolution />
      <HowItWorks />
      <Metrics />
      <ProductsOverview />
      <WhyVivid />
      <CTABanner />
    </>
  );
}
