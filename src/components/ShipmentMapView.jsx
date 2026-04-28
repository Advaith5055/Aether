import { useEffect, useRef, useMemo, useState } from 'react';
import { getAllVehicleLocations, getVehicleLocation, trafficColors } from '../data/vehicleData';

export default function ShipmentMapView({ selectedVehicle, showTraffic, highlightedVehicle }) {
  const containerRef = useRef(null);
  const mapRef = useRef(null);
  const layersRef = useRef(null);
  const leafletRef = useRef(null);
  const [ready, setReady] = useState(false);

  // Dynamically import leaflet
  useEffect(() => {
    let cancelled = false;
    (async () => {
      const L = await import('leaflet');
      await import('leaflet/dist/leaflet.css');
      if (cancelled) return;
      leafletRef.current = L.default || L;
      setReady(true);
    })();
    return () => { cancelled = true; };
  }, []);

  // Initialize map
  useEffect(() => {
    if (!ready || !containerRef.current || mapRef.current) return;
    const L = leafletRef.current;

    const map = L.map(containerRef.current, {
      center: [22.5, 78.5],
      zoom: 5,
      zoomControl: false,
    });

    L.control.zoom({ position: 'bottomright' }).addTo(map);

    L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a> &copy; <a href="https://carto.com/">CARTO</a>',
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
        ? allLocations.filter(v => v.vehicleNumber === highlightedVehicle)
        : allLocations;

    vehiclesToShow.forEach(vehicle => {
      const isHighlighted = vehicle.vehicleNumber === highlightedVehicle || vehicle.vehicleNumber === selectedVehicle?.vehicleNumber;

      // Origin marker
      L.circleMarker(vehicle.origin, {
        radius: 6, color: '#00d4ff', fillColor: '#00d4ff', fillOpacity: 0.8, weight: 2,
      }).bindPopup(`<div style="background:#0a0a0a; border: 1px solid rgba(0,212,255,0.3); padding:8px; border-radius:8px; font-family:'JetBrains Mono', monospace;"><b style="color:#00d4ff; text-transform:uppercase; font-size:10px; letter-spacing:1px;">Origin</b><br/><span style="color:#f1f5f9; font-size:12px; font-weight:bold;">${vehicle.originName}</span></div>`).addTo(layers);

      // Destination marker
      L.circleMarker(vehicle.destination, {
        radius: 6, color: '#ff3131', fillColor: '#ff3131', fillOpacity: 0.8, weight: 2,
      }).bindPopup(`<div style="background:#0a0a0a; border: 1px solid rgba(255,49,49,0.3); padding:8px; border-radius:8px; font-family:'JetBrains Mono', monospace;"><b style="color:#ff3131; text-transform:uppercase; font-size:10px; letter-spacing:1px;">Destination</b><br/><span style="color:#f1f5f9; font-size:12px; font-weight:bold;">${vehicle.destinationName}</span></div>`).addTo(layers);

      // Truck icon
      const truckIcon = L.divIcon({
        className: 'truck-marker',
        html: `<div style="background:${isHighlighted ? 'rgba(57, 255, 20, 0.2)' : 'rgba(17, 24, 39, 0.8)'}; backdrop-filter: blur(4px); color:${isHighlighted ? '#39ff14' : '#e5e7eb'}; border-radius:50%; width:32px; height:32px; display:flex; align-items:center; justify-content:center; font-size:14px; border:1px solid ${isHighlighted ? '#39ff14' : 'rgba(255,255,255,0.1)'}; box-shadow:0 0 15px ${isHighlighted ? 'rgba(57, 255, 20, 0.5)' : 'rgba(0,0,0,0.5)'}; ${isHighlighted ? 'animation:pulse-marker 2s infinite;' : ''}"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 17h4V5H2v12h3"/><path d="M20 17h2v-9h-4V5h-4v12h3"/><path d="M7 17a2 2 0 1 0 4 0 2 2 0 1 0-4 0"/><path d="M17 17a2 2 0 1 0 4 0 2 2 0 1 0-4 0"/></svg></div>`,
        iconSize: [32, 32],
        iconAnchor: [16, 16],
      });
      L.marker(vehicle.currentPosition, { icon: truckIcon })
        .bindPopup(`<div style="background:#0a0a0a; border: 1px solid rgba(57, 255, 20, 0.3); padding:8px; border-radius:8px; font-family:'JetBrains Mono', monospace;"><b style="color:#39ff14; font-size:14px; letter-spacing:1px; text-shadow:0 0 5px currentColor;">${vehicle.vehicleNumber}</b><br/><div style="color:#e5e7eb; font-size:10px; text-transform:uppercase; margin-top:4px;">Completion: <span style="color:#39ff14; font-weight:bold;">${vehicle.progressPercent}%</span></div></div>`)
        .addTo(layers);

      // Route lines
      if (showTraffic || isHighlighted) {
        vehicle.trafficSegments.forEach(seg => {
          L.polyline(seg.points, {
            color: trafficColors[seg.level],
            weight: isHighlighted ? 4 : 2,
            opacity: isHighlighted ? 0.9 : 0.6,
            className: isHighlighted ? 'glow-line' : '',
          }).addTo(layers);
        });
      } else {
        L.polyline(vehicle.routePoints, {
          color: 'rgba(255,255,255,0.15)',
          weight: 2,
          opacity: 0.5,
          dashArray: '4 8',
        }).addTo(layers);
      }
    });

    // Fit bounds
    if (selectedVehicle) {
      const bounds = L.latLngBounds([selectedVehicle.origin, selectedVehicle.destination, selectedVehicle.currentPosition]);
      map.fitBounds(bounds, { padding: [50, 50], maxZoom: 10 });
    } else if (highlightedVehicle) {
      const hv = allLocations.find(v => v.vehicleNumber === highlightedVehicle);
      if (hv) {
        const bounds = L.latLngBounds([hv.origin, hv.destination, hv.currentPosition]);
        map.fitBounds(bounds, { padding: [50, 50], maxZoom: 10 });
      }
    }
  }, [ready, selectedVehicle, showTraffic, highlightedVehicle, allLocations]);

  return (
    <div ref={containerRef} className="w-full h-full rounded-lg relative z-0" style={{ minHeight: 380 }}>
      {!ready && (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#0a0a0a] z-50">
          <div className="w-16 h-16 border-2 border-emerald-500/20 border-t-emerald-400 rounded-full animate-spin shadow-[0_0_15px_rgba(16,185,129,0.2)] mb-4" />
          <div className="text-[10px] font-mono font-bold text-emerald-400 uppercase tracking-widest animate-pulse">Initializing Map Matrix...</div>
        </div>
      )}
    </div>
  );
}
