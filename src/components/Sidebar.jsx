import {
  Truck, BarChart3, Radio, Package, MapPin, Clock,
  Leaf, Thermometer, Shield, CloudLightning, Gauge,
  Fuel, ChevronRight, Activity, Zap, CircleDot,
} from 'lucide-react';
import RiskAnalytics from './RiskAnalytics';

const statusColors = {
  'on-time':   { bg: 'bg-emerald-500/10', text: 'text-emerald-400', dot: 'bg-emerald-500', border: 'border-emerald-500/20' },
  'at-risk':   { bg: 'bg-red-500/10',     text: 'text-red-400',     dot: 'bg-red-500',     border: 'border-red-500/30' },
  'rerouted':  { bg: 'bg-blue-500/10',    text: 'text-blue-400',    dot: 'bg-blue-500',    border: 'border-blue-500/20' },
  'delivered': { bg: 'bg-purple-500/10',   text: 'text-purple-400',  dot: 'bg-purple-500',  border: 'border-purple-500/20' },
};

const statusLabel = { 'on-time': 'ON TIME', 'at-risk': 'AT RISK', 'rerouted': 'REROUTED', 'delivered': 'DELIVERED' };

export default function Sidebar({ trucks, events, disrupted, rerouted, simActive, activeTab, setActiveTab, onDisrupt, trafficStats }) {
  return (
    <div className="flex flex-col h-full bg-transparent">
      {/* ===== Premium Tabs ===== */}
      <div className="flex bg-[#030712]/80 backdrop-blur-md p-2 gap-1 z-10 border-b border-white/[0.05]">
      <div className="flex bg-[#030712]/80 backdrop-blur-md p-3 gap-2 z-10 border-b border-white/[0.05]">
        {[
          { key: 'fleet', icon: Truck, label: 'FLEET' },
          { key: 'events', icon: Radio, label: 'EVENTS' },
          { key: 'analytics', icon: BarChart3, label: 'ANALYTICS' },
        ].map(tab => {
          const isActive = activeTab === tab.key;
          return (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`flex-1 relative flex items-center justify-center gap-2 py-4 rounded-lg text-xs font-bold tracking-widest transition-all duration-500 overflow-hidden group ${
                isActive ? 'text-emerald-400 shadow-[0_0_20px_rgba(16,185,129,0.15)]' : 'text-gray-500 hover:text-gray-300 hover:bg-white/[0.03]'
              }`}
            >
              {isActive && (
                <div className="absolute inset-0 bg-gradient-to-t from-emerald-500/20 to-transparent opacity-50" />
              )}
              {isActive && (
                <div className="absolute bottom-0 left-1/4 right-1/4 h-[2px] bg-emerald-400 shadow-[0_0_12px_rgba(52,211,153,1)] rounded-t-full" />
              )}
              <tab.icon className={`w-3.5 h-3.5 transition-transform duration-300 ${isActive ? 'scale-110 drop-shadow-[0_0_8px_rgba(52,211,153,0.8)]' : 'group-hover:scale-110'}`} />
              <span className="relative z-10">{tab.label}</span>
              
              {tab.key === 'events' && events?.length > 0 && (
                <span className={`ml-1 px-1.5 py-0.5 rounded-md text-xs font-bold flex items-center justify-center border transition-all ${
                  isActive ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30' : 'bg-white/[0.05] text-gray-400 border-white/[0.1]'
                }`}>
                  {Math.min(events.length, 9)}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* ===== Tab Content ===== */}
      <div className="flex-1 overflow-y-auto scroll-smooth custom-scrollbar relative">
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a] to-transparent h-4 z-10 pointer-events-none" />
        
        {activeTab === 'fleet' && (
          <div className="p-5 space-y-5 stagger-children pb-24">
            {trucks.map(truck => (
              <TruckCard key={truck.id} truck={truck} />
            ))}
            {trucks.length === 0 && (
              <div className="flex flex-col items-center justify-center py-20 text-gray-600 bg-black/20 rounded-2xl border border-white/[0.02] m-2 shadow-inner">
                <div className="w-16 h-16 rounded-full border border-gray-800 flex items-center justify-center mb-4 bg-gray-900/50">
                  <Truck className="w-8 h-8 opacity-40" />
                </div>
                <p className="text-sm uppercase tracking-widest font-bold">No active assets</p>
                <p className="text-xs mt-2 text-gray-500 text-center max-w-[200px]">Awaiting deployment from logistics matrix.</p>
              </div>
            )}
          </div>
        )}
        {activeTab === 'events' && <EventFeed events={events} />}
        {activeTab === 'analytics' && <RiskAnalytics trucks={trucks} disrupted={disrupted} rerouted={rerouted} />}
      </div>

      {/* ===== Disruption Button ===== */}
      <div className="p-6 border-t border-white/[0.05] bg-[#030712]/90 backdrop-blur-xl relative z-30 shadow-[0_-10px_30px_rgba(0,0,0,0.5)]">
        {!disrupted ? (
          <button
            id="btn-disrupt"
            onClick={onDisrupt}
            className="w-full relative overflow-hidden group rounded-xl bg-black"
          >
            {/* Animated glowing border */}
            <div className="absolute inset-0 bg-gradient-to-r from-red-600 via-orange-500 to-red-600 rounded-xl opacity-75 group-hover:opacity-100 transition-opacity duration-300 blur-md group-hover:blur-lg" />
            
            <div className="absolute inset-[1px] bg-[#0a0a0a] rounded-xl z-0" />
            <div className="absolute inset-0 bg-gradient-to-r from-red-900/40 to-orange-900/40 z-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            
            <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0IiBoZWlnaHQ9IjQiPgo8cmVjdCB3aWR0aD0iNCIgaGVpZ2h0PSI0IiBmaWxsPSIjZmZmIiBmaWxsLW9wYWNpdHk9IjAuMDUiLz4KPC9zdmc+')] opacity-20 z-0 mix-blend-overlay" />
            
            <div className="relative z-10 flex items-center justify-center gap-2 py-4 px-4 text-white font-bold text-sm tracking-widest transition-transform duration-300 group-hover:-translate-y-0.5">
              <CloudLightning className="w-5 h-5 text-red-400 drop-shadow-[0_0_8px_rgba(239,68,68,0.8)] animate-pulse" />
              <span className="drop-shadow-[0_0_8px_rgba(255,255,255,0.4)]">INJECT WEATHER ANOMALY</span>
            </div>
          </button>
        ) : (
          <div className={`relative overflow-hidden flex flex-col items-center justify-center gap-1.5 py-4 px-3 rounded-xl border backdrop-blur-md transition-all duration-500 ${rerouted ? 'bg-blue-900/20 border-blue-500/30 shadow-[0_0_20px_rgba(59,130,246,0.15)]' : 'bg-red-900/20 border-red-500/30 shadow-[0_0_20px_rgba(239,68,68,0.15)]'}`}>
            <div className="flex items-center gap-2">
              <Activity className={`w-5 h-5 ${rerouted ? 'text-blue-400 drop-shadow-[0_0_8px_currentColor]' : 'text-red-400 drop-shadow-[0_0_8px_currentColor] animate-bounce'}`} />
              <span className={`text-sm font-bold tracking-widest drop-shadow-[0_0_5px_currentColor] ${rerouted ? 'text-blue-400' : 'text-red-400'}`}>
                {rerouted ? 'RESOLUTION DEPLOYED' : 'AWAITING CO-PILOT'}
              </span>
            </div>
            {!rerouted && (
              <div className="w-full max-w-[150px] h-1 bg-black/50 rounded-full overflow-hidden mt-1">
                <div className="h-full bg-red-500 rounded-full animate-[progress_2s_ease-in-out_infinite]" />
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

// ===== Truck Card =====
function TruckCard({ truck }) {
  const isCritical = truck.cargoType === 'vaccines' || truck.cargoType === 'perishables';
  const sc = statusColors[truck.status] || statusColors['on-time'];
  const progress = Math.round(truck.routeProgress * 100);

  return (
    <div
      id={`truck-card-${truck.id}`}
      className={`relative rounded-2xl border transition-all duration-300 overflow-hidden ${sc.border} ${
        truck.status === 'at-risk' ? 'shadow-[0_0_20px_rgba(239,68,68,0.2)] bg-red-500/5' : 'bg-white/[0.02]'
      } backdrop-blur-md hover:bg-white/[0.05] transform hover:-translate-y-1`}
    >
      {/* Top glow line */}
      {truck.status === 'at-risk' && (
        <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-red-500 to-transparent animate-pulse" />
      )}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-white/[0.05] via-white/[0.1] to-white/[0.05]" />

      <div className="p-5">
        {/* Header row */}
        <div className="flex items-center justify-between mb-4 pb-3 border-b border-white/[0.05]">
          <div className="flex items-center gap-4">
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${sc.bg} border border-white/[0.05]`}>
              <Truck className={`w-5 h-5 ${sc.text}`} />
            </div>
            <div className="flex flex-col">
              <span className="text-sm font-bold text-gray-100 font-mono tracking-wider">{truck.id}</span>
              <span className="text-xs text-gray-500 font-medium tracking-wide">{truck.driver}</span>
            </div>
          </div>
          <span className={`text-xs font-bold tracking-widest px-2 py-1 rounded-md bg-black/40 border border-white/[0.05] ${sc.text}`}>
            {statusLabel[truck.status]}
          </span>
        </div>

        {/* Info row */}
        <div className="flex items-center justify-between mb-4 text-xs text-gray-400 bg-black/20 p-3 rounded-xl border border-white/[0.02]">
          <span className="flex items-center gap-2 truncate">
            <Package className="w-4 h-4 text-gray-500 shrink-0" /> <span className="truncate">{truck.cargo}</span>
          </span>
          <span className="flex items-center gap-2 shrink-0 ml-3">
            <MapPin className="w-4 h-4 text-blue-400/70" /> {truck.origin} <span className="text-gray-600">→</span> {truck.destination}
          </span>
        </div>

        {/* Stats grid */}
        <div className="grid grid-cols-4 gap-3 mb-4">
          <StatMini
            icon={<Clock className="w-3.5 h-3.5" />}
            value={truck.eta}
            label="ETA"
            color={truck.eta === 'STALLED' ? 'text-red-400' : truck.eta === 'ARRIVED' ? 'text-purple-400' : 'text-emerald-400'}
          />
          <StatMini icon={<Gauge className="w-3.5 h-3.5" />} value={`${truck.speed}`} label="km/h" color="text-cyan-400" />
          <StatMini icon={<Leaf className="w-3.5 h-3.5" />} value={`${truck.carbonFootprint}`} label="kg CO₂" color="text-orange-400" />
          {isCritical ? (
            <StatMini
              icon={<Thermometer className="w-3.5 h-3.5" />}
              value={`${truck.currentTemp}°C`}
              label="Temp"
              color={truck.currentTemp > 6 ? 'text-red-400' : 'text-blue-400'}
            />
          ) : (
            <StatMini icon={<Fuel className="w-3.5 h-3.5" />} value={`${truck.fuelLevel}%`} label="Fuel" color="text-gray-300" />
          )}
        </div>

        {/* Progress bar */}
        <div className="bg-black/20 p-4 rounded-xl border border-white/[0.02]">
          <div className="flex items-center justify-between mb-3">
            <span className="text-[10px] font-bold text-gray-500 uppercase tracking-[0.2em]">Route Progress</span>
            <span className={`text-xs font-bold font-mono ${sc.text}`}>{progress}%</span>
          </div>
          <div className="h-1.5 bg-[#0a0a0a] rounded-full overflow-hidden border border-white/[0.05]">
            <div
              className={`h-full rounded-full transition-all duration-500 shadow-[0_0_10px_currentColor] ${
                truck.status === 'at-risk' ? 'bg-red-500 text-red-500' :
                truck.status === 'rerouted' ? 'bg-blue-500 text-blue-500' :
                truck.status === 'delivered' ? 'bg-purple-500 text-purple-500' :
                'bg-emerald-500 text-emerald-500'
              }`}
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Spoilage bar for critical cargo */}
        {isCritical && (
          <div className="mt-3 bg-black/20 p-4 rounded-xl border border-white/[0.02]">
            <div className="flex items-center justify-between mb-3">
              <span className="text-[10px] font-bold text-gray-500 uppercase tracking-[0.2em] flex items-center gap-2">
                <Shield className="w-4 h-4 text-emerald-500/70" /> Cargo Integrity
              </span>
              <span className={`text-xs font-bold font-mono ${
                truck.spoilageHealth > 70 ? 'text-emerald-400' :
                truck.spoilageHealth > 50 ? 'text-amber-400' : 'text-red-400'
              }`}>
                {truck.spoilageHealth}%
              </span>
            </div>
            <div className="h-1.5 bg-[#0a0a0a] rounded-full overflow-hidden border border-white/[0.05]">
              <div
                className={`spoilage-bar-drain h-full rounded-full shadow-[0_0_8px_currentColor] ${
                  truck.spoilageHealth > 70 ? 'bg-emerald-500 text-emerald-500' :
                  truck.spoilageHealth > 50 ? 'bg-amber-500 text-amber-500' : 'bg-red-500 text-red-500'
                }`}
                style={{ width: `${truck.spoilageHealth}%` }}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function StatMini({ icon, value, label, color }) {
  return (
    <div className="bg-black/40 rounded-xl p-3 border border-white/[0.02] flex flex-col items-center justify-center text-center">
      <div className="flex items-center gap-2 mb-2 text-gray-500">
        {icon}
        <span className="text-[9px] font-bold uppercase tracking-widest">{label}</span>
      </div>
      <span className={`font-mono text-xs font-bold ${color}`}>{value}</span>
    </div>
  );
}

// ===== Event Feed =====
function EventFeed({ events }) {
  const typeColors = {
    alert: 'border-l-red-500 shadow-[inset_2px_0_10px_rgba(239,68,68,0.1)]',
    success: 'border-l-emerald-500 shadow-[inset_2px_0_10px_rgba(16,185,129,0.1)]',
    reroute: 'border-l-blue-500 shadow-[inset_2px_0_10px_rgba(59,130,246,0.1)]',
    info: 'border-l-cyan-500 shadow-[inset_2px_0_10px_rgba(6,182,212,0.1)]',
    system: 'border-l-gray-600 shadow-[inset_2px_0_10px_rgba(156,163,175,0.05)]',
  };

  return (
    <div className="p-5 space-y-3">
      <div className="flex items-center gap-3 mb-5 px-3">
        <div className="relative">
          <Radio className="w-5 h-5 text-emerald-400" />
          <div className="absolute inset-0 bg-emerald-400/50 blur-sm rounded-full animate-pulse" />
        </div>
        <span className="text-[11px] font-bold text-gray-400 uppercase tracking-widest">Live Event Stream</span>
      </div>
      {events.map((event, i) => (
        <div
          key={event.id}
          className={`flex items-start gap-4 px-4 py-3 rounded-xl bg-[#0a0a0a]/60 backdrop-blur-md border-l-2 border-y border-r border-white/[0.02] ${typeColors[event.type] || 'border-l-gray-700'} transition-all duration-200 hover:bg-white/[0.05] slide-in`}
          style={{ animationDelay: `${i * 30}ms` }}
        >
          <div className="mt-1 flex-shrink-0 w-10 h-10 rounded-lg bg-white/[0.03] flex items-center justify-center border border-white/[0.05]">
            <span className="text-base">{event.icon}</span>
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm text-gray-200 leading-relaxed font-medium">{event.message}</p>
            <p className="text-xs text-gray-500 font-mono mt-1 tracking-wider">
              {event.time.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
            </p>
          </div>
        </div>
      ))}
      {events.length === 0 && (
        <div className="text-center py-16 text-gray-600 bg-white/[0.02] rounded-xl border border-white/[0.05] m-4">
          <Radio className="w-10 h-10 mx-auto mb-3 opacity-30" />
          <p className="text-xs uppercase tracking-widest font-bold">No events yet</p>
        </div>
      )}
    </div>
  );
}
