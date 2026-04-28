import { useState } from 'react';
import { Settings, Key, Bell, Sliders, Database, Download, ChevronRight, Check, Zap, Shield, Globe, Moon, Sun, Monitor, Save, RefreshCw, AlertCircle, CheckCircle } from 'lucide-react';
import AppNav from '../components/AppNav';
import { useAuth } from '../lib/auth';

const Toggle = ({ checked, onChange, color = 'emerald' }) => (
  <button
    onClick={() => onChange(!checked)}
    className={`relative w-11 h-6 rounded-full transition-all duration-300 ${
      checked ? `bg-${color}-500/80 shadow-[0_0_10px_rgba(16,185,129,0.4)]` : 'bg-white/[0.08]'
    }`}
  >
    <div className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white shadow-md transition-transform duration-300 ${checked ? 'translate-x-5' : 'translate-x-0'}`} />
  </button>
);

const SettingRow = ({ label, desc, children, border = true }) => (
  <div className={`flex items-center justify-between py-5 ${border ? 'border-b border-white/[0.05]' : ''}`}>
    <div className="flex-1 pr-8">
      <p className="text-[14px] font-semibold text-white">{label}</p>
      {desc && <p className="text-[12px] text-gray-500 mt-1 font-light">{desc}</p>}
    </div>
    <div className="shrink-0">{children}</div>
  </div>
);

const SectionHeader = ({ icon: Icon, title, desc, color = 'emerald' }) => (
  <div className="flex items-start gap-5 mb-8">
    <div className={`w-12 h-12 rounded-xl bg-${color}-500/10 border border-${color}-500/20 flex items-center justify-center shrink-0 shadow-[0_0_15px_rgba(16,185,129,0.1)]`}>
      <Icon className={`w-6 h-6 text-${color}-400`} />
    </div>
    <div className="mt-1">
      <h3 className="text-[14px] font-bold text-white tracking-widest uppercase">{title}</h3>
      <p className="text-[12px] text-gray-500 mt-1 font-light">{desc}</p>
    </div>
  </div>
);

export default function SettingsPage() {
  const { user } = useAuth();

  // Notification settings
  const [notifs, setNotifs] = useState({
    weatherAlerts: true,
    deliveryUpdates: true,
    coldChainWarnings: true,
    systemEvents: false,
    rerouteAlerts: true,
  });

  // Simulation settings
  const [simSettings, setSimSettings] = useState({
    autoStart: false,
    trafficOverlay: true,
    realWorldRoutes: true,
    carbonTracking: true,
    soundEffects: false,
  });

  // AI settings
  const [aiSettings, setAiSettings] = useState({
    autoAnalyze: true,
    proactiveSuggestions: true,
    useGemini: false,
  });

  const [geminiKey, setGeminiKey] = useState(import.meta.env.VITE_GEMINI_API_KEY || '');
  const [saved, setSaved] = useState(false);
  const [theme, setTheme] = useState('dark');

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  const themes = [
    { id: 'dark', label: 'Dark', icon: Moon, desc: 'Default tactical HUD' },
    { id: 'darker', label: 'Deeper', icon: Monitor, desc: 'Max contrast OLED' },
    { id: 'midnight', label: 'Midnight', icon: Sun, desc: 'Blue-tinted dark' },
  ];

  return (
    <AppNav>
      <div className="flex-1 flex flex-col overflow-hidden relative bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-gray-900 via-[#0a0a0a] to-[#0a0a0a]">
        {/* Header */}
        <header className="h-20 flex items-center justify-between border-b border-white/[0.05] px-10 bg-[#0a0a0a]/80 backdrop-blur-xl shrink-0 z-10">
          <div className="flex items-center gap-4">
            <Settings className="w-6 h-6 text-emerald-400 drop-shadow-[0_0_8px_currentColor]" />
            <h1 className="text-[14px] font-bold text-white tracking-widest uppercase">System Configuration</h1>
          </div>
          <button
            onClick={handleSave}
            className="relative overflow-hidden group rounded-xl px-8 py-3"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-emerald-600 to-cyan-600 opacity-90 group-hover:opacity-100 transition-opacity" />
            <span className="relative flex items-center gap-3 text-white text-[12px] font-bold tracking-[0.2em] uppercase">
              {saved ? <><Check className="w-4 h-4" /> Saved</> : <><Save className="w-4 h-4" /> Save Config</>}
            </span>
          </button>
        </header>

        <main className="flex-1 overflow-auto custom-scrollbar p-10 space-y-10">
          {saved && (
            <div className="flex items-center gap-4 p-5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 slide-up">
              <CheckCircle className="w-6 h-6 text-emerald-400" />
              <span className="text-[13px] text-emerald-400 font-bold tracking-[0.2em] uppercase">Configuration synchronized successfully</span>
            </div>
          )}

          <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
            {/* === AI Intelligence === */}
            <div className="bg-[#0a0a0a]/60 backdrop-blur-xl border border-white/[0.05] rounded-3xl p-10 shadow-[0_10px_30px_rgba(0,0,0,0.5)]">
              <SectionHeader icon={Zap} title="AI Intelligence Core" desc="Configure AETHER's multi-agent AI behavior" color="emerald" />
              <SettingRow label="Auto-Analyze Disruptions" desc="AI automatically detects and flags threats in real-time">
                <Toggle checked={aiSettings.autoAnalyze} onChange={v => setAiSettings(p => ({ ...p, autoAnalyze: v }))} />
              </SettingRow>
              <SettingRow label="Proactive Suggestions" desc="AI surfaces reroute recommendations before you ask">
                <Toggle checked={aiSettings.proactiveSuggestions} onChange={v => setAiSettings(p => ({ ...p, proactiveSuggestions: v }))} />
              </SettingRow>
              <SettingRow label="Use Gemini Live API" desc="Enable real Gemini AI responses (requires API key)" border={false}>
                <Toggle checked={aiSettings.useGemini} onChange={v => setAiSettings(p => ({ ...p, useGemini: v }))} />
              </SettingRow>

              {aiSettings.useGemini && (
                <div className="mt-4 pt-4 border-t border-white/[0.05] slide-up">
                  <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2 block">Gemini API Key</label>
                  <div className="relative">
                    <Key className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-600" />
                    <input
                      type="password"
                      value={geminiKey}
                      onChange={e => setGeminiKey(e.target.value)}
                      placeholder="AIza..."
                      className="w-full h-11 bg-black/40 border border-white/[0.05] rounded-xl pl-10 pr-4 text-sm font-mono text-white placeholder-gray-600 focus:outline-none focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/50 transition-all"
                    />
                  </div>
                  <p className="text-[10px] text-gray-500 mt-2 flex items-center gap-1.5">
                    <AlertCircle className="w-3 h-3" />
                    Get your key from <a href="https://aistudio.google.com" target="_blank" rel="noreferrer" className="text-emerald-400 underline ml-1">Google AI Studio</a>
                  </p>
                </div>
              )}
            </div>

            {/* === Notifications === */}
            <div className="bg-[#0a0a0a]/60 backdrop-blur-xl border border-white/[0.05] rounded-3xl p-10 shadow-[0_10px_30px_rgba(0,0,0,0.5)]">
              <SectionHeader icon={Bell} title="Event Notifications" desc="Control which alerts are surfaced to the operator" color="cyan" />
              <SettingRow label="Severe Weather Alerts" desc="Flash floods, storms, road closures">
                <Toggle checked={notifs.weatherAlerts} onChange={v => setNotifs(p => ({ ...p, weatherAlerts: v }))} />
              </SettingRow>
              <SettingRow label="Delivery Updates" desc="Departure confirmations and arrival notifications">
                <Toggle checked={notifs.deliveryUpdates} onChange={v => setNotifs(p => ({ ...p, deliveryUpdates: v }))} />
              </SettingRow>
              <SettingRow label="Cold Chain Warnings" desc="Temperature threshold breach alerts">
                <Toggle checked={notifs.coldChainWarnings} onChange={v => setNotifs(p => ({ ...p, coldChainWarnings: v }))} />
              </SettingRow>
              <SettingRow label="Reroute Alerts" desc="When AI recommends or executes route changes">
                <Toggle checked={notifs.rerouteAlerts} onChange={v => setNotifs(p => ({ ...p, rerouteAlerts: v }))} />
              </SettingRow>
              <SettingRow label="System Events" desc="Boot logs, route fetches, and tech updates" border={false}>
                <Toggle checked={notifs.systemEvents} onChange={v => setNotifs(p => ({ ...p, systemEvents: v }))} />
              </SettingRow>
            </div>

            {/* === Simulation Engine === */}
            <div className="bg-[#0a0a0a]/60 backdrop-blur-xl border border-white/[0.05] rounded-3xl p-10 shadow-[0_10px_30px_rgba(0,0,0,0.5)]">
              <SectionHeader icon={Sliders} title="Simulation Engine" desc="Configure real-time fleet simulation parameters" color="purple" />
              <SettingRow label="Auto-Start on Load" desc="Begin simulation automatically when dashboard opens">
                <Toggle checked={simSettings.autoStart} onChange={v => setSimSettings(p => ({ ...p, autoStart: v }))} />
              </SettingRow>
              <SettingRow label="Live Traffic Overlay" desc="Color-code routes by real-time congestion level">
                <Toggle checked={simSettings.trafficOverlay} onChange={v => setSimSettings(p => ({ ...p, trafficOverlay: v }))} />
              </SettingRow>
              <SettingRow label="OSRM Road-Snapped Routes" desc="Use real highway geometry instead of straight lines">
                <Toggle checked={simSettings.realWorldRoutes} onChange={v => setSimSettings(p => ({ ...p, realWorldRoutes: v }))} />
              </SettingRow>
              <SettingRow label="Carbon Footprint Tracking" desc="Track and log CO₂ per delivery in real-time">
                <Toggle checked={simSettings.carbonTracking} onChange={v => setSimSettings(p => ({ ...p, carbonTracking: v }))} />
              </SettingRow>
              <SettingRow label="Audio Alerts" desc="Play sound for critical events and reroutes" border={false}>
                <Toggle checked={simSettings.soundEffects} onChange={v => setSimSettings(p => ({ ...p, soundEffects: v }))} />
              </SettingRow>
            </div>

            {/* === UI Appearance === */}
            <div className="bg-[#0a0a0a]/60 backdrop-blur-xl border border-white/[0.05] rounded-3xl p-10 shadow-[0_10px_30px_rgba(0,0,0,0.5)]">
              <SectionHeader icon={Monitor} title="Interface Appearance" desc="Personalize the visual theme of your command center" color="blue" />
              <div className="grid grid-cols-3 gap-3 mb-6">
                {themes.map(t => (
                  <button
                    key={t.id}
                    onClick={() => setTheme(t.id)}
                    className={`relative p-4 rounded-xl border text-center transition-all group ${
                      theme === t.id
                        ? 'border-emerald-500/50 bg-emerald-500/10 shadow-[0_0_15px_rgba(16,185,129,0.15)]'
                        : 'border-white/[0.05] bg-black/20 hover:border-white/[0.1]'
                    }`}
                  >
                    <t.icon className={`w-5 h-5 mx-auto mb-2 ${theme === t.id ? 'text-emerald-400' : 'text-gray-500'}`} />
                    <p className={`text-xs font-bold tracking-widest uppercase ${theme === t.id ? 'text-emerald-400' : 'text-gray-500'}`}>{t.label}</p>
                    <p className="text-[9px] text-gray-600 mt-0.5">{t.desc}</p>
                    {theme === t.id && (
                      <div className="absolute top-2 right-2 w-4 h-4 rounded-full bg-emerald-500 flex items-center justify-center">
                        <Check className="w-2.5 h-2.5 text-white" />
                      </div>
                    )}
                  </button>
                ))}
              </div>

              <div className="border-t border-white/[0.05] pt-5 space-y-4">
                <h4 className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Map Provider</h4>
                {['Stadia Dark (Default)', 'OpenStreetMap', 'CartoDB Dark'].map((m, i) => (
                  <label key={m} className="flex items-center gap-3 cursor-pointer group">
                    <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center transition-all ${i === 0 ? 'border-emerald-500 bg-emerald-500/20' : 'border-gray-700 group-hover:border-gray-500'}`}>
                      {i === 0 && <div className="w-2 h-2 rounded-full bg-emerald-400" />}
                    </div>
                    <span className={`text-sm ${i === 0 ? 'text-white font-semibold' : 'text-gray-500 group-hover:text-gray-300'}`}>{m}</span>
                    {i === 0 && <span className="text-[9px] font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20 ml-auto uppercase tracking-widest">Active</span>}
                  </label>
                ))}
              </div>
            </div>

            {/* === Database === */}
            <div className="bg-[#0a0a0a]/60 backdrop-blur-xl border border-white/[0.05] rounded-3xl p-10 shadow-[0_10px_30px_rgba(0,0,0,0.5)]">
              <SectionHeader icon={Database} title="Backend Infrastructure" desc="Database and API connectivity status" color="amber" />
              
              <div className="space-y-3">
                {[
                  { label: 'Supabase Database', status: 'Demo Mode', icon: Database, color: 'amber', desc: 'Using demo data — configure real Supabase URL for persistence' },
                  { label: 'OSRM Routing API', status: 'Online', icon: Globe, color: 'emerald', desc: 'Real-world route geometry from OpenStreetMap' },
                  { label: 'Stadia Maps', status: 'Online', icon: Globe, color: 'emerald', desc: 'Dark tile layer for tactical map display' },
                  { label: 'Gemini AI API', status: geminiKey ? 'Configured' : 'Not Set', icon: Zap, color: geminiKey ? 'emerald' : 'gray', desc: geminiKey ? 'Live AI responses enabled' : 'Add API key above for live AI' },
                ].map(s => (
                  <div key={s.label} className={`flex items-center gap-4 p-4 rounded-xl border transition-all bg-black/20 border-${s.color}-500/10`}>
                    <div className={`w-9 h-9 rounded-lg bg-${s.color}-500/10 border border-${s.color}-500/20 flex items-center justify-center shrink-0`}>
                      <s.icon className={`w-4 h-4 text-${s.color}-400`} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-white">{s.label}</p>
                      <p className="text-xs text-gray-500 font-light truncate">{s.desc}</p>
                    </div>
                    <span className={`text-[9px] font-bold px-2.5 py-1 rounded-full uppercase tracking-widest shrink-0 bg-${s.color}-500/10 text-${s.color}-400 border border-${s.color}-500/20`}>
                      {s.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* === Security === */}
            <div className="bg-[#0a0a0a]/60 backdrop-blur-xl border border-white/[0.05] rounded-3xl p-10 shadow-[0_10px_30px_rgba(0,0,0,0.5)]">
              <SectionHeader icon={Shield} title="Security & Access" desc="Commander access controls and session management" color="red" />
              
              <div className="space-y-4">
                <div className="p-4 rounded-xl bg-black/30 border border-white/[0.05]">
                  <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-3">Current Session</p>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center">
                      <Shield className="w-6 h-6 text-emerald-400" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-white">{user?.name || 'Unknown'}</p>
                      <p className="text-xs text-gray-500 font-mono">{user?.email || ''}</p>
                      <span className="text-[9px] font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20 uppercase tracking-widest">{user?.role || 'Guest'}</span>
                    </div>
                    <div className="ml-auto flex items-center gap-1.5 text-emerald-400">
                      <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_5px_currentColor]" />
                      <span className="text-[10px] font-bold uppercase tracking-widest">Active</span>
                    </div>
                  </div>
                </div>

                <SettingRow label="Session Persistence" desc="Keep logged in across browser sessions">
                  <Toggle checked={true} onChange={() => {}} />
                </SettingRow>
                <SettingRow label="Two-Factor Auth" desc="TOTP authentication for command center access" border={false}>
                  <span className="text-[9px] font-bold text-gray-500 bg-gray-800 px-2.5 py-1 rounded-full border border-gray-700 uppercase tracking-widest">Pro Only</span>
                </SettingRow>
              </div>
            </div>
          </div>
        </main>
      </div>
    </AppNav>
  );
}
