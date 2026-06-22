import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { AlertTriangle, Info, CheckCircle } from "lucide-react";

const Notifications = () => {
  const alerts = [
    { type: "critical", message: "Temperature spike detected", icon: AlertTriangle, time: "2 min ago" },
    { type: "warning", message: "pH level slightly elevated", icon: Info, time: "15 min ago" },
    { type: "normal", message: "All systems operating normally", icon: CheckCircle, time: "1 hour ago" },
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-8 animate-fade-in">Notification Center</h1>
      
      <div className="space-y-4">
        {alerts.map((alert, index) => {
          const Icon = alert.icon;
          return (
            <Card key={index} className="p-6 shadow-card animate-slide-up" style={{ animationDelay: `${index * 100}ms` }}>
              <div className="flex items-center gap-4">
                <Icon className={`h-6 w-6 ${alert.type === 'critical' ? 'text-destructive animate-pulse' : alert.type === 'warning' ? 'text-warning' : 'text-success'}`} />
                <div className="flex-1">
                  <p className="font-medium">{alert.message}</p>
                  <p className="text-sm text-muted-foreground">{alert.time}</p>
                </div>
                <Badge variant={alert.type === 'critical' ? 'destructive' : 'secondary'}>
                  {alert.type}
                </Badge>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
};

export default Notifications;
