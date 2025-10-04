import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Thermometer, Zap, Droplets, Shield } from "lucide-react";
import { useNavigate } from "react-router-dom";
import marsPlanet from "@/assets/planet-mars.jpg";
import moonPlanet from "@/assets/planet-moon.jpg";
import europaPlanet from "@/assets/planet-europa.jpg";

interface Planet {
  id: string;
  name: string;
  nameAr: string;
  image: string;
  description: string;
  descriptionAr: string;
  difficulty: "Easy" | "Medium" | "Hard";
  temperature: string;
  gravity: string;
  radiation: string;
  waterAvailability: string;
  color: string;
}

const planets: Planet[] = [
  {
    id: "moon",
    name: "Moon",
    nameAr: "Moon",
    image: moonPlanet,
    description: "Earth's natural satellite - perfect for beginners",
    descriptionAr: "Earth's natural satellite - perfect for beginners",
    difficulty: "Easy",
    temperature: "-173°C to 127°C",
    gravity: "0.165g",
    radiation: "Medium",
    waterAvailability: "Ice at poles",
    color: "text-muted-foreground",
  },
  {
    id: "mars",
    name: "Mars",
    nameAr: "Mars",
    image: marsPlanet,
    description: "The Red Planet - balanced challenge",
    descriptionAr: "The Red Planet - balanced challenge",
    difficulty: "Medium",
    temperature: "-125°C to 20°C",
    gravity: "0.38g",
    radiation: "High",
    waterAvailability: "Subsurface ice",
    color: "text-energy",
  },
  {
    id: "europa",
    name: "Europa",
    nameAr: "Europa",
    image: europaPlanet,
    description: "Jupiter's icy moon - extreme survival",
    descriptionAr: "Jupiter's icy moon - extreme survival",
    difficulty: "Hard",
    temperature: "-160°C",
    gravity: "0.134g",
    radiation: "Very High",
    waterAvailability: "Ocean beneath ice",
    color: "text-water",
  },
];

const PlanetSelection = () => {
  const navigate = useNavigate();

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "Easy":
        return "bg-accent/20 text-accent border-accent";
      case "Medium":
        return "bg-energy/20 text-energy border-energy";
      case "Hard":
        return "bg-radiation/20 text-radiation border-radiation";
      default:
        return "bg-primary/20 text-primary border-primary";
    }
  };

  return (
    <div className="min-h-screen py-20 px-4">
      <div className="container mx-auto max-w-7xl">
        {/* Header */}
        <div className="text-center space-y-4 mb-16 animate-in fade-in slide-in-from-top duration-1000">
          <h1 className="text-5xl md:text-6xl font-bold">
            Choose Your <span className="text-gradient-cyan">Planet</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Each planet has its own challenges. Choose wisely - your decision will determine your survival level.
          </p>
        </div>

        {/* Planets Grid */}
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {planets.map((planet, index) => (
            <Card
              key={planet.id}
              className="glass-panel border-border/50 hover:border-primary/50 transition-all duration-300 hover:scale-105 group overflow-hidden"
              style={{
                animationDelay: `${index * 150}ms`,
              }}
            >
              {/* Planet Image */}
              <div className="relative h-64 overflow-hidden">
                <img
                  src={planet.image}
                  alt={planet.nameAr}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent"></div>
                <Badge className={`absolute top-4 right-4 ${getDifficultyColor(planet.difficulty)}`}>
                  {planet.difficulty}
                </Badge>
              </div>

              <CardHeader>
                <CardTitle className="text-2xl flex items-center justify-between">
                  <span className={planet.color}>{planet.nameAr}</span>
                  <span className="text-base text-muted-foreground">{planet.name}</span>
                </CardTitle>
                <CardDescription className="text-base text-right">
                  {planet.descriptionAr}
                </CardDescription>
              </CardHeader>

              <CardContent className="space-y-4">
                {/* Stats */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Temperature</span>
                    <div className="flex items-center gap-2">
                      <Thermometer className="h-4 w-4 text-energy" />
                      <span className="font-mono">{planet.temperature}</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Gravity</span>
                    <div className="flex items-center gap-2">
                      <Zap className="h-4 w-4 text-primary" />
                      <span className="font-mono">{planet.gravity}</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Radiation</span>
                    <div className="flex items-center gap-2">
                      <Shield className="h-4 w-4 text-radiation" />
                      <span>{planet.radiation}</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Water</span>
                    <div className="flex items-center gap-2">
                      <Droplets className="h-4 w-4 text-water" />
                      <span>{planet.waterAvailability}</span>
                    </div>
                  </div>
                </div>

                <Button
                  className="w-full glow-cyan hover:scale-105 transition-transform"
                  onClick={() => navigate(`/habitat-selection?planet=${planet.id}`)}
                >
                  Choose {planet.nameAr}
                  <ArrowRight className="mr-2 h-4 w-4" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Info Box */}
        <div className="glass-panel p-6 rounded-xl max-w-3xl mx-auto">
          <p className="text-center text-muted-foreground">
            💡 <span className="text-accent font-semibold">Tip:</span> Each planet requires a different survival strategy. 
            Start with the Moon if this is your first time in space!
          </p>
        </div>
      </div>
    </div>
  );
};

export default PlanetSelection;
