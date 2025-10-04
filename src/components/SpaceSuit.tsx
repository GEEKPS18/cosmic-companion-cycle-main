import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Activity, Headphones, Heart, Shield, Zap } from "lucide-react";
import astronautSuit from "@/assets/astronaut-suit.jpg";

const suitFeatures = [
  { icon: Zap, label: "EMS System", description: "Muscle maintenance in zero-G" },
  { icon: Activity, label: "Biometric Sensors", description: "Real-time health monitoring" },
  { icon: Headphones, label: "VR & Haptic", description: "Stress relief & interaction" },
  { icon: Heart, label: "Emergency AED", description: "Automated medical response" },
  { icon: Shield, label: "Radiation Shield", description: "Protection against cosmic rays" },
];

export const SpaceSuit = () => {
  return (
    <section className="py-20 px-4 container mx-auto">
      <div className="grid lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
        <div className="space-y-6 order-2 lg:order-1">
          <div className="space-y-4">
            <Badge className="bg-secondary/20 text-secondary border-secondary">
              Next-Gen Technology
            </Badge>
            <h2 className="text-4xl md:text-5xl font-bold">
              <span className="text-gradient-purple">SpaceCompanion</span>
              <br />
              Survival Suit
            </h2>
            <p className="text-lg text-muted-foreground">
              More than protection – your personal companion in space. Designed to maintain health, 
              performance, and mental wellness in the most extreme environment.
            </p>
          </div>

          <div className="space-y-4">
            {suitFeatures.map((feature) => {
              const Icon = feature.icon;
              return (
                <Card key={feature.label} className="glass-panel border-border/50 hover:border-primary/30 transition-colors">
                  <CardHeader className="pb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-card flex items-center justify-center glow-cyan">
                        <Icon className="h-5 w-5 text-primary" />
                      </div>
                      <CardTitle className="text-base">{feature.label}</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent className="pt-0 pl-16">
                    <CardDescription>{feature.description}</CardDescription>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        <div className="order-1 lg:order-2">
          <div className="relative">
            <div className="absolute inset-0 bg-primary/20 rounded-2xl blur-3xl"></div>
            <img 
              src={astronautSuit} 
              alt="SpaceCompanion Suit" 
              className="relative rounded-2xl border-2 border-primary/30 glow-cyan"
            />
          </div>
        </div>
      </div>
    </section>
  );
};
