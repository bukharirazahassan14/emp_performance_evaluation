import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export const CTAFooter = () => {
  return (
    <section className="py-32 relative overflow-hidden">
      {/* Dramatic gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/30 via-accent/20 to-primary/30" />
      <div className="absolute inset-0" style={{ background: 'var(--gradient-mesh)' }} />
      
      {/* Animated orbs */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-primary/40 rounded-full blur-[120px] animate-pulse-glow" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent/40 rounded-full blur-[120px] animate-pulse-glow" style={{ animationDelay: '1s' }} />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-gradient-to-r from-primary/30 to-accent/30 rounded-full blur-[150px] animate-float" />
      
      {/* Grid overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.03)_1px,transparent_1px)] bg-[size:50px_50px]" />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-5xl sm:text-6xl lg:text-7xl font-black mb-8 text-foreground glow-text">
            Ready to Transform Your
            <br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary via-accent to-primary animate-gradient-shift">
              Performance Reviews?
            </span>
          </h2>
          <p className="text-2xl text-muted-foreground mb-12 max-w-3xl mx-auto">
            Join hundreds of forward-thinking companies leveraging AI to revolutionize team performance management.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-10">
            <Button 
              size="lg" 
              variant="hero"
              className="group"
            >
              Start Your Free Trial
              <ArrowRight className="ml-2 group-hover:translate-x-2 transition-transform duration-300" />
            </Button>
            <Button 
              size="lg" 
              variant="outline"
              className="glass-effect backdrop-blur-xl"
            >
              Schedule a Demo
            </Button>
          </div>
          
          <p className="text-muted-foreground text-lg">
            No credit card required • 14-day free trial • Cancel anytime
          </p>
        </div>
      </div>
    </section>
  );
};
