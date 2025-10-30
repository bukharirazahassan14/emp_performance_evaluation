import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Check } from "lucide-react";

const plans = [
  {
    name: "Starter",
    monthly: 49,
    annual: 470,
    description: "Perfect for small teams",
    features: [
      "Up to 50 employees",
      "Real-time dashboard",
      "Basic reports",
      "Email support",
      "Mobile app access"
    ]
  },
  {
    name: "Professional",
    monthly: 99,
    annual: 950,
    description: "For growing organizations",
    features: [
      "Up to 200 employees",
      "Advanced analytics",
      "Custom KPIs",
      "Priority support",
      "API access",
      "Role-based permissions"
    ],
    popular: true
  },
  {
    name: "Enterprise",
    monthly: 249,
    annual: 2390,
    description: "For large enterprises",
    features: [
      "Unlimited employees",
      "AI-powered insights",
      "Custom integrations",
      "Dedicated support",
      "SLA guarantee",
      "Advanced security",
      "Custom training"
    ]
  }
];

export const Pricing = () => {
  const [isAnnual, setIsAnnual] = useState(false);
  
  return (
    <section className="py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-secondary/20 to-background" />
      <div className="absolute top-1/4 right-1/3 w-96 h-96 bg-accent/20 rounded-full blur-[120px] animate-pulse-glow" />
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-3xl mx-auto text-center mb-20">
          <h2 className="text-5xl sm:text-6xl font-black mb-6 bg-clip-text text-transparent bg-gradient-to-r from-primary via-accent to-primary animate-gradient-shift">
            Simple, Transparent Pricing
          </h2>
          <p className="text-xl text-muted-foreground mb-10">
            Scale your performance management as you grow
          </p>
          
          <div className="inline-flex items-center gap-2 p-1.5 glass-effect backdrop-blur-xl rounded-2xl border border-primary/20">
            <button
              onClick={() => setIsAnnual(false)}
              className={`px-8 py-3 rounded-xl font-semibold transition-all duration-300 ${
                !isAnnual 
                  ? "bg-gradient-to-r from-primary to-accent text-primary-foreground shadow-[var(--shadow-glow-cyan)]" 
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setIsAnnual(true)}
              className={`px-8 py-3 rounded-xl font-semibold transition-all duration-300 relative ${
                isAnnual 
                  ? "bg-gradient-to-r from-primary to-accent text-primary-foreground shadow-[var(--shadow-glow-cyan)]" 
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Annual
              <span className="ml-2 text-xs bg-accent text-accent-foreground px-2.5 py-1 rounded-full font-bold">
                Save 20%
              </span>
            </button>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {plans.map((plan, index) => (
            <Card 
              key={index}
              className={`p-10 glass-effect backdrop-blur-xl hover:shadow-[var(--shadow-glow-cyan)] transition-all duration-500 hover:scale-105 relative border-2 animate-slide-up ${
                plan.popular ? "border-primary shadow-[var(--shadow-glow-cyan)]" : "border-primary/20"
              }`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {plan.popular && (
                <div className="absolute -top-5 left-1/2 -translate-x-1/2 px-6 py-2 bg-gradient-to-r from-accent to-accent/80 text-accent-foreground text-sm font-bold rounded-full shadow-[var(--shadow-glow-purple)] animate-pulse-glow">
                  Most Popular
                </div>
              )}
              
              <h3 className="text-3xl font-black mb-3 bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent">{plan.name}</h3>
              <p className="text-muted-foreground mb-8 text-lg">{plan.description}</p>
              
              <div className="mb-8">
                <span className="text-6xl font-black bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent">
                  ${isAnnual ? plan.annual : plan.monthly}
                </span>
                <span className="text-muted-foreground text-lg">
                  /{isAnnual ? "year" : "month"}
                </span>
              </div>
              
              <Button 
                className="w-full mb-10 h-14 text-lg" 
                variant={plan.popular ? "cta" : "outline"}
              >
                Get Started
              </Button>
              
              <div className="space-y-5">
                {plan.features.map((feature, featureIndex) => (
                  <div key={featureIndex} className="flex items-start gap-3 group">
                    <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 group-hover:bg-primary/30 transition-all">
                      <Check className="h-4 w-4 text-primary" />
                    </div>
                    <span className="text-muted-foreground group-hover:text-foreground transition-colors">{feature}</span>
                  </div>
                ))}
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
