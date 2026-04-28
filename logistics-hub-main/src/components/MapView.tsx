import { useEffect, useRef, useMemo, useState } from "react";
import {
  type VehicleLocation,
  trafficColors,
  getAllVehicleLocations,
} from "@/lib/vehicleData";

interface MapViewProps {
  selectedVehicle: VehicleLocation | null;
  showTraffic: boolean;
  highlightedVehicle: string | null;
}

export function MapView({ selectedVehicle, showTraffic, highlightedVehicle }: MapViewProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<any>(null);
  const layersRef = useRef<any>(null);
  const leafletRef = useRef<any>(null);
  const [ready, setReady] = useState(false);

  // Dynamically import leaflet on client only
  useEffect(() => {
    let cancelled = false;
    (async () => {
      const L = await import("leaflet");
      await import("leaflet/dist/leaflet.css");
      if (cancelled) return;
      leafletRef.current = L.default || L;
      setReady(true);
    })();
    return () => { cancelled = true; };
  }, []);

  // Initialize map after leaflet is loaded
  useEffect(() => {
    if (!ready || !containerRef.current || mapRef.current) return;
    const L = leafletRef.current;

    const map = L.map(containerRef.current, {
      center: [22.5, 78.5],
      zoom: 5,
      zoomControl: false,
    });

    L.control.zoom({ position: "bottomright" }).addTo(map);

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
    }).addTo(map);

    mapRef.current = map;
    layersRef.current = L.layerGroup().addTo(map);

    return () => {
      map.remove();
      mapRef.current = null;
    };
  }, [ready]);

  const allLocations = useMemo(() => getAllVehicleLocations(), []);

  // Draw vehicles and routes
  useEffect(() => {
    const L = leafletRef.current;
    const map = mapRef.current;
    const layers = layersRef.current;
    if (!L || !map || !layers) return;

    layers.clearLayers();

    const vehiclesToShow = selectedVehicle
      ? [selectedVehicle]
      : highlightedVehicle
        ? allLocations.filter((v) => v.vehicleNumber === highlightedVehicle)
        : allLocations;

    vehiclesToShow.forEach((vehicle) => {
      const isHighlighted = vehicle.vehicleNumber === highlightedVehicle || vehicle.vehicleNumber === selectedVehicle?.vehicleNumber;

      L.circleMarker(vehicle.origin, {
        radius: 6, color: "#3b82f6", fillColor: "#3b82f6", fillOpacity: 0.8, weight: 2,
      }).bindPopup(`<b>Origin:</b> ${vehicle.originName}`).addTo(layers);

      L.circleMarker(vehicle.destination, {
        radius: 6, color: "#ef4444", fillColor: "#ef4444", fillOpacity: 0.8, weight: 2,
      }).bindPopup(`<b>Destination:</b> ${vehicle.destinationName}`).addTo(layers);

      const truckIcon = L.divIcon({
        className: "truck-marker",
        html: `<div style="background:${isHighlighted ? "#3b82f6" : "#1e293b"};color:white;border-radius:50%;width:28px;height:28px;display:flex;align-items:center;justify-content:center;font-size:14px;border:2px solid white;box-shadow:0 2px 6px rgba(0,0,0,0.3);">🚛</div>`,
        iconSize: [28, 28],
        iconAnchor: [14, 14],
      });
      L.marker(vehicle.currentPosition, { icon: truckIcon })
        .bindPopup(`<b>${vehicle.vehicleNumber}</b><br/>${vehicle.progressPercent}% complete`)
        .addTo(layers);

      if (showTraffic || isHighlighted) {
        vehicle.trafficSegments.forEach((seg) => {
          L.polyline(seg.points, {
            color: trafficColors[seg.level],
            weight: isHighlighted ? 5 : 3,
            opacity: 0.85,
          }).addTo(layers);
        });
      } else {
        L.polyline(vehicle.routePoints, {
          color: "#94a3b8",
          weight: 2,
          opacity: 0.5,
          dashArray: "6 4",
        }).addTo(layers);
      }
    });

    if (selectedVehicle) {
      const bounds = L.latLngBounds([selectedVehicle.origin, selectedVehicle.destination, selectedVehicle.currentPosition]);
      map.fitBounds(bounds, { padding: [50, 50], maxZoom: 10 });
    } else if (highlightedVehicle) {
      const hv = allLocations.find((v) => v.vehicleNumber === highlightedVehicle);
      if (hv) {
        const bounds = L.latLngBounds([hv.origin, hv.destination, hv.currentPosition]);
        map.fitBounds(bounds, { padding: [50, 50], maxZoom: 10 });
      }
    }
  }, [ready, selectedVehicle, showTraffic, highlightedVehicle, allLocations]);

  return (
    <div ref={containerRef} className="w-full h-full rounded-lg" style={{ minHeight: 400 }}>
      {!ready && (
        <div className="w-full h-full flex items-center justify-center text-muted-foreground text-sm">
          Loading map...
        </div>
      )}
    </div>
  );
}
