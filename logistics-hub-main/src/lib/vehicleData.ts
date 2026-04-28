import type { Shipment, ShipmentStatus } from "@/components/ShipmentCard";

export interface VehicleLocation {
  vehicleNumber: string;
  currentPosition: [number, number];
  origin: [number, number];
  destination: [number, number];
  originName: string;
  destinationName: string;
  routePoints: [number, number][];
  trafficSegments: { points: [number, number][]; level: "low" | "medium" | "high" }[];
  distanceKm: number;
  progressPercent: number;
}

const vehicleLocations: Record<string, VehicleLocation> = {
  "KA-01-AB-1234": {
    vehicleNumber: "KA-01-AB-1234",
    origin: [12.9716, 77.5946],
    destination: [13.0827, 80.2707],
    originName: "Bangalore",
    destinationName: "Chennai",
    currentPosition: [12.9716, 77.5946],
    routePoints: [
      [12.9716, 77.5946], [12.92, 78.12], [12.87, 78.65],
      [12.83, 79.10], [12.90, 79.55], [13.0827, 80.2707],
    ],
    trafficSegments: [
      { points: [[12.9716, 77.5946], [12.92, 78.12]], level: "low" },
      { points: [[12.92, 78.12], [12.87, 78.65]], level: "medium" },
      { points: [[12.87, 78.65], [12.83, 79.10]], level: "high" },
      { points: [[12.83, 79.10], [12.90, 79.55]], level: "medium" },
      { points: [[12.90, 79.55], [13.0827, 80.2707]], level: "low" },
    ],
    distanceKm: 346,
    progressPercent: 0,
  },
  "MH-12-CD-5678": {
    vehicleNumber: "MH-12-CD-5678",
    origin: [19.076, 72.8777],
    destination: [18.5204, 73.8567],
    originName: "Mumbai",
    destinationName: "Pune",
    currentPosition: [18.85, 73.30],
    routePoints: [
      [19.076, 72.8777], [19.02, 73.05], [18.95, 73.20],
      [18.85, 73.30], [18.70, 73.55], [18.5204, 73.8567],
    ],
    trafficSegments: [
      { points: [[19.076, 72.8777], [19.02, 73.05]], level: "high" },
      { points: [[19.02, 73.05], [18.95, 73.20]], level: "high" },
      { points: [[18.95, 73.20], [18.85, 73.30]], level: "medium" },
      { points: [[18.85, 73.30], [18.70, 73.55]], level: "low" },
      { points: [[18.70, 73.55], [18.5204, 73.8567]], level: "low" },
    ],
    distanceKm: 150,
    progressPercent: 55,
  },
  "DL-05-EF-9012": {
    vehicleNumber: "DL-05-EF-9012",
    origin: [28.7041, 77.1025],
    destination: [26.9124, 75.7873],
    originName: "Delhi",
    destinationName: "Jaipur",
    currentPosition: [26.9124, 75.7873],
    routePoints: [
      [28.7041, 77.1025], [28.45, 76.85], [28.10, 76.55],
      [27.60, 76.20], [27.10, 75.95], [26.9124, 75.7873],
    ],
    trafficSegments: [
      { points: [[28.7041, 77.1025], [28.45, 76.85]], level: "low" },
      { points: [[28.45, 76.85], [28.10, 76.55]], level: "low" },
      { points: [[28.10, 76.55], [27.60, 76.20]], level: "low" },
      { points: [[27.60, 76.20], [27.10, 75.95]], level: "low" },
      { points: [[27.10, 75.95], [26.9124, 75.7873]], level: "low" },
    ],
    distanceKm: 280,
    progressPercent: 100,
  },
};

export function getVehicleLocation(vehicleNumber: string): VehicleLocation | null {
  return vehicleLocations[vehicleNumber] ?? null;
}

export function getAllVehicleLocations(): VehicleLocation[] {
  return Object.values(vehicleLocations);
}

export function addVehicleLocation(vehicleNumber: string): void {
  if (vehicleLocations[vehicleNumber]) return;
  // Generate a random location in India for new shipments
  const lat = 18 + Math.random() * 10;
  const lng = 73 + Math.random() * 7;
  const destLat = 18 + Math.random() * 10;
  const destLng = 73 + Math.random() * 7;
  const midLat = (lat + destLat) / 2 + (Math.random() - 0.5);
  const midLng = (lng + destLng) / 2 + (Math.random() - 0.5);

  vehicleLocations[vehicleNumber] = {
    vehicleNumber,
    origin: [lat, lng],
    destination: [destLat, destLng],
    originName: "Origin Warehouse",
    destinationName: "Destination Hub",
    currentPosition: [lat, lng],
    routePoints: [[lat, lng], [midLat, midLng], [destLat, destLng]],
    trafficSegments: [
      { points: [[lat, lng], [midLat, midLng]], level: "medium" },
      { points: [[midLat, midLng], [destLat, destLng]], level: "low" },
    ],
    distanceKm: Math.round(Math.sqrt((lat - destLat) ** 2 + (lng - destLng) ** 2) * 111),
    progressPercent: 0,
  };
}

export function calculateETA(location: VehicleLocation): { hours: number; minutes: number } {
  const remainingKm = location.distanceKm * (1 - location.progressPercent / 100);
  const highTrafficCount = location.trafficSegments.filter((s) => s.level === "high").length;
  const mediumTrafficCount = location.trafficSegments.filter((s) => s.level === "medium").length;
  const avgSpeedKmh = 60 - highTrafficCount * 10 - mediumTrafficCount * 5;
  const etaHours = remainingKm / Math.max(avgSpeedKmh, 20);
  return { hours: Math.floor(etaHours), minutes: Math.round((etaHours % 1) * 60) };
}

export const trafficColors: Record<string, string> = {
  low: "#22c55e",
  medium: "#eab308",
  high: "#ef4444",
};
