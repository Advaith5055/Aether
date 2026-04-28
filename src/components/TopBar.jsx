import { useState, useEffect } from 'react';
import {
  Zap, Play, Pause, RotateCcw, Plus, Clock,
  Truck, AlertTriangle, Leaf, Shield, ChevronDown,
  Gauge, Radio,
} from 'lucide-react';
import NotificationCenter from './NotificationCenter';

export default function TopBar({
  trucks, simActive, simSpeed,
  onStartSim, onPauseSim, onSetSpeed, onAddShipment, onReset,
}) {
  const [time, setTime] = useState(new Date());
  const [showSpeedMenu, setShowSpeedMenu] = useState(false);

  useEffect(() => {
    const t = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  const totalTrucks = trucks.length;
  const atRisk = trucks.filter(t => t.status === 'at-risk').length;
  const delivered = trucks.filter(t => t.status === 'delivered').length;
  const totalCO2 = trucks.reduce((s, t) => s + t.carbonFootprint, 0).toFixed(1);
  const avgHealth = Math.round(trucks.reduce((s, t) => s + t.spoilageHealth, 0) / totalTrucks);

  const speeds = [1, 2, 5, 10];

  return (
    <div className="h-20 flex items-center justify-between px-8 border-b border-white/[0.05] bg-[#030712]/90 backdrop-blur-2xl z-40 relative shadow-[0_10px_30px_rgba(0,0,0,0.5)]">
      <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-emerald-500/20 to-transparent" />
      
      {/* ===== Left: Branding ===== */}
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#0a0a0a] to-[#111827] flex items-center justify-center border border-white/[0.05] shadow-[inset_0_2px_4px_rgba(255,255,255,0.05)] relative overflow-hidden group">
          <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/20 via-cyan-500/20 to-blue-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          <Zap className="w-6 h-6 text-emerald-400 drop-shadow-[0_0_8px_rgba(52,211,153,0.8)] relative z-10" />
        </div>
        <div className="flex flex-col justify-center">
          <h1 className="text-xl font-bold tracking-tight text-white leading-none mb-1 text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400 drop-shadow-[0_0_10px_rgba(255,255,255,0.2)]">AETHER</h1>
          <span className="text-xs font-bold tracking-[0.2em] text-emerald-400/80 uppercase hidden md:block leading-none">
            Command Center
          </span>
        </div>
        <div className="flex items-center gap-2 ml-4 px-2.5 py-1.5 rounded-lg bg-gray-900/80 border border-gray-800 shadow-inner">
          <span className="relative flex h-2.5 w-2.5">
            <span className={`absolute inline-flex h-full w-full rounded-full ${simActive ? 'bg-emerald-400 animate-ping' : 'bg-gray-500'} opacity-75`}></span>
            <span className={`relative inline-flex rounded-full h-2.5 w-2.5 ${simActive ? 'bg-emerald-500' : 'bg-gray-600'}`}></span>
          </span>
          <span className="text-xs font-mono font-medium text-gray-300 tracking-wider">
            {simActive ? 'LIVE' : 'STANDBY'}
          </span>
        </div>
      </div>

      {/* ===== Center: KPI Strip ===== */}
      <div className="hidden lg:flex items-center gap-4">
        <KPIPill icon={<Truck className="w-4 h-4" />} label="Fleet" value={totalTrucks} color="text-cyan-400" />
        <KPIPill icon={<AlertTriangle className="w-4 h-4" />} label="At Risk" value={atRisk} color={atRisk > 0 ? 'text-red-400' : 'text-emerald-400'} alert={atRisk > 0} />
        <KPIPill icon={<Shield className="w-4 h-4" />} label="Health" value={`${avgHealth}%`} color={avgHealth < 80 ? 'text-amber-400' : 'text-emerald-400'} />
        <KPIPill icon={<Leaf className="w-4 h-4" />} label="CO₂ Saved" value={`${totalCO2}kg`} color="text-emerald-400" glow />
      </div>

      {/* ===== Right: Controls ===== */}
      <div className="flex items-center gap-3">
        {/* Clock */}
        <div className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gray-800/50 mr-2">
          <Clock className="w-4 h-4 text-gray-500" />
          <span className="text-[12px] font-mono text-gray-400">
            {time.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
          </span>
        </div>

        {/* Notifications */}
        <NotificationCenter />

        {/* Simulation Controls */}
        <div className="flex items-center gap-2 p-1.5 rounded-xl bg-gray-800/50">
          <button
            id="btn-sim-toggle"
            onClick={simActive ? onPauseSim : onStartSim}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-lg text-[12px] font-semibold transition-all duration-200 ${
              simActive
                ? 'bg-amber-500/15 text-amber-400 hover:bg-amber-500/25'
                : 'bg-emerald-500/15 text-emerald-400 hover:bg-emerald-500/25'
            }`}
          >
            {simActive ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
            {simActive ? 'PAUSE' : 'START'}
          </button>

          {/* Speed selector */}
          <div className="relative">
            <button
              onClick={() => setShowSpeedMenu(!showSpeedMenu)}
              className="flex items-center gap-2 px-4 py-2.5 rounded-lg text-[12px] font-mono text-gray-400 hover:text-gray-200 hover:bg-gray-700/50 transition-all"
            >
              {simSpeed}x
              <ChevronDown className="w-4 h-4" />
            </button>
            {showSpeedMenu && (
              <div className="absolute top-full right-0 mt-1 bg-gray-800 border border-gray-700 rounded-lg shadow-xl z-50 overflow-hidden">
                {speeds.map(s => (
                  <button
                    key={s}
                    onClick={() => { onSetSpeed(s); setShowSpeedMenu(false); }}
                    className={`block w-full px-4 py-2 text-sm font-mono text-left transition-colors ${
                      s === simSpeed ? 'bg-emerald-500/15 text-emerald-400' : 'text-gray-400 hover:bg-gray-700 hover:text-white'
                    }`}
                  >
                    {s}x speed
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Add Shipment */}
        <button
          id="btn-add-shipment"
          onClick={onAddShipment}
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white text-[12px] font-semibold tracking-widest shadow-lg shadow-cyan-600/20 transition-all duration-200 hover:shadow-cyan-500/30 hover:scale-[1.02] active:scale-[0.98]"
        >
          <Plus className="w-4 h-4" />
          ADD SHIPMENT
        </button>

        {/* Reset */}
        <button
          onClick={onReset}
          className="p-1.5 rounded-lg text-gray-500 hover:text-gray-300 hover:bg-gray-800 transition-colors"
          title="Reset Simulation"
        >
          <RotateCcw className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}

function KPIPill({ icon, label, value, color, glow, alert }) {
  return (
    <div className={`flex items-center gap-3 px-4 py-2 rounded-xl bg-[#1a1a1a]/80 border ${alert ? 'border-red-500/30 shadow-[0_0_10px_rgba(239,68,68,0.2)]' : 'border-gray-800'} ${glow ? 'shadow-[0_0_10px_rgba(16,185,129,0.15)]' : ''}`}>
      <span className={`${color} ${glow ? 'drop-shadow-[0_0_8px_rgba(16,185,129,0.5)]' : ''}`}>{icon}</span>
      <div className="flex items-baseline gap-2">
        <span className={`text-[14px] font-bold font-mono ${color}`}>{value}</span>
        <span className="text-[10px] text-gray-500 uppercase tracking-widest font-semibold">{label}</span>
      </div>
    </div>
  );
}
