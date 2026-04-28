import type { Shipment, ShipmentStatus } from "@/components/ShipmentCard";
import { ShipmentCard } from "@/components/ShipmentCard";

interface ShipmentColumnProps {
  title: string;
  status: ShipmentStatus;
  shipments: Shipment[];
  count: number;
  onAdvance?: (id: string) => void;
  onSelectVehicle?: (vehicleNumber: string) => void;
  highlightedVehicle?: string | null;
}

const dotColors: Record<ShipmentStatus, string> = {
  upcoming: "bg-amber-400",
  ongoing: "bg-blue-400",
  delivered: "bg-emerald-400",
};

export function ShipmentColumn({ title, status, shipments, count, onAdvance, onSelectVehicle, highlightedVehicle }: ShipmentColumnProps) {
  return (
    <div className="flex-1 min-w-[280px]">
      <div className="flex items-center gap-2 mb-4">
        <span className={`size-2 rounded-full ${dotColors[status]}`} />
        <h2 className="text-sm font-semibold text-foreground">{title}</h2>
        <span className="text-xs text-muted-foreground ml-auto bg-muted px-2 py-0.5 rounded-full">
          {count}
        </span>
      </div>
      <div className="space-y-3">
        {shipments.map((s) => (
          <ShipmentCard
            key={s.id}
            shipment={s}
            onAdvance={onAdvance}
            onSelect={onSelectVehicle}
            isHighlighted={highlightedVehicle === s.vehicleNumber}
          />
        ))}
        {shipments.length === 0 && (
          <p className="text-xs text-muted-foreground text-center py-8">No shipments</p>
        )}
      </div>
    </div>
  );
}