// ===== Route-Specific Traffic Generation =====
// Generates per-segment congestion for truck routes with time-varying conditions

import { cities } from './mockData';

const cityCoords = Object.values(cities);

export const trafficColors = {
  clear:    '#22c55e',
  moderate: '#eab308',
  heavy:    '#ef4444',
  severe:   '#991b1b',
};

const trafficWeights = {
  clear: 3, moderate: 3.5, heavy: 4, severe: 5,
};

export const speedFactors = {
  clear: 1.0, moderate: 0.65, heavy: 0.35, severe: 0.12,
};

function isNearCity(point, threshold = 0.12) {
  return cityCoords.some(c =>
    Math.abs(point.lat - c.lat) < threshold && Math.abs(point.lng - c.lng) < threshold
  );
}

function dist(a, b) {
  return Math.sqrt((a.lat - b.lat) ** 2 + (a.lng - b.lng) ** 2);
}

// Generate traffic for a single route, chunked for performance
export function generateRouteTraffic(route, tick, seed = 0) {
  if (!route || route.length < 2) return [];
  const segments = [];
  
  // High-res OSRM routes can have thousands of points. We chunk them.
  const targetSegments = Math.min(route.length - 1, 40); // Max 40 segments
  const step = Math.max(1, Math.floor(route.length / targetSegments));

  for (let i = 0; i < route.length - 1; i += step) {
    const endIdx = Math.min(i + step, route.length - 1);
    const start = route[i];
    const end = route[endIdx];

    // Position-based hash for spatial consistency
    const posHash = ((start.lat * 1000 + start.lng * 100 + seed * 47) % 100) / 100;

    // Time-varying with different freq per segment
    const freq = 0.007 + ((i/step) % 5) * 0.001;
    const timeVar = Math.sin(tick * freq + posHash * 6.28) * 0.4
                  + Math.sin(tick * 0.003 + (i/step) * 1.5) * 0.2 + 0.5;

    // Urban areas get more congestion
    const urbanBoost = (isNearCity(start) ? 0.15 : 0) + (isNearCity(end) ? 0.15 : 0);

    // Longer segments = highways = less congestion
    const highwayDiscount = Math.min(dist(start, end) * 2, 0.15);

    const score = Math.max(0, Math.min(1, timeVar + urbanBoost - highwayDiscount));

    let level;
    if (score < 0.30) level = 'clear';
    else if (score < 0.55) level = 'moderate';
    else if (score < 0.78) level = 'heavy';
    else level = 'severe';

    segments.push({
      index: i / step, 
      start, 
      end,
      points: route.slice(i, endIdx + 1), // Pass all sub-points for smooth curves
      level,
      speedFactor: speedFactors[level],
      color: trafficColors[level],
      weight: trafficWeights[level],
    });
  }
  return segments;
}

// Get traffic at a specific progress point
export function getSegmentAtProgress(routeTraffic, progress, routeLength) {
  if (!routeTraffic || routeTraffic.length === 0) return { speedFactor: 1.0 };
  const idx = Math.floor(progress * (routeLength - 1));
  return routeTraffic[Math.min(idx, routeTraffic.length - 1)] || { speedFactor: 1.0 };
}

// Generate traffic for all trucks
export function generateAllRouteTraffic(trucks, tick) {
  const map = {};
  trucks.forEach((truck, i) => {
    const route = truck.status === 'rerouted' ? truck.alternateRoute : truck.originalRoute;
    map[truck.id] = generateRouteTraffic(route, tick, i * 13 + 7);
  });
  return map;
}
