import { createFileRoute } from "@tanstack/react-router";
import { useState, useCallback, useMemo, lazy, Suspense } from "react";
import { RefreshCw } from "lucide-react";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/AppSidebar";
import { NewShipmentForm } from "@/components/NewShipmentForm";
import { ShipmentColumn } from "@/components/ShipmentColumn";
import { VehicleSearch } from "@/components/VehicleSearch";
import { ShipmentDetailPanel } from "@/components/ShipmentDetailPanel";
import { TrafficToggle } from "@/components/TrafficToggle";
import { NotificationCenter } from "@/components/NotificationCenter";
import { ExportButtons } from "@/components/ExportButtons";
import { Button } from "@/components/ui/button";
import type { Shipment, ShipmentStatus } from "@/components/ShipmentCard";
import { getVehicleLocation, addVehicleLocation, type VehicleLocation } from "@/lib/vehicleData";

const MapView = lazy(() => import("@/components/MapView").then((m) => ({ default: m.MapView })));

export const Route = createFileRoute("/dashboard")({
  head: () => ({
    meta: [
      { title: "Dashboard — LogiTrack" },
      { name: "description", content: "Manage and track your fleet from the LogiTrack dashboard." },
    ],
  }),
  component: Dashboard,
});

const initialShipments: Shipment[] = [
  { id: "1", vehicleNumber: "KA-01-AB-1234", invoiceId: "INV-2024-001", status: "upcoming", createdAt: new Date("2024-01-15") },
  { id: "2", vehicleNumber: "MH-12-CD-5678", invoiceId: "INV-2024-002", status: "ongoing", createdAt: new Date("2024-01-14") },
  { id: "3", vehicleNumber: "DL-05-EF-9012", invoiceId: "INV-2024-003", status: "delivered", createdAt: new Date("2024-01-13") },
];

function Dashboard() {
  const [shipments, setShipments] = useState<Shipment[]>(initialShipments);
  const [selectedVehicle, setSelectedVehicle] = useState<VehicleLocation | null>(null);
  const [selectedShipment, setSelectedShipment] = useState<Shipment | null>(null);
  const [highlightedVehicle, setHighlightedVehicle] = useState<string | null>(null);
  const [showTraffic, setShowTraffic] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);

  const vehicleIds = useMemo(() => shipments.map((s) => s.vehicleNumber), [shipments]);

  const addShipment = useCallback((vehicleNumber: string, invoiceId: string) => {
    addVehicleLocation(vehicleNumber);
    setShipments((prev) => [
      ...prev,
      {
        id: crypto.randomUUID(),
        vehicleNumber,
        invoiceId,
        status: "upcoming" as ShipmentStatus,
        createdAt: new Date(),
      },
    ]);
  }, []);

  const advanceShipment = useCallback((id: string) => {
    setShipments((prev) =>
      prev.map((s) => {
        if (s.id !== id) return s;
        if (s.status === "upcoming") return { ...s, status: "ongoing" as ShipmentStatus };
        if (s.status === "ongoing") return { ...s, status: "delivered" as ShipmentStatus };
        return s;
      })
    );
  }, []);

  const handleSearch = useCallback((vehicleNumber: string) => {
    const location = getVehicleLocation(vehicleNumber);
    const shipment = shipments.find((s) => s.vehicleNumber === vehicleNumber);
    if (location && shipment) {
      setSelectedVehicle(location);
      setSelectedShipment(shipment);
      setHighlightedVehicle(vehicleNumber);
    }
  }, [shipments]);

  const handleSelectVehicle = useCallback((vehicleNumber: string) => {
    const location = getVehicleLocation(vehicleNumber);
    const shipment = shipments.find((s) => s.vehicleNumber === vehicleNumber);
    if (location) {
      setHighlightedVehicle((prev) => (prev === vehicleNumber ? null : vehicleNumber));
      setSelectedVehicle(location);
      setSelectedShipment(shipment ?? null);
      setShowTraffic(true);
    }
  }, [shipments]);

  const handleCloseDetail = useCallback(() => {
    setSelectedVehicle(null);
    setSelectedShipment(null);
    setHighlightedVehicle(null);
  }, []);

  const handleRefresh = () => setRefreshKey((k) => k + 1);

  const columns: { title: string; status: ShipmentStatus }[] = [
    { title: "Upcoming", status: "upcoming" },
    { title: "Ongoing", status: "ongoing" },
    { title: "Delivered", status: "delivered" },
  ];

  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full">
        <AppSidebar />
        <div className="flex-1 flex flex-col">
          <header className="h-14 flex items-center border-b border-border/60 px-4 bg-card gap-3">
            <SidebarTrigger />
            <h1 className="text-base font-semibold text-foreground">Logistics Dashboard</h1>
            <div className="ml-auto flex items-center gap-2">
              <div className="w-64">
                <VehicleSearch onSearch={handleSearch} vehicleIds={vehicleIds} />
              </div>
              <ExportButtons shipments={shipments} />
              <TrafficToggle active={showTraffic} onToggle={() => setShowTraffic((p) => !p)} />
              <Button variant="ghost" size="icon" className="size-9" onClick={handleRefresh} title="Refresh data">
                <RefreshCw className="size-4" />
              </Button>
              <NotificationCenter />
            </div>
          </header>
          <main className="flex-1 p-6 space-y-6 overflow-auto" key={refreshKey}>
            <div className="relative rounded-lg border border-border/60 overflow-hidden bg-card" style={{ height: 420 }}>
              <Suspense fallback={<div className="w-full h-full flex items-center justify-center text-muted-foreground text-sm">Loading map...</div>}>
                <MapView
                  selectedVehicle={selectedVehicle}
                  showTraffic={showTraffic}
                  highlightedVehicle={highlightedVehicle}
                />
              </Suspense>
              <ShipmentDetailPanel
                shipment={selectedShipment}
                vehicleLocation={selectedVehicle}
                onClose={handleCloseDetail}
              />
              {showTraffic && (
                <div className="absolute bottom-3 left-3 z-[1000] bg-card/90 backdrop-blur-sm rounded-md px-3 py-2 flex items-center gap-3 text-[10px] text-muted-foreground border border-border/40">
                  <span className="flex items-center gap-1"><span className="size-2 rounded-full bg-emerald-500" /> Low</span>
                  <span className="flex items-center gap-1"><span className="size-2 rounded-full bg-yellow-500" /> Medium</span>
                  <span className="flex items-center gap-1"><span className="size-2 rounded-full bg-red-500" /> High</span>
                </div>
              )}
            </div>
            <div className="max-w-sm">
              <NewShipmentForm onSubmit={addShipment} />
            </div>
            <div className="flex gap-6 overflow-x-auto pb-4">
              {columns.map((col) => {
                const filtered = shipments.filter((s) => s.status === col.status);
                return (
                  <ShipmentColumn
                    key={col.status}
                    title={col.title}
                    status={col.status}
                    shipments={filtered}
                    count={filtered.length}
                    onAdvance={advanceShipment}
                    onSelectVehicle={handleSelectVehicle}
                    highlightedVehicle={highlightedVehicle}
                  />
                );
              })}
            </div>
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}
