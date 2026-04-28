import express from 'express';
import cors from 'cors';
import { readFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const app = express();
const PORT = 4000;

app.use(cors());
app.use(express.json());

// ===== In-Memory Database =====
const dataPath = join(__dirname, 'data.json');
let fleet = JSON.parse(readFileSync(dataPath, 'utf-8'));

// ===== Shipments In-Memory Store (from logistics-hub) =====
let shipments = [
  { id: '1', vehicleNumber: 'KA-01-AB-1234', invoiceId: 'INV-2025-001', status: 'upcoming', cargoType: 'Electronics', origin: 'Bangalore', destination: 'Chennai', createdAt: '2025-04-20' },
  { id: '2', vehicleNumber: 'MH-12-CD-5678', invoiceId: 'INV-2025-002', status: 'ongoing', cargoType: 'Vaccines', origin: 'Mumbai', destination: 'Pune', createdAt: '2025-04-19' },
  { id: '3', vehicleNumber: 'DL-05-EF-9012', invoiceId: 'INV-2025-003', status: 'delivered', cargoType: 'Textiles', origin: 'Delhi', destination: 'Jaipur', createdAt: '2025-04-18' },
  { id: '4', vehicleNumber: 'TN-07-GH-3456', invoiceId: 'INV-2025-004', status: 'ongoing', cargoType: 'Perishables', origin: 'Coimbatore', destination: 'Madurai', createdAt: '2025-04-19' },
  { id: '5', vehicleNumber: 'KA-03-IJ-7890', invoiceId: 'INV-2025-005', status: 'upcoming', cargoType: 'Machinery', origin: 'Mysore', destination: 'Mangalore', createdAt: '2025-04-21' },
];

// ===== Notifications Store =====
let notifications = [
  { id: '1', type: 'delay', message: 'Vehicle MH-12-CD-5678 delayed due to traffic on Mumbai-Pune route', time: new Date().toISOString(), read: false },
  { id: '2', type: 'delivered', message: 'Invoice INV-2025-003 delivered successfully', time: new Date().toISOString(), read: false },
  { id: '3', type: 'info', message: 'Fleet system initialized with 3 active trucks', time: new Date().toISOString(), read: true },
];

// =============================================
//  FLEET API Routes (existing)
// =============================================

// GET /api/fleet — Return all trucks
app.get('/api/fleet', (req, res) => {
  res.json({ success: true, data: fleet });
});

// GET /api/fleet/:id — Return a single truck
app.get('/api/fleet/:id', (req, res) => {
  const truck = fleet.find(t => t.id === req.params.id);
  if (!truck) return res.status(404).json({ success: false, message: 'Truck not found' });
  res.json({ success: true, data: truck });
});

// POST /api/disrupt — Simulate weather disruption on TRK-104
app.post('/api/disrupt', (req, res) => {
  fleet = fleet.map(t =>
    t.id === 'TRK-104'
      ? { ...t, status: 'at-risk', eta: 'STALLED' }
      : t
  );
  res.json({ success: true, message: 'Disruption simulated on TRK-104', data: fleet });
});

// POST /api/reroute — Accept AI reroute for TRK-104
app.post('/api/reroute', (req, res) => {
  fleet = fleet.map(t =>
    t.id === 'TRK-104'
      ? { ...t, status: 'rerouted', eta: '6h 40m', carbonFootprint: t.carbonFootprint + 12 }
      : t
  );
  res.json({ success: true, message: 'TRK-104 rerouted via Rural Route B', data: fleet });
});

// POST /api/reset — Reset fleet to original state
app.post('/api/reset', (req, res) => {
  fleet = JSON.parse(readFileSync(dataPath, 'utf-8'));
  res.json({ success: true, message: 'Fleet reset to default state', data: fleet });
});

// =============================================
//  SHIPMENT API Routes (from logistics-hub)
// =============================================

// GET /api/shipments — Return all shipments
app.get('/api/shipments', (req, res) => {
  const { status, search } = req.query;
  let result = [...shipments];
  if (status) result = result.filter(s => s.status === status);
  if (search) {
    const q = search.toLowerCase();
    result = result.filter(s =>
      s.vehicleNumber.toLowerCase().includes(q) ||
      s.invoiceId.toLowerCase().includes(q) ||
      s.origin.toLowerCase().includes(q) ||
      s.destination.toLowerCase().includes(q)
    );
  }
  res.json({ success: true, data: result, total: result.length });
});

// GET /api/shipments/:id — Return a single shipment
app.get('/api/shipments/:id', (req, res) => {
  const shipment = shipments.find(s => s.id === req.params.id);
  if (!shipment) return res.status(404).json({ success: false, message: 'Shipment not found' });
  res.json({ success: true, data: shipment });
});

// POST /api/shipments — Create a new shipment
app.post('/api/shipments', (req, res) => {
  const { vehicleNumber, invoiceId, cargoType, origin, destination } = req.body;
  if (!vehicleNumber || !invoiceId) {
    return res.status(400).json({ success: false, message: 'vehicleNumber and invoiceId are required' });
  }
  const newShipment = {
    id: crypto.randomUUID(),
    vehicleNumber,
    invoiceId,
    status: 'upcoming',
    cargoType: cargoType || 'General',
    origin: origin || 'Warehouse',
    destination: destination || 'Hub',
    createdAt: new Date().toISOString().slice(0, 10),
  };
  shipments.push(newShipment);
  notifications.push({
    id: crypto.randomUUID(),
    type: 'info',
    message: `New shipment ${vehicleNumber} (${invoiceId}) added`,
    time: new Date().toISOString(),
    read: false,
  });
  res.status(201).json({ success: true, data: newShipment, message: 'Shipment created' });
});

// PUT /api/shipments/:id — Update a shipment (advance status)
app.put('/api/shipments/:id', (req, res) => {
  const idx = shipments.findIndex(s => s.id === req.params.id);
  if (idx === -1) return res.status(404).json({ success: false, message: 'Shipment not found' });
  shipments[idx] = { ...shipments[idx], ...req.body };

  // Auto-notify on status changes
  if (req.body.status) {
    const s = shipments[idx];
    const msg = req.body.status === 'ongoing'
      ? `Vehicle ${s.vehicleNumber} started transit for ${s.invoiceId}`
      : req.body.status === 'delivered'
        ? `Invoice ${s.invoiceId} delivered successfully`
        : `Shipment ${s.vehicleNumber} status updated to ${req.body.status}`;
    notifications.push({
      id: crypto.randomUUID(),
      type: req.body.status === 'delivered' ? 'delivered' : 'info',
      message: msg,
      time: new Date().toISOString(),
      read: false,
    });
  }

  res.json({ success: true, data: shipments[idx], message: 'Shipment updated' });
});

// DELETE /api/shipments/:id — Delete a shipment
app.delete('/api/shipments/:id', (req, res) => {
  const idx = shipments.findIndex(s => s.id === req.params.id);
  if (idx === -1) return res.status(404).json({ success: false, message: 'Shipment not found' });
  const removed = shipments.splice(idx, 1)[0];
  res.json({ success: true, data: removed, message: 'Shipment deleted' });
});

// =============================================
//  NOTIFICATION API Routes
// =============================================

// GET /api/notifications
app.get('/api/notifications', (req, res) => {
  res.json({ success: true, data: notifications, unread: notifications.filter(n => !n.read).length });
});

// PUT /api/notifications/read-all
app.put('/api/notifications/read-all', (req, res) => {
  notifications = notifications.map(n => ({ ...n, read: true }));
  res.json({ success: true, message: 'All notifications marked as read' });
});

// DELETE /api/notifications/:id
app.delete('/api/notifications/:id', (req, res) => {
  notifications = notifications.filter(n => n.id !== req.params.id);
  res.json({ success: true, message: 'Notification dismissed' });
});

// =============================================
//  ANALYTICS API Routes
// =============================================

// GET /api/analytics/summary
app.get('/api/analytics/summary', (req, res) => {
  const total = shipments.length;
  const upcoming = shipments.filter(s => s.status === 'upcoming').length;
  const ongoing = shipments.filter(s => s.status === 'ongoing').length;
  const delivered = shipments.filter(s => s.status === 'delivered').length;
  const fleetAtRisk = fleet.filter(t => t.status === 'at-risk').length;
  const totalCO2 = fleet.reduce((sum, t) => sum + t.carbonFootprint, 0);
  
  res.json({
    success: true,
    data: {
      totalShipments: total,
      upcoming,
      ongoing,
      delivered,
      deliveryRate: total > 0 ? ((delivered / total) * 100).toFixed(1) : 0,
      fleetSize: fleet.length,
      fleetAtRisk,
      totalCO2: totalCO2.toFixed(1),
    },
  });
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString(), version: '2.0.0' });
});

app.listen(PORT, () => {
  console.log(`\n  🚀 AETHER Backend running on http://localhost:${PORT}`);
  console.log(`  📡 API endpoints:`);
  console.log(`     GET  /api/fleet`);
  console.log(`     GET  /api/fleet/:id`);
  console.log(`     POST /api/disrupt`);
  console.log(`     POST /api/reroute`);
  console.log(`     POST /api/reset`);
  console.log(`     GET  /api/shipments`);
  console.log(`     POST /api/shipments`);
  console.log(`     PUT  /api/shipments/:id`);
  console.log(`     DEL  /api/shipments/:id`);
  console.log(`     GET  /api/notifications`);
  console.log(`     GET  /api/analytics/summary`);
  console.log(`     GET  /api/health\n`);
});
