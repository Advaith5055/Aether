import { createFileRoute } from "@tanstack/react-router";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend,
  LineChart, Line,
} from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/AppSidebar";

export const Route = createFileRoute("/analytics")({
  component: AnalyticsPage,
  head: () => ({
    meta: [
      { title: "Analytics — LogiTrack" },
      { name: "description", content: "Logistics analytics and delivery reports" },
    ],
  }),
});

const weeklyDeliveries = [
  { week: "W1", deliveries: 12 },
  { week: "W2", deliveries: 19 },
  { week: "W3", deliveries: 15 },
  { week: "W4", deliveries: 22 },
  { week: "W5", deliveries: 18 },
  { week: "W6", deliveries: 25 },
  { week: "W7", deliveries: 30 },
  { week: "W8", deliveries: 28 },
];

const statusDistribution = [
  { name: "Upcoming", value: 8, color: "#f59e0b" },
  { name: "Ongoing", value: 14, color: "#3b82f6" },
  { name: "Delivered", value: 45, color: "#22c55e" },
];

const etaVsActual = [
  { day: "Mon", eta: 5.2, actual: 5.8 },
  { day: "Tue", eta: 4.8, actual: 4.5 },
  { day: "Wed", eta: 6.1, actual: 7.2 },
  { day: "Thu", eta: 3.9, actual: 4.0 },
  { day: "Fri", eta: 5.5, actual: 5.3 },
  { day: "Sat", eta: 4.2, actual: 4.8 },
  { day: "Sun", eta: 3.0, actual: 3.1 },
];

function AnalyticsPage() {
  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full">
        <AppSidebar />
        <div className="flex-1 flex flex-col">
          <header className="h-14 flex items-center border-b border-border/60 px-4 bg-card gap-4">
            <SidebarTrigger />
            <h1 className="text-base font-semibold text-foreground">Analytics & Reports</h1>
          </header>
          <main className="flex-1 p-6 space-y-6 overflow-auto">
            {/* Summary Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Card className="bg-card border-border/60">
                <CardContent className="p-4">
                  <p className="text-xs text-muted-foreground">Total Deliveries</p>
                  <p className="text-2xl font-bold text-foreground mt-1">169</p>
                  <p className="text-[10px] text-emerald-500 mt-1">↑ 12% from last month</p>
                </CardContent>
              </Card>
              <Card className="bg-card border-border/60">
                <CardContent className="p-4">
                  <p className="text-xs text-muted-foreground">Avg Delivery Time</p>
                  <p className="text-2xl font-bold text-foreground mt-1">4.9h</p>
                  <p className="text-[10px] text-amber-500 mt-1">↓ 3% slower this week</p>
                </CardContent>
              </Card>
              <Card className="bg-card border-border/60">
                <CardContent className="p-4">
                  <p className="text-xs text-muted-foreground">On-Time Rate</p>
                  <p className="text-2xl font-bold text-foreground mt-1">94.2%</p>
                  <p className="text-[10px] text-emerald-500 mt-1">↑ 2.1% improvement</p>
                </CardContent>
              </Card>
            </div>

            {/* Charts */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Bar Chart */}
              <Card className="bg-card border-border/60">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-semibold">Deliveries per Week</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={weeklyDeliveries}>
                        <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                        <XAxis dataKey="week" tick={{ fontSize: 11 }} stroke="var(--muted-foreground)" />
                        <YAxis tick={{ fontSize: 11 }} stroke="var(--muted-foreground)" />
                        <Tooltip
                          contentStyle={{ backgroundColor: "var(--card)", border: "1px solid var(--border)", borderRadius: 8, fontSize: 12 }}
                        />
                        <Bar dataKey="deliveries" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>

              {/* Pie Chart */}
              <Card className="bg-card border-border/60">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-semibold">Shipment Status Distribution</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={statusDistribution}
                          cx="50%" cy="50%"
                          innerRadius={55} outerRadius={85}
                          dataKey="value"
                          paddingAngle={3}
                          label={({ name, percent }) => `${name} ${((percent ?? 0) * 100).toFixed(0)}%`}
                          labelLine={false}
                        >
                          {statusDistribution.map((entry) => (
                            <Cell key={entry.name} fill={entry.color} />
                          ))}
                        </Pie>
                        <Legend iconType="circle" wrapperStyle={{ fontSize: 11 }} />
                        <Tooltip contentStyle={{ backgroundColor: "var(--card)", border: "1px solid var(--border)", borderRadius: 8, fontSize: 12 }} />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>

              {/* Line Chart - Full Width */}
              <Card className="bg-card border-border/60 lg:col-span-2">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-semibold">ETA vs Actual Delivery Time (hours)</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={etaVsActual}>
                        <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                        <XAxis dataKey="day" tick={{ fontSize: 11 }} stroke="var(--muted-foreground)" />
                        <YAxis tick={{ fontSize: 11 }} stroke="var(--muted-foreground)" unit="h" />
                        <Tooltip contentStyle={{ backgroundColor: "var(--card)", border: "1px solid var(--border)", borderRadius: 8, fontSize: 12 }} />
                        <Legend wrapperStyle={{ fontSize: 11 }} />
                        <Line type="monotone" dataKey="eta" stroke="#3b82f6" strokeWidth={2} dot={{ r: 4 }} name="Estimated" />
                        <Line type="monotone" dataKey="actual" stroke="#f59e0b" strokeWidth={2} dot={{ r: 4 }} name="Actual" />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>
            </div>
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}
