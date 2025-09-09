import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Header } from "@/components/Header";
import { PromptGenerator } from "@/components/PromptGenerator";
import { GeneratedOutput } from "@/components/GeneratedOutput";
import { UpgradeModal } from "@/components/UpgradeModal";
import { useAuth } from "@/hooks/useAuth";
import { useChatSessions } from "@/hooks/useChatSessions";
import { useToast } from "@/hooks/use-toast";

const Index = () => {
  const [showUpgradeModal, setShowUpgradeModal] = useState(false);
  const [generatedPrompt, setGeneratedPrompt] = useState<{
    userPrompt: string;
    platform: string;
  } | null>(null);
  const { user, loading, guestToken, isAuthenticated } = useAuth();
  const { sessions, saveSession } = useChatSessions(user?.id, guestToken);
  const { toast } = useToast();
  const navigate = useNavigate();

  const handleGenerate = async (prompt: string, platform: string) => {
    setGeneratedPrompt({ userPrompt: prompt, platform });
    
    // Save the conversation
    try {
      const messages = [
        { role: 'user' as const, content: prompt, timestamp: Date.now() }
      ];
      await saveSession(
        prompt.slice(0, 50) + (prompt.length > 50 ? '...' : ''),
        messages,
        platform
      );
    } catch (error) {
      console.error('Error saving session:', error);
    }
  };

  const handleUpgrade = () => {
    setShowUpgradeModal(false);
    navigate("/auth");
  };

  const handleSignIn = () => {
    navigate("/auth");
  };

  const handleReset = () => {
    setGeneratedPrompt(null);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="animate-spin w-8 h-8 border-2 border-accent/20 border-t-accent rounded-full mx-auto"></div>
          <p className="text-muted-foreground">Loading LLMatic...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <Header
        isAuthenticated={isAuthenticated}
        onUpgrade={() => setShowUpgradeModal(true)}
        onSignIn={handleSignIn}
        user={user}
        sessions={sessions}
      />

      {/* Main Content */}
      <main className="container mx-auto px-6 py-12">
        {/* Hero Section */}
        {!generatedPrompt && (
          <div className="text-center mb-16 animate-slide-up">
            <div className="max-w-4xl mx-auto space-y-8">
              <div className="space-y-4">
                <h1 className="text-5xl md:text-7xl font-bold text-gradient leading-tight">
                  LLMatic
                </h1>
                <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto">
                  Transform your lazy ideas into polished system prompts for any AI coding platform
                </p>
              </div>
              
              <div className="flex flex-wrap justify-center gap-4 text-sm text-muted-foreground">
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-accent rounded-full animate-pulse-glow"></div>
                  <span>20,000+ Lines of AI Insights</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-accent rounded-full animate-pulse-glow"></div>
                  <span>8+ Major AI Platforms</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-accent rounded-full animate-pulse-glow"></div>
                  <span>Premium Quality Templates</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Content */}
        {generatedPrompt ? (
          <GeneratedOutput
            userPrompt={generatedPrompt.userPrompt}
            platform={generatedPrompt.platform}
            onReset={handleReset}
          />
        ) : (
          <PromptGenerator onGenerate={handleGenerate} />
        )}
      </main>

      {/* Upgrade Modal */}
      <UpgradeModal
        open={showUpgradeModal}
        onClose={() => setShowUpgradeModal(false)}
        onUpgrade={handleUpgrade}
      />

      {/* Background Effects */}
      <div className="fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute top-20 left-20 w-64 h-64 bg-accent/5 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-primary/5 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-128 h-128 bg-gradient-to-r from-accent/3 to-primary/3 rounded-full blur-3xl animate-pulse-glow"></div>
      </div>
    </div>
  );
};

export default Index;
