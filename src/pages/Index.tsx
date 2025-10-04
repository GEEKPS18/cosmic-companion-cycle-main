import { Hero } from "@/components/Hero";
import { FeaturesSection } from "@/components/FeaturesSection";
import { ResourceMonitor } from "@/components/ResourceMonitor";
import { SpaceSuit } from "@/components/SpaceSuit";
import { CallToAction } from "@/components/CallToAction";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Hero />
      <FeaturesSection />
      <ResourceMonitor />
      <SpaceSuit />
      <CallToAction />
    </div>
  );
};

export default Index;
