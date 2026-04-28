import { Truck, Clock, PackageCheck, ArrowRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export type ShipmentStatus = "upcoming" | "ongoing" | "delivered";

export interface Shipment {
  id: string;
  vehicleNumber: string;
  invoiceId: string;
  status: ShipmentStatus;
  createdAt: Date;
}

const statusConfig: Record<ShipmentStatus, { icon: typeof Truck; label: string; color: string }> = {
  upcoming: { icon: Clock, label: "Upcoming", color: "text-amber-500" },
  ongoing: { icon: Truck, label: "In Transit", color: "text-blue-500" },
  delivered: { icon: PackageCheck, label: "Delivered", color: "text-emerald-500" },
};

interface ShipmentCardProps {
  shipment: Shipment;
  onAdvance?: (id: string) => void;
  onSelect?: (vehicleNumber: string) => void;
  isHighlighted?: boolean;
}

export function ShipmentCard({ shipment, onAdvance, onSelect, isHighlighted }: ShipmentCardProps) {
  const config = statusConfig[shipment.status];
  const Icon = config.icon;
  const nextLabel = shipment.status === "upcoming" ? "Start Transit" : shipment.status === "ongoing" ? "Mark Delivered" : null;

  return (
    <Card
      className={`bg-card border-border/60 shadow-sm hover:shadow-md transition-shadow cursor-pointer ${isHighlighted ? "ring-2 ring-primary" : ""}`}
      onClick={() => onSelect?.(shipment.vehicleNumber)}
    >
      <CardContent className="p-4 space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Icon className={`size-4 ${config.color}`} />
            <span className={`text-xs font-medium ${config.color}`}>{config.label}</span>
          </div>
          <span className="text-[10px] text-muted-foreground font-mono">
            {shipment.createdAt.toISOString().slice(0, 10)}
          </span>
        </div>
        <div className="space-y-1">
          <p className="text-sm font-semibold text-foreground">{shipment.vehicleNumber}</p>
          <p className="text-xs text-muted-foreground">Invoice: {shipment.invoiceId}</p>
        </div>
        {nextLabel && onAdvance && (
          <Button
            variant="ghost"
            size="sm"
            className="w-full justify-between text-xs h-7"
            onClick={() => onAdvance(shipment.id)}
          >
            {nextLabel}
            <ArrowRight className="size-3" />
          </Button>
        )}
      </CardContent>
    </Card>
  );
}
