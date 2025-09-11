import { useState, useCallback } from "react";
import { useDropzone } from "react-dropzone";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Upload, Image as ImageIcon, Loader2, CheckCircle } from "lucide-react";
import { toast } from "sonner";

interface UploadSectionProps {
  onImageUpload: (file: File) => void;
  isAnalyzing?: boolean;
}

export const UploadSection = ({ onImageUpload, isAnalyzing = false }: UploadSectionProps) => {
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);

  const onDrop = useCallback((acceptedFiles: File[]) => {
    const file = acceptedFiles[0];
    if (file) {
      setUploadedFile(file);
      onImageUpload(file);
      toast.success("Image uploaded successfully!");
    }
  }, [onImageUpload]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/*': ['.jpeg', '.jpg', '.png', '.webp']
    },
    maxFiles: 1,
    maxSize: 10 * 1024 * 1024, // 10MB
  });

  return (
    <section className="py-20 bg-gradient-analysis">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">
            Upload Your Kolam Image
          </h2>
          <p className="text-lg text-muted-foreground">
            Drop your kolam photograph or scan, and watch our AI extract the mathematical patterns
          </p>
        </div>

        <div className="max-w-2xl mx-auto">
          <Card className="shadow-analysis border-2 border-dashed border-saffron/20 hover:border-saffron/40 transition-all duration-300">
            <CardContent className="p-8">
              <div
                {...getRootProps()}
                className={`
                  cursor-pointer text-center p-12 rounded-lg transition-all duration-300
                  ${isDragActive 
                    ? 'bg-saffron/10 border-2 border-saffron border-dashed' 
                    : 'hover:bg-kolam-grid/50'
                  }
                `}
              >
                <input {...getInputProps()} />
                
                <div className="flex flex-col items-center gap-4">
                  {isAnalyzing ? (
                    <Loader2 className="w-16 h-16 text-saffron animate-spin" />
                  ) : uploadedFile ? (
                    <CheckCircle className="w-16 h-16 text-green-500" />
                  ) : (
                    <Upload className="w-16 h-16 text-saffron" />
                  )}
                  
                  <div>
                    {isAnalyzing ? (
                      <p className="text-lg font-semibold text-foreground mb-2">
                        Analyzing your kolam...
                      </p>
                    ) : uploadedFile ? (
                      <p className="text-lg font-semibold text-foreground mb-2">
                        ✓ {uploadedFile.name}
                      </p>
                    ) : isDragActive ? (
                      <p className="text-lg font-semibold text-saffron mb-2">
                        Drop your kolam image here
                      </p>
                    ) : (
                      <p className="text-lg font-semibold text-foreground mb-2">
                        Drag & drop your kolam image
                      </p>
                    )}
                    
                    {!isAnalyzing && !uploadedFile && (
                      <p className="text-muted-foreground">
                        or click to browse files
                      </p>
                    )}
                  </div>
                  
                  {!isAnalyzing && !uploadedFile && (
                    <Button variant="outline" className="mt-4">
                      <ImageIcon className="w-4 h-4 mr-2" />
                      Choose Image
                    </Button>
                  )}
                </div>
              </div>
              
              {!isAnalyzing && (
                <div className="mt-6 text-center">
                  <p className="text-sm text-muted-foreground">
                    Supports JPEG, PNG, WebP up to 10MB
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
          
          {isAnalyzing && (
            <div className="mt-8 text-center">
              <div className="inline-flex items-center gap-3 px-6 py-3 bg-card rounded-full shadow-analysis">
                <div className="w-2 h-2 bg-saffron rounded-full animate-pulse"></div>
                <span className="text-sm font-medium text-foreground">
                  Extracting dot-grid patterns and analyzing symmetries...
                </span>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};