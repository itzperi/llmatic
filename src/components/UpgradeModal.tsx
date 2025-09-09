import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Check, Crown, Sparkles, Zap, Shield } from "lucide-react";

interface UpgradeModalProps {
  open: boolean;
  onClose: () => void;
  onUpgrade: () => void;
}

export function UpgradeModal({ open, onClose, onUpgrade }: UpgradeModalProps) {
  const features = [
    { icon: Sparkles, title: "Unlimited Prompts", description: "Generate as many system prompts as you need" },
    { icon: Zap, title: "Priority Generation", description: "Skip the queue with lightning-fast processing" },
    { icon: Shield, title: "Advanced Security", description: "Enterprise-grade encryption and privacy" },
    { icon: Crown, title: "Premium Templates", description: "Access to exclusive, high-quality templates" },
  ];

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="glass-panel max-w-2xl">
        <DialogHeader className="text-center space-y-4">
          <DialogTitle className="text-3xl font-bold text-gradient">
            Upgrade to Premium
          </DialogTitle>
          <p className="text-muted-foreground text-lg">
            Unlock the full power of LLMatic with premium features
          </p>
        </DialogHeader>

        <div className="space-y-6 mt-6">
          {/* Pricing */}
          <Card className="glass border-accent/20">
            <CardHeader className="text-center">
              <div className="flex items-center justify-center space-x-2">
                <Crown className="h-8 w-8 text-accent" />
                <CardTitle className="text-2xl">Premium Plan</CardTitle>
              </div>
              <div className="space-y-2">
                <div className="text-4xl font-bold text-gradient">$19</div>
                <div className="text-muted-foreground">per month</div>
                <Badge className="bg-accent/10 text-accent border-accent/20">
                  7-day free trial
                </Badge>
              </div>
            </CardHeader>
          </Card>

          {/* Features Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {features.map((feature, index) => (
              <Card key={index} className="glass hover-lift">
                <CardContent className="p-4">
                  <div className="flex items-start space-x-3">
                    <div className="bg-accent/10 p-2 rounded-lg">
                      <feature.icon className="h-5 w-5 text-accent" />
                    </div>
                    <div>
                      <h3 className="font-semibold">{feature.title}</h3>
                      <p className="text-sm text-muted-foreground">{feature.description}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Current vs Premium Comparison */}
          <div className="grid grid-cols-2 gap-4">
            <Card className="glass">
              <CardHeader>
                <CardTitle className="text-center">Guest Mode</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center space-x-2">
                  <Check className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm">3 prompts per day</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Check className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm">Basic templates</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Check className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm">Standard support</span>
                </div>
              </CardContent>
            </Card>

            <Card className="glass border-accent/20">
              <CardHeader>
                <CardTitle className="text-center text-accent">Premium</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center space-x-2">
                  <Check className="h-4 w-4 text-accent" />
                  <span className="text-sm font-medium">Unlimited prompts</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Check className="h-4 w-4 text-accent" />
                  <span className="text-sm font-medium">Premium templates</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Check className="h-4 w-4 text-accent" />
                  <span className="text-sm font-medium">Priority support</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Check className="h-4 w-4 text-accent" />
                  <span className="text-sm font-medium">Advanced analytics</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Check className="h-4 w-4 text-accent" />
                  <span className="text-sm font-medium">API access</span>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Action Buttons */}
          <div className="flex space-x-4">
            <Button variant="outline" onClick={onClose} className="flex-1 btn-glass">
              Maybe Later
            </Button>
            <Button onClick={onUpgrade} className="flex-1 btn-hero">
              <Crown className="h-4 w-4 mr-2" />
              Start Free Trial
            </Button>
          </div>

          {/* Trust Indicators */}
          <div className="text-center space-y-2">
            <p className="text-xs text-muted-foreground">
              Trusted by 10,000+ developers worldwide
            </p>
            <div className="flex justify-center space-x-4">
              <Badge variant="outline" className="text-xs">30-day money back</Badge>
              <Badge variant="outline" className="text-xs">Cancel anytime</Badge>
              <Badge variant="outline" className="text-xs">Secure payment</Badge>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}