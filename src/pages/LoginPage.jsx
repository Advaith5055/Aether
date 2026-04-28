import { useState, useEffect } from 'react';
import { useNavigate, Link, useSearchParams } from 'react-router-dom';
import { Zap, Mail, Lock, User, ArrowLeft, ArrowRight, Eye, EyeOff, Truck, Shield, Terminal, Activity } from 'lucide-react';
import { useAuth } from '../lib/auth';

const bootLogs = [
  'AETHER [Version 2.0.1]',
  '(c) 2026 Deepmind Matrix. All rights reserved.',
  '',
  '> INITIALIZING SECURE UPLINK...',
  '> ESTABLISHING CONNECTION TO FLEET MATRIX...',
  '> LOADING AI CORE MODELS [TACTICAL, LOGISTICS, ESG]...',
  '> BYPASSING REGIONAL FIREWALLS [SUCCESS]',
  '> SYNCHRONIZING REAL-TIME TELEMETRY...',
  '> SYSTEM READY. WAITING FOR OPERATOR AUTHENTICATION.'
];

export default function LoginPage() {
  const [searchParams] = useSearchParams();
  const [mode, setMode] = useState(searchParams.get('tab') === 'register' ? 'register' : 'login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [logs, setLogs] = useState([]);
  const navigate = useNavigate();
  const { login, register } = useAuth();

  useEffect(() => {
    let currentLog = 0;
    const interval = setInterval(() => {
      if (currentLog < bootLogs.length) {
        setLogs(prev => [...prev, bootLogs[currentLog]]);
        currentLog++;
      } else {
        clearInterval(interval);
      }
    }, 400);
    return () => clearInterval(interval);
  }, []);

  const handleLogin = (e) => {
    e.preventDefault();
    setError('');
    if (login(email, password)) {
      navigate('/command-center');
    } else {
      setError('ACCESS DENIED: Invalid credentials detected.');
    }
  };

  const handleRegister = (e) => {
    e.preventDefault();
    setError('');
    if (!name || !email || !password) {
      setError('SYSTEM ERROR: All parameters must be provided.');
      return;
    }
    register(name, email, password);
    navigate('/command-center');
  };

  const inputClass = 'w-full h-12 bg-black/50 border border-white/[0.08] rounded-xl px-4 pl-11 text-[13px] text-white placeholder-gray-600 focus:outline-none focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/50 focus:bg-emerald-500/[0.03] transition-all shadow-[inset_0_2px_4px_rgba(0,0,0,0.6)] backdrop-blur-xl';

  return (
    <div className="min-h-screen bg-[#040407] flex text-gray-100 selection:bg-emerald-500/30 overflow-hidden relative">
      {/* Animated grid background */}
      <div className="absolute inset-0 pointer-events-none z-0" style={{backgroundImage:'linear-gradient(rgba(16,185,129,0.03) 1px,transparent 1px),linear-gradient(90deg,rgba(16,185,129,0.03) 1px,transparent 1px)',backgroundSize:'60px 60px'}} />
      <div className="absolute top-1/2 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-emerald-500/[0.04] rounded-full blur-[150px] pointer-events-none z-0" />
      
      {/* Left panel */}
      <div className="hidden lg:flex lg:w-[55%] relative items-center justify-center p-20 border-r border-white/[0.05] z-10 bg-black/40 backdrop-blur-sm">
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-900/10 via-transparent to-transparent pointer-events-none" />
        
        <div className="w-full max-w-xl relative z-10 slide-in">
          <div className="flex items-center gap-4 mb-14">
            <div className="w-14 h-14 rounded-2xl bg-emerald-500/10 flex items-center justify-center border border-emerald-500/20 shadow-[0_0_20px_rgba(16,185,129,0.2)]">
              <Zap className="w-7 h-7 text-emerald-400 drop-shadow-[0_0_8px_currentColor]" />
            </div>
            <span className="text-4xl font-black text-white tracking-[0.2em] drop-shadow-[0_0_10px_rgba(255,255,255,0.2)]">AETHER</span>
          </div>

          {/* Terminal Box */}
          <div className="mb-14 w-full h-[260px] bg-black/60 border border-white/[0.05] rounded-3xl p-8 font-mono text-[11px] leading-relaxed text-emerald-400/70 overflow-hidden shadow-[inset_0_0_30px_rgba(0,0,0,0.8)] relative">
            <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-emerald-500/20 via-cyan-500/20 to-transparent" />
            <div className="flex items-center gap-3 mb-6 border-b border-white/[0.05] pb-4 text-gray-500">
              <Terminal className="w-5 h-5" />
              <span className="uppercase tracking-widest font-bold text-[10px]">Secure Terminal Output</span>
            </div>
            <div className="space-y-2">
              {logs.map((log, i) => (
                <div key={i} className="animate-fade-in-up">{log}</div>
              ))}
              <div className="animate-pulse w-2 h-4 bg-emerald-400/50 mt-3" />
            </div>
          </div>
          
          <div className="space-y-5 text-sm bg-black/40 backdrop-blur-xl border border-white/[0.05] p-10 rounded-3xl shadow-[0_20px_40px_rgba(0,0,0,0.6)]">
            <div className="flex items-center gap-3 mb-8 border-b border-white/[0.05] pb-5">
              <Shield className="w-5 h-5 text-gray-500" />
              <h3 className="text-[11px] font-bold text-gray-400 uppercase tracking-[0.2em]">Authorized Credentials</h3>
            </div>
            <div className="grid grid-cols-1 gap-5">
              {[
                { icon: Shield, label: 'Command Admin', cred: 'admin@logitrack.com', pass: 'admin123', color: 'text-emerald-400', bg: 'bg-emerald-500/10 border-emerald-500/20', shadow: 'shadow-[0_0_15px_rgba(16,185,129,0.1)]' },
                { icon: User, label: 'Fleet Manager', cred: 'manager@logitrack.com', pass: 'manager123', color: 'text-cyan-400', bg: 'bg-cyan-500/10 border-cyan-500/20', shadow: 'shadow-[0_0_15px_rgba(6,182,212,0.1)]' },
                { icon: Truck, label: 'Field Driver', cred: 'driver@logitrack.com', pass: 'driver123', color: 'text-blue-400', bg: 'bg-blue-500/10 border-blue-500/20', shadow: 'shadow-[0_0_15px_rgba(59,130,246,0.1)]' },
              ].map((c, i) => (
                <div key={c.label} className="flex items-center gap-5 group p-4 rounded-2xl border border-white/[0.02] bg-white/[0.01] hover:bg-white/[0.03] hover:border-white/[0.08] transition-all cursor-pointer" style={{ animationDelay: `${i * 100}ms` }} onClick={() => { setEmail(c.cred); setPassword(c.pass); }}>
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center border ${c.bg} ${c.shadow} group-hover:scale-110 transition-transform`}>
                    <c.icon className={`w-4 h-4 ${c.color}`} />
                  </div>
                  <div className="flex-1 flex items-center justify-between">
                    <span className="font-bold text-gray-200 text-xs tracking-widest uppercase">{c.label}</span>
                    <div className="text-right">
                      <div className="font-mono text-[11px] text-gray-400 group-hover:text-white transition-colors">{c.cred}</div>
                      <div className="font-mono text-[9px] text-gray-500 mt-0.5">Key: {c.pass}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Right panel (Auth Form) */}
      <div className="flex-1 flex items-center justify-center p-8 relative z-10">
        <div className="w-full max-w-[420px] relative">
          <Link to="/" className="inline-flex items-center gap-2 text-[10px] font-bold tracking-[0.2em] uppercase text-gray-500 hover:text-emerald-400 mb-16 transition-colors group">
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" /> Terminate Connection
          </Link>

          <div className="mb-14">
            <h1 className="text-5xl font-black text-white mb-5 tracking-tighter drop-shadow-[0_0_20px_rgba(255,255,255,0.1)]">
              {mode === 'login' ? 'Authenticate.' : 'Initialize.'}
            </h1>
            <p className="text-base text-gray-400 font-light leading-loose">
              {mode === 'login' ? 'Enter credentials to access the central intelligence grid.' : 'Register a new commander profile to the matrix.'}
            </p>
          </div>

          {error && (
            <div className="mb-6 p-4 rounded-xl bg-red-500/10 border border-red-500/20 flex items-start gap-3 slide-in shadow-[0_0_20px_rgba(239,68,68,0.15)]">
              <Shield className="w-4 h-4 text-red-400 animate-pulse mt-0.5" />
              <span className="text-red-400 text-[11px] font-bold tracking-widest uppercase leading-relaxed">{error}</span>
            </div>
          )}

          {mode === 'login' ? (
            <form onSubmit={handleLogin} className="space-y-8 slide-up">
              <div>
                <label className="text-[10px] font-bold text-gray-500 uppercase tracking-[0.2em] mb-4 block">Uplink ID (Email)</label>
                <div className="relative group">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 group-focus-within:text-emerald-400 transition-colors" />
                  <input type="email" placeholder="admin@logitrack.com" className={`${inputClass} h-14`} value={email} onChange={(e) => setEmail(e.target.value)} />
                </div>
              </div>
              <div>
                <label className="text-[10px] font-bold text-gray-500 uppercase tracking-[0.2em] mb-4 block flex justify-between">
                  <span>Security Key (Password)</span>
                  <span className="text-gray-600 hover:text-emerald-400 cursor-pointer transition-colors">Forgot?</span>
                </label>
                <div className="relative group">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 group-focus-within:text-emerald-400 transition-colors" />
                  <input type={showPassword ? 'text' : 'password'} placeholder="••••••••" className={`${inputClass} h-14 pr-12`} value={password} onChange={(e) => setPassword(e.target.value)} />
                  <button type="button" className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-emerald-400 transition-colors" onClick={() => setShowPassword(!showPassword)}>
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>
              <button type="submit" className="w-full relative overflow-hidden group rounded-xl mt-10">
                <div className="absolute inset-0 bg-gradient-to-r from-emerald-500 via-cyan-500 to-blue-500 opacity-90 group-hover:opacity-100 transition-opacity" />
                <div className="absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity duration-300" style={{background:'radial-gradient(circle at center, white, transparent 70%)'}} />
                <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0IiBoZWlnaHQ9IjQiPgo8cmVjdCB3aWR0aD0iNCIgaGVpZ2h0PSI0IiBmaWxsPSIjZmZmIiBmaWxsLW9wYWNpdHk9IjAuMDUiLz4KPC9zdmc+')] opacity-30 mix-blend-overlay" />
                <div className="relative flex items-center justify-center h-16 text-white text-[12px] font-bold tracking-[0.2em] uppercase shadow-[0_0_20px_rgba(16,185,129,0.3)] transition-transform group-hover:-translate-y-0.5">
                  Establish Connection <ArrowRight className="w-5 h-5 ml-2" />
                </div>
              </button>
            </form>
          ) : (
            <form onSubmit={handleRegister} className="space-y-8 slide-up">
              <div>
                <label className="text-[10px] font-bold text-gray-500 uppercase tracking-[0.2em] mb-4 block">Commander Designation</label>
                <div className="relative group">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 group-focus-within:text-emerald-400 transition-colors" />
                  <input placeholder="John Doe" className={`${inputClass} h-14`} value={name} onChange={(e) => setName(e.target.value)} />
                </div>
              </div>
              <div>
                <label className="text-[10px] font-bold text-gray-500 uppercase tracking-[0.2em] mb-4 block">Uplink ID (Email)</label>
                <div className="relative group">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 group-focus-within:text-emerald-400 transition-colors" />
                  <input type="email" placeholder="you@company.com" className={`${inputClass} h-14`} value={email} onChange={(e) => setEmail(e.target.value)} />
                </div>
              </div>
              <div>
                <label className="text-[10px] font-bold text-gray-500 uppercase tracking-[0.2em] mb-4 block">Security Key (Password)</label>
                <div className="relative group">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 group-focus-within:text-emerald-400 transition-colors" />
                  <input type={showPassword ? 'text' : 'password'} placeholder="Min 6 characters" className={`${inputClass} h-14 pr-12`} value={password} onChange={(e) => setPassword(e.target.value)} />
                  <button type="button" className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-emerald-400 transition-colors" onClick={() => setShowPassword(!showPassword)}>
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>
              <button type="submit" className="w-full relative overflow-hidden group rounded-xl mt-10">
                <div className="absolute inset-0 bg-gradient-to-r from-emerald-500 via-cyan-500 to-blue-500 opacity-90 group-hover:opacity-100 transition-opacity" />
                <div className="absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity duration-300" style={{background:'radial-gradient(circle at center, white, transparent 70%)'}} />
                <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0IiBoZWlnaHQ9IjQiPgo8cmVjdCB3aWR0aD0iNCIgaGVpZ2h0PSI0IiBmaWxsPSIjZmZmIiBmaWxsLW9wYWNpdHk9IjAuMDUiLz4KPC9zdmc+')] opacity-30 mix-blend-overlay" />
                <div className="relative flex items-center justify-center h-16 text-white text-[12px] font-bold tracking-[0.2em] uppercase shadow-[0_0_20px_rgba(16,185,129,0.3)] transition-transform group-hover:-translate-y-0.5">
                  Generate Profile <Activity className="w-5 h-5 ml-2" />
                </div>
              </button>
            </form>
          )}

          <div className="mt-12 flex items-center gap-4">
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-white/[0.05] to-white/[0.05]" />
            <span className="text-[10px] font-bold text-gray-600 uppercase tracking-[0.2em]">SYSTEM</span>
            <div className="flex-1 h-px bg-gradient-to-l from-transparent via-white/[0.05] to-white/[0.05]" />
          </div>

          <p className="mt-12 text-center text-[11px] tracking-[0.2em] font-bold uppercase text-gray-500">
            {mode === 'login' ? (
              <>No active profile? <button className="text-emerald-400 hover:text-emerald-300 hover:drop-shadow-[0_0_8px_currentColor] transition-all ml-1 border-b border-emerald-500/30 pb-0.5" onClick={() => { setMode('register'); setError(''); }}>Initialize</button></>
            ) : (
              <>Profile detected? <button className="text-emerald-400 hover:text-emerald-300 hover:drop-shadow-[0_0_8px_currentColor] transition-all ml-1 border-b border-emerald-500/30 pb-0.5" onClick={() => { setMode('login'); setError(''); }}>Authenticate</button></>
            )}
          </p>
        </div>
      </div>
    </div>
  );
}
