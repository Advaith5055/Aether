import { useMemo } from 'react';
import { MapContainer, TileLayer, Polyline, Marker, Popup, Circle, CircleMarker } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { dangerZone } from '../data/mockData';

delete L.Icon.Default.prototype._getIconUrl;

// ===== Heading calculation (degrees from north, clockwise) =====
function getHeading(from, to) {
  if (!from || !to) return 0;
  return Math.atan2(to.lng - from.lng, to.lat - from.lat) * (180 / Math.PI);
}

// ===== Custom Truck Marker with direction chevron =====
function createTruckIcon(status, id, heading = 0) {
  const colors = {
    'on-time':   { bg: '#059669', border: '#34d399', glow: 'rgba(52,211,153,0.4)', ring: 'rgba(52,211,153,0.15)' },
    'at-risk':   { bg: '#dc2626', border: '#f87171', glow: 'rgba(248,113,113,0.5)', ring: 'rgba(248,113,113,0.2)' },
    'rerouted':  { bg: '#2563eb', border: '#60a5fa', glow: 'rgba(96,165,250,0.4)', ring: 'rgba(96,165,250,0.15)' },
    'delivered': { bg: '#7c3aed', border: '#a78bfa', glow: 'rgba(167,139,250,0.4)', ring: 'rgba(167,139,250,0.15)' },
  };
  const c = colors[status] || colors['on-time'];
  const isAtRisk = status === 'at-risk';
  const isDelivered = status === 'delivered';
  const num = id.replace('TRK-', '');
  const showDir = !isDelivered && !isAtRisk;
  // CSS rotate: heading 0 = north = -90deg CSS (since CSS 0 = right)
  const cssAngle = heading - 90;

  return L.divIcon({
    className: '',
    html: `
      <div style="position:relative;width:52px;height:52px;display:flex;align-items:center;justify-content:center;">
        ${showDir ? `
        <div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;transform:rotate(${cssAngle}deg);pointer-events:none;z-index:1;">
          <div style="position:absolute;right:-2px;width:0;height:0;
            border-top:5px solid transparent;border-bottom:5px solid transparent;
            border-left:9px solid ${c.border};filter:drop-shadow(0 0 4px ${c.glow});opacity:0.9;"></div>
        </div>` : ''}
        <div style="position:absolute;inset:4px;border-radius:50%;background:${c.ring};
          ${isAtRisk ? 'animation:ping 1.5s cubic-bezier(0,0,0.2,1) infinite;' : ''}"></div>
        <div style="
          width:36px;height:36px;border-radius:50%;
          background:radial-gradient(circle at 35% 35%, ${c.border}40, ${c.bg});
          border:2px solid ${c.border};
          box-shadow:0 0 16px ${c.glow}, 0 2px 8px rgba(0,0,0,0.4);
          display:flex;align-items:center;justify-content:center;
          color:white;font-size:11px;font-weight:800;font-family:'Inter',sans-serif;
          letter-spacing:0.5px;position:relative;z-index:2;
          transition:transform 0.3s ease;
          ${isAtRisk ? 'animation:pulse-danger 1s infinite;' : ''}
        ">
          ${num}
        </div>
      </div>
    `,
    iconSize: [52, 52],
    iconAnchor: [26, 26],
    popupAnchor: [0, -28],
  });
}

// ===== Small city/endpoint marker =====
function createEndpointIcon(type) {
  const isOrigin = type === 'origin';
  const color = isOrigin ? '#6366f1' : '#f43f5e';
  const label = isOrigin ? 'A' : 'B';
  return L.divIcon({
    className: '',
    html: `
      <div style="width:22px;height:22px;border-radius:50%;
        background:${color};border:2px solid rgba(255,255,255,0.3);
        box-shadow:0 0 10px ${color}60;
        display:flex;align-items:center;justify-content:center;
        color:white;font-size:9px;font-weight:700;font-family:'Inter',sans-serif;">
        ${label}
      </div>
    `,
    iconSize: [22, 22],
    iconAnchor: [11, 11],
  });
}

// ===== Fallback route styles (when no route traffic data) =====
const routeStyle = {
  onTime:      { color: '#34d399', weight: 3, opacity: 0.6 },
  completed:   { color: '#34d399', weight: 4, opacity: 0.9 },
  remaining:   { color: '#34d399', weight: 2, opacity: 0.25, dashArray: '6 8' },
  atRisk:      { color: '#f87171', weight: 3, opacity: 0.5, dashArray: '6 6' },
  rerouted:    { color: '#60a5fa', weight: 3.5, opacity: 0.8 },
  reroutedDim: { color: '#374151', weight: 1.5, opacity: 0.3, dashArray: '4 6' },
  delivered:   { color: '#a78bfa', weight: 2, opacity: 0.3, dashArray: '4 6' },
};

export default function MapView({ trucks, disrupted, rerouted, routeTrafficMap = {} }) {
  const center = [12.50, 78.40];

  return (
    <div className="w-full h-full relative grid-overlay scanline z-0">
      {/* Map Legend — Fleet + Traffic */}
      <div className="absolute top-4 left-4 z-[1000] flex flex-col gap-3">
        <div className="flex flex-wrap items-center gap-2 p-1.5 bg-[#0a0a0a]/70 backdrop-blur-xl border border-gray-700/50 rounded-xl shadow-lg slide-in">
          {[
            { color: 'bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]', label: 'On-Time' },
            { color: 'bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.5)]', label: 'At-Risk', pulse: true },
            { color: 'bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.5)]', label: 'Rerouted' },
            { color: 'bg-purple-500 shadow-[0_0_8px_rgba(168,85,247,0.5)]', label: 'Delivered' },
          ].map(item => (
            <div key={item.label} className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/[0.03] text-[10px] font-bold text-gray-300 tracking-wider">
              <div className={`w-2 h-2 rounded-full ${item.color} ${item.pulse ? 'animate-pulse' : ''}`} />
              {item.label}
            </div>
          ))}
        </div>
        
        {/* Route Traffic Legend */}
        <div className="flex flex-wrap items-center gap-2 p-2 bg-[#0a0a0a]/70 backdrop-blur-xl border border-gray-700/50 rounded-xl shadow-lg slide-in" style={{ animationDelay: '100ms' }}>
          <span className="text-[9px] font-bold text-gray-500 uppercase tracking-widest mr-1">Route Traffic:</span>
          {[
            { color: '#10b981', glow: 'rgba(16,185,129,0.4)', label: 'Clear' },
            { color: '#eab308', glow: 'rgba(234,179,8,0.4)', label: 'Moderate' },
            { color: '#ef4444', glow: 'rgba(239,68,68,0.4)', label: 'Heavy' },
            { color: '#991b1b', glow: 'rgba(153,27,27,0.4)', label: 'Severe' },
          ].map(item => (
            <div key={item.label} className="flex items-center gap-1.5 px-2 py-0.5 rounded-md text-[9px] font-bold text-gray-400">
              <div className="w-4 h-[3px] rounded-full shadow-sm" style={{ background: item.color, boxShadow: `0 0 6px ${item.glow}` }} />
              {item.label}
            </div>
          ))}
        </div>
      </div>

      {/* Truck count HUD */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-[1000] px-4 py-2 rounded-full bg-[#0a0a0a]/80 backdrop-blur-2xl border border-gray-700/50 shadow-[0_10px_40px_rgba(0,0,0,0.5)] slide-up">
        <span className="text-[11px] font-mono text-gray-400 flex items-center gap-3">
          <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_8px_rgba(16,185,129,0.5)]" /> <span className="text-emerald-400 font-bold">{trucks.filter(t => t.status !== 'delivered').length} ACTIVE</span></span>
          <span className="w-1 h-1 rounded-full bg-gray-700" />
          <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-purple-500 shadow-[0_0_8px_rgba(168,85,247,0.5)]" /> <span className="text-purple-400 font-bold">{trucks.filter(t => t.status === 'delivered').length} DELIVERED</span></span>
          <span className="w-1 h-1 rounded-full bg-gray-700" />
          <span className="text-gray-500 font-bold">{trucks.length} TOTAL</span>
        </span>
      </div>

      <MapContainer
        center={center}
        zoom={7}
        zoomControl={true}
        scrollWheelZoom={true}
        className="w-full h-full"
        style={{ background: '#030712' }}
      >
        <TileLayer
          attribution='&copy; <a href="https://stadiamaps.com/">Stadia Maps</a>, &copy; <a href="https://openmaptiles.org/">OpenMapTiles</a>, &copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://tiles.stadiamaps.com/tiles/alidade_smooth_dark/{z}/{x}/{y}{r}.png?api_key=eyJvcmciOiI1YjNjZTM1OTc4NTExMTAwMDFjZjYyNDgiLCJpZCI6IjYxZDcxZDJlOTgwMTRmMjY4OGFkZWRhYjlkNTc4OWJkIiwiaCI6Im11cm11cjY0In0="
        />

        {/* ===== Danger Zone ===== */}
        {disrupted && (
          <>
            <Circle
              center={[dangerZone.center.lat, dangerZone.center.lng]}
              radius={dangerZone.radius}
              pathOptions={{
                color: '#f87171',
                fillColor: '#ef4444',
                fillOpacity: 0.08,
                weight: 2,
                dashArray: '8 4',
                className: 'danger-zone-pulse',
              }}
            />
            <Circle
              center={[dangerZone.center.lat, dangerZone.center.lng]}
              radius={dangerZone.radius * 0.5}
              pathOptions={{
                color: '#ef4444',
                fillColor: '#ef4444',
                fillOpacity: 0.15,
                weight: 1,
                dashArray: '4 4',
                className: 'danger-zone-pulse',
              }}
            />
          </>
        )}

        {/* ===== Truck Layers (with route traffic) ===== */}
        {trucks.map(truck => (
          <TruckLayer
            key={truck.id}
            truck={truck}
            disrupted={disrupted}
            routeTraffic={routeTrafficMap[truck.id] || []}
          />
        ))}
      </MapContainer>
    </div>
  );
}

function TruckLayer({ truck, disrupted, routeTraffic }) {
  const isAtRisk = truck.status === 'at-risk';
  const isRerouted = truck.status === 'rerouted';
  const isDelivered = truck.status === 'delivered';

  const route = isRerouted ? truck.alternateRoute : truck.originalRoute;
  const origPositions = truck.originalRoute.map(p => [p.lat, p.lng]);

  // ===== Heading calculation =====
  const heading = useMemo(() => {
    if (isDelivered || truck.speed === 0) return 0;
    const totalPts = route.length;
    const segFloat = truck.routeProgress * (totalPts - 1);
    const segIdx = Math.min(Math.floor(segFloat), totalPts - 2);
    return getHeading(route[segIdx], route[segIdx + 1]);
  }, [truck.routeProgress, route, isDelivered, truck.speed]);

  const icon = useMemo(
    () => createTruckIcon(truck.status, truck.id, heading),
    [truck.status, truck.id, heading]
  );

  const originIcon = useMemo(() => createEndpointIcon('origin'), []);
  const destIcon = useMemo(() => createEndpointIcon('destination'), []);

  // ===== Split index for fallback route =====
  const totalPts = route.length;
  const splitIdx = Math.min(Math.floor(truck.routeProgress * Math.max(0, totalPts - 1)), Math.max(0, totalPts - 2));

  // ===== Split index for chunked traffic segments =====
  const trafficSplitIdx = Math.min(
    Math.floor(truck.routeProgress * Math.max(0, routeTraffic.length - 1)),
    Math.max(0, routeTraffic.length - 2)
  );

  const hasTraffic = routeTraffic.length > 0;
  const isCritical = truck.cargoType === 'vaccines' || truck.cargoType === 'perishables';

  // Get origin/destination points
  const originPt = route[0];
  const destPt = route[route.length - 1];

  // ===== Fallback (no route traffic data) =====
  const fallbackPositions = route.map(p => [p.lat, p.lng]);
  const fallbackCompleted = fallbackPositions.slice(0, splitIdx + 2);
  const fallbackRemaining = fallbackPositions.slice(splitIdx + 1);

  let fallbackCompStyle, fallbackRemStyle;
  if (isDelivered) {
    fallbackCompStyle = routeStyle.delivered;
    fallbackRemStyle = null;
  } else if (isAtRisk) {
    fallbackCompStyle = routeStyle.atRisk;
    fallbackRemStyle = routeStyle.atRisk;
  } else if (isRerouted) {
    fallbackCompStyle = routeStyle.rerouted;
    fallbackRemStyle = { ...routeStyle.rerouted, opacity: 0.35, dashArray: '6 8' };
  } else {
    fallbackCompStyle = routeStyle.completed;
    fallbackRemStyle = routeStyle.remaining;
  }

  // Speed label for popup
  const currentSeg = hasTraffic ? routeTraffic[Math.min(trafficSplitIdx, Math.max(0, routeTraffic.length - 1))] : null;
  const trafficLabel = currentSeg ? currentSeg.level.charAt(0).toUpperCase() + currentSeg.level.slice(1) : 'N/A';

  return (
    <>
      {/* Dimmed original route when rerouted */}
      {isRerouted && (
        <Polyline positions={origPositions} pathOptions={routeStyle.reroutedDim} />
      )}

      {/* ===== Traffic-colored route segments ===== */}
      {hasTraffic ? (
        <>
          {/* Completed segments — solid, full color */}
          {routeTraffic.slice(0, trafficSplitIdx + 1).map((seg, i) => (
            <Polyline
              key={`tc-${truck.id}-${i}`}
              positions={seg.points ? seg.points.map(p => [p.lat, p.lng]) : [[seg.start.lat, seg.start.lng], [seg.end.lat, seg.end.lng]]}
              pathOptions={{
                color: isAtRisk ? '#f87171' : isRerouted ? '#60a5fa' : isDelivered ? '#a78bfa' : seg.color,
                weight: isDelivered ? 2 : seg.weight + 0.5,
                opacity: isDelivered ? 0.3 : 0.85,
                lineCap: 'round',
                lineJoin: 'round',
              }}
            />
          ))}

          {/* Remaining segments — dashed, dimmer, traffic-colored */}
          {!isDelivered && routeTraffic.slice(trafficSplitIdx + 1).map((seg, i) => (
            <Polyline
              key={`tr-${truck.id}-${i}`}
              positions={seg.points ? seg.points.map(p => [p.lat, p.lng]) : [[seg.start.lat, seg.start.lng], [seg.end.lat, seg.end.lng]]}
              pathOptions={{
                color: isAtRisk ? '#f87171' : isRerouted ? '#60a5fa' : seg.color,
                weight: Math.max(2, seg.weight - 0.5),
                opacity: 0.35,
                dashArray: '8 6',
                lineCap: 'round',
              }}
            />
          ))}
        </>
      ) : (
        <>
          {/* Fallback: single-color polylines */}
          {fallbackCompleted.length > 1 && (
            <Polyline positions={fallbackCompleted} pathOptions={fallbackCompStyle} />
          )}
          {fallbackRemStyle && fallbackRemaining.length > 1 && (
            <Polyline positions={fallbackRemaining} pathOptions={fallbackRemStyle} />
          )}
        </>
      )}

      {/* ===== Origin & Destination markers ===== */}
      <Marker position={[originPt.lat, originPt.lng]} icon={originIcon} />
      <Marker position={[destPt.lat, destPt.lng]} icon={destIcon} />

      {/* ===== Truck Marker ===== */}
      <Marker position={[truck.currentLocation.lat, truck.currentLocation.lng]} icon={icon}>
        <Popup className="premium-popup">
          <div className="p-4 min-w-[260px] bg-[#0a0a0a]/90 backdrop-blur-2xl border border-gray-700/50 rounded-xl shadow-[0_10px_40px_rgba(0,0,0,0.6)] relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-emerald-500 to-transparent" />
            <div className="flex items-center justify-between mb-3 pb-3 border-b border-white/[0.05]">
              <span className="font-bold font-mono text-[15px] text-white tracking-wider">{truck.id}</span>
              <span className={`text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-md ${
                isAtRisk ? 'bg-red-500/20 text-red-400 border border-red-500/30' :
                isRerouted ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30' :
                isDelivered ? 'bg-purple-500/20 text-purple-400 border border-purple-500/30' :
                'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
              }`}>
                {truck.status}
              </span>
            </div>
            
            <div className="space-y-2.5 text-xs text-gray-300">
              <div className="flex justify-between items-center"><span className="text-gray-500 uppercase tracking-widest text-[9px] font-bold">Cargo</span> <span className="font-medium text-gray-200">{truck.cargoDetail || truck.cargo}</span></div>
              <div className="flex justify-between items-center"><span className="text-gray-500 uppercase tracking-widest text-[9px] font-bold">Driver</span> <span className="font-medium text-gray-200">{truck.driver}</span></div>
              <div className="flex items-center gap-2 mt-2 bg-white/[0.03] p-2 rounded-lg border border-white/[0.05]">
                <span className="truncate flex-1 font-medium">{truck.origin}</span>
                <span className="text-emerald-500/50 text-[10px]">→</span>
                <span className="truncate flex-1 text-right font-medium">{truck.destination}</span>
              </div>
              
              <div className="grid grid-cols-2 gap-2 mt-2">
                <div className="bg-white/[0.03] p-2 rounded-lg border border-white/[0.05]">
                  <p className="text-gray-500 uppercase tracking-widest text-[9px] font-bold mb-1">ETA</p>
                  <p className="font-mono text-emerald-400 font-bold">{truck.eta}</p>
                </div>
                <div className="bg-white/[0.03] p-2 rounded-lg border border-white/[0.05]">
                  <p className="text-gray-500 uppercase tracking-widest text-[9px] font-bold mb-1">Speed</p>
                  <p className="font-mono text-cyan-400 font-bold">{truck.speed} <span className="text-[9px]">km/h</span></p>
                </div>
              </div>

              <div className="flex justify-between items-center mt-2 pt-2 border-t border-white/[0.05]">
                <span className="text-gray-500 uppercase tracking-widest text-[9px] font-bold">Traffic</span>
                <span className={`font-mono font-bold text-[10px] uppercase tracking-wider px-1.5 py-0.5 rounded ${
                  trafficLabel === 'Clear' ? 'bg-green-500/10 text-green-400' :
                  trafficLabel === 'Moderate' ? 'bg-yellow-500/10 text-yellow-400' :
                  trafficLabel === 'Heavy' ? 'bg-red-500/10 text-red-400' :
                  trafficLabel === 'Severe' ? 'bg-red-600/10 text-red-500' : 'text-gray-400'
                }`}>{trafficLabel}</span>
              </div>
              <div className="flex justify-between items-center"><span className="text-gray-500 uppercase tracking-widest text-[9px] font-bold">CO₂</span> <span className="font-mono text-orange-400">{truck.carbonFootprint}kg</span></div>
              
              <div className="mt-2 pt-2 border-t border-white/[0.05]">
                <div className="flex justify-between items-center mb-1">
                  <span className="text-gray-500 uppercase tracking-widest text-[9px] font-bold">Progress</span>
                  <span className="font-mono font-bold text-emerald-400 text-[10px]">{Math.round(truck.routeProgress * 100)}%</span>
                </div>
                <div className="w-full h-1 bg-gray-800 rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-emerald-500 to-cyan-500" style={{ width: `${Math.round(truck.routeProgress * 100)}%` }} />
                </div>
              </div>

              {isCritical && (
                <div className="grid grid-cols-2 gap-2 mt-2 pt-2 border-t border-white/[0.05]">
                  <div>
                    <p className="text-gray-500 uppercase tracking-widest text-[9px] font-bold mb-0.5">Temp</p>
                    <p className={`font-mono font-bold ${truck.currentTemp > 6 ? 'text-red-400' : 'text-cyan-400'}`}>{truck.currentTemp}°C</p>
                  </div>
                  <div>
                    <p className="text-gray-500 uppercase tracking-widest text-[9px] font-bold mb-0.5">Integrity</p>
                    <p className="font-mono font-bold text-emerald-400">{truck.spoilageHealth}%</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </Popup>
      </Marker>
    </>
  );
}
