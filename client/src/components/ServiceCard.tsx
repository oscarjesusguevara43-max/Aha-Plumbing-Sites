import { LucideIcon } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface ServiceCardProps {
  title: string;
  description: string;
  icon: LucideIcon;
  delay?: string;
}

export function ServiceCard({ title, description, icon: Icon, delay = "0" }: ServiceCardProps) {
  return (
    <Card 
      className={cn(
        "group hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border-none shadow-md overflow-hidden bg-white h-full"
      )}
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className="h-2 w-full bg-primary group-hover:bg-accent transition-colors duration-300" />
      <CardHeader className="pt-6 pb-2">
        <div className="w-12 h-12 rounded-xl bg-primary/5 text-primary group-hover:bg-accent/10 group-hover:text-accent flex items-center justify-center mb-4 transition-colors duration-300">
          <Icon className="w-6 h-6" />
        </div>
        <CardTitle className="text-xl font-bold text-gray-900 group-hover:text-primary transition-colors">
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-muted-foreground leading-relaxed">
          {description}
        </p>
      </CardContent>
    </Card>
  );
}
