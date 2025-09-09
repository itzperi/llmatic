import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Copy, Sparkles, Wand2, Download } from "lucide-react";
import { AI_PLATFORMS, PLATFORM_CATEGORIES } from "@/lib/ai-platforms";
import { useToast } from "@/hooks/use-toast";

interface PromptGeneratorProps {
  onGenerate: (prompt: string, platform: string) => void;
}

export function PromptGenerator({ onGenerate }: PromptGeneratorProps) {
  const [userPrompt, setUserPrompt] = useState("");
  const [selectedPlatform, setSelectedPlatform] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [isGenerating, setIsGenerating] = useState(false);
  const { toast } = useToast();

  const filteredPlatforms = selectedCategory === "All" 
    ? AI_PLATFORMS 
    : AI_PLATFORMS.filter(platform => platform.category === selectedCategory);

  const handleGenerate = async () => {
    if (!userPrompt.trim() || !selectedPlatform) {
      toast({
        title: "Missing Information",
        description: "Please enter a prompt and select a platform.",
        variant: "destructive",
      });
      return;
    }

    setIsGenerating(true);
    
    // Simulate generation delay for premium feel
    setTimeout(() => {
      onGenerate(userPrompt, selectedPlatform);
      setIsGenerating(false);
      toast({
        title: "System Prompt Generated!",
        description: "Your polished system prompt is ready.",
      });
    }, 1500);
  };

  const selectedPlatformData = AI_PLATFORMS.find(p => p.id === selectedPlatform);

  return (
    <div className="w-full max-w-4xl mx-auto space-y-8">
      {/* Main Input Section */}
      <div className="glass-panel p-8 animate-slide-up">
        <div className="space-y-6">
          <div className="text-center space-y-4">
            <div className="flex items-center justify-center space-x-2">
              <Wand2 className="h-8 w-8 text-accent animate-pulse-glow" />
              <h2 className="text-3xl font-bold text-gradient">Prompt to System</h2>
            </div>
            <p className="text-muted-foreground text-lg">
              Transform your lazy idea into a polished system prompt for any AI coding platform
            </p>
          </div>

          {/* Prompt Input */}
          <div className="space-y-4">
            <label className="text-sm font-medium text-foreground">
              What do you want to build? <span className="text-accent">*</span>
            </label>
            <Textarea
              placeholder="I want an authentication system prompt for..."
              value={userPrompt}
              onChange={(e) => setUserPrompt(e.target.value)}
              className="min-h-[120px] glass text-lg resize-none focus:ring-2 focus:ring-accent"
            />
          </div>

          {/* Platform Selection */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <label className="text-sm font-medium text-foreground">
                Choose Platform <span className="text-accent">*</span>
              </label>
              
              {/* Category Filter */}
              <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                <SelectTrigger className="w-48 glass">
                  <SelectValue placeholder="Filter by category" />
                </SelectTrigger>
                <SelectContent className="glass">
                  {PLATFORM_CATEGORIES.map((category) => (
                    <SelectItem key={category} value={category}>
                      {category}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Platform Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {filteredPlatforms.map((platform) => (
                <Card
                  key={platform.id}
                  className={`cursor-pointer transition-all duration-300 hover-lift ${
                    selectedPlatform === platform.id
                      ? "ring-2 ring-accent bg-accent/5"
                      : "glass"
                  }`}
                  onClick={() => setSelectedPlatform(platform.id)}
                >
                  <CardContent className="p-4 text-center">
                    <div className="mb-2 flex justify-center">
                      <img src={platform.icon} alt={platform.name} className="w-8 h-8 object-contain" />
                    </div>
                    <h3 className="font-semibold text-sm">{platform.name}</h3>
                    <Badge variant="secondary" className="mt-2 text-xs">
                      {platform.category}
                    </Badge>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Selected Platform Details */}
            {selectedPlatformData && (
              <Card className="glass-panel animate-fade-in">
                <CardContent className="p-6">
                  <div className="flex items-start space-x-4">
                    <div className="flex-shrink-0">
                      <img src={selectedPlatformData.icon} alt={selectedPlatformData.name} className="w-12 h-12 object-contain" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-lg">{selectedPlatformData.name}</h3>
                      <p className="text-muted-foreground mb-3">{selectedPlatformData.description}</p>
                      <div className="flex flex-wrap gap-2">
                        {selectedPlatformData.characteristics.specialties.map((specialty) => (
                          <Badge key={specialty} variant="outline" className="text-xs">
                            {specialty}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Generate Button */}
          <Button
            onClick={handleGenerate}
            disabled={!userPrompt.trim() || !selectedPlatform || isGenerating}
            className="w-full btn-hero text-lg py-6"
          >
            {isGenerating ? (
              <>
                <Sparkles className="mr-2 h-5 w-5 animate-spin" />
                Generating System Prompt...
              </>
            ) : (
              <>
                <Wand2 className="mr-2 h-5 w-5" />
                Generate System Prompt
              </>
            )}
          </Button>
        </div>
      </div>
    </div>
  );
}