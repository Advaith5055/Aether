import { useState, useRef, useEffect } from 'react';
import { Bell, AlertTriangle, CheckCircle, Clock, X } from 'lucide-react';

const initialNotifications = [
  { id: '1', type: 'delay', message: 'Vehicle MH-12-CD-5678 is delayed due to high traffic on Mumbai-Pune route', time: '2m ago', read: false },
  { id: '2', type: 'delivered', message: 'Invoice INV-2025-003 has been delivered successfully', time: '15m ago', read: false },
  { id: '3', type: 'delay', message: 'Vehicle KA-01-AB-1234 facing congestion near Hosur', time: '32m ago', read: true },
  { id: '4', type: 'info', message: 'New shipment KA-03-IJ-7890 added to upcoming queue', time: '1h ago', read: true },
  { id: '5', type: 'delivered', message: 'Invoice INV-2025-005 delivered ahead of schedule', time: '2h ago', read: true },
  { id: '6', type: 'delay', message: 'SEVERE WEATHER: Flash flood warning on Highway 48 near Ambur', time: '5m ago', read: false },
];

const iconMap = { delay: AlertTriangle, delivered: CheckCircle, info: Clock };
const colorMap = { delay: 'text-amber-400 drop-shadow-[0_0_5px_currentColor]', delivered: 'text-emerald-400 drop-shadow-[0_0_5px_currentColor]', info: 'text-blue-400 drop-shadow-[0_0_5px_currentColor]' };
const bgMap = { delay: 'bg-amber-500/10 border-amber-500/20 shadow-[0_0_10px_rgba(251,191,36,0.15)]', delivered: 'bg-emerald-500/10 border-emerald-500/20 shadow-[0_0_10px_rgba(16,185,129,0.15)]', info: 'bg-blue-500/10 border-blue-500/20 shadow-[0_0_10px_rgba(59,130,246,0.15)]' };

export default function NotificationCenter() {
  const [open, setOpen] = useState(false);
  const [notifications, setNotifications] = useState(initialNotifications);
  const ref = useRef(null);

  const unreadCount = notifications.filter(n => !n.read).length;

  useEffect(() => {
    function handleClick(e) {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    }
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  const markAllRead = () => setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  const dismiss = (id) => setNotifications(prev => prev.filter(n => n.id !== id));

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen(p => !p)}
        className={`relative p-2.5 rounded-lg transition-all duration-300 border ${
          open ? 'bg-white/[0.05] border-white/[0.1] text-emerald-400' : 'bg-transparent border-transparent text-gray-400 hover:text-white hover:bg-white/[0.02]'
        }`}
        title="Notifications"
      >
        <Bell className={`w-4 h-4 ${open ? 'drop-shadow-[0_0_8px_currentColor]' : ''}`} />
        {unreadCount > 0 && (
          <span className="absolute top-0 right-0 w-4 h-4 rounded-full bg-red-500 border border-red-400 text-[10px] font-bold font-mono flex items-center justify-center text-white shadow-[0_0_10px_rgba(239,68,68,0.5)]">
            {unreadCount}
          </span>
        )}
      </button>

      {open && (
        <div className="absolute right-0 top-12 w-80 md:w-96 bg-[#0a0a0a]/90 backdrop-blur-xl border border-white/[0.1] rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.8)] z-50 overflow-hidden slide-in">
          {/* Header */}
          <div className="flex items-center justify-between px-5 py-4 border-b border-white/[0.05] bg-gradient-to-r from-emerald-900/20 to-transparent">
            <span className="text-sm font-bold tracking-widest uppercase text-white flex items-center gap-2">
              <Bell className="w-4 h-4 text-emerald-400 drop-shadow-[0_0_5px_currentColor]" />
              Event Stream
            </span>
            {unreadCount > 0 && (
              <button onClick={markAllRead} className="text-xs font-bold uppercase tracking-widest text-emerald-400 hover:text-emerald-300 transition-colors drop-shadow-[0_0_5px_currentColor]">
                Acknowledge All
              </button>
            )}
          </div>
          {/* Notification list */}
          <div className="max-h-80 overflow-y-auto custom-scrollbar">
            {notifications.length === 0 ? (
              <div className="text-center py-10 opacity-50">
                <Bell className="w-8 h-8 text-gray-600 mx-auto mb-3" />
                <p className="text-xs font-bold uppercase tracking-widest text-gray-500">Zero Active Events</p>
              </div>
            ) : (
              <div className="p-2 space-y-1">
                {notifications.map((n, i) => {
                  const Icon = iconMap[n.type];
                  return (
                    <div
                      key={n.id}
                      className={`flex items-start gap-3 p-3 rounded-xl border transition-all duration-300 slide-in group ${
                        !n.read ? 'bg-white/[0.02] border-white/[0.05]' : 'bg-transparent border-transparent hover:bg-white/[0.02]'
                      }`}
                      style={{ animationDelay: `${i * 50}ms` }}
                    >
                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 border ${bgMap[n.type]}`}>
                        <Icon className={`w-4 h-4 ${colorMap[n.type]}`} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className={`text-sm leading-relaxed ${!n.read ? 'text-gray-200' : 'text-gray-400'}`}>
                          {n.message}
                        </p>
                        <p className="text-xs font-bold font-mono text-gray-500 uppercase tracking-widest mt-1.5">{n.time}</p>
                      </div>
                      <button onClick={() => dismiss(n.id)} className="p-1 rounded-md text-gray-600 hover:text-red-400 hover:bg-red-500/10 shrink-0 transition-colors opacity-0 group-hover:opacity-100">
                        <X className="w-3 h-3" />
                      </button>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
