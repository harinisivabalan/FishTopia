import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { AnimatedBackground } from "@/components/AnimatedBackground";
import { ArrowRight, Activity } from "lucide-react";
import heroImage from "@/assets/hero-underwater.jpg";

const Index = () => {
  return (
    <div className="relative min-h-screen overflow-hidden">
      <AnimatedBackground />
      
      <div className="relative z-10">
        <section className="container mx-auto px-4 pt-20 pb-32 text-center">
          <div className="animate-fade-in">
            <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent animate-shimmer bg-[length:200%_auto]">
              Welcome to FishTopia
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Monitor your aquarium's health in real-time with advanced AI-powered analytics
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
              <Link to="/dashboard">
                <Button size="lg" className="shadow-glow group">
                  Get Started
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Link to="/analytics">
                <Button size="lg" variant="outline" className="group">
                  <Activity className="mr-2 h-5 w-5" />
                  View Analytics
                </Button>
              </Link>
            </div>

            <div className="relative max-w-5xl mx-auto rounded-2xl overflow-hidden shadow-card animate-slide-up">
              <img 
                src={heroImage} 
                alt="Underwater aquarium with tropical fish" 
                className="w-full h-auto"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Index;
