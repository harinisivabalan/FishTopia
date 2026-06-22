import { Card } from "@/components/ui/card";
import { Thermometer, Droplets, Wind, Gauge } from "lucide-react";

const Dashboard = () => {
  const metrics = [
    { label: "Temperature", value: "24.5°C", icon: Thermometer, status: "normal", color: "text-primary" },
    { label: "pH Level", value: "7.2", icon: Droplets, status: "normal", color: "text-accent" },
    { label: "Oxygen", value: "8.2 mg/L", icon: Wind, status: "good", color: "text-emerald-500" },
    { label: "Pressure", value: "1013 hPa", icon: Gauge, status: "normal", color: "text-blue-500" },
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-8 animate-fade-in">Live Dashboard</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {metrics.map((metric, index) => {
          const Icon = metric.icon;
          return (
            <Card 
              key={metric.label} 
              className="p-6 shadow-card hover:shadow-glow transition-smooth animate-slide-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="flex items-center justify-between mb-4">
                <Icon className={`h-8 w-8 ${metric.color}`} />
                <span className="h-3 w-3 rounded-full bg-emerald-500 animate-pulse" />
              </div>
              <h3 className="text-sm text-muted-foreground mb-2">{metric.label}</h3>
              <p className="text-3xl font-bold">{metric.value}</p>
            </Card>
          );
        })}
      </div>
    </div>
  );
};

export default Dashboard;
