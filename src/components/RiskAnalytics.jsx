import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, PieChart, Pie, Cell, AreaChart, Area,
  RadialBarChart, RadialBar, Legend,
} from 'recharts';
import {
  AlertTriangle, TrendingUp, Leaf, Shield, Activity,
  Gauge, DollarSign, Thermometer, Truck, Fuel, Zap,
  TrafficCone,
} from 'lucide-react';
import { congestionLevels } from '../data/trafficData';

const tooltipStyle = {
  contentStyle: {
    background: '#111827',
    border: '1px solid #1f2937',
    borderRadius: '10px',
    fontSize: '11px',
    color: '#f1f5f9',
    boxShadow: '0 8px 24px rgba(0,0,0,0.4)',
  },
};

export default function RiskAnalytics({ trucks, disrupted, rerouted, trafficStats }) {
  const totalTrucks = trucks.length;
  const onTime = trucks.filter(t => t.status === 'on-time').length;
  const atRisk = trucks.filter(t => t.status === 'at-risk').length;
  const reroutedCount = trucks.filter(t => t.status === 'rerouted').length;
  const delivered = trucks.filter(t => t.status === 'delivered').length;
  const totalCO2 = trucks.reduce((s, t) => s + t.carbonFootprint, 0).toFixed(1);
  const avgHealth = Math.round(trucks.reduce((s, t) => s + t.spoilageHealth, 0) / totalTrucks);
  const totalValue = trucks.reduce((s, t) => s + (t.value || 0), 0);
  const avgSpeed = Math.round(trucks.reduce((s, t) => s + t.speed, 0) / totalTrucks);

  // Carbon data
  const carbonData = trucks.map(t => ({
    name: t.id,
    co2: +t.carbonFootprint.toFixed(1),
    fill: t.status === 'at-risk' ? '#f87171' :
          t.status === 'rerouted' ? '#60a5fa' :
          t.status === 'delivered' ? '#a78bfa' : '#34d399',
  }));

  // Pie data
  const pieData = [
    { name: 'On-Time', value: onTime, color: '#34d399' },
    { name: 'At-Risk', value: atRisk, color: '#f87171' },
    { name: 'Rerouted', value: reroutedCount, color: '#60a5fa' },
    { name: 'Delivered', value: delivered, color: '#a78bfa' },
  ].filter(d => d.value > 0);

  // Risk timeline
  const riskTimeline = [
    { time: '00:00', risk: 5, cost: 0 },
    { time: '04:00', risk: 8, cost: 0 },
    { time: '08:00', risk: 12, cost: 200 },
    { time: '12:00', risk: disrupted ? 82 : 15, cost: disrupted ? 15000 : 500 },
    { time: '16:00', risk: disrupted ? (rerouted ? 28 : 70) : 10, cost: disrupted ? (rerouted ? 2000 : 35000) : 400 },
    { time: '20:00', risk: disrupted ? (rerouted ? 10 : 65) : 8, cost: disrupted ? (rerouted ? 500 : 45000) : 200 },
    { time: 'Now', risk: disrupted ? (rerouted ? 6 : 60) : 5, cost: disrupted ? (rerouted ? 200 : 50000) : 100 },
  ];

  // Temp monitoring
  const tempData = trucks
    .filter(t => t.cargoType === 'vaccines' || t.cargoType === 'perishables')
    .map(t => ({
      name: t.id,
      temp: t.currentTemp,
      max: 8,
      min: 2,
      fill: t.currentTemp > 6 ? '#f87171' : t.currentTemp > 5 ? '#fbbf24' : '#34d399',
    }));

  return (
    <div className="p-5 space-y-6 stagger-children">
      {/* KPI Grid */}
      <div className="grid grid-cols-2 gap-4">
        <KPICard icon={<Truck className="w-4 h-4" />} label="Active Fleet" value={totalTrucks} color="text-cyan-400" glow="shadow-[0_0_15px_rgba(34,211,238,0.15)] border-cyan-500/20" bg="bg-cyan-500/5" />
        <KPICard icon={<AlertTriangle className="w-4 h-4" />} label="Alerts" value={atRisk} color={atRisk > 0 ? 'text-red-400' : 'text-emerald-400'} glow={atRisk > 0 ? 'shadow-[0_0_15px_rgba(239,68,68,0.15)] border-red-500/20' : 'shadow-[0_0_15px_rgba(16,185,129,0.15)] border-emerald-500/20'} bg={atRisk > 0 ? 'bg-red-500/5 animate-pulse' : 'bg-emerald-500/5'} />
        <KPICard icon={<Shield className="w-4 h-4" />} label="Avg Health" value={`${avgHealth}%`} color={avgHealth < 80 ? 'text-amber-400' : 'text-emerald-400'} glow={avgHealth < 80 ? 'shadow-[0_0_15px_rgba(251,191,36,0.15)] border-amber-500/20' : 'shadow-[0_0_15px_rgba(16,185,129,0.15)] border-emerald-500/20'} bg={avgHealth < 80 ? 'bg-amber-500/5' : 'bg-emerald-500/5'} />
        <KPICard icon={<Leaf className="w-4 h-4" />} label="Total CO₂" value={`${totalCO2}kg`} color="text-emerald-400" glow="shadow-[0_0_15px_rgba(16,185,129,0.15)] border-emerald-500/20" bg="bg-emerald-500/5" />
        <KPICard icon={<DollarSign className="w-4 h-4" />} label="Cargo Value" value={totalValue >= 1000000 ? `$${(totalValue/1000000).toFixed(1)}M` : `$${(totalValue/1000).toFixed(0)}K`} color="text-purple-400" glow="shadow-[0_0_15px_rgba(168,85,247,0.15)] border-purple-500/20" bg="bg-purple-500/5" />
        <KPICard icon={<Gauge className="w-4 h-4" />} label="Avg Speed" value={`${avgSpeed}`} unit="km/h" color="text-cyan-400" glow="shadow-[0_0_15px_rgba(34,211,238,0.15)] border-cyan-500/20" bg="bg-cyan-500/5" />
      </div>

      {/* Network Congestion Card */}
      {trafficStats && (
        <ChartCard icon={<TrafficCone className="w-4 h-4 text-amber-400 drop-shadow-[0_0_5px_rgba(251,191,36,0.8)]" />} title="Network Congestion (Bengaluru)">
          <div className="flex items-center gap-4 mb-4">
            <div className="flex-1">
              <div className="flex items-baseline gap-2 mb-1.5">
                <span className={`text-3xl font-bold font-mono drop-shadow-[0_0_8px_currentColor] ${
                  trafficStats.congestionPercent > 40 ? 'text-red-400' :
                  trafficStats.congestionPercent > 20 ? 'text-amber-400' : 'text-emerald-400'
                }`}>
                  {trafficStats.congestionPercent}%
                </span>
                <span className="text-xs text-gray-500 uppercase tracking-widest font-bold">congested</span>
              </div>
              <div className="h-1.5 bg-[#0a0a0a] rounded-full overflow-hidden border border-white/[0.05]">
                <div
                  className={`h-full rounded-full transition-all duration-700 shadow-[0_0_8px_currentColor] ${
                    trafficStats.congestionPercent > 40 ? 'bg-gradient-to-r from-red-600 to-red-400' :
                    trafficStats.congestionPercent > 20 ? 'bg-gradient-to-r from-amber-600 to-amber-400' :
                    'bg-gradient-to-r from-emerald-600 to-emerald-400'
                  }`}
                  style={{ width: `${trafficStats.congestionPercent}%` }}
                />
              </div>
            </div>
            <div className={`px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-widest border ${
              trafficStats.avgLevel === 'severe' ? 'bg-red-500/10 text-red-400 border-red-500/20 shadow-[0_0_10px_rgba(239,68,68,0.2)]' :
              trafficStats.avgLevel === 'heavy' ? 'bg-orange-500/10 text-orange-400 border-orange-500/20 shadow-[0_0_10px_rgba(249,115,22,0.2)]' :
              trafficStats.avgLevel === 'moderate' ? 'bg-amber-500/10 text-amber-400 border-amber-500/20 shadow-[0_0_10px_rgba(251,191,36,0.2)]' :
              'bg-emerald-500/10 text-emerald-400 border-emerald-500/20 shadow-[0_0_10px_rgba(16,185,129,0.2)]'
            }`}>
              {trafficStats.avgLevel}
            </div>
          </div>
          {/* Breakdown bars */}
          <div className="space-y-2.5">
            {Object.entries(trafficStats.counts).map(([level, count]) => {
              const style = congestionLevels[level];
              const pct = trafficStats.total > 0 ? Math.round((count / trafficStats.total) * 100) : 0;
              return (
                <div key={level} className="flex items-center gap-3">
                  <div className="w-3 h-[3px] rounded-full shadow-[0_0_5px_currentColor]" style={{ background: style.color, color: style.color }} />
                  <span className="text-xs text-gray-400 w-16 uppercase tracking-widest font-bold">{style.label}</span>
                  <div className="flex-1 h-1.5 bg-[#0a0a0a] rounded-full overflow-hidden border border-white/[0.02]">
                    <div
                      className="h-full rounded-full transition-all duration-500 shadow-[0_0_5px_currentColor]"
                      style={{ width: `${pct}%`, background: style.color, color: style.color }}
                    />
                  </div>
                  <span className="text-xs font-mono font-bold text-gray-300 w-10 text-right">{count}<span className="text-gray-600 text-[10px]">/{trafficStats.total}</span></span>
                </div>
              );
            })}
          </div>
          <div className="mt-4 pt-4 border-t border-white/[0.05]">
            <p className="text-xs text-gray-500 uppercase tracking-widest font-bold text-center">
              {trafficStats.total} segments · Heavy+Severe = <span className="text-red-400">{trafficStats.counts.heavy + trafficStats.counts.severe}</span>
            </p>
          </div>
        </ChartCard>
      )}

      {/* Risk Timeline */}
      <ChartCard icon={<Activity className="w-4 h-4 text-red-400 drop-shadow-[0_0_5px_rgba(239,68,68,0.8)]" />} title="Risk Score Timeline">
        <ResponsiveContainer width="100%" height={120}>
          <AreaChart data={riskTimeline}>
            <defs>
              <linearGradient id="riskGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={disrupted ? '#ef4444' : '#22c55e'} stopOpacity={0.3} />
                <stop offset="95%" stopColor={disrupted ? '#ef4444' : '#22c55e'} stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" vertical={false} />
            <XAxis dataKey="time" tick={{ fill: '#6b7280', fontSize: 9, fontFamily: 'monospace' }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill: '#6b7280', fontSize: 9, fontFamily: 'monospace' }} axisLine={false} tickLine={false} domain={[0, 100]} />
            <Tooltip {...tooltipStyle} cursor={{ fill: 'rgba(255,255,255,0.02)' }} />
            <Area type="monotone" dataKey="risk" stroke={disrupted ? '#ef4444' : '#22c55e'} fill="url(#riskGrad)" strokeWidth={3} dot={false} style={{ filter: `drop-shadow(0px 0px 8px ${disrupted ? 'rgba(239,68,68,0.5)' : 'rgba(34,197,94,0.5)'})` }} />
          </AreaChart>
        </ResponsiveContainer>
      </ChartCard>

      {/* Carbon + Fleet Status Row */}
      <ChartCard icon={<Leaf className="w-4 h-4 text-emerald-400 drop-shadow-[0_0_5px_rgba(16,185,129,0.8)]" />} title="Carbon Footprint (kg CO₂)">
        <ResponsiveContainer width="100%" height={100}>
          <BarChart data={carbonData} barSize={24}>
            <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" vertical={false} />
            <XAxis dataKey="name" tick={{ fill: '#6b7280', fontSize: 9, fontFamily: 'monospace' }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill: '#6b7280', fontSize: 9, fontFamily: 'monospace' }} axisLine={false} tickLine={false} />
            <Tooltip {...tooltipStyle} cursor={{ fill: 'rgba(255,255,255,0.02)' }} />
            <Bar dataKey="co2" radius={[6, 6, 0, 0]}>
              {carbonData.map((entry, i) => <Cell key={i} fill={entry.fill} style={{ filter: `drop-shadow(0px 0px 5px ${entry.fill}80)` }} />)}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </ChartCard>

      {/* Fleet Distribution */}
      <ChartCard icon={<TrendingUp className="w-4 h-4 text-purple-400 drop-shadow-[0_0_5px_rgba(168,85,247,0.8)]" />} title="Fleet Status">
        <div className="flex items-center">
          <ResponsiveContainer width="50%" height={120}>
            <PieChart>
              <Pie data={pieData} cx="50%" cy="50%" innerRadius={30} outerRadius={45} paddingAngle={4} stroke="none" dataKey="value">
                {pieData.map((entry, i) => <Cell key={i} fill={entry.color} style={{ filter: `drop-shadow(0px 0px 5px ${entry.color}80)` }} />)}
              </Pie>
              <Tooltip {...tooltipStyle} />
            </PieChart>
          </ResponsiveContainer>
          <div className="flex-1 space-y-2.5 pl-4">
            {pieData.map(d => (
              <div key={d.name} className="flex items-center justify-between group">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full shadow-[0_0_5px_currentColor]" style={{ background: d.color, color: d.color }} />
                  <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">{d.name}</span>
                </div>
                <span className={`text-sm font-bold font-mono text-gray-200 group-hover:drop-shadow-[0_0_5px_${d.color}]`}>{d.value}</span>
              </div>
            ))}
          </div>
        </div>
      </ChartCard>

      {/* Cold Chain Monitor */}
      {tempData.length > 0 && (
        <ChartCard icon={<Thermometer className="w-4 h-4 text-cyan-400 drop-shadow-[0_0_5px_rgba(34,211,238,0.8)]" />} title="Cold Chain Monitor">
          <div className="space-y-4">
            {tempData.map(t => (
              <div key={t.name} className="flex items-center gap-4">
                <span className="text-xs font-bold font-mono text-gray-300 tracking-wider w-16">{t.name}</span>
                <div className="flex-1 h-2.5 bg-[#0a0a0a] rounded-full overflow-hidden relative border border-white/[0.05]">
                  <div className="absolute inset-y-0 left-[25%] w-px bg-cyan-500/50" title="2°C" />
                  <div className="absolute inset-y-0 left-[75%] w-px bg-red-500/50" title="6°C" />
                  <div
                    className="h-full rounded-full transition-all duration-500 shadow-[0_0_5px_currentColor]"
                    style={{
                      width: `${Math.min(100, (t.temp / 10) * 100)}%`,
                      background: t.fill,
                      color: t.fill,
                    }}
                  />
                </div>
                <span className={`text-sm font-bold font-mono drop-shadow-[0_0_5px_currentColor] ${t.temp > 6 ? 'text-red-400' : 'text-cyan-400'}`}>
                  {t.temp}°C
                </span>
              </div>
            ))}
            <div className="flex items-center justify-between mt-4 pt-4 border-t border-white/[0.05]">
              <span className="text-xs font-bold uppercase tracking-widest text-gray-500">Safe Zone: 2-8°C</span>
              <div className="flex items-center gap-3 text-[10px] font-bold uppercase tracking-widest">
                <span className="text-emerald-400">● Normal</span>
                <span className="text-amber-400">● Warning</span>
                <span className="text-red-400">● Critical</span>
              </div>
            </div>
          </div>
        </ChartCard>
      )}

      {/* Cost Impact */}
      <ChartCard icon={<DollarSign className="w-4 h-4 text-amber-400 drop-shadow-[0_0_5px_rgba(251,191,36,0.8)]" />} title="Potential Loss Timeline ($)">
        <ResponsiveContainer width="100%" height={110}>
          <AreaChart data={riskTimeline}>
            <defs>
              <linearGradient id="costGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#f59e0b" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" vertical={false} />
            <XAxis dataKey="time" tick={{ fill: '#6b7280', fontSize: 9, fontFamily: 'monospace' }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill: '#6b7280', fontSize: 9, fontFamily: 'monospace' }} axisLine={false} tickLine={false} />
            <Tooltip {...tooltipStyle} cursor={{ fill: 'rgba(255,255,255,0.02)' }} formatter={(val) => [`$${val.toLocaleString()}`, 'Potential Loss']} />
            <Area type="monotone" dataKey="cost" stroke="#f59e0b" fill="url(#costGrad)" strokeWidth={3} dot={false} style={{ filter: 'drop-shadow(0px 0px 8px rgba(245,158,11,0.5))' }} />
          </AreaChart>
        </ResponsiveContainer>
      </ChartCard>
    </div>
  );
}

function KPICard({ icon, label, value, unit, color, bg, glow }) {
  return (
    <div className={`rounded-2xl border ${bg} ${glow} p-5 transition-all duration-300 hover:scale-[1.02] hover:bg-white/[0.05]`}>
      <div className="flex items-center gap-3 mb-3 text-gray-400">
        <span className={color}>{icon}</span>
        <span className="text-[11px] font-bold uppercase tracking-widest">{label}</span>
      </div>
      <p className={`text-3xl font-bold font-mono ${color} leading-none drop-shadow-[0_0_5px_currentColor]`}>
        {value}
        {unit && <span className="text-xs ml-1.5 text-gray-500 drop-shadow-none">{unit}</span>}
      </p>
    </div>
  );
}

function ChartCard({ icon, title, children }) {
  return (
    <div className="rounded-3xl border border-white/[0.05] bg-black/20 backdrop-blur-md p-6 shadow-[0_10px_30px_rgba(0,0,0,0.5)]">
      <div className="flex items-center gap-3 mb-6 border-b border-white/[0.05] pb-4">
        {icon}
        <h3 className="text-[13px] font-bold text-gray-300 uppercase tracking-[0.2em]">{title}</h3>
      </div>
      {children}
    </div>
  );
}
