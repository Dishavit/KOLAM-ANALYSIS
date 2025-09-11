import { Button } from "@/components/ui/button";
import { ArrowRight, Camera, Zap, Palette } from "lucide-react";
import heroKolam from "@/assets/hero-kolam.jpg";

export const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-gradient-hero overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <img 
          src={heroKolam} 
          alt="Traditional Kolam Pattern" 
          className="w-full h-full object-cover"
        />
      </div>
      
      {/* Floating Grid Animation */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 left-20 w-4 h-4 bg-saffron rounded-full animate-pulse opacity-60"></div>
        <div className="absolute top-40 right-32 w-3 h-3 bg-accent rounded-full animate-pulse opacity-40 animation-delay-200"></div>
        <div className="absolute bottom-32 left-40 w-2 h-2 bg-saffron-light rounded-full animate-pulse opacity-50 animation-delay-400"></div>
      </div>

      <div className="container mx-auto px-6 text-center relative z-10">
        <div className="max-w-4xl mx-auto">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-card/80 backdrop-blur-sm rounded-full border border-saffron/20 mb-8">
            <Zap className="w-4 h-4 text-saffron" />
            <span className="text-sm font-medium text-foreground">Smart India Hackathon 2024</span>
          </div>

          {/* Main Heading */}
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            <span className="text-foreground">Kolam</span>
            <span className="text-saffron">AI</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-muted-foreground mb-4 leading-relaxed">
            Advanced Pattern Analysis & Cultural Preservation
          </p>
          
          <p className="text-lg text-muted-foreground mb-12 max-w-2xl mx-auto">
            Automatically analyze traditional kolam patterns, extract mathematical rules, 
            and generate infinite variations while preserving cultural authenticity.
          </p>

          {/* Feature Pills */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            <div className="flex items-center gap-2 px-4 py-2 bg-card/60 backdrop-blur-sm rounded-full border border-border">
              <Camera className="w-4 h-4 text-saffron" />
              <span className="text-sm font-medium">Image Analysis</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 bg-card/60 backdrop-blur-sm rounded-full border border-border">
              <Zap className="w-4 h-4 text-accent" />
              <span className="text-sm font-medium">Rule Extraction</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 bg-card/60 backdrop-blur-sm rounded-full border border-border">
              <Palette className="w-4 h-4 text-saffron-light" />
              <span className="text-sm font-medium">SVG Generation</span>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              className="bg-saffron hover:bg-saffron-dark text-white px-8 py-4 text-lg font-semibold shadow-kolam transition-all duration-300 hover:scale-105"
            >
              Analyze Kolam
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
            
            <Button 
              variant="outline" 
              size="lg"
              className="border-2 border-saffron text-saffron hover:bg-saffron hover:text-white px-8 py-4 text-lg font-semibold transition-all duration-300"
            >
              View Demo
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};