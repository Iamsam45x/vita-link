import { ReactNode } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { LucideIcon } from "lucide-react";

interface FeatureCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  onClick?: () => void;
  image?: string;
}

export const FeatureCard = ({ icon: Icon, title, description, onClick, image }: FeatureCardProps) => {
  return (
    <Card 
      className="hover-lift cursor-pointer bg-card shadow-soft border-0 overflow-hidden group"
      onClick={onClick}
    >
      <CardContent className="p-6">
        <div className="flex flex-col items-center text-center space-y-4">
          {image ? (
            <div className="w-20 h-20 rounded-full bg-gradient-card flex items-center justify-center mb-2">
              <img src={image} alt={title} className="w-12 h-12 object-contain" />
            </div>
          ) : (
            <div className="w-20 h-20 rounded-full bg-gradient-card flex items-center justify-center mb-2">
              <Icon className="w-10 h-10 text-primary" />
            </div>
          )}
          <h3 className="text-xl font-bold text-card-foreground group-hover:text-primary transition-colors">
            {title}
          </h3>
          <p className="text-muted-foreground leading-relaxed">
            {description}
          </p>
        </div>
      </CardContent>
    </Card>
  );
};
