import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Home, Users, Zap } from "lucide-react";
import { useNavigate, useSearchParams } from "react-router-dom";
import habitatDome from "@/assets/habitat-dome.jpg";
import habitatUnderground from "@/assets/habitat-underground.jpg";
import habitatModular from "@/assets/habitat-modular.jpg";

interface Habitat {
  id: string;
  name: string;
  nameAr: string;
  image: string;
  description: string;
  descriptionAr: string;
  capacity: number;
  cost: number;
  features: string[];
  featuresAr: string[];
}

const habitats: Habitat[] = [
  {
    id: "dome",
    name: "Dome Habitat",
    nameAr: "Dome Habitat",
    image: habitatDome,
    description: "Transparent dome with panoramic views",
    descriptionAr: "Transparent dome with panoramic views",
    capacity: 4,
    cost: 5000,
    features: ["Solar panels", "Large windows", "Easy construction"],
    featuresAr: ["Solar panels", "Large windows", "Easy construction"],
  },
  {
    id: "underground",
    name: "Underground Base",
    nameAr: "Underground Base",
    image: habitatUnderground,
    description: "Protected from radiation and impacts",
    descriptionAr: "Protected from radiation and impacts",
    capacity: 6,
    cost: 8000,
    features: ["Radiation shield", "Stable temperature", "Extra storage"],
    featuresAr: ["Radiation shield", "Stable temperature", "Extra storage"],
  },
  {
    id: "modular",
    name: "Modular Station",
    nameAr: "Modular Station",
    image: habitatModular,
    description: "Expandable and customizable",
    descriptionAr: "Expandable and customizable",
    capacity: 8,
    cost: 12000,
    features: ["Expandable", "Multiple rooms", "Advanced systems"],
    featuresAr: ["Expandable", "Multiple rooms", "Advanced systems"],
  },
];

const HabitatSelection = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const selectedPlanet = searchParams.get("planet") || "moon";

  return (
    <div className="min-h-screen py-20 px-4">
      <div className="container mx-auto max-w-7xl">
        {/* Header */}
        <div className="text-center space-y-4 mb-16 animate-in fade-in slide-in-from-top duration-1000">
          <Badge className="bg-primary/20 text-primary border-primary text-lg px-4 py-2">
            {selectedPlanet === "moon" ? "Moon" : selectedPlanet === "mars" ? "Mars" : "Europa"}
          </Badge>
          <h1 className="text-5xl md:text-6xl font-bold">
            Choose Your <span className="text-gradient-purple">Habitat</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            The habitat shape affects your gameplay. Choose the design that suits your strategy.
          </p>
        </div>

        {/* Habitats Grid */}
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {habitats.map((habitat, index) => (
            <Card
              key={habitat.id}
              className="glass-panel border-border/50 hover:border-secondary/50 transition-all duration-300 hover:scale-105 group overflow-hidden"
              style={{
                animationDelay: `${index * 150}ms`,
              }}
            >
              {/* Habitat Image */}
              <div className="relative h-56 overflow-hidden">
                <img
                  src={habitat.image}
                  alt={habitat.nameAr}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent"></div>
              </div>

              <CardHeader>
                <CardTitle className="text-2xl text-right">
                  {habitat.nameAr}
                </CardTitle>
                <CardDescription className="text-base text-right">
                  {habitat.descriptionAr}
                </CardDescription>
              </CardHeader>

              <CardContent className="space-y-4">
                {/* Stats */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="glass-panel p-3 rounded-lg text-center">
                    <Users className="h-5 w-5 text-primary mx-auto mb-1" />
                    <div className="text-sm text-muted-foreground">Capacity</div>
                    <div className="text-lg font-bold">{habitat.capacity}</div>
                  </div>
                  <div className="glass-panel p-3 rounded-lg text-center">
                    <Zap className="h-5 w-5 text-energy mx-auto mb-1" />
                    <div className="text-sm text-muted-foreground">Cost</div>
                    <div className="text-lg font-bold">{habitat.cost}</div>
                  </div>
                </div>

                {/* Features */}
                <div className="space-y-2">
                  <div className="text-sm font-semibold text-right">Features:</div>
                  <ul className="space-y-1 text-right">
                    {habitat.featuresAr.map((feature, i) => (
                      <li key={i} className="text-sm text-muted-foreground flex items-center justify-end gap-2">
                        <span>{feature}</span>
                        <div className="w-1.5 h-1.5 rounded-full bg-accent"></div>
                      </li>
                    ))}
                  </ul>
                </div>

                <Button
                  className="w-full glow-purple hover:scale-105 transition-transform"
                  onClick={() =>
                    navigate(`/gameplay?planet=${selectedPlanet}&habitat=${habitat.id}`)
                  }
                >
                  Start Mission
                  <ArrowRight className="mr-2 h-4 w-4" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Back Button */}
        <div className="text-center">
          <Button
            variant="outline"
            onClick={() => navigate("/planet-selection")}
            className="hover:scale-105 transition-transform"
          >
            Back to Planet Selection
          </Button>
        </div>
      </div>
    </div>
  );
};

export default HabitatSelection;
