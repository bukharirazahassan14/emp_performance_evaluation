import { Button } from "@/components/ui/button";

export const Header = () => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 glass-effect backdrop-blur-2xl border-b border-primary/20">
      <nav className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center gap-3 group cursor-pointer">
            <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-[var(--shadow-glow-cyan)] group-hover:shadow-[var(--shadow-glow-purple)] transition-all duration-300 group-hover:scale-110">
              <span className="text-background font-black text-xl">P</span>
            </div>
            <span className="text-2xl font-black bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent">PerformEdge</span>
          </div>
          
          <div className="hidden md:flex items-center gap-10">
            <a href="#features" className="text-muted-foreground hover:text-foreground transition-all duration-300 font-semibold relative group">
              Features
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-primary to-accent group-hover:w-full transition-all duration-300"></span>
            </a>
            <a href="#demo" className="text-muted-foreground hover:text-foreground transition-all duration-300 font-semibold relative group">
              Demo
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-primary to-accent group-hover:w-full transition-all duration-300"></span>
            </a>
            <a href="#pricing" className="text-muted-foreground hover:text-foreground transition-all duration-300 font-semibold relative group">
              Pricing
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-primary to-accent group-hover:w-full transition-all duration-300"></span>
            </a>
            <a href="#testimonials" className="text-muted-foreground hover:text-foreground transition-all duration-300 font-semibold relative group">
              Testimonials
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-primary to-accent group-hover:w-full transition-all duration-300"></span>
            </a>
          </div>
          
          <div className="flex items-center gap-4">
            <Button variant="ghost" className="hidden sm:inline-flex font-semibold">
              Sign In
            </Button>
            <Button variant="hero">
              Get Started
            </Button>
          </div>
        </div>
      </nav>
    </header>
  );
};
