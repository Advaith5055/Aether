import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Truck, Mail, Lock, User, ArrowLeft, Eye, EyeOff } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAuth } from "@/lib/auth";

type SearchParams = { tab?: string };

export const Route = createFileRoute("/login")({
  validateSearch: (search: Record<string, unknown>): SearchParams => ({
    tab: (search.tab as string) || undefined,
  }),
  head: () => ({
    meta: [
      { title: "Sign In — LogiTrack" },
      { name: "description", content: "Sign in to your LogiTrack logistics dashboard." },
    ],
  }),
  component: LoginPage,
});

function LoginPage() {
  const { tab } = Route.useSearch();
  const [mode, setMode] = useState<"login" | "register">(tab === "register" ? "register" : "login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const { login, register } = useAuth();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (login(email, password)) {
      navigate({ to: "/dashboard" });
    } else {
      setError("Invalid email or password. Try admin@logitrack.com / admin123");
    }
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!name || !email || !password) {
      setError("All fields are required.");
      return;
    }
    register(name, email, password);
    navigate({ to: "/dashboard" });
  };

  return (
    <div className="min-h-screen bg-background flex">
      {/* Left panel */}
      <div className="hidden lg:flex lg:w-1/2 bg-primary/5 items-center justify-center p-12">
        <div className="max-w-md">
          <div className="flex items-center gap-3 mb-8">
            <div className="size-12 rounded-xl bg-primary flex items-center justify-center">
              <Truck className="size-6 text-primary-foreground" />
            </div>
            <span className="text-2xl font-bold text-foreground">LogiTrack</span>
          </div>
          <h2 className="text-3xl font-bold text-foreground leading-tight">
            Your logistics operations, simplified.
          </h2>
          <p className="mt-4 text-muted-foreground leading-relaxed">
            Real-time tracking, intelligent ETAs, and actionable analytics for your entire fleet.
          </p>
          <div className="mt-8 space-y-3 text-sm">
            <div className="flex items-center gap-3 text-muted-foreground">
              <div className="size-8 rounded-lg bg-primary/10 flex items-center justify-center">
                <Mail className="size-4 text-primary" />
              </div>
              <div>
                <span className="font-medium text-foreground">Admin:</span> admin@logitrack.com / admin123
              </div>
            </div>
            <div className="flex items-center gap-3 text-muted-foreground">
              <div className="size-8 rounded-lg bg-primary/10 flex items-center justify-center">
                <User className="size-4 text-primary" />
              </div>
              <div>
                <span className="font-medium text-foreground">Manager:</span> manager@logitrack.com / manager123
              </div>
            </div>
            <div className="flex items-center gap-3 text-muted-foreground">
              <div className="size-8 rounded-lg bg-primary/10 flex items-center justify-center">
                <Truck className="size-4 text-primary" />
              </div>
              <div>
                <span className="font-medium text-foreground">Driver:</span> driver@logitrack.com / driver123
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Right panel */}
      <div className="flex-1 flex items-center justify-center p-6">
        <div className="w-full max-w-sm">
          <Link to="/" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground mb-8">
            <ArrowLeft className="size-4" /> Back to home
          </Link>

          <h1 className="text-2xl font-bold text-foreground">
            {mode === "login" ? "Welcome back" : "Create an account"}
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            {mode === "login" ? "Sign in to access your dashboard." : "Start tracking your fleet today."}
          </p>

          {error && (
            <div className="mt-4 p-3 rounded-lg bg-destructive/10 text-destructive text-sm">{error}</div>
          )}

          {mode === "login" ? (
            <form onSubmit={handleLogin} className="mt-6 space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
                  <Input id="email" type="email" placeholder="admin@logitrack.com" className="pl-10" value={email} onChange={(e) => setEmail(e.target.value)} />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
                  <Input id="password" type={showPassword ? "text" : "password"} placeholder="••••••••" className="pl-10 pr-10" value={password} onChange={(e) => setPassword(e.target.value)} />
                  <button type="button" className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground" onClick={() => setShowPassword(!showPassword)}>
                    {showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                  </button>
                </div>
              </div>
              <Button type="submit" className="w-full">Sign In</Button>
            </form>
          ) : (
            <form onSubmit={handleRegister} className="mt-6 space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">Full Name</Label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
                  <Input id="name" placeholder="John Doe" className="pl-10" value={name} onChange={(e) => setName(e.target.value)} />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="reg-email">Email</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
                  <Input id="reg-email" type="email" placeholder="you@company.com" className="pl-10" value={email} onChange={(e) => setEmail(e.target.value)} />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="reg-password">Password</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
                  <Input id="reg-password" type={showPassword ? "text" : "password"} placeholder="Min 6 characters" className="pl-10 pr-10" value={password} onChange={(e) => setPassword(e.target.value)} />
                  <button type="button" className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground" onClick={() => setShowPassword(!showPassword)}>
                    {showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                  </button>
                </div>
              </div>
              <Button type="submit" className="w-full">Create Account</Button>
            </form>
          )}

          <p className="mt-6 text-center text-sm text-muted-foreground">
            {mode === "login" ? (
              <>Don't have an account?{" "}<button className="text-primary font-medium hover:underline" onClick={() => { setMode("register"); setError(""); }}>Sign up</button></>
            ) : (
              <>Already have an account?{" "}<button className="text-primary font-medium hover:underline" onClick={() => { setMode("login"); setError(""); }}>Sign in</button></>
            )}
          </p>
        </div>
      </div>
    </div>
  );
}
