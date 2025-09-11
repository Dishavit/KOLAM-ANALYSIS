import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  Grid3X3, 
  Cpu, 
  Palette, 
  Download, 
  Sparkles, 
  Camera,
  RotateCcw,
  FileText
} from "lucide-react";

const features = [
  {
    icon: Camera,
    title: "Image Preprocessing",
    description: "Automatic perspective correction, denoising, and normalization for any camera angle or lighting condition."
  },
  {
    icon: Grid3X3,
    title: "Dot-Grid Detection",
    description: "Precisely locate the underlying lattice structure using advanced computer vision and geometric analysis."
  },
  {
    icon: Cpu,
    title: "Stroke Extraction",
    description: "Convert hand-drawn strokes into mathematical graph representations with spline approximations."
  },
  {
    icon: RotateCcw,
    title: "Symmetry Analysis",
    description: "Automatically detect rotational and reflective symmetries to understand the design's mathematical structure."
  },
  {
    icon: FileText,
    title: "Rule Inference",
    description: "Generate human-readable descriptions of the kolam's construction rules and pattern logic."
  },
  {
    icon: Palette,
    title: "Vector Rendering",
    description: "Export precise SVG files with customizable stroke width, colors, and scaling parameters."
  },
  {
    icon: Sparkles,
    title: "Generative Variations",
    description: "Create new kolam designs by intelligently recombining discovered patterns and rules."
  },
  {
    icon: Download,
    title: "Multi-format Export",
    description: "Download results as SVG, JSON rule sets, or high-resolution raster images for any use case."
  }
];

export const FeaturesGrid = () => {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">
            Advanced Pattern Analysis Pipeline
          </h2>
          <p className="text-lg text-muted-foreground">
            Our AI combines computer vision, geometric analysis, and cultural knowledge 
            to understand and recreate traditional kolam patterns
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Card 
                key={index} 
                className="group hover:shadow-analysis transition-all duration-300 hover:-translate-y-1 border-border hover:border-saffron/30"
              >
                <CardHeader className="text-center pb-4">
                  <div className="w-12 h-12 mx-auto mb-4 rounded-lg bg-gradient-hero flex items-center justify-center shadow-kolam group-hover:scale-110 transition-transform duration-300">
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <CardTitle className="text-lg font-semibold text-foreground group-hover:text-saffron transition-colors duration-300">
                    {feature.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="pt-0">
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};