import { useEffect, useMemo, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { BatteryCharging, Mail, Lock, Eye, EyeOff } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { useAuthStore } from "@/store/auth";

type DemoUserKey = "admin@evcharge.com" | "operator@evcharge.com" | "owner@evcharge.com";

const DEMO_USERS: Record<DemoUserKey, { password: string; token: string }> = {
  "admin@evcharge.com": {
    password: "admin123",
    token:
      "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJiYWNrb2ZmaWNlLTEiLCJuYW1lIjoiQmFja29mZmljZSBBZG1pbiIsInJvbGVzIjpbIkJhY2tvZmZpY2UiXSwiZXhwIjoxNzU5NzY1MjY4fQ.signature",
  },
  "operator@evcharge.com": {
    password: "operator123",
    token:
      "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJvcGVyYXRvci0xIiwibmFtZSI6IlN0YXRpb24gT3BlcmF0b3IiLCJyb2xlcyI6WyJTdGF0aW9uT3BlcmF0b3IiXSwiZXhwIjoxNzU5NzY1MjY4fQ.signature",
  },
  "owner@evcharge.com": {
    password: "owner123",
    token:
      "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJvd25lci0xIiwibmFtZSI6IkVWIE93bmVyIiwicm9sZXMiOlsiRVZPd25lciJdLCJleHAiOjE3NTk3NjUyNjh9.signature",
  },
};

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const { toast } = useToast();
  const { login: setAuthToken, token, isHydrated } = useAuthStore();

  const redirectPath = useMemo(() => {
    const state = location.state as { from?: { pathname?: string } } | null;
    return state?.from?.pathname ?? "/";
  }, [location.state]);

  useEffect(() => {
    if (isHydrated && token) {
      navigate(redirectPath, { replace: true });
    }
  }, [isHydrated, navigate, redirectPath, token]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (loading) return;
    setLoading(true);
    const trimmedEmail = email.trim().toLowerCase() as DemoUserKey;
    const user = DEMO_USERS[trimmedEmail];

    await new Promise((resolve) => setTimeout(resolve, 600));

    if (!user || user.password !== password) {
      toast({
        title: "Unable to sign in",
        description: "Check your email and password and try again.",
        variant: "destructive",
      });
      setLoading(false);
      return;
    }

    setAuthToken(user.token);
    setLoading(false);
    toast({
      title: "Welcome back!",
      description: "Successfully signed in to EV Charge Admin.",
    });
    navigate(redirectPath, { replace: true });
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Logo & Header */}
        <div className="text-center mb-8">
          <div className="mx-auto h-16 w-16 rounded-2xl bg-gradient-brand shadow-glow mb-4 flex items-center justify-center">
            <BatteryCharging size={28} className="text-white" />
          </div>
          <h1 className="text-2xl font-bold bg-gradient-electric bg-clip-text text-transparent">
            EV Charge Admin
          </h1>
          <p className="text-muted-foreground mt-2">Sign in to manage charging stations</p>
        </div>

        {/* Login Form */}
        <div className="bg-card rounded-2xl shadow-soft p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="email" className="text-sm font-medium">
                Email Address
              </Label>
              <div className="relative">
                <Mail size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                <Input
                  id="email"
                  type="email"
                  placeholder="admin@evcharge.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="pl-10 h-12 rounded-xl border-border focus:ring-2 focus:ring-primary/20"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="password" className="text-sm font-medium">
                Password
              </Label>
              <div className="relative">
                <Lock size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="pl-10 pr-10 h-12 rounded-xl border-border focus:ring-2 focus:ring-primary/20"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-smooth"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2">
                <input type="checkbox" className="rounded border-border" />
                <span className="text-muted-foreground">Remember me</span>
              </label>
              <button
                type="button"
                className="text-primary hover:text-primary/80 transition-smooth"
              >
                Forgot password?
              </button>
            </div>

            <Button 
              type="submit" 
              className="w-full h-12 bg-gradient-electric text-white font-semibold rounded-xl shadow-soft hover:shadow-glow transition-smooth"
              disabled={loading}
            >
              {loading ? "Signing in..." : "Sign In"}
            </Button>
          </form>

          {/* Role Hints */}
          <div className="mt-6 p-4 bg-secondary/50 rounded-xl">
            <h3 className="text-sm font-medium mb-2">Demo Accounts</h3>
            <div className="space-y-1 text-xs text-muted-foreground">
              <div><strong>Backoffice:</strong> admin@evcharge.com</div>
              <div><strong>Operator:</strong> operator@evcharge.com</div>
            </div>
          </div>
        </div>

        {/* Footer Links */}
        <div className="text-center mt-8 space-y-2">
          <div className="flex items-center justify-center gap-6 text-sm text-muted-foreground">
            <button className="hover:text-foreground transition-smooth">Help Center</button>
            <button className="hover:text-foreground transition-smooth">Contact Support</button>
          </div>
          <div className="text-xs text-muted-foreground">
            © 2024 EV Charge Admin. All rights reserved.
          </div>
        </div>
      </div>
    </div>
  );
}
