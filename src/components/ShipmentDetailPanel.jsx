import { X, MapPin, Clock, Truck, Navigation, AlertTriangle, Activity } from 'lucide-react';
import { calculateETA } from '../data/vehicleData';

const statusColors = {
  upcoming: { text: 'text-amber-400 drop-shadow-[0_0_5px_currentColor]', bg: 'bg-amber-500/10 shadow-[inset_0_0_10px_rgba(251,191,36,0.1)]', border: 'border-amber-500/30' },
  ongoing: { text: 'text-cyan-400 drop-shadow-[0_0_5px_currentColor]', bg: 'bg-cyan-500/10 shadow-[inset_0_0_10px_rgba(6,182,212,0.1)]', border: 'border-cyan-500/30' },
  delivered: { text: 'text-emerald-400 drop-shadow-[0_0_5px_currentColor]', bg: 'bg-emerald-500/10 shadow-[inset_0_0_10px_rgba(16,185,129,0.1)]', border: 'border-emerald-500/30' },
};

export default function ShipmentDetailPanel({ shipment, vehicleLocation, onClose }) {
  if (!shipment || !vehicleLocation) return null;

  const eta = calculateETA(vehicleLocation);
  const sc = statusColors[shipment.status] || statusColors.upcoming;

  return (
    <div className="absolute top-4 right-4 w-[340px] z-[1000] slide-in">
      <div className="bg-[#0a0a0a]/90 backdrop-blur-3xl border border-white/[0.1] rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.8)] overflow-hidden">
        {/* Glow Line */}
        <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-emerald-500/50 to-transparent" />
        
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-white/[0.05] bg-gradient-to-r from-emerald-900/10 to-transparent relative">
          <div className="absolute left-0 top-0 bottom-0 w-1 bg-emerald-500/50 shadow-[0_0_10px_rgba(16,185,129,0.5)]" />
          <h3 className="text-[11px] font-bold text-white uppercase tracking-widest flex items-center gap-2">
            <div className="p-1.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20 shadow-[0_0_10px_rgba(16,185,129,0.2)]">
              <Activity className="w-3.5 h-3.5 text-emerald-400 drop-shadow-[0_0_5px_currentColor]" />
            </div>
            Asset Tracking Telemetry
          </h3>
          <button onClick={onClose} className="p-1.5 rounded-lg text-gray-500 hover:text-emerald-400 hover:bg-emerald-500/10 transition-colors">
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content */}
        <div className="p-5 space-y-5">
          {/* Vehicle + Status */}
          <div className="flex items-center justify-between">
            <span className="text-[15px] font-bold font-mono text-white drop-shadow-[0_0_8px_rgba(255,255,255,0.3)]">{shipment.vehicleNumber}</span>
            <span className={`px-2.5 py-1 rounded border text-[9px] font-bold uppercase tracking-widest ${sc.text} ${sc.bg} ${sc.border}`}>
              {shipment.status}
            </span>
          </div>

          {/* Route */}
          <div className="relative pl-6 py-2 space-y-6">
            {/* Connecting Line */}
            <div className="absolute left-[11px] top-4 bottom-4 w-px bg-gradient-to-b from-blue-500 via-gray-700 to-red-500 opacity-50" />
            
            <div className="relative group">
              <MapPin className="absolute -left-6 top-0 w-4 h-4 text-blue-400 bg-[#0a0a0a] z-10 drop-shadow-[0_0_5px_currentColor]" />
              <div>
                <p className="text-[11px] font-bold text-white uppercase tracking-widest leading-none mb-1 group-hover:text-blue-300 transition-colors">{vehicleLocation.originName}</p>
                <p className="text-[9px] font-mono text-gray-500 uppercase tracking-widest">Origin Coordinates</p>
              </div>
            </div>
            
            <div className="relative group">
              <Navigation className="absolute -left-6 top-0 w-4 h-4 text-red-400 bg-[#0a0a0a] z-10 drop-shadow-[0_0_5px_currentColor]" />
              <div>
                <p className="text-[11px] font-bold text-white uppercase tracking-widest leading-none mb-1 group-hover:text-red-300 transition-colors">{vehicleLocation.destinationName}</p>
                <p className="text-[9px] font-mono text-gray-500 uppercase tracking-widest">Destination Coordinates</p>
              </div>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-black/40 border border-white/[0.05] rounded-xl p-3 shadow-[inset_0_2px_4px_rgba(0,0,0,0.4)]">
              <span className="block text-[9px] font-bold text-gray-500 uppercase tracking-widest mb-1.5">Parameter ID</span>
              <span className="block text-[11px] font-mono font-bold text-gray-200">{shipment.invoiceId}</span>
            </div>
            <div className="bg-black/40 border border-white/[0.05] rounded-xl p-3 shadow-[inset_0_2px_4px_rgba(0,0,0,0.4)]">
              <span className="block text-[9px] font-bold text-gray-500 uppercase tracking-widest mb-1.5">Distance Delta</span>
              <span className="block text-[11px] font-mono font-bold text-gray-200">{vehicleLocation.distanceKm} km</span>
            </div>
          </div>

          {/* Progress Section */}
          <div className="bg-black/40 border border-white/[0.05] rounded-xl p-3 shadow-[inset_0_2px_4px_rgba(0,0,0,0.4)]">
            <div className="flex justify-between items-center mb-2.5">
              <span className="text-[9px] font-bold text-gray-500 uppercase tracking-widest">Completion</span>
              <span className="text-[11px] font-mono font-bold text-emerald-400 drop-shadow-[0_0_5px_currentColor]">{vehicleLocation.progressPercent}%</span>
            </div>
            <div className="w-full bg-gray-900 rounded-full h-1.5 overflow-hidden border border-white/[0.05]">
              <div
                className="h-full rounded-full transition-all duration-500 bg-gradient-to-r from-emerald-500 to-cyan-500 shadow-[0_0_10px_rgba(16,185,129,0.8)] relative"
                style={{ width: `${vehicleLocation.progressPercent}%` }}
              >
                <div className="absolute top-0 right-0 bottom-0 w-4 bg-white/40 blur-[2px]" />
              </div>
            </div>
          </div>

          {/* Traffic summary */}
          {vehicleLocation.trafficSegments && (
            <div className="flex items-center gap-3 py-1 px-1">
              <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 drop-shadow-[0_0_5px_currentColor]" />
              <div className="flex gap-3 text-[10px] font-bold uppercase tracking-widest">
                {['low', 'medium', 'high'].map(level => {
                  const count = vehicleLocation.trafficSegments.filter(s => s.level === level).length;
                  if (count === 0) return null;
                  const colors = { low: 'text-emerald-400 drop-shadow-[0_0_5px_rgba(16,185,129,0.5)]', medium: 'text-amber-400 drop-shadow-[0_0_5px_rgba(251,191,36,0.5)]', high: 'text-red-400 drop-shadow-[0_0_5px_rgba(239,68,68,0.5)]' };
                  return (
                    <span key={level} className={`${colors[level]} flex items-center gap-1.5 bg-white/[0.02] px-2 py-0.5 rounded border border-white/[0.05]`}>
                      {count} <span className="text-gray-500">{level}</span>
                    </span>
                  );
                })}
              </div>
            </div>
          )}

          {/* ETA Card */}
          <div className="flex items-center gap-4 bg-gradient-to-r from-emerald-900/20 to-transparent border border-emerald-500/20 rounded-xl p-4 relative overflow-hidden shadow-[0_5px_15px_rgba(0,0,0,0.3)] group">
            <div className="absolute right-0 top-0 w-32 h-32 bg-emerald-500/5 rounded-full blur-2xl group-hover:bg-emerald-500/10 transition-colors pointer-events-none" />
            <div className="absolute left-0 top-0 bottom-0 w-1 bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.5)]" />
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center shrink-0 shadow-[0_0_15px_rgba(16,185,129,0.2)]">
              <Clock className="w-5 h-5 text-emerald-400 drop-shadow-[0_0_5px_currentColor]" />
            </div>
            <div className="relative z-10">
              <p className="text-[9px] text-emerald-400 font-bold uppercase tracking-widest mb-1 opacity-80">Estimated Arrival Time</p>
              <p className="text-[18px] font-mono font-bold text-white drop-shadow-[0_0_8px_rgba(255,255,255,0.3)] tracking-tight">
                {vehicleLocation.progressPercent >= 100
                  ? 'MISSION COMPLETE'
                  : `${eta.hours}H : ${eta.minutes}M`}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
