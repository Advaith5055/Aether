import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend, LineChart, Line, AreaChart, Area } from 'recharts';
import AppNav from '../components/AppNav';
import AIAgentInterface from '../components/AIAgentInterface';

const weeklyDeliveries = [
  { week: 'W1', deliveries: 12 }, { week: 'W2', deliveries: 19 }, { week: 'W3', deliveries: 15 },
  { week: 'W4', deliveries: 22 }, { week: 'W5', deliveries: 18 }, { week: 'W6', deliveries: 25 },
  { week: 'W7', deliveries: 30 }, { week: 'W8', deliveries: 28 },
];

const statusDistribution = [
  { name: 'On-Time', value: 45, color: '#22c55e' },
  { name: 'In Transit', value: 14, color: '#3b82f6' },
  { name: 'At Risk', value: 5, color: '#ef4444' },
  { name: 'Delivered', value: 36, color: '#a855f7' },
];

const etaVsActual = [
  { day: 'Mon', eta: 5.2, actual: 5.8 }, { day: 'Tue', eta: 4.8, actual: 4.5 },
  { day: 'Wed', eta: 6.1, actual: 7.2 }, { day: 'Thu', eta: 3.9, actual: 4.0 },
  { day: 'Fri', eta: 5.5, actual: 5.3 }, { day: 'Sat', eta: 4.2, actual: 4.8 },
  { day: 'Sun', eta: 3.0, actual: 3.1 },
];

const co2Data = [
  { month: 'Jan', emissions: 420 }, { month: 'Feb', emissions: 380 }, { month: 'Mar', emissions: 350 },
  { month: 'Apr', emissions: 310 }, { month: 'May', emissions: 290 }, { month: 'Jun', emissions: 260 },
];

const tooltipStyle = {
  contentStyle: { backgroundColor: '#111827', border: '1px solid #374151', borderRadius: 8, fontSize: 12, color: '#f1f5f9' },
};

export default function AnalyticsPage() {
  return (
    <AppNav>
      <div className="flex-1 flex flex-col overflow-hidden bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-gray-900 via-[#0a0a0a] to-[#0a0a0a]">
        <header className="h-20 flex items-center border-b border-gray-800/40 px-10 bg-[#0a0a0a]/60 backdrop-blur-md shrink-0 relative z-10">
          <h1 className="text-[14px] font-bold text-white tracking-widest uppercase flex items-center gap-3">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_10px_rgba(16,185,129,0.8)]" />
            Analytics & Command Reports
          </h1>
        </header>
        <main className="flex-1 p-10 space-y-10 overflow-auto scroll-smooth relative z-0">
          {/* Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { label: 'Total Deliveries', value: '169', change: '↑ 12%', color: 'text-emerald-400', glow: 'shadow-[0_0_20px_rgba(16,185,129,0.1)]' },
              { label: 'Avg Delivery Time', value: '4.9h', change: '↓ 3% slower', color: 'text-amber-400', glow: 'shadow-[0_0_20px_rgba(251,191,36,0.1)]' },
              { label: 'On-Time Rate', value: '94.2%', change: '↑ 2.1%', color: 'text-emerald-400', glow: 'shadow-[0_0_20px_rgba(16,185,129,0.1)]' },
              { label: 'CO₂ Saved', value: '180kg', change: '↑ 15%', color: 'text-cyan-400', glow: 'shadow-[0_0_20px_rgba(34,211,238,0.1)]' },
            ].map((card, i) => (
              <div key={card.label} className={`bg-[#0a0a0a]/80 backdrop-blur-xl border border-white/[0.05] rounded-3xl p-8 ${card.glow} relative overflow-hidden group slide-in`} style={{ animationDelay: `${i * 100}ms` }}>
                <div className="absolute inset-0 bg-gradient-to-br from-white/[0.02] to-transparent pointer-events-none group-hover:from-white/[0.05] transition-all duration-500" />
                <p className="text-[11px] text-gray-500 font-bold uppercase tracking-[0.2em]">{card.label}</p>
                <p className={`text-4xl font-black font-mono mt-4 ${card.color} drop-shadow-[0_0_8px_currentColor]`}>{card.value}</p>
                <p className={`text-[11px] font-bold mt-3 ${card.color} tracking-[0.2em]`}>{card.change}</p>
              </div>
            ))}
          </div>

          {/* Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 slide-up" style={{ animationDelay: '300ms' }}>
            {/* Bar Chart */}
            <div className="bg-[#0a0a0a]/80 backdrop-blur-xl border border-white/[0.05] rounded-3xl p-10 shadow-[0_10px_30px_rgba(0,0,0,0.5)]">
              <h3 className="text-[12px] font-bold text-gray-400 uppercase tracking-[0.2em] mb-8">Deliveries per Week</h3>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={weeklyDeliveries}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" vertical={false} />
                    <XAxis dataKey="week" tick={{ fontSize: 10, fill: '#6b7280', fontFamily: 'monospace' }} stroke="#374151" axisLine={false} tickLine={false} />
                    <YAxis tick={{ fontSize: 10, fill: '#6b7280', fontFamily: 'monospace' }} stroke="#374151" axisLine={false} tickLine={false} />
                    <Tooltip {...tooltipStyle} cursor={{ fill: 'rgba(255,255,255,0.02)' }} />
                    <Bar dataKey="deliveries" fill="#10b981" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Pie Chart */}
            <div className="bg-[#0a0a0a]/80 backdrop-blur-xl border border-white/[0.05] rounded-3xl p-10 shadow-[0_10px_30px_rgba(0,0,0,0.5)]">
              <h3 className="text-[12px] font-bold text-gray-400 uppercase tracking-[0.2em] mb-8">Fleet Status Distribution</h3>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={statusDistribution} cx="50%" cy="50%" innerRadius={65} outerRadius={95} dataKey="value" paddingAngle={5} stroke="none"
                      label={({ name, percent }) => `${name} ${((percent ?? 0) * 100).toFixed(0)}%`} labelLine={false}>
                      {statusDistribution.map((entry) => (
                        <Cell key={entry.name} fill={entry.color} style={{ filter: `drop-shadow(0px 0px 8px ${entry.color}60)` }} />
                      ))}
                    </Pie>
                    <Legend iconType="circle" wrapperStyle={{ fontSize: 10, color: '#9ca3af', fontFamily: 'monospace', fontWeight: 'bold' }} />
                    <Tooltip {...tooltipStyle} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Line Chart */}
            <div className="bg-[#0a0a0a]/80 backdrop-blur-xl border border-white/[0.05] rounded-3xl p-10 shadow-[0_10px_30px_rgba(0,0,0,0.5)]">
              <h3 className="text-[12px] font-bold text-gray-400 uppercase tracking-[0.2em] mb-8">ETA vs Actual Delivery Time (hours)</h3>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={etaVsActual}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" vertical={false} />
                    <XAxis dataKey="day" tick={{ fontSize: 10, fill: '#6b7280', fontFamily: 'monospace' }} stroke="#374151" axisLine={false} tickLine={false} />
                    <YAxis tick={{ fontSize: 10, fill: '#6b7280', fontFamily: 'monospace' }} stroke="#374151" unit="h" axisLine={false} tickLine={false} />
                    <Tooltip {...tooltipStyle} />
                    <Legend wrapperStyle={{ fontSize: 10, color: '#9ca3af', fontFamily: 'monospace', fontWeight: 'bold' }} />
                    <Line type="monotone" dataKey="eta" stroke="#3b82f6" strokeWidth={3} dot={{ r: 4, fill: '#0a0a0a', strokeWidth: 2 }} activeDot={{ r: 6, fill: '#3b82f6' }} name="Estimated" style={{ filter: 'drop-shadow(0px 4px 6px rgba(59,130,246,0.3))' }} />
                    <Line type="monotone" dataKey="actual" stroke="#f59e0b" strokeWidth={3} dot={{ r: 4, fill: '#0a0a0a', strokeWidth: 2 }} activeDot={{ r: 6, fill: '#f59e0b' }} name="Actual" style={{ filter: 'drop-shadow(0px 4px 6px rgba(245,158,11,0.3))' }} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Area Chart - CO2 */}
            <div className="bg-[#0a0a0a]/80 backdrop-blur-xl border border-white/[0.05] rounded-3xl p-10 shadow-[0_10px_30px_rgba(0,0,0,0.5)]">
              <h3 className="text-[12px] font-bold text-gray-400 uppercase tracking-[0.2em] mb-8">CO₂ Emissions Trend (kg)</h3>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={co2Data}>
                    <defs>
                      <linearGradient id="colorEmissions" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#06b6d4" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" vertical={false} />
                    <XAxis dataKey="month" tick={{ fontSize: 10, fill: '#6b7280', fontFamily: 'monospace' }} stroke="#374151" axisLine={false} tickLine={false} />
                    <YAxis tick={{ fontSize: 10, fill: '#6b7280', fontFamily: 'monospace' }} stroke="#374151" axisLine={false} tickLine={false} />
                    <Tooltip {...tooltipStyle} />
                    <Area type="monotone" dataKey="emissions" stroke="#06b6d4" strokeWidth={3} fillOpacity={1} fill="url(#colorEmissions)" style={{ filter: 'drop-shadow(0px 0px 8px rgba(6,182,212,0.4))' }} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </main>
        <AIAgentInterface contextType="analytics" contextData={{ weeklyDeliveries, statusDistribution, etaVsActual, co2Data }} />
      </div>
    </AppNav>
  );
}
