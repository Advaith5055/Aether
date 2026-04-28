// ===== AETHER Mock Data — Clean 2-Truck Fleet =====

export const cities = {
  bangalore:   { name: 'Bangalore',   lat: 12.9716, lng: 77.5946 },
  chennai:     { name: 'Chennai',     lat: 13.0827, lng: 80.2707 },
  mysore:      { name: 'Mysore',      lat: 12.2958, lng: 76.6394 },
  hyderabad:   { name: 'Hyderabad',   lat: 17.3850, lng: 78.4867 },
  coimbatore:  { name: 'Coimbatore',  lat: 11.0168, lng: 76.9558 },
  pondicherry: { name: 'Pondicherry', lat: 11.9416, lng: 79.8083 },
  vellore:     { name: 'Vellore',     lat: 12.9165, lng: 79.1325 },
  madurai:     { name: 'Madurai',     lat: 9.9252,  lng: 78.1198 },
  kochi:       { name: 'Kochi',       lat: 9.9312,  lng: 76.2673 },
  mangalore:   { name: 'Mangalore',   lat: 12.9141, lng: 74.8560 },
  hosur:       { name: 'Hosur',       lat: 12.7409, lng: 77.8253 },
  salem:       { name: 'Salem',       lat: 11.6643, lng: 78.1460 },
  trichy:      { name: 'Trichy',      lat: 10.7905, lng: 78.7047 },
  hubli:       { name: 'Hubli',       lat: 15.3647, lng: 75.1240 },
  tirupati:    { name: 'Tirupati',    lat: 13.6288, lng: 79.4192 },
};

export const cargoTypes = [
  { value: 'vaccines',    label: 'Vaccines / Pharma',  icon: '💉', tempReq: '2-8°C Cold Chain',  riskLevel: 'critical' },
  { value: 'electronics', label: 'Electronics',        icon: '📱', tempReq: 'Ambient',            riskLevel: 'high'     },
  { value: 'textiles',    label: 'Textiles',           icon: '👕', tempReq: 'Ambient',            riskLevel: 'low'      },
  { value: 'perishables', label: 'Perishables / Food', icon: '🥬', tempReq: '0-4°C Refrigerated', riskLevel: 'critical' },
  { value: 'chemicals',   label: 'Chemicals / Hazmat', icon: '⚗️', tempReq: 'Controlled',        riskLevel: 'high'     },
  { value: 'machinery',   label: 'Heavy Machinery',    icon: '⚙️', tempReq: 'Ambient',            riskLevel: 'medium'   },
  { value: 'automotive',  label: 'Auto Parts',         icon: '🚗', tempReq: 'Ambient',            riskLevel: 'low'      },
  { value: 'medical',     label: 'Medical Equipment',  icon: '🏥', tempReq: 'Ambient',            riskLevel: 'high'     },
];

// ===== Fetch OSRM road-snapped geometry =====
// origin / destination are {lat, lng}
export async function fetchOsrmRoute(origin, destination) {
  const url =
    `https://router.project-osrm.org/route/v1/driving/` +
    `${origin.lng},${origin.lat};${destination.lng},${destination.lat}` +
    `?overview=full&geometries=geojson`;
  const res  = await fetch(url);
  if (!res.ok) throw new Error(`OSRM HTTP ${res.status}`);
  const data = await res.json();
  if (!data.routes?.length) throw new Error('No route');
  return data.routes[0].geometry.coordinates.map(c => ({ lat: c[1], lng: c[0] }));
}

// Convenience wrappers kept for backward-compat with AddShipmentModal / App.jsx
export async function generateRoute(origin, destination) {
  try   { return await fetchOsrmRoute(origin, destination); }
  catch { return [origin, destination]; }
}
export async function generateAlternateRoute(origin, destination) {
  // nudge mid-point ~0.5° north to force a different road
  const mid = { lat: (origin.lat + destination.lat) / 2 + 0.5, lng: (origin.lng + destination.lng) / 2 };
  try {
    const url =
      `https://router.project-osrm.org/route/v1/driving/` +
      `${origin.lng},${origin.lat};${mid.lng},${mid.lat};${destination.lng},${destination.lat}` +
      `?overview=full&geometries=geojson`;
    const res  = await fetch(url);
    if (!res.ok) throw new Error();
    const data = await res.json();
    if (!data.routes?.length) throw new Error();
    return data.routes[0].geometry.coordinates.map(c => ({ lat: c[1], lng: c[0] }));
  } catch {
    return [origin, destination];
  }
}

// ===== Two placeholder trucks (routes populated async in App.jsx) =====
export const initialTrucks = [
  {
    id: 'TRK-01',
    cargo: 'Electronics',
    cargoType: 'electronics',
    cargoDetail: 'Consumer electronics — 2,400 units',
    status: 'on-time',
    driver: 'Rajesh Kumar',
    phone: '+91 98765 43210',
    eta: '5h 30m',
    etaMinutes: 330,
    origin: 'Bangalore',
    destination: 'Chennai',
    originCoord:  { lat: 12.9716, lng: 77.5946 },
    destCoord:    { lat: 13.0827, lng: 80.2707 },
    currentLocation: { lat: 12.9716, lng: 77.5946 },
    originalRoute:   [{ lat: 12.9716, lng: 77.5946 }, { lat: 13.0827, lng: 80.2707 }],
    alternateRoute:  [{ lat: 12.9716, lng: 77.5946 }, { lat: 13.0827, lng: 80.2707 }],
    spoilageHealth: 100,
    carbonFootprint: 42,
    value: 120000,
    temp: 'Ambient',
    currentTemp: 25,
    speed: 0,
    fuelLevel: 78,
    routeProgress: 0,
    priority: 'normal',
    departedAt: null,
    routeLoaded: false,
  },
  {
    id: 'TRK-02',
    cargo: 'Vaccines',
    cargoType: 'vaccines',
    cargoDetail: 'Pfizer mRNA — Cold chain, 10 000 doses',
    status: 'on-time',
    driver: 'Anitha Devi',
    phone: '+91 98765 43211',
    eta: '3h 20m',
    etaMinutes: 200,
    origin: 'Mysore',
    destination: 'Coimbatore',
    originCoord:  { lat: 12.2958, lng: 76.6394 },
    destCoord:    { lat: 11.0168, lng: 76.9558 },
    currentLocation: { lat: 12.2958, lng: 76.6394 },
    originalRoute:   [{ lat: 12.2958, lng: 76.6394 }, { lat: 11.0168, lng: 76.9558 }],
    alternateRoute:  [{ lat: 12.2958, lng: 76.6394 }, { lat: 11.0168, lng: 76.9558 }],
    spoilageHealth: 100,
    carbonFootprint: 28,
    value: 50000,
    temp: '2-8°C Cold Chain',
    currentTemp: 4.2,
    speed: 0,
    fuelLevel: 90,
    routeProgress: 0,
    priority: 'critical',
    departedAt: null,
    routeLoaded: false,
  },
];

// Danger zone
export const dangerZone = {
  center: { lat: 11.80, lng: 77.10 },
  radius: 28000,
  label: 'Flash Flood Zone — Mysore–Ooty Corridor',
};

// AI messages
export const aiMessages = {
  alert:          '⚠️ ALERT: Severe flash flood detected on the Mysore–Ooty corridor. Truck TRK-02 is stalled. Vaccine cold-chain temperature rising: 4.2°C → 6.1°C. Spoilage imminent in 2 hrs.',
  recommendation: '📡 RECOMMENDATION: Switch TRK-02 to Alternate Route via NH-948 (Mysore → Hassan → Satyamangalam). Tradeoff: +55 min transit time, +8 kg CO₂, but saves ₹50 L vaccine cargo.',
  resolved:       '✅ REROUTE ACCEPTED: TRK-02 rerouted via NH-948. Cold-chain integrity maintained. ETA updated to 4h 15m. ESG offset logged.',
};

// ===== Interpolate position along route =====
export function interpolatePosition(route, progress) {
  if (!route || route.length === 0) return { lat: 0, lng: 0 };
  if (progress <= 0) return route[0];
  if (progress >= 1) return route[route.length - 1];
  const total      = route.length - 1;
  const segFloat   = progress * total;
  const segIdx     = Math.floor(segFloat);
  const segProg    = segFloat - segIdx;
  const start      = route[Math.min(segIdx,     route.length - 1)];
  const end        = route[Math.min(segIdx + 1, route.length - 1)];
  return {
    lat: start.lat + (end.lat - start.lat) * segProg,
    lng: start.lng + (end.lng - start.lng) * segProg,
  };
}

export function formatCurrency(value) {
  if (value >= 1000000) return `$${(value / 1000000).toFixed(1)}M`;
  if (value >= 1000)    return `$${(value / 1000).toFixed(0)}K`;
  return `$${value}`;
}

let truckCounter = 10;
export function generateTruckId() { return `TRK-${++truckCounter}`; }

export const driverNames = [
  'Vikram Singh', 'Priya Sharma', 'Arjun Patel', 'Lakshmi Iyer',
  'Suresh Reddy', 'Kavitha Nair', 'Ravi Krishnan', 'Deepa Menon',
  'Arun Joshi',   'Meera Das',    'Sanjay Gupta', 'Nisha Verma',
];
