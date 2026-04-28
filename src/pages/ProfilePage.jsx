import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, Mail, Phone, Building, Shield, Save, LogOut, Activity, Network, Fingerprint, Zap } from 'lucide-react';
import { useAuth } from '../lib/auth';
import AppNav from '../components/AppNav';

export default function ProfilePage() {
  const { user, isAuthenticated, updateProfile, logout } = useAuth();
  const navigate = useNavigate();

  const [name, setName] = useState(user?.name ?? '');
  const [phone, setPhone] = useState(user?.phone ?? '');
  const [company, setCompany] = useState(user?.company ?? '');
  const [saved, setSaved] = useState(false);

  if (!isAuthenticated || !user) {
    navigate('/login');
    return null;
  }

  const handleSave = (e) => {
    e.preventDefault();
    updateProfile({ name, phone, company });
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const inputClass = 'w-full h-14 bg-black/60 border border-white/[0.08] rounded-xl px-4 pl-11 text-base text-white placeholder-gray-600 focus:outline-none focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/50 focus:bg-emerald-500/5 transition-all shadow-[inset_0_2px_4px_rgba(0,0,0,0.6)] backdrop-blur-md';

  const userStats = [
    { label: 'Active Fleets', value: '12', icon: Activity, color: 'text-emerald-400' },
    { label: 'Clearance', value: 'Level 4', icon: Fingerprint, color: 'text-cyan-400' },
    { label: 'Network Nodes', value: '1,420', icon: Network, color: 'text-purple-400' },
    { label: 'Uptime', value: '99.9%', icon: Zap, color: 'text-amber-400' }
  ];

  return (
    <AppNav>
      <div className="flex-1 flex flex-col overflow-hidden relative bg-[#040407]">
        {/* Animated grid background */}
        <div className="absolute inset-0 pointer-events-none z-0" style={{backgroundImage:'linear-gradient(rgba(16,185,129,0.03) 1px,transparent 1px),linear-gradient(90deg,rgba(16,185,129,0.03) 1px,transparent 1px)',backgroundSize:'60px 60px'}} />
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-emerald-500/[0.04] rounded-full blur-[150px] pointer-events-none z-0" />
        
        <header className="h-20 flex items-center justify-between border-b border-white/[0.05] px-10 bg-black/60 backdrop-blur-xl shrink-0 z-10 relative">
          <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-emerald-500/20 to-transparent" />
          <div className="flex items-center gap-4">
            <User className="w-6 h-6 text-emerald-400 drop-shadow-[0_0_8px_currentColor]" />
            <h1 className="text-[15px] font-bold text-white tracking-widest uppercase drop-shadow-[0_0_10px_rgba(255,255,255,0.2)]">Commander Profile</h1>
          </div>
          <div className="flex items-center gap-3 px-4 py-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 text-[11px] font-bold uppercase tracking-widest text-emerald-400 shadow-[0_0_15px_rgba(16,185,129,0.1)]">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_5px_currentColor]" />
            Uplink Active
          </div>
        </header>
        
        <main className="flex-1 p-12 overflow-auto z-10">
          <div className="max-w-5xl mx-auto space-y-10 slide-up">
            {/* Profile header and stats grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 bg-black/60 backdrop-blur-xl border border-white/[0.05] rounded-3xl p-10 relative overflow-hidden group shadow-[0_10px_30px_rgba(0,0,0,0.5)]">
                <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-emerald-500/10 to-transparent rounded-bl-full pointer-events-none" />
                <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-emerald-500/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                
                <div className="flex items-center gap-10 relative z-10">
                  <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-emerald-500/10 to-cyan-500/10 border border-emerald-500/20 flex items-center justify-center shadow-[0_0_20px_rgba(16,185,129,0.15)] group-hover:shadow-[0_0_40px_rgba(16,185,129,0.25)] transition-all group-hover:scale-105 duration-500">
                    <User className="w-12 h-12 text-emerald-400 drop-shadow-[0_0_8px_currentColor]" />
                  </div>
                  <div>
                    <h2 className="text-4xl font-black text-white tracking-tighter drop-shadow-[0_0_15px_rgba(255,255,255,0.1)]">{user.name}</h2>
                    <div className="flex items-center gap-4 mt-3">
                      <p className="text-[11px] text-emerald-400 flex items-center gap-1.5 font-bold uppercase tracking-widest bg-emerald-500/10 px-3 py-1.5 rounded border border-emerald-500/20 shadow-[0_0_10px_rgba(16,185,129,0.1)]">
                        <Shield className="w-3.5 h-3.5" /> {user.role}
                      </p>
                      <span className="text-[11px] text-gray-400 font-mono tracking-widest">{user.email}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Quick Stats Grid */}
              <div className="grid grid-cols-2 gap-6">
                {userStats.map((stat, i) => (
                  <div key={stat.label} className="bg-black/60 backdrop-blur-xl border border-white/[0.05] rounded-3xl p-8 flex flex-col justify-center items-center text-center relative overflow-hidden group hover:border-white/[0.1] transition-all shadow-[0_10px_30px_rgba(0,0,0,0.5)]" style={{animationDelay: `${i * 100}ms`}}>
                    <div className="absolute inset-0 bg-gradient-to-b from-white/[0.02] to-transparent pointer-events-none" />
                    <stat.icon className={`w-5 h-5 mb-2 ${stat.color} drop-shadow-[0_0_8px_currentColor] group-hover:scale-110 transition-transform duration-300`} />
                    <p className={`text-2xl font-black font-mono ${stat.color} drop-shadow-[0_0_8px_currentColor]`}>{stat.value}</p>
                    <p className="text-[9px] text-gray-500 uppercase tracking-[0.2em] font-bold mt-1">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Edit form */}
            <div className="bg-black/60 backdrop-blur-xl border border-white/[0.05] rounded-3xl p-12 shadow-[0_10px_30px_rgba(0,0,0,0.5)] relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-t from-emerald-500/5 via-transparent to-transparent pointer-events-none" />
              
              <div className="flex items-center gap-4 mb-10 border-b border-white/[0.05] pb-6 relative z-10">
                <Shield className="w-5 h-5 text-cyan-400 drop-shadow-[0_0_8px_currentColor]" />
                <h3 className="text-[12px] font-bold text-white uppercase tracking-[0.2em]">Identification Parameters</h3>
              </div>
              
              <form onSubmit={handleSave} className="space-y-10 relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                  <div>
                    <label className="text-[11px] font-bold text-gray-500 uppercase tracking-[0.2em] mb-4 block">Commander Designation (Name)</label>
                    <div className="relative group">
                      <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500 group-focus-within:text-cyan-400 transition-colors" />
                      <input className={inputClass} value={name} onChange={e => setName(e.target.value)} />
                    </div>
                  </div>
                  <div>
                    <label className="text-[11px] font-bold text-gray-500 uppercase tracking-[0.2em] mb-4 block">Uplink ID (Email)</label>
                    <div className="relative group">
                      <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-600" />
                      <input className={inputClass + ' opacity-50 cursor-not-allowed text-gray-400'} value={user.email} disabled />
                    </div>
                  </div>
                  <div>
                    <label className="text-[11px] font-bold text-gray-500 uppercase tracking-[0.2em] mb-4 block">Comms Frequency (Phone)</label>
                    <div className="relative group">
                      <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500 group-focus-within:text-cyan-400 transition-colors" />
                      <input className={inputClass} placeholder="+91 00000 00000" value={phone} onChange={e => setPhone(e.target.value)} />
                    </div>
                  </div>
                  <div>
                    <label className="text-[11px] font-bold text-gray-500 uppercase tracking-[0.2em] mb-4 block">Affiliation (Company)</label>
                    <div className="relative group">
                      <Building className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500 group-focus-within:text-cyan-400 transition-colors" />
                      <input className={inputClass} placeholder="Your company name" value={company} onChange={e => setCompany(e.target.value)} />
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center gap-4 pt-6 border-t border-white/[0.05]">
                  <button type="submit" className="relative overflow-hidden group rounded-xl px-10 py-3.5">
                    <div className="absolute inset-0 bg-gradient-to-r from-emerald-600 to-cyan-600 opacity-90 group-hover:opacity-100 transition-opacity" />
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity duration-300" style={{background:'radial-gradient(circle at center, white, transparent 70%)'}} />
                    <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0IiBoZWlnaHQ9IjQiPgo8cmVjdCB3aWR0aD0iNCIgaGVpZ2h0PSI0IiBmaWxsPSIjZmZmIiBmaWxsLW9wYWNpdHk9IjAuMDUiLz4KPC9zdmc+')] opacity-30 mix-blend-overlay" />
                    <span className="relative flex items-center justify-center gap-2 text-white text-[11px] font-bold tracking-[0.2em] uppercase shadow-[0_0_20px_rgba(16,185,129,0.3)] transition-transform group-hover:-translate-y-0.5">
                      <Save className="w-4 h-4" /> Sync Parameters
                    </span>
                  </button>
                  {saved && (
                    <span className="text-[11px] text-emerald-400 font-bold uppercase tracking-[0.2em] flex items-center gap-2 animate-fade-in-up">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_currentColor] animate-pulse" /> Sync Complete
                    </span>
                  )}
                </div>
              </form>
            </div>

            {/* Logout */}
            <div className="bg-black/60 backdrop-blur-xl border border-red-500/10 rounded-3xl p-10 flex flex-col md:flex-row items-center justify-between shadow-[0_10px_30px_rgba(0,0,0,0.5)] group hover:border-red-500/20 transition-colors">
              <div className="mb-6 md:mb-0 text-center md:text-left">
                <h3 className="text-[12px] font-bold text-red-400 uppercase tracking-[0.2em] drop-shadow-[0_0_8px_rgba(239,68,68,0.5)] mb-2">Terminate Session</h3>
                <p className="text-[11px] text-gray-500 uppercase tracking-widest font-light">Sever connection to the logistics intelligence grid.</p>
              </div>
              <button onClick={handleLogout} className="h-14 px-10 bg-red-500/10 hover:bg-red-500/20 border border-red-500/20 hover:border-red-500/50 text-red-400 hover:text-red-300 rounded-xl text-[11px] font-bold uppercase tracking-[0.2em] flex items-center gap-3 transition-all shadow-[0_0_15px_rgba(239,68,68,0.1)] hover:shadow-[0_0_25px_rgba(239,68,68,0.3)] group-hover:-translate-y-0.5">
                <LogOut className="w-5 h-5" /> Terminate Uplink
              </button>
            </div>
          </div>
        </main>
      </div>
    </AppNav>
  );
}
