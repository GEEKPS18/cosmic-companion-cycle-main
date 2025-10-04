import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { useSearchParams, useNavigate } from "react-router-dom";
import {
  Droplets,
  Zap,
  Wind,
  AlertTriangle,
  Heart,
  Activity,
  Sprout,
  CheckCircle2,
  ArrowLeft,
} from "lucide-react";
import { toast } from "sonner";

interface Task {
  id: string;
  title: string;
  titleAr: string;
  completed: boolean;
  credits: number;
}

interface Item {
  id: string;
  name: string;
  nameAr: string;
  placed: boolean;
  correctPosition: boolean;
}

const Gameplay = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const planet = searchParams.get("planet") || "moon";
  const habitat = searchParams.get("habitat") || "dome";

  const [credits, setCredits] = useState(1000);
  const [resources, setResources] = useState({
    oxygen: 87,
    water: 73,
    energy: 92,
    radiation: 95,
  });

  const [suitStatus, setSuitStatus] = useState({
    heartRate: 72,
    temperature: 36.5,
    ems: 100,
    stress: 25,
  });

  const [tasks, setTasks] = useState<Task[]>([
    { id: "1", title: "Set up water recycling", titleAr: "Set up water recycling", completed: false, credits: 100 },
    { id: "2", title: "Plant microalgae farm", titleAr: "Plant microalgae farm", completed: false, credits: 150 },
    { id: "3", title: "Connect waste system", titleAr: "Connect waste system", completed: false, credits: 120 },
    { id: "4", title: "Calibrate SpaceCompanion", titleAr: "Calibrate SpaceCompanion", completed: false, credits: 80 },
  ]);

  const [items, setItems] = useState<Item[]>([
    { id: "1", name: "Water Filter", nameAr: "Water Filter", placed: false, correctPosition: false },
    { id: "2", name: "Oxygen Generator", nameAr: "Oxygen Generator", placed: false, correctPosition: false },
    { id: "3", name: "Algae Tank", nameAr: "Algae Tank", placed: false, correctPosition: false },
    { id: "4", name: "Waste Processor", nameAr: "Waste Processor", placed: false, correctPosition: false },
  ]);

  const completeTask = (taskId: string) => {
    const task = tasks.find((t) => t.id === taskId);
    if (task && !task.completed) {
      setTasks(tasks.map((t) => (t.id === taskId ? { ...t, completed: true } : t)));
      setCredits(credits + task.credits);
      toast.success(`Task completed! +${task.credits} points`);
    }
  };

  const placeItem = (itemId: string) => {
    const isCorrect = Math.random() > 0.3; // 70% chance of correct placement
    setItems(
      items.map((item) =>
        item.id === itemId ? { ...item, placed: true, correctPosition: isCorrect } : item
      )
    );

    if (isCorrect) {
      toast.success("Correct position! +50 points");
      setCredits(credits + 50);
    } else {
      toast.error("Wrong position! Try again");
    }
  };

  const completedTasks = tasks.filter((t) => t.completed).length;
  const totalTasks = tasks.length;
  const survivalScore = Math.round(
    (resources.oxygen + resources.water + resources.energy + resources.radiation) / 4
  );

  return (
    <div className="min-h-screen py-8 px-4">
      <div className="container mx-auto max-w-7xl">
        {/* Top Bar */}
        <div className="flex items-center justify-between mb-8">
          <Button
            variant="outline"
            onClick={() => navigate("/habitat-selection")}
            className="hover:scale-105 transition-transform"
          >
            <ArrowLeft className="ml-2 h-4 w-4" />
            Back
          </Button>

          <div className="flex items-center gap-4">
            <Badge className="text-lg px-4 py-2 bg-energy/20 text-energy border-energy">
              <Zap className="ml-2 h-4 w-4" />
              {credits} points
            </Badge>
            <Badge className="text-lg px-4 py-2 bg-primary/20 text-primary border-primary">
              Survival: {survivalScore}%
            </Badge>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Left Column - Resources & Suit */}
          <div className="space-y-6">
            {/* Resources Monitor */}
            <Card className="glass-panel">
              <CardHeader>
                <CardTitle className="text-right">Vital Resources</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {[
                  { icon: Wind, label: "Oxygen", value: resources.oxygen, color: "text-oxygen" },
                  { icon: Droplets, label: "Water", value: resources.water, color: "text-water" },
                  { icon: Zap, label: "Energy", value: resources.energy, color: "text-energy" },
                  { icon: AlertTriangle, label: "Protection", value: resources.radiation, color: "text-radiation" },
                ].map((resource) => {
                  const Icon = resource.icon;
                  return (
                    <div key={resource.label} className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className={`text-xl font-bold ${resource.color}`}>{resource.value}%</span>
                        <div className="flex items-center gap-2">
                          <span className="text-sm">{resource.label}</span>
                          <Icon className={`h-4 w-4 ${resource.color}`} />
                        </div>
                      </div>
                      <Progress value={resource.value} className="h-2" />
                    </div>
                  );
                })}
              </CardContent>
            </Card>

            {/* SpaceCompanion Suit */}
            <Card className="glass-panel glow-cyan">
              <CardHeader>
                <CardTitle className="text-right flex items-center justify-between">
                  <Badge className="bg-primary/20 text-primary border-primary">Active</Badge>
                  <span>SpaceCompanion Suit</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-mono">{suitStatus.heartRate} BPM</span>
                  <div className="flex items-center gap-2">
                    <span>Heart Rate</span>
                    <Heart className="h-4 w-4 text-radiation" />
                  </div>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="font-mono">{suitStatus.temperature}°C</span>
                  <div className="flex items-center gap-2">
                    <span>Temperature</span>
                    <Activity className="h-4 w-4 text-energy" />
                  </div>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="font-mono">{suitStatus.ems}%</span>
                  <div className="flex items-center gap-2">
                    <span>EMS System</span>
                    <Zap className="h-4 w-4 text-primary" />
                  </div>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="font-mono">{suitStatus.stress}%</span>
                  <div className="flex items-center gap-2">
                    <span>Stress Level</span>
                    <AlertTriangle className="h-4 w-4 text-accent" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Middle Column - Farm & Items */}
          <div className="space-y-6">
            {/* Space Farm */}
            <Card className="glass-panel glow-green">
              <CardHeader>
                <CardTitle className="text-right flex items-center justify-between">
                  <Sprout className="h-5 w-5 text-oxygen" />
                  <span>Space Farm</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="text-center p-4 bg-accent/10 rounded-lg border border-accent/30">
                  <div className="text-3xl font-bold text-accent mb-2">98%</div>
                  <div className="text-sm text-muted-foreground">Recycling Efficiency</div>
                </div>
                <div className="space-y-2 text-sm text-right">
                  <div className="flex items-center justify-between">
                    <span className="text-oxygen">Active</span>
                    <span>Oxygen Production</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-water">Active</span>
                    <span>Water Purification</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-accent">Active</span>
                    <span>Waste Processing</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-primary">Ready</span>
                    <span>Food Production</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Items Placement */}
            <Card className="glass-panel">
              <CardHeader>
                <CardTitle className="text-right">Items Placement</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {items.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between p-3 bg-card/50 rounded-lg border border-border/50"
                  >
                    <div className="flex items-center gap-2">
                      {item.placed ? (
                        item.correctPosition ? (
                          <CheckCircle2 className="h-5 w-5 text-accent" />
                        ) : (
                          <AlertTriangle className="h-5 w-5 text-radiation" />
                        )
                      ) : (
                        <Button
                          size="sm"
                          onClick={() => placeItem(item.id)}
                          className="hover:scale-105 transition-transform"
                        >
                          Place
                        </Button>
                      )}
                    </div>
                    <span className="text-sm">{item.nameAr}</span>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Right Column - Tasks */}
          <div className="space-y-6">
            <Card className="glass-panel">
              <CardHeader>
                <CardTitle className="text-right flex items-center justify-between">
                  <Badge variant="outline">
                    {completedTasks}/{totalTasks}
                  </Badge>
                  <span>Tasks</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {tasks.map((task) => (
                  <div
                    key={task.id}
                    className={`p-4 rounded-lg border transition-all ${
                      task.completed
                        ? "bg-accent/10 border-accent/30"
                        : "bg-card/50 border-border/50 hover:border-primary/50"
                    }`}
                  >
                    <div className="flex items-start justify-between mb-2">
                      <Badge className="bg-energy/20 text-energy border-energy">
                        +{task.credits}
                      </Badge>
                      <div className="text-right flex-1 mr-3">
                        <div className="font-semibold">{task.titleAr}</div>
                        <div className="text-xs text-muted-foreground">{task.title}</div>
                      </div>
                    </div>
                    {!task.completed ? (
                      <Button
                        size="sm"
                        className="w-full mt-2"
                        onClick={() => completeTask(task.id)}
                      >
                        Complete Task
                      </Button>
                    ) : (
                      <div className="flex items-center justify-center gap-2 text-accent mt-2">
                        <span className="text-sm">Completed</span>
                        <CheckCircle2 className="h-4 w-4" />
                      </div>
                    )}
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Mission Status */}
            <Card className="glass-panel glow-purple">
              <CardHeader>
                <CardTitle className="text-right">Mission Status</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 text-right">
                <div>
                  <div className="text-sm text-muted-foreground mb-1">Planet</div>
                  <div className="font-bold">
                    {planet === "moon" ? "Moon" : planet === "mars" ? "Mars" : "Europa"}
                  </div>
                </div>
                <div>
                  <div className="text-sm text-muted-foreground mb-1">Habitat</div>
                  <div className="font-bold">
                    {habitat === "dome"
                      ? "Dome"
                      : habitat === "underground"
                      ? "Underground"
                      : "Modular"}
                  </div>
                </div>
                <div>
                  <div className="text-sm text-muted-foreground mb-1">Overall Progress</div>
                  <Progress value={(completedTasks / totalTasks) * 100} className="h-3" />
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Gameplay;
