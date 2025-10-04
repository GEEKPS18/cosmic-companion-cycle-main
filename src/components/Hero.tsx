import { Button } from "@/components/ui/button";
import { Rocket, Users } from "lucide-react";
import spaceHero from "@/assets/space-hero.jpg";

export const Hero = () => {
  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${spaceHero})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/50 to-background"></div>
      </div>

      {/* Floating particles effect */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-primary rounded-full animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 6}s`,
              animationDuration: `${6 + Math.random() * 4}s`,
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center space-y-8">
        <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-1000">
          <h1 className="text-6xl md:text-8xl font-bold tracking-tight">
            <span className="text-gradient-cyan">Space Survival</span>
            <br />
            <span className="text-gradient-purple">Simulation</span>
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto">
            Experience what it takes to live beyond Earth. Design habitats, manage resources, 
            and build sustainable ecosystems in deep space.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-300">
          <Button
            size="lg"
            className="text-lg px-8 py-6 glow-cyan hover:scale-105 transition-transform"
            onClick={() => window.location.href = '/planet-selection'}
          >
            <Rocket className="mr-2 h-5 w-5" />
            Start Solo Mission
          </Button>
          <Button
            size="lg"
            variant="secondary"
            className="text-lg px-8 py-6 glow-purple hover:scale-105 transition-transform"
          >
            <Users className="mr-2 h-5 w-5" />
            Join Multiplayer
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="text-lg px-8 py-6 hover:scale-105 transition-transform"
            onClick={() => window.location.href = 'https://starbound-settlers.lovable.app/'}
          >
            Go To Game Simulation
          </Button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto pt-12 animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-500">
          {[
            { label: "Planets", value: "12+" },
            { label: "Habitat Modules", value: "50+" },
            { label: "Active Players", value: "10K+" },
            { label: "Survival Rate", value: "67%" },
          ].map((stat) => (
            <div key={stat.label} className="glass-panel p-6 rounded-lg">
              <div className="text-3xl md:text-4xl font-bold text-primary mb-2">
                {stat.value}
              </div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
