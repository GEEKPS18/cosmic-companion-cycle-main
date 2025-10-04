import { Sprout, Droplets, Zap, Shield, Heart, Coins } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const features = [
  {
    icon: Sprout,
    title: "Smart Space Farm",
    description: "Grow microalgae and create a self-sustaining ecosystem producing oxygen, recycling water, and providing nutrition.",
    color: "text-oxygen",
    glow: "glow-green",
  },
  {
    icon: Droplets,
    title: "Life Support Systems",
    description: "Recycle 98% of water and 75% of oxygen. Manage greywater, blackwater, and create closed-loop sustainability.",
    color: "text-water",
    glow: "glow-cyan",
  },
  {
    icon: Shield,
    title: "Radiation Protection",
    description: "Shield against solar radiation and cosmic rays using advanced materials and strategic habitat placement.",
    color: "text-radiation",
  },
  {
    icon: Zap,
    title: "SpaceCompanion Suit",
    description: "Next-gen suit with EMS, haptic feedback, biometric monitoring, VR stress relief, and emergency AED system.",
    color: "text-energy",
  },
  {
    icon: Heart,
    title: "Psychological Wellness",
    description: "Manage stress through VR experiences, simulated social interaction, and habitat customization.",
    color: "text-primary",
  },
  {
    icon: Coins,
    title: "Credits & Progression",
    description: "Earn credits for successful tasks. Unlock new modules, planets, and advanced technologies.",
    color: "text-secondary",
    glow: "glow-purple",
  },
];

export const FeaturesSection = () => {
  return (
    <section className="py-20 px-4 container mx-auto">
      <div className="text-center space-y-4 mb-16">
        <h2 className="text-4xl md:text-5xl font-bold">
          <span className="text-gradient-cyan">Survival</span> Features
        </h2>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          Every detail matters when living beyond Earth
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {features.map((feature, index) => {
          const Icon = feature.icon;
          return (
            <Card 
              key={feature.title}
              className="glass-panel border-border/50 hover:border-primary/50 transition-all duration-300 hover:scale-105"
              style={{
                animationDelay: `${index * 100}ms`,
              }}
            >
              <CardHeader>
                <div className={`w-12 h-12 rounded-lg bg-card flex items-center justify-center mb-4 ${feature.glow || ''}`}>
                  <Icon className={`h-6 w-6 ${feature.color}`} />
                </div>
                <CardTitle className="text-xl">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base">
                  {feature.description}
                </CardDescription>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </section>
  );
};
