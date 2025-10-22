import { Card, CardContent } from "@/components/ui/card";
import { LucideIcon } from "lucide-react";

interface StatCardProps {
  icon: LucideIcon;
  value: string;
  label: string;
  trend?: string;
}

export const StatCard = ({ icon: Icon, value, label, trend }: StatCardProps) => {
  return (
    <Card className="shadow-soft border-0 bg-card">
      <CardContent className="p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-muted-foreground mb-1">{label}</p>
            <h3 className="text-3xl font-bold text-card-foreground">{value}</h3>
            {trend && (
              <p className="text-xs text-success mt-1">{trend}</p>
            )}
          </div>
          <div className="w-14 h-14 rounded-full bg-gradient-card flex items-center justify-center">
            <Icon className="w-7 h-7 text-primary" />
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
