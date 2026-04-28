// AETHER Landing Page v2
import { Link } from 'react-router-dom';
import { useState, useEffect, useRef } from 'react';
import { Truck, MapPin, BarChart3, Shield, Clock, Users, ArrowRight, Zap, Globe, Brain, Leaf, Activity, TrendingUp, Radio, AlertTriangle, CheckCircle2, Package } from 'lucide-react';

function useCountUp(target, duration = 2000, start = false) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!start) return;
    let startTime = null;
    const step = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [start, target, duration]);
  return count;
}

const liveFeed = [
  { icon: CheckCircle2, color: 'text-emerald-400', text: 'TRK-07 delivered 2,400 units to Chennai hub — 12 min early', time: '2s ago' },
  { icon: AlertTriangle, color: 'text-amber-400', text: 'Flash flood warning: NH-948 Mysore corridor — AI rerouting TRK-02', time: '18s ago' },
  { icon: Package, color: 'text-cyan-400', text: 'New cold-chain shipment dispatched: Pfizer mRNA 10K doses', time: '45s ago' },
  { icon: TrendingUp, color: 'text-purple-400', text: 'Fleet CO₂ reduced 35% this quarter via green-routing', time: '1m ago' },
  { icon: Radio, color: 'text-blue-400', text: 'TRK-01 speed adjusted to 68km/h — heavy congestion on Hosur road', time: '2m ago' },
  { icon: CheckCircle2, color: 'text-emerald-400', text: 'INV-2025-012 delivered ahead of schedule — Hyderabad depot', time: '4m ago' },
];

const features = [
  { icon: MapPin, title: 'Live Fleet Tracking', desc: 'Real-time GPS tracking with road-snapped routes via OSRM and live traffic overlays.', color: 'emerald', tag: 'Core' },
  { icon: Brain, title: 'Multi-Agent AI', desc: 'Three specialized AI agents — Tactical, Logistics, ESG — reasoning over live data simultaneously.', color: 'purple', tag: 'AI' },
  { icon: BarChart3, title: 'ESG Analytics', desc: 'Carbon footprint tracking, delivery KPIs, and sustainability reports with 1-click export.', color: 'cyan', tag: 'Analytics' },
  { icon: Shield, title: 'Crisis Simulation', desc: 'Inject weather events, floods, and road closures — watch AI reroute your fleet in real-time.', color: 'red', tag: 'Simulation' },
  { icon: Leaf, title: 'Green Routing', desc: 'Traffic-aware routing that reduces CO₂ by up to 35% versus standard dispatch methods.', color: 'emerald', tag: 'ESG' },
  { icon: Activity, title: 'Cold Chain Monitor', desc: 'Continuous temperature telemetry for vaccines and perishables with spoilage health scoring.', color: 'blue', tag: 'IoT' },
];

const steps = [
  { num: '01', title: 'Deploy Fleet', desc: 'Register vehicles, assign cargo types and drivers. OSRM auto-generates real highway routes.', icon: Truck },
  { num: '02', title: 'Simulate & Monitor', desc: 'Watch your trucks move on a live tactical map with traffic color-coding and AI co-pilot.', icon: Activity },
  { num: '03', title: 'Analyze & Export', desc: 'Review ESG metrics, delivery KPIs, and export CSV/PDF reports with one click.', icon: BarChart3 },
];

const rawStats = [
  { raw: 500, suffix: '+', label: 'Active Fleets', color: 'from-emerald-400 to-cyan-400' },
  { raw: 99, suffix: '.2%', label: 'Uptime SLA', color: 'from-cyan-400 to-blue-400' },
  { raw: 250, suffix: 'K+', label: 'Deliveries Tracked', color: 'from-purple-400 to-fuchsia-400' },
  { raw: 35, suffix: '%', label: 'CO₂ Reduction', color: 'from-emerald-400 to-teal-400' },
];

const testimonials = [
  { name: 'Priya Sharma', role: 'Fleet Director, IndoLogix', text: 'AETHER cut our at-risk deliveries by 60% in the first month. The AI rerouting is extraordinary.', avatar: 'PS' },
  { name: 'Rajesh Kumar', role: 'COO, SteelRoute India', text: 'The cold-chain monitoring alone saved us ₹12L in spoilage costs in Q1. Remarkable platform.', avatar: 'RK' },
  { name: 'Anitha Devi', role: 'Logistics Head, PharmaTrack', text: 'Finally a command center that thinks. The multi-agent AI catches disruptions before our team even notices.', avatar: 'AD' },
];

export default function LandingPage() {
  const [statsVisible, setStatsVisible] = useState(false);
  const [feedIdx, setFeedIdx] = useState(0);
  const statsRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(([e]) => { if (e.isIntersecting) setStatsVisible(true); }, { threshold: 0.3 });
    if (statsRef.current) observer.observe(statsRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const t = setInterval(() => setFeedIdx(i => (i + 1) % liveFeed.length), 3000);
    return () => clearInterval(t);
  }, []);

  const c0 = useCountUp(rawStats[0].raw, 1800, statsVisible);
  const c1 = useCountUp(rawStats[1].raw, 1800, statsVisible);
  const c2 = useCountUp(rawStats[2].raw, 2000, statsVisible);
  const c3 = useCountUp(rawStats[3].raw, 1600, statsVisible);
  const counts = [c0, c1, c2, c3];

  const colorMap = { emerald: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20 shadow-[0_0_20px_rgba(16,185,129,0.1)]', purple: 'text-purple-400 bg-purple-500/10 border-purple-500/20 shadow-[0_0_20px_rgba(168,85,247,0.1)]', cyan: 'text-cyan-400 bg-cyan-500/10 border-cyan-500/20 shadow-[0_0_20px_rgba(6,182,212,0.1)]', red: 'text-red-400 bg-red-500/10 border-red-500/20 shadow-[0_0_20px_rgba(239,68,68,0.1)]', blue: 'text-blue-400 bg-blue-500/10 border-blue-500/20 shadow-[0_0_20px_rgba(59,130,246,0.1)]' };

  return (
    <div className="h-full w-full overflow-y-auto overflow-x-hidden bg-[#040407] text-gray-100 selection:bg-emerald-500/30">
      {/* Animated grid background */}
      <div className="fixed inset-0 pointer-events-none z-0" style={{backgroundImage:'linear-gradient(rgba(16,185,129,0.03) 1px,transparent 1px),linear-gradient(90deg,rgba(16,185,129,0.03) 1px,transparent 1px)',backgroundSize:'60px 60px'}} />
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-[900px] h-[500px] bg-emerald-500/[0.06] rounded-full blur-[120px] pointer-events-none z-0" />

      {/* Live Ticker */}
      <div className="relative z-50 bg-black/80 border-b border-emerald-500/20 backdrop-blur-xl overflow-hidden h-9 flex items-center">
        <div className="shrink-0 flex items-center gap-2 px-4 border-r border-emerald-500/20 h-full bg-emerald-500/10">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_6px_currentColor]" />
          <span className="text-[9px] font-bold text-emerald-400 uppercase tracking-widest whitespace-nowrap">Live Feed</span>
        </div>
        <div className="flex-1 overflow-hidden relative">
          {liveFeed.map((item, i) => {
            const Icon = item.icon;
            return (
              <div key={i} className={`absolute inset-0 flex items-center gap-3 px-5 transition-all duration-700 ${i === feedIdx ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
                <Icon className={`w-3.5 h-3.5 shrink-0 ${item.color}`} />
                <span className="text-[11px] text-gray-300 font-medium truncate">{item.text}</span>
                <span className="text-[9px] text-gray-600 font-mono shrink-0 ml-auto pr-4">{item.time}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Nav */}
      <header className="w-full border-b border-white/[0.05] bg-[#040407]/80 backdrop-blur-xl sticky top-0 z-40 flex justify-center">
        <div className="w-full max-w-7xl flex items-center justify-between h-20 px-8">
          <div className="flex items-center gap-4 group">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center border border-emerald-500/20 shadow-[0_0_15px_rgba(16,185,129,0.2)] group-hover:shadow-[0_0_25px_rgba(16,185,129,0.4)] transition-all duration-300 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-emerald-400/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <Zap className="w-5 h-5 text-emerald-400 drop-shadow-[0_0_8px_currentColor]" />
            </div>
            <span className="font-black text-lg tracking-[0.2em] text-white">AETHER</span>
            <span className="text-[9px] text-emerald-400 font-mono ml-2 hidden sm:flex items-center gap-1.5 border border-emerald-500/20 bg-emerald-500/10 px-2 py-1 rounded">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" /> LIVE
            </span>
          </div>
          <nav className="hidden md:flex items-center gap-10 text-[11px] font-bold tracking-widest uppercase text-gray-500">
            {['Platform','Features','Pricing','Docs'].map(n => <span key={n} className="hover:text-white cursor-pointer transition-colors">{n}</span>)}
          </nav>
          <div className="flex items-center gap-3">
            <Link to="/login"><button className="text-[11px] font-bold tracking-widest text-gray-400 hover:text-white transition-colors uppercase">Sign In</button></Link>
            <Link to="/login?tab=register">
              <button className="relative overflow-hidden group rounded-lg px-5 py-2 text-[11px] font-bold tracking-widest uppercase">
                <div className="absolute inset-0 bg-gradient-to-r from-emerald-600 to-cyan-600 opacity-90 group-hover:opacity-100 transition-opacity" />
                <span className="relative flex items-center gap-2 text-white">Get Started <ArrowRight className="w-3.5 h-3.5" /></span>
              </button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="w-full pt-32 pb-28 px-8 relative flex justify-center z-10">
        <div className="w-full max-w-6xl flex flex-col items-center text-center">
          <div className="inline-flex items-center gap-3 bg-black/60 backdrop-blur-md text-emerald-400 text-[11px] font-bold tracking-[0.2em] uppercase px-6 py-3 rounded-full mb-12 border border-emerald-500/20 shadow-[0_0_30px_rgba(16,185,129,0.15)] animate-fade-in-up">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_8px_currentColor]" />
            Multi-Agent AI Logistics Intelligence Platform
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_8px_currentColor]" />
          </div>

          <h1 className="text-5xl md:text-7xl lg:text-[100px] font-black tracking-tighter leading-tight animate-fade-in-up" style={{animationDelay:'100ms'}}>
            <span className="text-white drop-shadow-[0_0_40px_rgba(255,255,255,0.1)]">COMMAND YOUR</span>
            <br />
            <span className="bg-gradient-to-r from-emerald-400 via-cyan-300 to-blue-400 bg-clip-text text-transparent drop-shadow-[0_0_30px_rgba(16,185,129,0.3)] mt-4 inline-block">ENTIRE FLEET.</span>
          </h1>

          <p className="mt-12 text-lg md:text-2xl text-gray-400 max-w-3xl mx-auto leading-loose font-light animate-fade-in-up" style={{animationDelay:'200ms'}}>
            Real-time GPS tracking, AI-powered disruption mitigation, cold-chain monitoring, and ESG analytics — unified in one tactical command center.
          </p>

          <div className="mt-16 flex flex-col sm:flex-row items-center justify-center gap-6 animate-fade-in-up" style={{animationDelay:'300ms'}}>
            <Link to="/login?tab=register">
              <button className="relative overflow-hidden group rounded-xl px-10 py-4 min-w-[220px]">
                <div className="absolute inset-0 bg-gradient-to-r from-emerald-500 via-cyan-500 to-blue-500 opacity-90 group-hover:opacity-100 transition-all duration-300" />
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300" style={{background:'radial-gradient(circle at center, rgba(255,255,255,0.15), transparent 70%)'}} />
                <span className="relative flex items-center justify-center gap-3 text-white text-sm font-bold tracking-widest uppercase">
                  <Zap className="w-4 h-4 fill-white" /> INITIALIZE SYSTEM
                </span>
              </button>
            </Link>
            <Link to="/login">
              <button className="px-10 py-4 min-w-[220px] text-sm font-bold tracking-widest uppercase border border-white/[0.1] bg-white/[0.02] hover:bg-white/[0.05] hover:border-emerald-500/30 text-gray-300 hover:text-white rounded-xl transition-all backdrop-blur-md">
                ENTER DASHBOARD →
              </button>
            </Link>
          </div>

          <p className="mt-10 text-[11px] text-gray-600 uppercase tracking-widest font-bold animate-fade-in-up" style={{animationDelay:'400ms'}}>
            Demo: <span className="font-mono text-cyan-400/80">admin@logitrack.com</span> / <span className="font-mono text-cyan-400/80">admin123</span>
          </p>

          {/* Hero mockup bar */}
          <div className="mt-28 w-full max-w-5xl mx-auto rounded-3xl border border-white/[0.07] bg-black/60 backdrop-blur-xl overflow-hidden shadow-[0_40px_80px_rgba(0,0,0,0.8)] animate-fade-in-up" style={{animationDelay:'500ms'}}>
            <div className="flex items-center gap-3 px-6 py-4 border-b border-white/[0.05] bg-white/[0.02]">
              {['#ef4444','#f59e0b','#10b981'].map(c => <span key={c} className="w-3 h-3 rounded-full" style={{background:c}} />)}
              <span className="ml-3 text-[10px] font-mono text-gray-600 tracking-widest">aether-command-center.ai/dashboard</span>
              <div className="ml-auto flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_8px_rgba(16,185,129,0.8)]" />
                <span className="text-[10px] text-emerald-400 font-bold uppercase tracking-widest">Live</span>
              </div>
            </div>
            <div className="p-8 grid grid-cols-4 gap-6">
              {[{l:'Fleet Active',v:'12',c:'text-emerald-400'},{l:'At Risk',v:'2',c:'text-red-400'},{l:'CO₂ Saved',v:'180kg',c:'text-cyan-400'},{l:'On-Time',v:'94.2%',c:'text-emerald-400'}].map(d => (
                <div key={d.l} className="bg-white/[0.03] border border-white/[0.05] rounded-xl p-4 text-center">
                  <p className={`text-2xl font-bold font-mono ${d.c} drop-shadow-[0_0_8px_currentColor]`}>{d.v}</p>
                  <p className="text-[9px] text-gray-600 uppercase tracking-widest mt-1 font-bold">{d.l}</p>
                </div>
              ))}
            </div>
            <div className="px-8 pb-8 grid grid-cols-3 gap-5">
              {['TRK-01 · Bangalore→Chennai · 68km/h · On Time','TRK-02 · Mysore→Coimbatore · ⚠ AT RISK · Cold Chain 6.1°C','TRK-03 · Hubli→Hyderabad · 72km/h · On Time'].map((t,i) => (
                <div key={i} className={`p-4 rounded-xl border text-[11px] font-mono leading-relaxed ${i===1?'border-red-500/30 bg-red-500/5 text-red-300':'border-white/[0.05] bg-white/[0.02] text-gray-500'}`}>{t}</div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Animated Stats */}
      <section ref={statsRef} className="w-full py-32 px-8 relative flex justify-center z-10">
        <div className="w-full max-w-6xl grid grid-cols-2 md:grid-cols-4 gap-8">
          {rawStats.map((s, i) => (
            <div key={s.label} className="bg-black/60 backdrop-blur-xl border border-white/[0.05] rounded-3xl p-10 flex flex-col items-center relative overflow-hidden group hover:border-emerald-500/20 transition-all duration-500">
              <div className="absolute inset-0 bg-gradient-to-br from-white/[0.02] to-transparent pointer-events-none" />
              <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-emerald-500/30 to-transparent" />
              <p className={`text-4xl md:text-5xl font-black font-mono bg-gradient-to-r ${s.color} bg-clip-text text-transparent group-hover:scale-110 transition-transform duration-300`}>
                {counts[i]}{s.suffix}
              </p>
              <p className="text-[10px] text-gray-500 mt-3 uppercase tracking-widest font-bold text-center">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="w-full py-32 px-8 relative flex justify-center z-10">
        <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-white/[0.08] to-transparent" />
        <div className="w-full max-w-7xl">
          <div className="text-center mb-24">
            <p className="text-[11px] font-bold text-emerald-400 tracking-[0.3em] uppercase mb-6 drop-shadow-[0_0_10px_rgba(16,185,129,0.8)]">System Capabilities</p>
            <h2 className="text-5xl md:text-6xl font-black tracking-tighter text-white leading-tight">Built for the Future<br /><span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent inline-block mt-2">of Freight Intelligence.</span></h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((f, i) => {
              const cls = colorMap[f.color] || colorMap.emerald;
              const [textCls] = cls.split(' ');
              return (
                <div key={f.title} className="bg-black/50 backdrop-blur-xl rounded-3xl border border-white/[0.05] p-10 hover:border-white/[0.12] transition-all duration-500 group relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-48 h-48 rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" style={{background:`radial-gradient(circle at top right, ${f.color==='emerald'?'rgba(16,185,129,0.08)':f.color==='purple'?'rgba(168,85,247,0.08)':f.color==='cyan'?'rgba(6,182,212,0.08)':f.color==='red'?'rgba(239,68,68,0.08)':'rgba(59,130,246,0.08)'}, transparent)`}} />
                  <div className="flex items-start justify-between mb-8">
                    <div className={`w-14 h-14 rounded-2xl flex items-center justify-center border ${cls}`}>
                      <f.icon className={`w-6 h-6 ${textCls} drop-shadow-[0_0_8px_currentColor]`} />
                    </div>
                    <span className={`text-[10px] font-bold px-3 py-1.5 rounded-full border ${cls} uppercase tracking-[0.2em]`}>{f.tag}</span>
                  </div>
                  <h3 className="font-bold text-base tracking-[0.2em] uppercase text-white mb-4">{f.title}</h3>
                  <p className="text-base text-gray-500 leading-loose font-light">{f.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="w-full py-32 px-8 relative flex justify-center z-10 bg-black/30">
        <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-white/[0.05] to-transparent" />
        <div className="w-full max-w-6xl">
          <div className="text-center mb-24">
            <p className="text-[11px] font-bold text-cyan-400 tracking-[0.3em] uppercase mb-6">Protocol Sequence</p>
            <h2 className="text-5xl md:text-6xl font-black tracking-tighter text-white">Operational in <span className="text-cyan-400">3 Steps.</span></h2>
          </div>
          <div className="grid md:grid-cols-3 gap-12 relative">
            <div className="hidden md:block absolute top-16 left-[20%] right-[20%] h-px bg-gradient-to-r from-emerald-500/20 via-cyan-500/20 to-blue-500/20" style={{borderTop:'1px dashed rgba(16,185,129,0.2)'}} />
            {steps.map((s, i) => (
              <div key={s.num} className="text-center group">
                <div className="w-32 h-32 mx-auto rounded-3xl bg-black border border-white/[0.08] flex flex-col items-center justify-center relative z-10 mb-8 shadow-[0_0_40px_rgba(0,0,0,0.8)] group-hover:border-emerald-500/30 group-hover:shadow-[0_0_30px_rgba(16,185,129,0.1)] transition-all duration-500">
                  <div className="absolute inset-0 rounded-3xl border border-emerald-500/10 scale-110 animate-pulse opacity-0 group-hover:opacity-100 transition-opacity" style={{animationDelay:`${i*300}ms`}} />
                  <span className="text-4xl font-black font-mono text-emerald-400 drop-shadow-[0_0_10px_currentColor]">{s.num}</span>
                  <s.icon className="w-6 h-6 text-gray-600 mt-2 group-hover:text-emerald-400 transition-colors" />
                </div>
                <h3 className="font-bold text-base tracking-[0.2em] uppercase text-white mb-4">{s.title}</h3>
                <p className="text-base text-gray-500 font-light max-w-[280px] mx-auto leading-loose">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="w-full py-32 px-8 relative flex justify-center z-10">
        <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-white/[0.08] to-transparent" />
        <div className="w-full max-w-7xl">
          <div className="text-center mb-24">
            <p className="text-[11px] font-bold text-purple-400 tracking-[0.3em] uppercase mb-6">Operator Testimonials</p>
            <h2 className="text-5xl md:text-6xl font-black tracking-tighter text-white">Trusted by <span className="text-purple-400">500+ Fleets.</span></h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((t, i) => (
              <div key={t.name} className="bg-black/60 backdrop-blur-xl border border-white/[0.06] rounded-3xl p-10 relative overflow-hidden group hover:border-purple-500/20 transition-all duration-500">
                <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-purple-500/20 to-transparent" />
                <p className="text-5xl text-purple-500/30 font-black mb-6 leading-none">"</p>
                <p className="text-base text-gray-300 leading-loose font-light mb-10">"{t.text}"</p>
                <div className="flex items-center gap-4 pt-6 border-t border-white/[0.05]">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-500/30 to-fuchsia-500/30 border border-purple-500/20 flex items-center justify-center shrink-0">
                    <span className="text-xs font-black text-purple-300">{t.avatar}</span>
                  </div>
                  <div>
                    <p className="text-sm font-bold text-white">{t.name}</p>
                    <p className="text-[11px] text-gray-500 font-light tracking-wide mt-0.5">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="w-full py-32 px-6 relative overflow-hidden flex justify-center z-10">
        <div className="absolute inset-0 bg-gradient-to-t from-emerald-900/15 via-transparent to-transparent pointer-events-none" />
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-emerald-500/10 rounded-t-full blur-[80px] pointer-events-none" />
        <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-emerald-500/20 to-transparent" />
        <div className="w-full max-w-3xl text-center relative z-10 flex flex-col items-center">
          <div className="w-16 h-16 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center mb-8 shadow-[0_0_40px_rgba(16,185,129,0.2)]">
            <Zap className="w-8 h-8 text-emerald-400 drop-shadow-[0_0_15px_currentColor]" />
          </div>
          <h2 className="text-4xl md:text-6xl font-black tracking-tighter text-white mb-6">Join the Intelligence<br /><span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">Grid.</span></h2>
          <p className="text-lg text-gray-500 font-light mb-12 max-w-xl">Deploy your fleet to the AETHER command network. AI-driven routing, real-time tracking, and ESG reporting — all in one platform.</p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link to="/login?tab=register">
              <button className="relative overflow-hidden group rounded-xl px-12 py-5">
                <div className="absolute inset-0 bg-gradient-to-r from-emerald-500 via-cyan-500 to-blue-500 opacity-90 group-hover:opacity-100 transition-opacity" />
                <div className="absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity" style={{background:'radial-gradient(circle at 50% 50%, white, transparent 60%)'}} />
                <span className="relative flex items-center gap-3 text-white text-sm font-bold tracking-widest uppercase">
                  START FREE TRIAL <ArrowRight className="w-5 h-5" />
                </span>
              </button>
            </Link>
            <Link to="/login">
              <button className="px-12 py-5 text-sm font-bold tracking-widest uppercase border border-white/[0.1] bg-white/[0.02] hover:bg-white/[0.05] text-gray-400 hover:text-white rounded-xl transition-all">
                VIEW LIVE DEMO
              </button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="w-full border-t border-white/[0.05] bg-black/80 py-12 px-6 flex justify-center z-10 relative">
        <div className="w-full max-w-6xl">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-8 pb-8 border-b border-white/[0.05]">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center">
                <Zap className="w-4 h-4 text-emerald-400" />
              </div>
              <span className="font-black tracking-[0.2em] text-white text-sm">AETHER</span>
              <span className="text-[9px] text-emerald-400 font-mono border border-emerald-500/20 bg-emerald-500/10 px-1.5 py-0.5 rounded">v2.0</span>
            </div>
            <div className="flex gap-8 text-[10px] uppercase tracking-widest font-bold text-gray-600">
              {['Platform','Features','Pricing','Docs','Privacy','Terms','Status'].map(l => (
                <span key={l} className="hover:text-emerald-400 cursor-pointer transition-colors">{l}</span>
              ))}
            </div>
          </div>
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <span className="text-[10px] text-gray-700 uppercase tracking-widest font-bold">© 2026 AETHER Intelligence. All Systems Operational.</span>
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_5px_currentColor]" />
              <span className="text-[9px] text-emerald-500 font-mono font-bold uppercase tracking-widest">All Systems Nominal</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
