import { X, MapPin, Clock, Truck, Navigation } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import type { Shipment } from "@/components/ShipmentCard";
import { type VehicleLocation, calculateETA } from "@/lib/vehicleData";

interface ShipmentDetailPanelProps {
  shipment: Shipment | null;
  vehicleLocation: VehicleLocation | null;
  onClose: () => void;
}

export function ShipmentDetailPanel({ shipment, vehicleLocation, onClose }: ShipmentDetailPanelProps) {
  if (!shipment || !vehicleLocation) return null;

  const eta = calculateETA(vehicleLocation);
  const statusColors: Record<string, string> = {
    upcoming: "text-amber-500 bg-amber-500/10",
    ongoing: "text-blue-500 bg-blue-500/10",
    delivered: "text-emerald-500 bg-emerald-500/10",
  };

  return (
    <Card className="absolute top-3 right-3 w-72 z-[1000] bg-card/95 backdrop-blur-sm border-border/60 shadow-lg">
      <CardHeader className="pb-2 flex flex-row items-center justify-between space-y-0">
        <CardTitle className="text-sm font-semibold">Shipment Detail</CardTitle>
        <Button variant="ghost" size="icon" className="size-7" onClick={onClose}>
          <X className="size-3.5" />
        </Button>
      </CardHeader>
      <CardContent className="space-y-3 text-xs">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <Truck className="size-3.5 text-muted-foreground" />
            <span className="font-semibold">{shipment.vehicleNumber}</span>
          </div>
          <span className={`px-2 py-0.5 rounded-full text-[10px] font-medium ${statusColors[shipment.status]}`}>
            {shipment.status.charAt(0).toUpperCase() + shipment.status.slice(1)}
          </span>
        </div>

        <div className="space-y-2 text-muted-foreground">
          <div className="flex items-start gap-2">
            <MapPin className="size-3.5 text-blue-500 mt-0.5 shrink-0" />
            <div>
              <p className="text-foreground font-medium">{vehicleLocation.originName}</p>
              <p className="text-[10px]">Origin</p>
            </div>
          </div>
          <div className="flex items-start gap-2">
            <Navigation className="size-3.5 text-red-500 mt-0.5 shrink-0" />
            <div>
              <p className="text-foreground font-medium">{vehicleLocation.destinationName}</p>
              <p className="text-[10px]">Destination</p>
            </div>
          </div>
        </div>

        <div className="bg-muted/50 rounded-md p-2.5 space-y-1.5">
          <p className="text-muted-foreground">Invoice: <span className="text-foreground font-medium">{shipment.invoiceId}</span></p>
          <p className="text-muted-foreground">Distance: <span className="text-foreground font-medium">{vehicleLocation.distanceKm} km</span></p>
          <p className="text-muted-foreground">Progress: <span className="text-foreground font-medium">{vehicleLocation.progressPercent}%</span></p>
          <div className="w-full bg-muted rounded-full h-1.5 mt-1">
            <div
              className="bg-blue-500 h-1.5 rounded-full transition-all"
              style={{ width: `${vehicleLocation.progressPercent}%` }}
            />
          </div>
        </div>

        <div className="flex items-center gap-2 bg-primary/5 rounded-md p-2.5">
          <Clock className="size-4 text-primary" />
          <div>
            <p className="text-[10px] text-muted-foreground">Estimated Arrival</p>
            <p className="font-semibold text-foreground">
              {vehicleLocation.progressPercent >= 100
                ? "Delivered"
                : `${eta.hours}h ${eta.minutes}m`}
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
