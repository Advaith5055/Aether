import { useState } from 'react';
import { FileText, Download, FileSpreadsheet, CheckCircle, Loader2, BarChart3, Truck, Leaf, DollarSign, Clock, TrendingUp } from 'lucide-react';
import AppNav from '../components/AppNav';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area, PieChart, Pie, Cell } from 'recharts';

const weeklyData = [
  { week: 'W1', deliveries: 12, onTime: 11, late: 1 },
  { week: 'W2', deliveries: 19, onTime: 17, late: 2 },
  { week: 'W3', deliveries: 15, onTime: 15, late: 0 },
  { week: 'W4', deliveries: 22, onTime: 20, late: 2 },
  { week: 'W5', deliveries: 18, onTime: 17, late: 1 },
  { week: 'W6', deliveries: 25, onTime: 24, late: 1 },
  { week: 'W7', deliveries: 30, onTime: 29, late: 1 },
  { week: 'W8', deliveries: 28, onTime: 27, late: 1 },
];

const co2Trend = [
  { month: 'Jan', kg: 420 }, { month: 'Feb', kg: 380 },
  { month: 'Mar', kg: 350 }, { month: 'Apr', kg: 310 },
  { month: 'May', kg: 290 }, { month: 'Jun', kg: 260 },
];

const cargoMix = [
  { name: 'Electronics', value: 35, color: '#06b6d4' },
  { name: 'Vaccines', value: 20, color: '#10b981' },
  { name: 'Perishables', value: 18, color: '#f59e0b' },
  { name: 'Machinery', value: 15, color: '#8b5cf6' },
  { name: 'Other', value: 12, color: '#6b7280' },
];

const tip = { contentStyle: { background: '#111827', border: '1px solid #1f2937', borderRadius: 8, fontSize: 11, color: '#f1f5f9' } };

const kpis = [
  { label: 'Total Deliveries', value: '169', change: '+12%', icon: Truck, color: 'text-emerald-400', glow: 'shadow-[0_0_20px_rgba(16,185,129,0.1)]' },
  { label: 'On-Time Rate', value: '94.2%', change: '+2.1%', icon: Clock, color: 'text-cyan-400', glow: 'shadow-[0_0_20px_rgba(6,182,212,0.1)]' },
  { label: 'CO₂ Saved', value: '180kg', change: '↓ 15%', icon: Leaf, color: 'text-emerald-400', glow: 'shadow-[0_0_20px_rgba(16,185,129,0.1)]' },
  { label: 'Avg Delivery', value: '4.9h', change: '-3%', icon: TrendingUp, color: 'text-amber-400', glow: 'shadow-[0_0_20px_rgba(251,191,36,0.1)]' },
  { label: 'Cargo Value', value: '$2.4M', change: '+8%', icon: DollarSign, color: 'text-purple-400', glow: 'shadow-[0_0_20px_rgba(168,85,247,0.1)]' },
  { label: 'Fleet Uptime', value: '99.2%', change: '+0.4%', icon: BarChart3, color: 'text-blue-400', glow: 'shadow-[0_0_20px_rgba(59,130,246,0.1)]' },
];

function ChartCard({ title, children }) {
  return (
    <div className="bg-[#0a0a0a]/80 backdrop-blur-xl border border-white/[0.05] rounded-3xl p-10 shadow-[0_10px_30px_rgba(0,0,0,0.5)]">
      <h3 className="text-[12px] font-bold text-gray-400 uppercase tracking-widest mb-8">{title}</h3>
      {children}
    </div>
  );
}

export default function ReportsPage() {
  const [exporting, setExporting] = useState(null);
  const [exported, setExported] = useState(null);

  const exportCSV = () => {
    setExporting('csv');
    const headers = ['Week', 'Total Deliveries', 'On-Time', 'Late'];
    const rows = weeklyData.map(d => [d.week, d.deliveries, d.onTime, d.late]);
    const csv = [headers, ...rows].map(r => r.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a'); a.href = url; a.download = `aether_report_${new Date().toISOString().slice(0,10)}.csv`; a.click();
    URL.revokeObjectURL(url);
    setTimeout(() => { setExporting(null); setExported('csv'); setTimeout(() => setExported(null), 2000); }, 800);
  };

  const exportTXT = () => {
    setExporting('txt');
    const lines = [
      'AETHER LOGISTICS COMMAND — OPERATIONAL REPORT',
      `Generated: ${new Date().toLocaleString()}`,
      '='.repeat(60),
      '',
      'KEY PERFORMANCE INDICATORS',
      '-'.repeat(40),
      ...kpis.map(k => `${k.label}: ${k.value} (${k.change})`),
      '',
      'WEEKLY DELIVERY BREAKDOWN',
      '-'.repeat(40),
      ...weeklyData.map(d => `${d.week}: ${d.deliveries} total | ${d.onTime} on-time | ${d.late} late`),
      '',
      'CO2 EMISSIONS TREND (kg)',
      '-'.repeat(40),
      ...co2Trend.map(d => `${d.month}: ${d.kg}kg`),
      '',
      'CARGO MIX DISTRIBUTION',
      '-'.repeat(40),
      ...cargoMix.map(d => `${d.name}: ${d.value}%`),
    ];
    const blob = new Blob([lines.join('\n')], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a'); a.href = url; a.download = `aether_report_${new Date().toISOString().slice(0,10)}.txt`; a.click();
    URL.revokeObjectURL(url);
    setTimeout(() => { setExporting(null); setExported('txt'); setTimeout(() => setExported(null), 2000); }, 800);
  };

  const exportJSON = () => {
    setExporting('json');
    const data = { kpis, weeklyDeliveries: weeklyData, co2Trend, cargoMix, generatedAt: new Date().toISOString() };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a'); a.href = url; a.download = `aether_data_${new Date().toISOString().slice(0,10)}.json`; a.click();
    URL.revokeObjectURL(url);
    setTimeout(() => { setExporting(null); setExported('json'); setTimeout(() => setExported(null), 2000); }, 800);
  };

  const exportActions = [
    { id: 'csv', label: 'Export CSV', desc: 'Delivery data spreadsheet', icon: FileSpreadsheet, color: 'emerald', action: exportCSV },
    { id: 'txt', label: 'Export Report', desc: 'Full text operational report', icon: FileText, color: 'cyan', action: exportTXT },
    { id: 'json', label: 'Export JSON', desc: 'Raw structured data dump', icon: Download, color: 'purple', action: exportJSON },
  ];

  return (
    <AppNav>
      <div className="flex-1 flex flex-col overflow-hidden bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-gray-900 via-[#0a0a0a] to-[#0a0a0a]">
        <header className="h-20 flex items-center justify-between border-b border-white/[0.05] px-10 bg-[#0a0a0a]/80 backdrop-blur-xl shrink-0 z-10">
          <div className="flex items-center gap-4">
            <BarChart3 className="w-6 h-6 text-emerald-400 drop-shadow-[0_0_8px_currentColor]" />
            <h1 className="text-[14px] font-bold text-white tracking-widest uppercase">Reports & Analytics</h1>
          </div>
          <div className="flex items-center gap-4">
            {exportActions.map(e => (
              <button key={e.id} onClick={e.action} disabled={!!exporting}
                className={`h-11 px-5 flex items-center gap-2 text-[11px] font-bold uppercase tracking-widest rounded-xl border transition-all ${
                  exported === e.id
                    ? 'bg-emerald-500/20 border-emerald-500/40 text-emerald-400'
                    : `bg-black/40 border-white/[0.05] text-gray-400 hover:text-${e.color}-400 hover:border-${e.color}-500/30 hover:bg-${e.color}-500/10`
                }`}
              >
                {exporting === e.id ? <Loader2 className="w-4 h-4 animate-spin" /> :
                 exported === e.id ? <CheckCircle className="w-4 h-4 text-emerald-400" /> :
                 <e.icon className="w-4 h-4" />}
                {exported === e.id ? 'Done!' : e.label}
              </button>
            ))}
          </div>
        </header>

        <main className="flex-1 p-10 space-y-10 overflow-auto custom-scrollbar">
          {/* KPI Cards */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {kpis.map((k, i) => (
              <div key={k.label} className={`bg-[#0a0a0a]/80 backdrop-blur-xl border border-white/[0.05] rounded-3xl p-6 ${k.glow} relative overflow-hidden group slide-in`} style={{ animationDelay: `${i * 60}ms` }}>
                <div className="absolute inset-0 bg-gradient-to-br from-white/[0.02] to-transparent pointer-events-none group-hover:from-white/[0.04] transition-all duration-500" />
                <k.icon className={`w-5 h-5 ${k.color} mb-4 drop-shadow-[0_0_5px_currentColor]`} />
                <p className={`text-3xl font-bold font-mono ${k.color} drop-shadow-[0_0_8px_currentColor]`}>{k.value}</p>
                <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest mt-2">{k.label}</p>
                <p className={`text-[11px] font-bold mt-1.5 ${k.color}`}>{k.change}</p>
              </div>
            ))}
          </div>

          {/* Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <ChartCard title="Weekly Delivery Performance">
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={weeklyData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" vertical={false} />
                    <XAxis dataKey="week" tick={{ fill: '#6b7280', fontSize: 10, fontFamily: 'monospace' }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fill: '#6b7280', fontSize: 10, fontFamily: 'monospace' }} axisLine={false} tickLine={false} />
                    <Tooltip {...tip} cursor={{ fill: 'rgba(255,255,255,0.02)' }} />
                    <Bar dataKey="onTime" name="On-Time" fill="#10b981" radius={[4, 4, 0, 0]} stackId="a" />
                    <Bar dataKey="late" name="Late" fill="#f87171" radius={[4, 4, 0, 0]} stackId="a" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </ChartCard>

            <ChartCard title="CO₂ Emissions Reduction (kg)">
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={co2Trend}>
                    <defs>
                      <linearGradient id="co2g" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" vertical={false} />
                    <XAxis dataKey="month" tick={{ fill: '#6b7280', fontSize: 10, fontFamily: 'monospace' }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fill: '#6b7280', fontSize: 10, fontFamily: 'monospace' }} axisLine={false} tickLine={false} />
                    <Tooltip {...tip} />
                    <Area type="monotone" dataKey="kg" stroke="#10b981" fill="url(#co2g)" strokeWidth={3} dot={false} style={{ filter: 'drop-shadow(0px 0px 8px rgba(16,185,129,0.4))' }} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </ChartCard>

            <ChartCard title="Cargo Mix Distribution (%)">
              <div className="flex items-center h-80">
                <ResponsiveContainer width="50%" height="100%">
                  <PieChart>
                    <Pie data={cargoMix} cx="50%" cy="50%" innerRadius={55} outerRadius={85} paddingAngle={4} stroke="none" dataKey="value">
                      {cargoMix.map((e, i) => <Cell key={i} fill={e.color} style={{ filter: `drop-shadow(0px 0px 6px ${e.color}80)` }} />)}
                    </Pie>
                    <Tooltip {...tip} />
                  </PieChart>
                </ResponsiveContainer>
                <div className="flex-1 space-y-3 pl-2">
                  {cargoMix.map(d => (
                    <div key={d.name} className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full shadow-[0_0_5px_currentColor]" style={{ background: d.color, color: d.color }} />
                        <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">{d.name}</span>
                      </div>
                      <span className="text-sm font-bold font-mono text-gray-200">{d.value}%</span>
                    </div>
                  ))}
                </div>
              </div>
            </ChartCard>

            <ChartCard title="Export Options">
              <div className="space-y-6 h-80 flex flex-col justify-center">
                {exportActions.map(e => (
                  <button key={e.id} onClick={e.action} disabled={!!exporting}
                    className="w-full flex items-center gap-5 p-5 rounded-2xl bg-black/30 border border-white/[0.05] hover:border-white/[0.1] hover:bg-white/[0.03] transition-all group"
                  >
                    <div className={`w-12 h-12 rounded-xl bg-${e.color}-500/10 border border-${e.color}-500/20 flex items-center justify-center shrink-0 group-hover:shadow-[0_0_15px_rgba(16,185,129,0.2)] transition-shadow`}>
                      {exporting === e.id ? <Loader2 className="w-6 h-6 animate-spin text-gray-400" /> :
                       exported === e.id ? <CheckCircle className="w-6 h-6 text-emerald-400" /> :
                       <e.icon className={`w-6 h-6 text-${e.color}-400`} />}
                    </div>
                    <div className="flex-1 text-left">
                      <p className="text-base font-bold text-white mb-1">{e.label}</p>
                      <p className="text-sm text-gray-500">{e.desc}</p>
                    </div>
                    <Download className="w-5 h-5 text-gray-600 group-hover:text-gray-300 transition-colors" />
                  </button>
                ))}
              </div>
            </ChartCard>
          </div>
        </main>
      </div>
    </AppNav>
  );
}
