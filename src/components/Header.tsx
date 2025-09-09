import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Crown, User, LogIn, Moon, Sun, History, LogOut } from "lucide-react";
import { useTheme } from "@/components/ThemeProvider";
import { useAuth } from "@/hooks/useAuth";
import { formatDistanceToNow } from "date-fns";

interface ChatSession {
  id: string;
  title: string;
  platform: string;
  last_activity: string;
}

interface HeaderProps {
  isAuthenticated: boolean;
  onUpgrade: () => void;
  onSignIn: () => void;
  user?: any;
  sessions?: ChatSession[];
}

export function Header({ isAuthenticated, onUpgrade, onSignIn, user, sessions = [] }: HeaderProps) {
  const { theme, setTheme } = useTheme();
  const { signOut } = useAuth();

  return (
    <header className="w-full border-b border-glass-border/20 glass-panel">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center space-x-4">
            <img 
              src="./asserts\logo.png" 
              alt="LLMatic Logo" 
              className="h-8 w-auto"
            />
            <div>
              <h1 className="text-xl font-bold text-gradient">LLMatic</h1>
              <p className="text-xs text-muted-foreground">AI System Prompt Generator</p>
            </div>
          </div>

          {/* Center Stats */}
          <div className="hidden md:flex items-center space-x-6">
            <div className="text-center">
              <p className="text-2xl font-bold text-accent">20,000+</p>
              <p className="text-xs text-muted-foreground">Prompts Generated</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-accent">8</p>
              <p className="text-xs text-muted-foreground">AI Platforms</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-accent">99.9%</p>
              <p className="text-xs text-muted-foreground">Uptime</p>
            </div>
          </div>

          {/* Right Actions */}
          <div className="flex items-center space-x-4">
            {/* Theme Toggle */}
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="btn-glass w-10 h-10 p-0"
            >
              <Sun className="h-4 w-4 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
              <Moon className="absolute h-4 w-4 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
              <span className="sr-only">Toggle theme</span>
            </Button>

            {/* Guest/Auth Status */}
            {isAuthenticated ? (
              <div className="flex items-center space-x-3">
                <Badge variant="secondary" className="bg-success/10 text-success border-success/20">
                  <Crown className="h-3 w-3 mr-1" />
                  Premium
                </Badge>
                
                {/* Chat History */}
                <Popover>
                  <PopoverTrigger asChild>
                    <Button variant="ghost" size="sm" className="btn-glass">
                      <History className="h-4 w-4 mr-2" />
                      History ({sessions.length})
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-80 glass-panel">
                    <div className="space-y-3">
                      <h4 className="font-semibold text-sm">Recent Chats</h4>
                      <ScrollArea className="h-60">
                        {sessions.length > 0 ? (
                          <div className="space-y-2">
                            {sessions.map((session) => (
                              <div key={session.id} className="p-2 rounded-lg glass hover-lift cursor-pointer">
                                <p className="text-sm font-medium truncate">{session.title}</p>
                                <div className="flex items-center justify-between text-xs text-muted-foreground mt-1">
                                  <span>{session.platform}</span>
                                  <span>{formatDistanceToNow(new Date(session.last_activity))} ago</span>
                                </div>
                              </div>
                            ))}
                          </div>
                        ) : (
                          <p className="text-sm text-muted-foreground text-center py-4">
                            No chat history yet
                          </p>
                        )}
                      </ScrollArea>
                    </div>
                  </PopoverContent>
                </Popover>
                
                {/* Account Menu */}
                <Popover>
                  <PopoverTrigger asChild>
                    <Button variant="ghost" size="sm" className="btn-glass">
                      <User className="h-4 w-4 mr-2" />
                      Account
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-56 glass-panel">
                    <div className="space-y-3">
                      <div className="text-sm">
                        <p className="font-medium">{user?.email}</p>
                        <p className="text-muted-foreground">Premium Account</p>
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={signOut}
                        className="w-full justify-start btn-glass"
                      >
                        <LogOut className="h-4 w-4 mr-2" />
                        Sign Out
                      </Button>
                    </div>
                  </PopoverContent>
                </Popover>
              </div>
            ) : (
              <div className="flex items-center space-x-3">
                <Badge variant="outline" className="bg-muted/20">
                  Guest Mode
                </Badge>
                <Button onClick={onUpgrade} className="btn-hero text-sm px-4 py-2">
                  <Crown className="h-4 w-4 mr-2" />
                  Sign Up
                </Button>
                <Button variant="ghost" onClick={onSignIn} className="btn-glass">
                  <LogIn className="h-4 w-4 mr-2" />
                  Sign In
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}