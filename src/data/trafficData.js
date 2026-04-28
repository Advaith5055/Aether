// ===== Simulated Traffic Layer for Bengaluru =====
// Generates mock traffic segments on major Bengaluru roads
// No API key required — 100% client-side simulation

// ===== Congestion levels =====
export const congestionLevels = {
  low:      { color: '#22c55e', weight: 3, opacity: 0.6, label: 'Low',      speed: '40-60 km/h' },
  moderate: { color: '#f59e0b', weight: 3.5, opacity: 0.7, label: 'Moderate', speed: '20-40 km/h' },
  heavy:    { color: '#ef4444', weight: 4, opacity: 0.8, label: 'Heavy',    speed: '10-20 km/h' },
  severe:   { color: '#7f1d1d', weight: 5, opacity: 0.9, label: 'Severe',   speed: '< 10 km/h'  },
};

// ===== Major Bengaluru Road Segments =====
// Each segment is an array of [lat, lng] waypoints
const roadSegments = [
  // --- Outer Ring Road (ORR) Segments ---
  {
    id: 'orr-north',
    name: 'ORR — Hebbal to Whitefield',
    road: 'Outer Ring Road',
    points: [
      [13.0358, 77.5970], [13.0280, 77.6200], [13.0150, 77.6450],
      [13.0000, 77.6700], [12.9850, 77.6950], [12.9750, 77.7200],
      [12.9680, 77.7450], [12.9600, 77.7600],
    ],
  },
  {
    id: 'orr-east',
    name: 'ORR — Whitefield to Sarjapur',
    road: 'Outer Ring Road',
    points: [
      [12.9600, 77.7600], [12.9450, 77.7500], [12.9300, 77.7350],
      [12.9150, 77.7200], [12.9050, 77.6950], [12.9000, 77.6800],
    ],
  },
  {
    id: 'orr-south',
    name: 'ORR — Sarjapur to Banashankari',
    road: 'Outer Ring Road',
    points: [
      [12.9000, 77.6800], [12.8950, 77.6550], [12.8900, 77.6300],
      [12.8950, 77.6050], [12.9050, 77.5800], [12.9150, 77.5600],
    ],
  },
  {
    id: 'orr-west',
    name: 'ORR — Banashankari to Hebbal',
    road: 'Outer Ring Road',
    points: [
      [12.9150, 77.5600], [12.9350, 77.5500], [12.9550, 77.5550],
      [12.9750, 77.5650], [12.9950, 77.5750], [13.0150, 77.5850],
      [13.0358, 77.5970],
    ],
  },

  // --- Hosur Road / NH44 ---
  {
    id: 'hosur-road-1',
    name: 'Hosur Road — Silk Board to Electronics City',
    road: 'NH44 / Hosur Road',
    points: [
      [12.9170, 77.6230], [12.9070, 77.6250], [12.8950, 77.6270],
      [12.8800, 77.6300], [12.8650, 77.6350], [12.8500, 77.6400],
      [12.8400, 77.6450],
    ],
  },
  {
    id: 'hosur-road-2',
    name: 'Hosur Road — Electronics City to Attibele',
    road: 'NH44 / Hosur Road',
    points: [
      [12.8400, 77.6450], [12.8250, 77.6500], [12.8100, 77.6550],
      [12.7950, 77.6620], [12.7800, 77.6700],
    ],
  },

  // --- MG Road / Brigade Road ---
  {
    id: 'mg-road',
    name: 'MG Road — Trinity Circle to Anil Kumble Circle',
    road: 'MG Road',
    points: [
      [12.9735, 77.6090], [12.9750, 77.6150], [12.9760, 77.6200],
      [12.9770, 77.6250], [12.9750, 77.6310],
    ],
  },
  {
    id: 'brigade-road',
    name: 'Brigade Road',
    road: 'Brigade Road',
    points: [
      [12.9720, 77.6070], [12.9700, 77.6110], [12.9680, 77.6150],
      [12.9660, 77.6190],
    ],
  },

  // --- Bellary Road / NH7 ---
  {
    id: 'bellary-road',
    name: 'Bellary Road — Mekhri Circle to Hebbal',
    road: 'NH7 / Bellary Road',
    points: [
      [12.9900, 77.5850], [12.9980, 77.5870], [13.0050, 77.5890],
      [13.0150, 77.5910], [13.0250, 77.5930], [13.0358, 77.5970],
    ],
  },

  // --- Whitefield Road ---
  {
    id: 'whitefield-main',
    name: 'Whitefield Main Road',
    road: 'Whitefield Road',
    points: [
      [12.9700, 77.7300], [12.9720, 77.7400], [12.9740, 77.7500],
      [12.9760, 77.7600], [12.9780, 77.7700],
    ],
  },
  {
    id: 'itpl-road',
    name: 'ITPL Road',
    road: 'ITPL Road',
    points: [
      [12.9850, 77.7100], [12.9830, 77.7200], [12.9810, 77.7300],
      [12.9790, 77.7400], [12.9770, 77.7500],
    ],
  },

  // --- Mysore Road ---
  {
    id: 'mysore-road',
    name: 'Mysore Road — Kengeri to RR Nagar',
    road: 'Mysore Road',
    points: [
      [12.9350, 77.5200], [12.9300, 77.5100], [12.9250, 77.5000],
      [12.9200, 77.4900], [12.9150, 77.4800],
    ],
  },

  // --- Bannerghatta Road ---
  {
    id: 'bannerghatta-road',
    name: 'Bannerghatta Road — Jayanagar to NICE Junction',
    road: 'Bannerghatta Road',
    points: [
      [12.9350, 77.5930], [12.9250, 77.5950], [12.9100, 77.5970],
      [12.8950, 77.5990], [12.8800, 77.6010], [12.8650, 77.6040],
    ],
  },

  // --- Old Airport Road ---
  {
    id: 'old-airport-road',
    name: 'Old Airport Road — Domlur to HAL',
    road: 'Old Airport Road',
    points: [
      [12.9610, 77.6350], [12.9620, 77.6450], [12.9630, 77.6550],
      [12.9640, 77.6650], [12.9650, 77.6750],
    ],
  },

  // --- Tumkur Road / NH48 ---
  {
    id: 'tumkur-road',
    name: 'Tumkur Road — Yeshwanthpur to Nelamangala',
    road: 'NH48 / Tumkur Road',
    points: [
      [13.0050, 77.5600], [13.0150, 77.5500], [13.0250, 77.5400],
      [13.0350, 77.5300], [13.0450, 77.5200], [13.0550, 77.5100],
    ],
  },

  // --- Kanakapura Road ---
  {
    id: 'kanakapura-road',
    name: 'Kanakapura Road — JP Nagar to Art of Living',
    road: 'Kanakapura Road',
    points: [
      [12.9100, 77.5800], [12.8950, 77.5750], [12.8800, 77.5700],
      [12.8650, 77.5650], [12.8500, 77.5600],
    ],
  },

  // --- Marathahalli Bridge ---
  {
    id: 'marathahalli',
    name: 'Marathahalli — ORR Junction',
    road: 'Marathahalli',
    points: [
      [12.9550, 77.6950], [12.9580, 77.7000], [12.9600, 77.7050],
      [12.9620, 77.7100], [12.9640, 77.7150],
    ],
  },

  // --- Koramangala Inner Roads ---
  {
    id: 'koramangala-80ft',
    name: '80 Feet Road, Koramangala',
    road: 'Koramangala',
    points: [
      [12.9350, 77.6150], [12.9370, 77.6200], [12.9390, 77.6250],
      [12.9410, 77.6300],
    ],
  },

  // --- Indiranagar ---
  {
    id: 'indiranagar-100ft',
    name: '100 Feet Road, Indiranagar',
    road: 'Indiranagar',
    points: [
      [12.9780, 77.6380], [12.9760, 77.6430], [12.9740, 77.6480],
      [12.9720, 77.6530],
    ],
  },

  // --- Peenya Industrial ---
  {
    id: 'peenya',
    name: 'Peenya Industrial Road',
    road: 'Peenya',
    points: [
      [13.0250, 77.5150], [13.0280, 77.5200], [13.0310, 77.5250],
      [13.0340, 77.5300], [13.0370, 77.5350],
    ],
  },

  // ===== Highway Corridor Traffic Segments =====

  // --- NH44: Hosur to Krishnagiri ---
  {
    id: 'nh44-hosur-krishnagiri-1',
    name: 'NH44 — Hosur to Shoolagiri',
    road: 'NH44',
    points: [
      [12.7409, 77.8253], [12.7100, 77.8800], [12.6600, 77.9700],
    ],
  },
  {
    id: 'nh44-hosur-krishnagiri-2',
    name: 'NH44 — Shoolagiri to Krishnagiri',
    road: 'NH44',
    points: [
      [12.6600, 77.9700], [12.5900, 78.0600], [12.5266, 78.2141],
    ],
  },

  // --- NH44: Krishnagiri to Ambur ---
  {
    id: 'nh44-krishnagiri-ambur',
    name: 'NH44 — Krishnagiri to Ambur',
    road: 'NH44',
    points: [
      [12.5266, 78.2141], [12.5600, 78.3800], [12.6200, 78.5200],
      [12.6818, 78.6208], [12.7915, 78.7163],
    ],
  },

  // --- NH44: Ambur to Vellore ---
  {
    id: 'nh44-ambur-vellore',
    name: 'NH44 — Ambur to Vellore',
    road: 'NH44',
    points: [
      [12.7915, 78.7163], [12.8500, 78.8600],
      [12.8900, 79.0200], [12.9165, 79.1325],
    ],
  },

  // --- NH44: Vellore to Chennai ---
  {
    id: 'nh44-vellore-chennai-1',
    name: 'NH44 — Vellore to Ranipet',
    road: 'NH44',
    points: [
      [12.9165, 79.1325], [12.9346, 79.3329], [12.9500, 79.5200],
    ],
  },
  {
    id: 'nh44-vellore-chennai-2',
    name: 'NH44 — Kanchipuram to Chennai',
    road: 'NH44',
    points: [
      [12.8800, 79.7036], [12.9675, 79.9379],
      [13.0200, 80.0800], [13.0600, 80.2000], [13.0827, 80.2707],
    ],
  },

  // --- Dharmapuri to Salem ---
  {
    id: 'nh44-dharmapuri-salem',
    name: 'NH44 — Dharmapuri to Salem',
    road: 'NH44',
    points: [
      [12.1274, 78.1580], [11.9500, 78.1200],
      [11.7800, 78.1300], [11.6643, 78.1460],
    ],
  },

  // --- Salem to Villupuram ---
  {
    id: 'salem-villupuram',
    name: 'Salem to Villupuram via Kallakurichi',
    road: 'SH',
    points: [
      [11.6643, 78.1460], [11.5500, 78.3000],
      [11.4500, 78.5500], [11.7400, 78.9500],
      [11.9400, 79.2000], [11.9399, 79.4928],
    ],
  },

  // --- Villupuram to Pondicherry ---
  {
    id: 'villupuram-pondy',
    name: 'Villupuram to Pondicherry',
    road: 'NH45A',
    points: [
      [11.9399, 79.4928], [11.9410, 79.6200], [11.9416, 79.8083],
    ],
  },

  // --- Hoskote to Kolar ---
  {
    id: 'hoskote-kolar',
    name: 'Hoskote to Kolar',
    road: 'NH75',
    points: [
      [13.0100, 77.8600], [13.0800, 78.0200], [13.1363, 78.1292],
    ],
  },
];

// Fetch real routes for road segments on load
(async () => {
  for (const seg of roadSegments) {
    try {
      // OSRM can take multiple waypoints
      const coords = seg.points.map(p => `${p[1]},${p[0]}`).join(';');
      const url = `https://router.project-osrm.org/route/v1/driving/${coords}?overview=full&geometries=geojson`;
      const res = await fetch(url);
      if (res.ok) {
        const data = await res.json();
        if (data.routes && data.routes.length > 0) {
          seg.points = data.routes[0].geometry.coordinates.map(c => [c[1], c[0]]);
        }
      }
    } catch (err) {
      console.warn("Traffic segment OSRM fetch failed:", err);
    }
  }
})();

// ===== Generate traffic with random congestion =====
// Accepts an optional seed-like counter for deterministic-ish variation
export function generateTrafficSegments(tick = 0) {
  const levels = ['low', 'moderate', 'heavy', 'severe'];
  // Weight distribution: more low/moderate, fewer severe
  const weights = [0.35, 0.30, 0.25, 0.10];

  return roadSegments.map((seg, i) => {
    // Use a simple hash of tick + index for pseudo-random but smoothly changing congestion
    const hash = Math.sin(tick * 0.01 + i * 2.7) * 0.5 + 0.5; // 0 to 1

    let cumulative = 0;
    let level = 'low';
    for (let j = 0; j < levels.length; j++) {
      cumulative += weights[j];
      if (hash < cumulative) {
        level = levels[j];
        break;
      }
    }

    // Rush hour simulation — more congestion between certain ticks
    const rushHourFactor = Math.sin(tick * 0.005) * 0.5 + 0.5;
    if (rushHourFactor > 0.7 && level === 'low') {
      level = 'moderate';
    }
    if (rushHourFactor > 0.85 && level === 'moderate' && i % 3 === 0) {
      level = 'heavy';
    }

    return {
      ...seg,
      congestion: level,
      style: congestionLevels[level],
    };
  });
}

// ===== Calculate network congestion stats =====
export function getTrafficStats(segments) {
  const total = segments.length;
  const counts = { low: 0, moderate: 0, heavy: 0, severe: 0 };
  segments.forEach(s => { counts[s.congestion]++; });

  const congestedCount = counts.heavy + counts.severe;
  const congestionPercent = Math.round((congestedCount / total) * 100);

  return {
    total,
    counts,
    congestionPercent,
    avgLevel: congestionPercent > 50 ? 'severe' :
              congestionPercent > 30 ? 'heavy' :
              congestionPercent > 15 ? 'moderate' : 'low',
  };
}
