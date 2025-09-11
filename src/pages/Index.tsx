import { useState } from "react";
import { Hero } from "@/components/Hero";
import { FeaturesGrid } from "@/components/FeaturesGrid";
import { UploadSection } from "@/components/UploadSection";
import { AnalysisDisplay } from "@/components/AnalysisDisplay";

const Index = () => {
  const [analysisResult, setAnalysisResult] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [showResults, setShowResults] = useState(false);

  const handleImageUpload = async (file: File) => {
    setIsAnalyzing(true);
    setShowResults(false);
    
    // Simulate analysis process
    setTimeout(() => {
      // Mock analysis result
      const mockResult = {
        originalImage: URL.createObjectURL(file),
        gridOverlay: URL.createObjectURL(file), // In real implementation, this would be processed
        vectorized: URL.createObjectURL(file), // In real implementation, this would be vectorized
        rules: [
          "Start from center dot, create continuous loop",
          "Mirror pattern across vertical axis",
          "Connect adjacent dots with smooth curves",
          "Maintain 4-fold rotational symmetry"
        ],
        symmetries: ["4-fold Rotational", "Vertical Mirror", "Horizontal Mirror"],
        gridType: "Square Lattice",
        strokeCount: 24
      };
      
      setAnalysisResult(mockResult as any);
      setIsAnalyzing(false);
      setShowResults(true);
    }, 3000);
  };

  return (
    <main className="min-h-screen">
      <Hero />
      <FeaturesGrid />
      <UploadSection 
        onImageUpload={handleImageUpload} 
        isAnalyzing={isAnalyzing}
      />
      <AnalysisDisplay 
        result={analysisResult} 
        isVisible={showResults}
      />
    </main>
  );
};

export default Index;