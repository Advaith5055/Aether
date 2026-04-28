import { NavLink, useNavigate } from 'react-router-dom';
import { Zap, LayoutDashboard, Package, BarChart3, UserCircle, LogOut, ChevronLeft, ChevronRight, Map, Shield, Settings, FileText } from 'lucide-react';
import { useState } from 'react';
import { useAuth } from '../lib/auth';
import NotificationCenter from './NotificationCenter';

const navItems = [
  { to: '/command-center', icon: LayoutDashboard, label: 'Command Hub' },
  { to: '/shipments', icon: Package, label: 'Logistics' },
  { to: '/analytics', icon: BarChart3, label: 'Analytics' },
  { to: '/reports', icon: FileText, label: 'Reports' },
  { to: '/profile', icon: UserCircle, label: 'Commander Profile' },
  { to: '/settings', icon: Settings, label: 'System Config' },
];

export default function AppNav({ children }) {
  const [collapsed, setCollapsed] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-gray-900 via-[#0a0a0a] to-black text-gray-100 selection:bg-emerald-500/30">
      {/* Sidebar Nav */}
      <aside className={`${collapsed ? 'w-20' : 'w-72'} h-full flex flex-col border-r border-white/[0.05] bg-[#0a0a0a]/80 backdrop-blur-3xl transition-all duration-300 shrink-0 z-50 relative group/nav shadow-[10px_0_30px_rgba(0,0,0,0.5)]`}>
        {/* Glow effect */}
        <div className="absolute inset-y-0 right-0 w-px bg-gradient-to-b from-transparent via-emerald-500/20 to-transparent opacity-0 group-hover/nav:opacity-100 transition-opacity duration-500" />
        
        {/* Logo */}
        <div className="h-20 flex items-center justify-center px-6 border-b border-white/[0.05] gap-4 bg-gradient-to-r from-emerald-900/10 to-transparent">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center border border-emerald-500/20 shadow-[0_0_15px_rgba(16,185,129,0.15)] shrink-0">
            <Zap className="w-5 h-5 text-emerald-400 drop-shadow-[0_0_5px_currentColor]" />
          </div>
          {!collapsed && (
            <div className="flex flex-col slide-in overflow-hidden whitespace-nowrap">
              <span className="font-bold text-[13px] text-white tracking-widest uppercase drop-shadow-[0_0_10px_rgba(255,255,255,0.2)]">AETHER</span>
              <span className="text-[8px] text-emerald-400 font-mono tracking-widest uppercase flex items-center gap-1">
                <span className="w-1 h-1 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_5px_currentColor]" />
                Command
              </span>
            </div>
          )}
        </div>

        {/* Nav Links */}
        <nav className="flex-1 py-6 px-4 space-y-3 overflow-y-auto custom-scrollbar">
          {!collapsed && <div className="px-4 mb-3 text-[10px] font-bold text-gray-500 uppercase tracking-widest">Main Uplink</div>}
          {navItems.map((item, i) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `flex items-center gap-4 px-4 py-3.5 rounded-xl text-[12px] font-bold uppercase tracking-widest transition-all duration-300 relative overflow-hidden group ${
                  isActive
                    ? 'text-emerald-400 bg-white/[0.05] border border-white/[0.1] shadow-[0_5px_15px_rgba(0,0,0,0.2)]'
                    : 'text-gray-400 hover:text-white hover:bg-white/[0.02] border border-transparent'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {isActive && <div className="absolute left-0 inset-y-2 w-1 bg-emerald-400 rounded-r-full shadow-[0_0_10px_currentColor]" />}
                  <item.icon className={`w-4 h-4 shrink-0 transition-transform group-hover:scale-110 ${isActive ? 'drop-shadow-[0_0_5px_currentColor]' : ''}`} />
                  {!collapsed && <span className="slide-in whitespace-nowrap">{item.label}</span>}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* User + Collapse */}
        <div className="border-t border-white/[0.05] p-5 bg-gradient-to-t from-black/50 to-transparent">
          {!collapsed && user && (
            <div className="px-4 py-4 mb-4 rounded-xl bg-white/[0.02] border border-white/[0.02] flex items-center gap-4">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center shrink-0">
                <UserCircle className="w-5 h-5 text-emerald-400" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-[12px] font-bold text-white truncate uppercase tracking-[0.2em]">{user.name}</p>
                <p className="text-[9px] font-mono text-emerald-400/70 truncate uppercase flex items-center gap-1 mt-0.5">
                  <Shield className="w-2.5 h-2.5" /> {user.role}
                </p>
              </div>
            </div>
          )}
          {/* Action Row */}
          <div className={`flex items-center gap-3 ${collapsed ? 'flex-col' : ''}`}>
            {!collapsed && <NotificationCenter />}
            <button onClick={handleLogout} className={`flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-[11px] font-bold uppercase tracking-[0.2em] text-gray-500 hover:text-red-400 hover:bg-red-500/10 hover:border-red-500/20 transition-all border border-transparent hover:shadow-[0_0_10px_rgba(239,68,68,0.1)] group ${collapsed ? 'w-full' : ''}`} title="Terminate Session">
              <LogOut className="w-4 h-4 shrink-0 transition-transform group-hover:-translate-x-0.5" />
              {!collapsed && <span>Terminate</span>}
            </button>
            <button onClick={() => setCollapsed(!collapsed)} className="p-3 rounded-xl text-gray-500 hover:text-white hover:bg-white/[0.05] border border-transparent hover:border-white/[0.1] transition-all flex items-center justify-center shrink-0" title={collapsed ? 'Expand Uplink' : 'Collapse Uplink'}>
              {collapsed ? <ChevronRight className="w-5 h-5" /> : <ChevronLeft className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </aside>

      {/* Page Content */}
      <main className="flex-1 flex flex-col min-w-0 relative">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0IiBoZWlnaHQ9IjQiPgo8cmVjdCB3aWR0aD0iNCIgaGVpZ2h0PSI0IiBmaWxsPSIjZmZmIiBmaWxsLW9wYWNpdHk9IjAuMDUiLz4KPC9zdmc+')] opacity-[0.03] mix-blend-overlay pointer-events-none" />
        {children}
      </main>
    </div>
  );
}
