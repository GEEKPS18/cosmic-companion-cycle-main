import { Progress } from "@/components/ui/progress";
import { Droplets, Zap, Wind, AlertTriangle } from "lucide-react";

interface Resource {
  name: string;
  value: number;
  icon: any;
  color: string;
  unit: string;
}

const resources: Resource[] = [
  { name: "Oxygen", value: 87, icon: Wind, color: "text-oxygen", unit: "%" },
  { name: "Water", value: 73, icon: Droplets, color: "text-water", unit: "%" },
  { name: "Energy", value: 92, icon: Zap, color: "text-energy", unit: "kW" },
  { name: "Radiation Shield", value: 95, icon: AlertTriangle, color: "text-radiation", unit: "%" },
];

export const ResourceMonitor = () => {
  return (
    <section className="py-20 px-4 container mx-auto">
      <div className="text-center space-y-4 mb-16">
        <h2 className="text-4xl md:text-5xl font-bold">
          Resource <span className="text-gradient-purple">Management</span>
        </h2>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          Monitor vital systems in real-time
        </p>
      </div>

      <div className="glass-panel p-8 rounded-xl max-w-4xl mx-auto">
        <div className="space-y-6">
          {resources.map((resource) => {
            const Icon = resource.icon;
            const isLow = resource.value < 50;
            const isCritical = resource.value < 25;
            
            return (
              <div key={resource.name} className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-lg bg-card flex items-center justify-center ${isLow ? 'animate-glow-pulse' : ''}`}>
                      <Icon className={`h-5 w-5 ${resource.color}`} />
                    </div>
                    <span className="font-medium text-lg">{resource.name}</span>
                  </div>
                  <span className={`text-xl font-bold ${resource.color}`}>
                    {resource.value}{resource.unit}
                  </span>
                </div>
                <Progress 
                  value={resource.value} 
                  className={`h-3 ${isCritical ? '[&>div]:bg-destructive' : isLow ? '[&>div]:bg-energy' : ''}`}
                />
              </div>
            );
          })}
        </div>

        <div className="mt-8 p-4 bg-card/50 rounded-lg border border-accent/30">
          <p className="text-sm text-center text-muted-foreground">
            <span className="text-accent font-semibold">Status:</span> All systems operational. 
            Life support recycling at 98% efficiency.
          </p>
        </div>
      </div>
    </section>
  );
};
