import { useState, useRef, useEffect } from "react";
import { Bell, AlertTriangle, CheckCircle, Clock, X } from "lucide-react";
import { Button } from "@/components/ui/button";

interface Notification {
  id: string;
  type: "delay" | "delivered" | "info";
  message: string;
  time: string;
  read: boolean;
}

const initialNotifications: Notification[] = [
  { id: "1", type: "delay", message: "Vehicle MH-12-CD-5678 is delayed due to high traffic on Mumbai-Pune route", time: "2m ago", read: false },
  { id: "2", type: "delivered", message: "Invoice INV-2024-003 has been delivered successfully", time: "15m ago", read: false },
  { id: "3", type: "delay", message: "Vehicle KA-01-AB-1234 facing congestion near Hosur", time: "32m ago", read: true },
  { id: "4", type: "info", message: "New shipment KA-01-AB-1234 added to upcoming queue", time: "1h ago", read: true },
  { id: "5", type: "delivered", message: "Invoice INV-2024-005 delivered ahead of schedule", time: "2h ago", read: true },
];

const iconMap = {
  delay: AlertTriangle,
  delivered: CheckCircle,
  info: Clock,
};

const colorMap = {
  delay: "text-amber-500",
  delivered: "text-emerald-500",
  info: "text-blue-500",
};

export function NotificationCenter() {
  const [open, setOpen] = useState(false);
  const [notifications, setNotifications] = useState(initialNotifications);
  const ref = useRef<HTMLDivElement>(null);

  const unreadCount = notifications.filter((n) => !n.read).length;

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  const markAllRead = () => setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  const dismiss = (id: string) => setNotifications((prev) => prev.filter((n) => n.id !== id));

  return (
    <div className="relative" ref={ref}>
      <Button variant="ghost" size="icon" className="relative size-9" onClick={() => setOpen((p) => !p)}>
        <Bell className="size-4" />
        {unreadCount > 0 && (
          <span className="absolute -top-0.5 -right-0.5 size-4 rounded-full bg-destructive text-destructive-foreground text-[9px] font-bold flex items-center justify-center">
            {unreadCount}
          </span>
        )}
      </Button>

      {open && (
        <div className="absolute right-0 top-11 w-80 bg-card border border-border/60 rounded-lg shadow-lg z-50 overflow-hidden">
          <div className="flex items-center justify-between px-3 py-2.5 border-b border-border/40">
            <span className="text-xs font-semibold text-foreground">Notifications</span>
            {unreadCount > 0 && (
              <button onClick={markAllRead} className="text-[10px] text-primary hover:underline">
                Mark all read
              </button>
            )}
          </div>
          <div className="max-h-72 overflow-y-auto">
            {notifications.length === 0 ? (
              <p className="text-xs text-muted-foreground text-center py-6">No notifications</p>
            ) : (
              notifications.map((n) => {
                const Icon = iconMap[n.type];
                return (
                  <div
                    key={n.id}
                    className={`flex items-start gap-2.5 px-3 py-2.5 border-b border-border/20 last:border-0 ${!n.read ? "bg-primary/5" : ""}`}
                  >
                    <Icon className={`size-4 mt-0.5 shrink-0 ${colorMap[n.type]}`} />
                    <div className="flex-1 min-w-0">
                      <p className="text-xs text-foreground leading-relaxed">{n.message}</p>
                      <p className="text-[10px] text-muted-foreground mt-0.5">{n.time}</p>
                    </div>
                    <button onClick={() => dismiss(n.id)} className="text-muted-foreground hover:text-foreground shrink-0">
                      <X className="size-3" />
                    </button>
                  </div>
                );
              })
            )}
          </div>
        </div>
      )}
    </div>
  );
}
