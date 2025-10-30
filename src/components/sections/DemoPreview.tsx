import dashboardMockup from "@/assets/dashboard-mockup.png";

export const DemoPreview = () => {
  return (
    <section className="py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-secondary/20 to-background" />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-3xl mx-auto text-center mb-20">
          <h2 className="text-5xl sm:text-6xl font-black mb-6 text-foreground">
            See PerformEdge <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent animate-gradient-shift">in Action</span>
          </h2>
          <p className="text-xl text-muted-foreground">
            Experience the future of performance management
          </p>
        </div>
        
        <div className="max-w-7xl mx-auto">
          <div className="relative rounded-3xl overflow-hidden shadow-[var(--shadow-glow-cyan)] border-2 border-primary/30 p-3 glass-effect backdrop-blur-xl animate-float">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-accent/10 pointer-events-none" />
            <div className="relative rounded-2xl overflow-hidden">
              <img 
                src={dashboardMockup} 
                alt="PerformEdge Dashboard Preview showing analytics, KPI metrics, and performance tracking interface"
                className="w-full h-auto relative z-10"
                loading="lazy"
              />
            </div>
          </div>
          
          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-10 text-center">
            <div className="group">
              <div className="text-6xl font-black bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent mb-3 group-hover:scale-110 transition-transform duration-300">98%</div>
              <div className="text-muted-foreground text-lg">User Satisfaction</div>
            </div>
            <div className="group">
              <div className="text-6xl font-black bg-clip-text text-transparent bg-gradient-to-r from-accent to-primary mb-3 group-hover:scale-110 transition-transform duration-300">45min</div>
              <div className="text-muted-foreground text-lg">Time Saved Weekly</div>
            </div>
            <div className="group">
              <div className="text-6xl font-black bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent mb-3 group-hover:scale-110 transition-transform duration-300">3x</div>
              <div className="text-muted-foreground text-lg">Faster Reviews</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
