import { createFileRoute } from "@tanstack/react-router";
import { Link } from "@tanstack/react-router";
import { Truck, MapPin, BarChart3, Shield, Clock, Users, ArrowRight, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "LogiTrack — Intelligent Logistics Platform" },
      { name: "description", content: "Real-time fleet tracking, traffic intelligence, and analytics for modern logistics operations." },
    ],
  }),
  component: LandingPage,
});

const features = [
  { icon: MapPin, title: "Live Fleet Tracking", desc: "Real-time GPS tracking with interactive maps and route visualization for every vehicle." },
  { icon: Clock, title: "Smart ETA Engine", desc: "Traffic-aware arrival estimates that adapt to live road conditions and congestion data." },
  { icon: BarChart3, title: "Analytics Dashboard", desc: "Comprehensive delivery metrics, performance trends, and exportable reports." },
  { icon: Shield, title: "Shipment Security", desc: "End-to-end shipment status tracking from pickup to delivery with instant alerts." },
  { icon: Users, title: "Team Management", desc: "Role-based access for admins, fleet managers, and drivers with activity logs." },
  { icon: Truck, title: "Multi-Fleet Support", desc: "Manage hundreds of vehicles across multiple depots with centralized control." },
];

const steps = [
  { num: "01", title: "Create Shipment", desc: "Enter vehicle and invoice details to register a new delivery." },
  { num: "02", title: "Track in Real-Time", desc: "Monitor your fleet on an interactive map with live traffic overlays." },
  { num: "03", title: "Analyze & Optimize", desc: "Review analytics to improve routes, reduce delays, and cut costs." },
];

function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Nav */}
      <header className="border-b border-border/40 bg-card/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-6xl mx-auto flex items-center justify-between h-16 px-6">
          <div className="flex items-center gap-2">
            <div className="size-9 rounded-lg bg-primary flex items-center justify-center">
              <Truck className="size-5 text-primary-foreground" />
            </div>
            <span className="font-bold text-lg text-foreground">LogiTrack</span>
          </div>
          <div className="flex items-center gap-3">
            <Link to="/login">
              <Button variant="ghost" size="sm">Sign In</Button>
            </Link>
            <Link to="/login" search={{ tab: "register" }}>
              <Button size="sm">Get Started <ArrowRight className="size-4 ml-1" /></Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="py-24 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary text-sm font-medium px-4 py-1.5 rounded-full mb-6">
            <CheckCircle className="size-4" /> Trusted by 500+ logistics companies
          </div>
          <h1 className="text-5xl md:text-6xl font-bold text-foreground tracking-tight leading-tight">
            Intelligent Logistics
            <br />
            <span className="text-primary">Command Center</span>
          </h1>
          <p className="mt-6 text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Track your entire fleet in real-time, predict delivery times with traffic-aware ETAs, 
            and optimize operations with powerful analytics — all from one dashboard.
          </p>
          <div className="mt-10 flex items-center justify-center gap-4 flex-wrap">
            <Link to="/login" search={{ tab: "register" }}>
              <Button size="lg" className="h-12 px-8 text-base">
                Start Free Trial <ArrowRight className="size-5 ml-2" />
              </Button>
            </Link>
            <Link to="/login">
              <Button variant="outline" size="lg" className="h-12 px-8 text-base">
                Sign In to Dashboard
              </Button>
            </Link>
          </div>
          <p className="mt-4 text-sm text-muted-foreground">
            Demo credentials: <span className="font-mono text-foreground/70">admin@logitrack.com / admin123</span>
          </p>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 px-6 bg-muted/30">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl font-bold text-foreground">Everything You Need to Move Freight Smarter</h2>
            <p className="mt-3 text-muted-foreground">Powerful tools designed for modern logistics operations.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f) => (
              <div key={f.title} className="bg-card rounded-xl border border-border/60 p-6 hover:shadow-md transition-shadow">
                <div className="size-11 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <f.icon className="size-5 text-primary" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">{f.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl font-bold text-foreground">How It Works</h2>
            <p className="mt-3 text-muted-foreground">Get up and running in minutes, not days.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {steps.map((s) => (
              <div key={s.num} className="text-center">
                <div className="text-4xl font-bold text-primary/20 mb-3">{s.num}</div>
                <h3 className="font-semibold text-foreground mb-2">{s.title}</h3>
                <p className="text-sm text-muted-foreground">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6 bg-primary/5">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-foreground">Ready to Transform Your Logistics?</h2>
          <p className="mt-4 text-muted-foreground">Join hundreds of companies already using LogiTrack to streamline their operations.</p>
          <Link to="/login" search={{ tab: "register" }}>
            <Button size="lg" className="mt-8 h-12 px-8 text-base">
              Get Started Free <ArrowRight className="size-5 ml-2" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/40 py-8 px-6">
        <div className="max-w-6xl mx-auto flex items-center justify-between text-sm text-muted-foreground">
          <span>© 2024 LogiTrack. All rights reserved.</span>
          <div className="flex gap-6">
            <span>Privacy</span>
            <span>Terms</span>
            <span>Support</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
