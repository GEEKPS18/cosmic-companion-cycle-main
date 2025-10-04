import { Button } from "@/components/ui/button";
import { Rocket, Users, Book } from "lucide-react";

export const CallToAction = () => {
  return (
    <section className="py-20 px-4 container mx-auto">
      <div className="glass-panel p-12 rounded-2xl text-center space-y-8 max-w-4xl mx-auto glow-purple">
        <div className="space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold">
            Ready to <span className="text-gradient-cyan">Survive</span> Space?
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Join thousands of players learning what it takes to thrive beyond Earth. 
            Every choice matters. Every resource counts. Your mission awaits.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button 
            size="lg" 
            className="text-lg px-8 py-6 glow-cyan hover:scale-105 transition-transform"
            onClick={() => window.location.href = '/planet-selection'}
          >
            <Rocket className="mr-2 h-5 w-5" />
            Launch Solo Mission
          </Button>
          <Button 
            size="lg" 
            variant="secondary"
            className="text-lg px-8 py-6 glow-purple hover:scale-105 transition-transform"
          >
            <Users className="mr-2 h-5 w-5" />
            Multiplayer Hub
          </Button>
          <Button 
            size="lg" 
            variant="outline"
            className="text-lg px-8 py-6 hover:scale-105 transition-transform"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            <Book className="mr-2 h-5 w-5" />
            Learn More
          </Button>
        </div>

        <div className="pt-8 border-t border-border/50">
          <p className="text-sm text-muted-foreground">
            Space Survival Simulation combines real NASA-inspired science with engaging gameplay. 
            Learn about sustainable living – not just for space, but for Earth too.
          </p>
        </div>
      </div>
    </section>
  );
};
