import { BarChart3, Zap, FileText, Shield } from "lucide-react";
import { Card } from "@/components/ui/card";

const features = [
  {
    icon: BarChart3,
    title: "Real-time Dashboard",
    description: "Monitor team performance with live analytics and visual insights. Track KPIs, goals, and progress in one unified view."
  },
  {
    icon: Zap,
    title: "KPI Automation",
    description: "Automatically calculate and update performance metrics. Set custom KPIs and let AI handle the scoring."
  },
  {
    icon: FileText,
    title: "Smart Reports",
    description: "Generate comprehensive performance reports instantly. Export data in multiple formats with one click."
  },
  {
    icon: Shield,
    title: "Role-Based Access",
    description: "Secure data with granular permissions. Control who sees what with flexible access management."
  }
];

export const Features = () => {
  return (
    <section className="py-32 relative overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-secondary/20 to-background" />
      <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[120px] animate-pulse-glow" />
      <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-accent/20 rounded-full blur-[120px] animate-pulse-glow" style={{ animationDelay: '1.5s' }} />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-3xl mx-auto text-center mb-20">
          <h2 className="text-5xl sm:text-6xl font-black mb-6 bg-clip-text text-transparent bg-gradient-to-r from-primary via-accent to-primary animate-gradient-shift">
            Everything You Need to Excel
          </h2>
          <p className="text-xl text-muted-foreground">
            Cutting-edge features engineered for next-generation HR teams
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Card 
                key={index} 
                className="p-8 glass-effect backdrop-blur-xl hover:shadow-[var(--shadow-glow-cyan)] transition-all duration-500 hover:-translate-y-3 border border-primary/20 group relative overflow-hidden animate-slide-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {/* Gradient overlay on hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-accent/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                <div className="relative z-10">
                  <div className="mb-6 inline-flex p-4 rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20 text-primary group-hover:scale-110 group-hover:shadow-[var(--shadow-glow-cyan)] transition-all duration-500">
                    <Icon className="h-8 w-8" />
                  </div>
                  <h3 className="text-xl font-bold mb-3 text-card-foreground group-hover:text-primary transition-colors duration-300">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};
