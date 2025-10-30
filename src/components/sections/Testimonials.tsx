import { Card } from "@/components/ui/card";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Sarah Mitchell",
    role: "HR Director at TechCorp",
    content: "PerformEdge transformed how we handle performance reviews. What used to take weeks now takes days, and the insights are invaluable.",
    rating: 5,
    avatar: "SM"
  },
  {
    name: "James Chen",
    role: "People Operations Manager",
    content: "The automated KPI tracking saves us countless hours. The real-time dashboard gives us visibility we never had before.",
    rating: 5,
    avatar: "JC"
  },
  {
    name: "Maria Garcia",
    role: "VP of Human Resources",
    content: "Finally, a performance management tool that our managers actually want to use. The interface is intuitive and the reports are comprehensive.",
    rating: 5,
    avatar: "MG"
  }
];

export const Testimonials = () => {
  return (
    <section className="py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-secondary/20 to-background" />
      <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-accent/20 rounded-full blur-[120px] animate-pulse-glow" />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-3xl mx-auto text-center mb-20">
          <h2 className="text-5xl sm:text-6xl font-black mb-6 bg-clip-text text-transparent bg-gradient-to-r from-primary via-accent to-primary animate-gradient-shift">
            Loved by HR Teams Everywhere
          </h2>
          <p className="text-xl text-muted-foreground">
            Real results from real performance leaders
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <Card 
              key={index}
              className="p-10 glass-effect backdrop-blur-xl border-2 border-primary/20 hover:shadow-[var(--shadow-glow-cyan)] transition-all duration-500 hover:scale-105 animate-slide-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex gap-1 mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-accent text-accent" />
                ))}
              </div>
              
              <p className="text-muted-foreground mb-8 leading-relaxed text-lg italic">
                "{testimonial.content}"
              </p>
              
              <div className="flex items-center gap-4">
                <div className="h-14 w-14 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center font-black text-lg shadow-[var(--shadow-glow-cyan)]">
                  {testimonial.avatar}
                </div>
                <div>
                  <div className="font-bold text-card-foreground text-lg">{testimonial.name}</div>
                  <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
