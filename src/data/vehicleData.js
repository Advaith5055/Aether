// Vehicle location data system - ported from logistics-hub-main
// Provides vehicle tracking, traffic segments, and ETA calculation

export const trafficColors = {
  low: '#22c55e',
  medium: '#eab308',
  high: '#ef4444',
};

const vehicleLocations = {
  'KA-01-AB-1234': {
    vehicleNumber: 'KA-01-AB-1234',
    origin: [12.9716, 77.5946],
    destination: [13.0827, 80.2707],
    originName: 'Bangalore',
    destinationName: 'Chennai',
    currentPosition: [12.9716, 77.5946],
    routePoints: [[12.9716, 77.5946], [13.0827, 80.2707]],
    trafficSegments: [],
    distanceKm: 346,
    progressPercent: 0,
  },
  'MH-12-CD-5678': {
    vehicleNumber: 'MH-12-CD-5678',
    origin: [19.076, 72.8777],
    destination: [18.5204, 73.8567],
    originName: 'Mumbai',
    destinationName: 'Pune',
    currentPosition: [18.85, 73.30],
    routePoints: [[19.076, 72.8777], [18.5204, 73.8567]],
    trafficSegments: [],
    distanceKm: 150,
    progressPercent: 55,
  },
  'DL-05-EF-9012': {
    vehicleNumber: 'DL-05-EF-9012',
    origin: [28.7041, 77.1025],
    destination: [26.9124, 75.7873],
    originName: 'Delhi',
    destinationName: 'Jaipur',
    currentPosition: [26.9124, 75.7873],
    routePoints: [[28.7041, 77.1025], [26.9124, 75.7873]],
    trafficSegments: [],
    distanceKm: 280,
    progressPercent: 100,
  },
  'TN-07-GH-3456': {
    vehicleNumber: 'TN-07-GH-3456',
    origin: [11.0168, 76.9558],
    destination: [9.9252, 78.1198],
    originName: 'Coimbatore',
    destinationName: 'Madurai',
    currentPosition: [10.5, 77.5],
    routePoints: [[11.0168, 76.9558], [9.9252, 78.1198]],
    trafficSegments: [],
    distanceKm: 210,
    progressPercent: 45,
  },
  'KA-03-IJ-7890': {
    vehicleNumber: 'KA-03-IJ-7890',
    origin: [12.2958, 76.6394],
    destination: [12.9141, 74.8560],
    originName: 'Mysore',
    destinationName: 'Mangalore',
    currentPosition: [12.6, 75.8],
    routePoints: [[12.2958, 76.6394], [12.9141, 74.8560]],
    trafficSegments: [],
    distanceKm: 240,
    progressPercent: 30,
  },
};

// Fetch real routes for initial vehicles
async function fetchRealRoute(origin, destination) {
  try {
    const url = `https://router.project-osrm.org/route/v1/driving/${origin[1]},${origin[0]};${destination[1]},${destination[0]}?overview=full&geometries=geojson`;
    const res = await fetch(url);
    if (!res.ok) return [origin, destination];
    const data = await res.json();
    if (data.routes && data.routes.length > 0) {
      return data.routes[0].geometry.coordinates.map(coord => [coord[1], coord[0]]);
    }
  } catch (err) {
    console.warn("OSRM Route Fetch Failed:", err);
  }
  return [origin, destination];
}

// Generate basic traffic segments from a route
function generateBasicTraffic(route) {
  if (route.length < 2) return [];
  const segments = [];
  const levels = ['low', 'medium', 'high'];
  const step = Math.max(1, Math.floor(route.length / 5));
  for (let i = 0; i < route.length - 1; i += step) {
    const endIdx = Math.min(i + step, route.length - 1);
    segments.push({
      points: route.slice(i, endIdx + 1),
      level: levels[Math.floor(Math.random() * levels.length)]
    });
  }
  return segments;
}

// Enhance all predefined vehicles
(async () => {
  for (const vKey of Object.keys(vehicleLocations)) {
    const v = vehicleLocations[vKey];
    const realRoute = await fetchRealRoute(v.origin, v.destination);
    v.routePoints = realRoute;
    v.trafficSegments = generateBasicTraffic(realRoute);
    
    if (v.progressPercent > 0 && v.progressPercent < 100) {
      const idx = Math.floor((v.progressPercent / 100) * (realRoute.length - 1));
      v.currentPosition = realRoute[idx];
    }
  }
})();

export function getVehicleLocation(vehicleNumber) {
  return vehicleLocations[vehicleNumber] ?? null;
}

export function getAllVehicleLocations() {
  return Object.values(vehicleLocations);
}

export async function addVehicleLocation(vehicleNumber) {
  if (vehicleLocations[vehicleNumber]) return;
  const lat = 18 + Math.random() * 10;
  const lng = 73 + Math.random() * 7;
  const destLat = 18 + Math.random() * 10;
  const destLng = 73 + Math.random() * 7;
  
  const origin = [lat, lng];
  const destination = [destLat, destLng];
  const realRoute = await fetchRealRoute(origin, destination);

  vehicleLocations[vehicleNumber] = {
    vehicleNumber,
    origin,
    destination,
    originName: 'Origin Warehouse',
    destinationName: 'Destination Hub',
    currentPosition: origin,
    routePoints: realRoute,
    trafficSegments: generateBasicTraffic(realRoute),
    distanceKm: Math.round(Math.sqrt((lat - destLat) ** 2 + (lng - destLng) ** 2) * 111),
    progressPercent: 0,
  };
}

export function calculateETA(location) {
  const remainingKm = location.distanceKm * (1 - location.progressPercent / 100);
  const highTrafficCount = location.trafficSegments.filter(s => s.level === 'high').length;
  const mediumTrafficCount = location.trafficSegments.filter(s => s.level === 'medium').length;
  const avgSpeedKmh = 60 - highTrafficCount * 5 - mediumTrafficCount * 2;
  const etaHours = remainingKm / Math.max(avgSpeedKmh, 20);
  return { hours: Math.floor(etaHours), minutes: Math.round((etaHours % 1) * 60) };
}
