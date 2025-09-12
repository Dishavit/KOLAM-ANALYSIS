import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { 
  Download, 
  Grid3X3, 
  Layers, 
  FileText, 
  Palette,
  RotateCcw,
  Sparkles
} from "lucide-react";
import { toast } from "sonner";

interface AnalysisResult {
  originalImage: string;
  gridOverlay: string;
  vectorized: string;
  rules: string[];
  symmetries: string[];
  gridType: string;
  strokeCount: number;
}

interface AnalysisDisplayProps {
  result: AnalysisResult | null;
  isVisible: boolean;
}

export const AnalysisDisplay = ({ result, isVisible }: AnalysisDisplayProps) => {
  const [activeView, setActiveView] = useState<"original" | "grid" | "vector">("original");
  const [generatedPatterns, setGeneratedPatterns] = useState<string[]>([]);

  if (!result || !isVisible) return null;

  const handleDownload = (format: 'svg' | 'json' | 'png') => {
    toast.success(`Downloading ${format.toUpperCase()} file...`);
    // Implementation for actual download would go here
  };

  const generateVariations = () => {
    toast.success("Generating 6 new kolam variations...");
    // Simulate generating 6 new pattern images (replace with real logic/API)
    const newPatterns = Array.from({ length: 6 }, (_, i) =>
      `${result.vectorized}?variation=${Date.now()}-${i}`
    );
    setGeneratedPatterns(newPatterns);
  };

  return (
    <section className="py-20 bg-gradient-analysis">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">
              Analysis Results
            </h2>
            <p className="text-lg text-muted-foreground">
              Extracted patterns, mathematical rules, and vectorized representation
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Display */}
            <div className="lg:col-span-2">
              <Card className="shadow-analysis">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-xl font-semibold">Visual Analysis</CardTitle>
                    <Tabs value={activeView} onValueChange={(value) => setActiveView(value as any)}>
                      <TabsList className="grid grid-cols-3">
                        <TabsTrigger value="original" className="text-xs">Original</TabsTrigger>
                        <TabsTrigger value="grid" className="text-xs">Grid</TabsTrigger>
                        <TabsTrigger value="vector" className="text-xs">Vector</TabsTrigger>
                      </TabsList>
                    </Tabs>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="aspect-square bg-kolam-grid rounded-lg overflow-hidden">
                    <Tabs value={activeView}>
                      <TabsContent value="original" className="m-0">
                        <img 
                          src={result.originalImage} 
                          alt="Original Kolam" 
                          className="w-full h-full object-contain"
                        />
                      </TabsContent>
                      <TabsContent value="grid" className="m-0">
                        <img 
                          src={result.gridOverlay} 
                          alt="Grid Overlay" 
                          className="w-full h-full object-contain"
                        />
                      </TabsContent>
                      <TabsContent value="vector" className="m-0">
                        <img 
                          src={result.vectorized} 
                          alt="Vectorized Kolam" 
                          className="w-full h-full object-contain"
                        />
                      </TabsContent>
                    </Tabs>
                  </div>
                </CardContent>
              </Card>

              {/* Export Controls */}
              <Card className="mt-6 shadow-analysis">
                <CardHeader>
                  <CardTitle className="text-lg font-semibold flex items-center gap-2">
                    <Download className="w-5 h-5 text-saffron" />
                    Export & Generate
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-3">
                    <Button 
                      onClick={() => handleDownload('svg')}
                      className="bg-saffron hover:bg-saffron-dark"
                    >
                      <Download className="w-4 h-4 mr-2" />
                      SVG Vector
                    </Button>
                    <Button 
                      variant="outline"
                      onClick={() => handleDownload('json')}
                    >
                      <FileText className="w-4 h-4 mr-2" />
                      JSON Rules
                    </Button>
                    <Button 
                      variant="outline"
                      onClick={() => handleDownload('png')}
                    >
                      <Palette className="w-4 h-4 mr-2" />
                      PNG Image
                    </Button>
                    <Button 
                      variant="secondary"
                      onClick={generateVariations}
                      className="ml-auto"
                    >
                      <Sparkles className="w-4 h-4 mr-2" />
                      Generate Variations
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Generated Patterns Display */}
              {generatedPatterns.length > 0 && (
                <Card className="mt-6 shadow-analysis">
                  <CardHeader>
                    <CardTitle className="text-lg font-semibold flex items-center gap-2">
                      <Layers className="w-5 h-5 text-blue-500" />
                      Generated Kolam Variations
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                      {generatedPatterns.map((patternUrl, idx) => (
                        <div key={idx} className="aspect-square bg-kolam-grid rounded-lg overflow-hidden flex items-center justify-center">
                          <img 
                            src={patternUrl}
                            alt={`Kolam Variation ${idx + 1}`}
                            className="w-full h-full object-contain"
                          />
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )}
            </div>

            {/* Analysis Details */}
            <div className="space-y-6">
              {/* Pattern Info */}
              <Card className="shadow-analysis">
                <CardHeader>
                  <CardTitle className="text-lg font-semibold flex items-center gap-2">
                    <Grid3X3 className="w-5 h-5 text-saffron" />
                    Pattern Details
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">Grid Type</label>
                    <Badge variant="secondary" className="ml-2">{result.gridType}</Badge>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">Stroke Count</label>
                    <p className="text-lg font-semibold text-foreground">{result.strokeCount}</p>
                  </div>
                </CardContent>
              </Card>

              {/* Symmetries */}
              <Card className="shadow-analysis">
                <CardHeader>
                  <CardTitle className="text-lg font-semibold flex items-center gap-2">
                    <RotateCcw className="w-5 h-5 text-accent" />
                    Detected Symmetries
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {result.symmetries.map((symmetry, index) => (
                      <Badge key={index} variant="outline" className="mr-2 mb-2">
                        {symmetry}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Rules */}
              <Card className="shadow-analysis">
                <CardHeader>
                  <CardTitle className="text-lg font-semibold flex items-center gap-2">
                    <FileText className="w-5 h-5 text-indigo" />
                    Extracted Rules
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {result.rules.map((rule, index) => (
                      <div key={index} className="p-3 bg-kolam-grid rounded-lg">
                        <p className="text-sm text-foreground">{rule}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};