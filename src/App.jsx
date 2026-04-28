import { useState, useEffect, useCallback, useRef } from 'react';
import AppNav               from './components/AppNav';
import TopBar               from './components/TopBar';
import Sidebar              from './components/Sidebar';
import MapView              from './components/MapView';
import AICoPilot            from './components/AICoPilot';
import AddShipmentModal     from './components/AddShipmentModal';
import AIAgentInterface     from './components/AIAgentInterface';
import {
  initialTrucks, interpolatePosition,
  generateRoute, generateAlternateRoute,
  cities, aiMessages, dangerZone,
} from './data/mockData';
import { generateTrafficSegments, getTrafficStats } from './data/trafficData';
import { generateAllRouteTraffic, getSegmentAtProgress } from './data/routeTraffic';

// ─────────────────────────────────────────────
// Loading overlay shown while OSRM fetches run
// ─────────────────────────────────────────────
function RouteLoadingOverlay() {
  return (
    <div className="absolute inset-0 z-[9999] flex flex-col items-center justify-center bg-[#030712]/90 backdrop-blur-md">
      <div className="flex flex-col items-center gap-6">
        <div className="relative w-20 h-20">
          <div className="absolute inset-0 rounded-full border-4 border-emerald-500/20 animate-ping" />
          <div className="absolute inset-2 rounded-full border-4 border-t-emerald-400 border-r-transparent border-b-transparent border-l-transparent animate-spin" />
          <div className="absolute inset-0 flex items-center justify-center text-emerald-400 text-2xl">🛣️</div>
        </div>
        <div className="text-center">
          <p className="text-emerald-400 font-mono font-bold text-lg tracking-widest animate-pulse">
            PLOTTING REAL-WORLD ROUTES
          </p>
          <p className="text-gray-500 font-mono text-sm mt-2">
            Fetching live highway geometry via OSRM…
          </p>
        </div>
        <div className="flex gap-2">
          {[0, 1, 2].map(i => (
            <div
              key={i}
              className="w-2 h-2 rounded-full bg-emerald-500"
              style={{ animation: `bounce 1.2s ease-in-out ${i * 0.2}s infinite` }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

function App() {
  // ── Core state ──────────────────────────────────────────────────────────
  const [trucks,        setTrucks]        = useState(initialTrucks);
  const [routesReady,   setRoutesReady]   = useState(false);
  const [events,        setEvents]        = useState([
    { id: 1, time: new Date(), type: 'system', message: 'AETHER Command Center initialized', icon: '🟢' },
    { id: 2, time: new Date(), type: 'info',   message: 'Fetching real-world OSRM routes…',  icon: '🛣️' },
  ]);
  const [activeTab, setActiveTab] = useState('fleet');

  // ── Simulation ─────────────────────────────────────────────────────────
  const [simActive,  setSimActive]  = useState(false);
  const [simSpeed,   setSimSpeed]   = useState(1);
  const simInterval  = useRef(null);
  const eventIdCtr   = useRef(10);

  // ── Disruption ─────────────────────────────────────────────────────────
  const [disrupted,    setDisrupted]    = useState(false);
  const [showCoPilot,  setShowCoPilot]  = useState(false);
  const [rerouted,     setRerouted]     = useState(false);
  const spoilageRef    = useRef(null);

  // ── Modal ───────────────────────────────────────────────────────────────
  const [showAddModal, setShowAddModal] = useState(false);

  // ── Traffic ─────────────────────────────────────────────────────────────
  const trafficTick = useRef(0);
  const [routeTrafficMap, setRouteTrafficMap] = useState({});

  // ── Helpers ─────────────────────────────────────────────────────────────
  const addEvent = useCallback((type, message, icon = '📌') => {
    eventIdCtr.current++;
    setEvents(prev => [{
      id: eventIdCtr.current, time: new Date(), type, message, icon,
    }, ...prev].slice(0, 50));
  }, []);

  // ── Load OSRM routes on mount ────────────────────────────────────────────
  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const enhanced = await Promise.all(initialTrucks.map(async truck => {
          const [origRoute, altRoute] = await Promise.all([
            generateRoute(truck.originCoord, truck.destCoord),
            generateAlternateRoute(truck.originCoord, truck.destCoord),
          ]);
          return {
            ...truck,
            originalRoute:  origRoute.length  > 2 ? origRoute  : [truck.originCoord, truck.destCoord],
            alternateRoute: altRoute.length > 2 ? altRoute : [truck.originCoord, truck.destCoord],
            currentLocation: truck.originCoord,
            routeLoaded: true,
          };
        }));
        if (mounted) {
          setTrucks(enhanced);
          setRoutesReady(true);
          addEvent('success', `Real-world routes loaded — ${enhanced[0].originalRoute.length} & ${enhanced[1].originalRoute.length} road points`, '✅');
        }
      } catch (err) {
        console.error('Route load failed:', err);
        // Fall back: use simple 2-point routes so app isn't broken
        if (mounted) {
          setTrucks(prev => prev.map(t => ({
            ...t,
            originalRoute:  [t.originCoord, t.destCoord],
            alternateRoute: [t.originCoord, t.destCoord],
            routeLoaded: true,
          })));
          setRoutesReady(true);
          addEvent('alert', 'OSRM unreachable — using fallback routes', '⚠️');
        }
      }
    })();
    return () => { mounted = false; };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  // ── Simulation engine ───────────────────────────────────────────────────
  useEffect(() => {
    if (!simActive) {
      if (simInterval.current) { clearInterval(simInterval.current); simInterval.current = null; }
      return;
    }
    const tickRate         = Math.max(50, 500 / simSpeed);
    const baseProg         = 0.003 * simSpeed;
    let localTick          = trafficTick.current;

    simInterval.current = setInterval(() => {
      localTick += simSpeed;
      trafficTick.current = localTick;

      setTrucks(prev => {
        const newRouteTraffic = generateAllRouteTraffic(prev, localTick);
        setTimeout(() => setRouteTrafficMap(newRouteTraffic), 0);

        return prev.map(truck => {
          if (truck.status === 'at-risk' || truck.status === 'delivered') return truck;
          const route        = truck.status === 'rerouted' ? truck.alternateRoute : truck.originalRoute;
          if (!route || route.length < 2) return truck;
          const truckTraffic = newRouteTraffic[truck.id] || [];
          const seg          = getSegmentAtProgress(truckTraffic, truck.routeProgress, route.length);
          const speedFactor  = seg.speedFactor ?? 1.0;
          const newProgress  = Math.min(1, truck.routeProgress + baseProg * speedFactor);
          const newPos       = interpolatePosition(route, newProgress);

          const baseSpeed    = truck.status === 'rerouted' ? 48 : 68;
          const speedMult    = { clear: 1.0, moderate: 0.6, heavy: 0.3, severe: 0.1 }[seg.level] ?? 1.0;
          const newSpeed     = Math.max(5, Math.round(baseSpeed * speedMult + (Math.random() - 0.5) * 6));

          let newTemp = truck.currentTemp;
          if (truck.cargoType === 'vaccines' || truck.cargoType === 'perishables') {
            newTemp = +(truck.currentTemp + (Math.random() - 0.48) * 0.3).toFixed(1);
            newTemp = Math.max(2, Math.min(8, newTemp));
          } else {
            newTemp = +(25 + (Math.random() - 0.5) * 2).toFixed(1);
          }

          const carbonMult  = { severe: 3, heavy: 2, moderate: 1.3, clear: 1 }[seg.level] ?? 1;
          const newCarbon   = +(truck.carbonFootprint + baseProg * speedFactor * 2 * carbonMult).toFixed(1);

          const remaining   = 1 - newProgress;
          const remainSegs  = truckTraffic.slice(Math.floor(newProgress * Math.max(0, route.length - 1)));
          const avgFactor   = remainSegs.length > 0
            ? remainSegs.reduce((s, x) => s + x.speedFactor, 0) / remainSegs.length : 1.0;
          const etaMins     = Math.round((remaining * truck.etaMinutes) / Math.max(0.1, avgFactor));
          const etaStr      = newProgress >= 1 ? 'ARRIVED' : `${Math.floor(etaMins / 60)}h ${etaMins % 60}m`;
          const newStatus   = newProgress >= 1 ? 'delivered' : truck.status;

          return {
            ...truck,
            routeProgress: newProgress,
            currentLocation: newPos,
            speed: newSpeed,
            currentTemp: newTemp,
            carbonFootprint: newCarbon,
            eta: etaStr,
            status: newStatus,
          };
        });
      });
    }, tickRate);

    return () => { if (simInterval.current) clearInterval(simInterval.current); };
  }, [simActive, simSpeed]);

  // Log delivery
  useEffect(() => {
    trucks.forEach(truck => {
      if (truck.status === 'delivered' && truck.eta === 'ARRIVED') {
        addEvent('success', `${truck.id} arrived at ${truck.destination}. Cargo: ${truck.cargo}`, '✅');
      }
    });
  }, [trucks, addEvent]);

  // ── Handlers ────────────────────────────────────────────────────────────
  const handleStartSim = useCallback(() => {
    if (!routesReady) return;
    setSimActive(true);
    setTrucks(prev => prev.map(t => ({ ...t, departedAt: t.departedAt || new Date() })));
    addEvent('system', 'Real-time simulation STARTED — traffic-aware routing active', '▶️');
  }, [routesReady, addEvent]);

  const handlePauseSim = useCallback(() => {
    setSimActive(false);
    addEvent('system', 'Simulation PAUSED', '⏸️');
  }, [addEvent]);

  const handleDisruption = useCallback(() => {
    if (disrupted) return;
    setDisrupted(true);
    addEvent('alert', `SEVERE WEATHER: ${dangerZone.label}`, '🌊');
    addEvent('alert', 'TRK-02 status → AT-RISK — vaccine cold chain threatened', '🔴');
    setTrucks(prev => prev.map(t =>
      t.id === 'TRK-02' ? { ...t, status: 'at-risk', eta: 'STALLED', speed: 0 } : t
    ));
    spoilageRef.current = setInterval(() => {
      setTrucks(prev => prev.map(t => {
        if (t.id === 'TRK-02' && t.spoilageHealth > 40)
          return { ...t, spoilageHealth: Math.max(40, t.spoilageHealth - 2), currentTemp: +(t.currentTemp + 0.08).toFixed(1) };
        return t;
      }));
    }, 200);
    setTimeout(() => setShowCoPilot(true), 1200);
  }, [disrupted, addEvent]);

  const handleAcceptReroute = useCallback(() => {
    setRerouted(true);
    if (spoilageRef.current) { clearInterval(spoilageRef.current); spoilageRef.current = null; }
    setTrucks(prev => prev.map(t =>
      t.id === 'TRK-02'
        ? { ...t, status: 'rerouted', eta: '4h 15m', speed: 44, carbonFootprint: +(t.carbonFootprint + 8).toFixed(1) }
        : t
    ));
    addEvent('reroute', 'TRK-02 rerouted via NH-948 — cold chain integrity saved', '🔄');
    addEvent('info',    'ESG Impact: +8 kg CO₂ offset logged. ₹50L vaccine cargo preserved', '🌿');
    setTimeout(() => setShowCoPilot(false), 4000);
  }, [addEvent]);

  const handleReset = useCallback(() => {
    if (spoilageRef.current) clearInterval(spoilageRef.current);
    setSimActive(false);
    setDisrupted(false);
    setShowCoPilot(false);
    setRerouted(false);
    setRouteTrafficMap({});
    // Re-load routes fresh
    setRoutesReady(false);
    setTrucks(initialTrucks);
    addEvent('system', 'Simulation RESET — re-fetching routes…', '🔄');
    // Trigger re-fetch by bumping a key or just reload
    setTimeout(() => window.location.reload(), 500);
  }, [addEvent]);

  const handleAddShipment = useCallback(async (shipment) => {
    const originCity = cities[shipment.origin];
    const destCity   = cities[shipment.destination];
    const [route, altRoute] = await Promise.all([
      generateRoute(originCity, destCity),
      generateAlternateRoute(originCity, destCity),
    ]);
    const newTruck = {
      id: shipment.id,
      cargo: shipment.cargoLabel,
      cargoType: shipment.cargoType,
      cargoDetail: shipment.description,
      status: 'on-time',
      driver: shipment.driver,
      phone: shipment.phone || '+91 00000 00000',
      eta: `${Math.round(shipment.etaHours)}h ${Math.round((shipment.etaHours % 1) * 60)}m`,
      etaMinutes: Math.round(shipment.etaHours * 60),
      origin: originCity.name,
      destination: destCity.name,
      originCoord: originCity,
      destCoord:   destCity,
      currentLocation: { ...originCity },
      originalRoute:  route,
      alternateRoute: altRoute,
      spoilageHealth: 100,
      carbonFootprint: 0,
      value: shipment.value,
      temp: shipment.tempReq,
      currentTemp: (shipment.cargoType === 'vaccines' || shipment.cargoType === 'perishables') ? 4.0 : 25,
      speed: 0,
      fuelLevel: 100,
      routeProgress: 0,
      priority: shipment.priority,
      departedAt: simActive ? new Date() : null,
      routeLoaded: true,
    };
    setTrucks(prev => [...prev, newTruck]);
    addEvent('success', `${shipment.id} deployed: ${shipment.cargoLabel} ${originCity.name} → ${destCity.name}`, '📦');
    setShowAddModal(false);
  }, [simActive, addEvent]);

  useEffect(() => () => {
    if (spoilageRef.current) clearInterval(spoilageRef.current);
    if (simInterval.current) clearInterval(simInterval.current);
  }, []);

  return (
    <AppNav>
      <div className="flex flex-col flex-1 overflow-hidden bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-gray-900 via-[#0a0a0a] to-[#0a0a0a] relative">
        {/* Loading overlay */}
        {!routesReady && <RouteLoadingOverlay />}

        <TopBar
          trucks={trucks}
          simActive={simActive}
          simSpeed={simSpeed}
          onStartSim={handleStartSim}
          onPauseSim={handlePauseSim}
          onSetSpeed={setSimSpeed}
          onAddShipment={() => setShowAddModal(true)}
          onReset={handleReset}
          routesReady={routesReady}
        />

        <div className="flex flex-1 overflow-hidden relative">
          <div className="w-[340px] min-w-[340px] h-full flex flex-col border-r border-gray-800/40 bg-[#0a0a0a]/60 backdrop-blur-md relative z-20 shadow-[10px_0_30px_rgba(0,0,0,0.5)]">
            <Sidebar
              trucks={trucks}
              events={events}
              disrupted={disrupted}
              rerouted={rerouted}
              simActive={simActive}
              activeTab={activeTab}
              setActiveTab={setActiveTab}
              onDisrupt={handleDisruption}
            />
          </div>

          <div className="flex-1 h-full relative">
            <MapView
              trucks={trucks}
              disrupted={disrupted}
              rerouted={rerouted}
              routeTrafficMap={routeTrafficMap}
            />
            {showCoPilot && (
              <AICoPilot rerouted={rerouted} onAccept={handleAcceptReroute} onDismiss={() => setShowCoPilot(false)} />
            )}
            <AIAgentInterface 
              contextType="command-hub" 
              contextData={{ trucks, disrupted, rerouted, simActive }} 
            />
          </div>
        </div>

        {showAddModal && (
          <AddShipmentModal onAdd={handleAddShipment} onClose={() => setShowAddModal(false)} />
        )}
      </div>
    </AppNav>
  );
}

export default App;
