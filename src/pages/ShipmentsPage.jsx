import { useState, useCallback, useMemo } from 'react';
import { Download, FileText, Plus, Truck, Clock, PackageCheck, ArrowRight, Search, Layers, RefreshCw, Activity, MapPin, Zap } from 'lucide-react';
import AppNav from '../components/AppNav';
import ShipmentMapView from '../components/ShipmentMapView';
import ShipmentDetailPanel from '../components/ShipmentDetailPanel';
import VehicleSearch from '../components/VehicleSearch';
import { getVehicleLocation, addVehicleLocation } from '../data/vehicleData';

import AIAgentInterface from '../components/AIAgentInterface';

export default function ShipmentsPage() {
  const [shipments, setShipments] = useState([
    { id: '1', vehicleNumber: 'KA-01-AB-1234', invoiceId: 'INV-2025-001', status: 'upcoming', cargoType: 'Electronics', origin: 'Bangalore', destination: 'Chennai', createdAt: new Date('2025-04-20') },
    { id: '2', vehicleNumber: 'MH-12-CD-5678', invoiceId: 'INV-2025-002', status: 'ongoing', cargoType: 'Vaccines', origin: 'Mumbai', destination: 'Pune', createdAt: new Date('2025-04-19') },
    { id: '3', vehicleNumber: 'DL-05-EF-9012', invoiceId: 'INV-2025-003', status: 'delivered', cargoType: 'Textiles', origin: 'Delhi', destination: 'Jaipur', createdAt: new Date('2025-04-18') },
    { id: '4', vehicleNumber: 'TN-07-GH-3456', invoiceId: 'INV-2025-004', status: 'ongoing', cargoType: 'Perishables', origin: 'Coimbatore', destination: 'Madurai', createdAt: new Date('2025-04-19') },
    { id: '5', vehicleNumber: 'KA-03-IJ-7890', invoiceId: 'INV-2025-005', status: 'upcoming', cargoType: 'Machinery', origin: 'Mysore', destination: 'Mangalore', createdAt: new Date('2025-04-21') },
  ]);

  // Form state
  const [vehicleNum, setVehicleNum] = useState('');
  const [invoiceId, setInvoiceId] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  // Map integration state
  const [selectedVehicle, setSelectedVehicle] = useState(null);
  const [selectedShipment, setSelectedShipment] = useState(null);
  const [highlightedVehicle, setHighlightedVehicle] = useState(null);
  const [showTraffic, setShowTraffic] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);

  const vehicleIds = useMemo(() => shipments.map(s => s.vehicleNumber), [shipments]);

  // Add shipment
  const addShipment = async (e) => {
    e.preventDefault();
    if (!vehicleNum.trim() || !invoiceId.trim()) return;
    await addVehicleLocation(vehicleNum.trim());
    setShipments(prev => [...prev, {
      id: crypto.randomUUID(), vehicleNumber: vehicleNum.trim(), invoiceId: invoiceId.trim(),
      status: 'upcoming', cargoType: 'General', origin: 'Warehouse', destination: 'Hub', createdAt: new Date(),
    }]);
    setVehicleNum('');
    setInvoiceId('');
  };

  // Advance shipment status
  const advanceShipment = useCallback((id) => {
    setShipments(prev => prev.map(s => {
      if (s.id !== id) return s;
      if (s.status === 'upcoming') return { ...s, status: 'ongoing' };
      if (s.status === 'ongoing') return { ...s, status: 'delivered' };
      return s;
    }));
  }, []);

  // Vehicle search
  const handleSearch = useCallback((vehicleNumber) => {
    const location = getVehicleLocation(vehicleNumber);
    const shipment = shipments.find(s => s.vehicleNumber === vehicleNumber);
    if (location && shipment) {
      setSelectedVehicle(location);
      setSelectedShipment(shipment);
      setHighlightedVehicle(vehicleNumber);
    }
  }, [shipments]);

  // Select vehicle from card
  const handleSelectVehicle = useCallback((vehicleNumber) => {
    const location = getVehicleLocation(vehicleNumber);
    const shipment = shipments.find(s => s.vehicleNumber === vehicleNumber);
    if (location) {
      setHighlightedVehicle(prev => prev === vehicleNumber ? null : vehicleNumber);
      setSelectedVehicle(location);
      setSelectedShipment(shipment ?? null);
      setShowTraffic(true);
    }
  }, [shipments]);

  // Close detail panel
  const handleCloseDetail = useCallback(() => {
    setSelectedVehicle(null);
    setSelectedShipment(null);
    setHighlightedVehicle(null);
  }, []);

  // Export CSV
  const exportCSV = () => {
    const headers = ['Vehicle Number', 'Invoice ID', 'Status', 'Cargo', 'Origin', 'Destination', 'Created At'];
    const rows = shipments.map(s => [s.vehicleNumber, s.invoiceId, s.status, s.cargoType, s.origin, s.destination, s.createdAt.toISOString().slice(0, 10)]);
    const csv = [headers, ...rows].map(r => r.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = `shipments_${new Date().toISOString().slice(0, 10)}.csv`; a.click();
    URL.revokeObjectURL(url);
  };

  // Export Report
  const exportReport = () => {
    const content = shipments.map(s => `Vehicle: ${s.vehicleNumber} | Invoice: ${s.invoiceId} | Status: ${s.status} | ${s.origin} → ${s.destination}`).join('\n');
    const header = `AETHER SHIPMENT REPORT\nGenerated: ${new Date().toISOString().slice(0, 10)}\n${'='.repeat(60)}\n\n`;
    const summary = `Total: ${shipments.length} | Upcoming: ${shipments.filter(s => s.status === 'upcoming').length} | Ongoing: ${shipments.filter(s => s.status === 'ongoing').length} | Delivered: ${shipments.filter(s => s.status === 'delivered').length}\n\n`;
    const blob = new Blob([header + summary + content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = `shipment_report_${new Date().toISOString().slice(0, 10)}.txt`; a.click();
    URL.revokeObjectURL(url);
  };

  const filtered = searchQuery
    ? shipments.filter(s => s.vehicleNumber.toLowerCase().includes(searchQuery.toLowerCase()) || s.invoiceId.toLowerCase().includes(searchQuery.toLowerCase()))
    : shipments;

  const columns = [
    { title: 'Awaiting Deployment', status: 'upcoming', icon: Clock, color: 'text-amber-400', bg: 'bg-amber-500/10', border: 'border-amber-500/20', dot: 'bg-amber-400', shadow: 'shadow-[0_0_10px_rgba(251,191,36,0.2)]', glow: 'shadow-[0_0_15px_rgba(251,191,36,0.3)]' },
    { title: 'Active Transit', status: 'ongoing', icon: Activity, color: 'text-cyan-400', bg: 'bg-cyan-500/10', border: 'border-cyan-500/20', dot: 'bg-cyan-400', shadow: 'shadow-[0_0_10px_rgba(6,182,212,0.2)]', glow: 'shadow-[0_0_15px_rgba(6,182,212,0.3)]' },
    { title: 'Mission Complete', status: 'delivered', icon: PackageCheck, color: 'text-emerald-400', bg: 'bg-emerald-500/10', border: 'border-emerald-500/20', dot: 'bg-emerald-400', shadow: 'shadow-[0_0_10px_rgba(16,185,129,0.2)]', glow: 'shadow-[0_0_15px_rgba(16,185,129,0.3)]' },
  ];

  return (
    <AppNav>
      <div className="flex-1 flex flex-col overflow-hidden bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-gray-900 via-[#0a0a0a] to-[#0a0a0a]">
        {/* Header with search, traffic toggle, export, refresh */}
        <header className="h-20 flex items-center justify-between border-b border-white/[0.05] px-10 bg-[#0a0a0a]/80 backdrop-blur-xl shrink-0 relative z-10">
          <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-emerald-500/20 to-transparent" />
          <div className="flex items-center gap-4">
            <Truck className="w-6 h-6 text-emerald-400 drop-shadow-[0_0_8px_currentColor]" />
            <h1 className="text-[14px] font-bold text-white tracking-widest uppercase">Logistics Matrix</h1>
          </div>
          
          <div className="flex items-center gap-4">
            {/* Vehicle Search */}
            <div className="w-64">
              <VehicleSearch onSearch={handleSearch} vehicleIds={vehicleIds} />
            </div>
            {/* Text filter */}
            <div className="relative group">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 group-focus-within:text-emerald-400 transition-colors" />
              <input
                placeholder="Filter parameters..."
                className="h-11 w-56 bg-black/40 border border-white/[0.05] rounded-xl pl-11 pr-4 text-[12px] font-mono tracking-wider text-white placeholder-gray-600 focus:outline-none focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/50 focus:bg-emerald-500/5 transition-all shadow-[inset_0_2px_4px_rgba(0,0,0,0.4)] backdrop-blur-md"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
              />
            </div>
            
            <div className="w-px h-8 bg-white/[0.1]" />
            
            {/* Traffic Toggle */}
            <button
              onClick={() => setShowTraffic(p => !p)}
              className={`h-11 px-5 text-[11px] font-bold uppercase tracking-widest flex items-center gap-2 border rounded-xl transition-all ${
                showTraffic
                  ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-400 shadow-[0_0_15px_rgba(16,185,129,0.15)] drop-shadow-[0_0_8px_currentColor]'
                  : 'bg-black/40 border-white/[0.05] text-gray-400 hover:text-white hover:border-white/[0.2] hover:bg-white/[0.05]'
              }`}
            >
              <Layers className="w-4 h-4" />
              Traffic Layer
            </button>
            
            {/* Export */}
            <div className="flex items-center gap-2 bg-black/40 border border-white/[0.05] rounded-xl p-1.5 backdrop-blur-md">
              <button onClick={exportCSV} className="h-9 px-4 text-[11px] font-bold uppercase tracking-widest flex items-center gap-2 rounded-lg text-gray-400 hover:text-white hover:bg-white/[0.05] transition-all" title="Extract CSV">
                <Download className="w-4 h-4" /> CSV
              </button>
              <button onClick={exportReport} className="h-9 px-4 text-[11px] font-bold uppercase tracking-widest flex items-center gap-2 rounded-lg text-gray-400 hover:text-white hover:bg-white/[0.05] transition-all" title="Generate Report">
                <FileText className="w-4 h-4" /> Report
              </button>
            </div>
            
            <div className="w-px h-8 bg-white/[0.1]" />
            
            {/* Refresh */}
            <button onClick={() => setRefreshKey(k => k + 1)} className="h-11 w-11 flex items-center justify-center bg-black/40 border border-white/[0.05] rounded-xl text-emerald-400 hover:text-emerald-300 hover:border-emerald-500/50 hover:bg-emerald-500/10 transition-all shadow-[0_0_10px_rgba(16,185,129,0.1)] hover:shadow-[0_0_15px_rgba(16,185,129,0.2)]" title="Resync Data">
              <RefreshCw className="w-5 h-5 drop-shadow-[0_0_5px_currentColor]" />
            </button>
          </div>
        </header>

        <main className="flex-1 p-10 space-y-10 overflow-auto custom-scrollbar relative" key={refreshKey}>
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyMCIgaGVpZ2h0PSIyMCI+CjxwYXRoIGQ9Ik0wIDBoMjB2MjBIMHoiIGZpbGw9Im5vbmUiLz4KPGNpcmNsZSBjeD0iMiIgY3k9IjIiIHI9IjEiIGZpbGw9InJnYmEoMjU1LDI1NSwyNTUsMC4wMSkiLz4KPC9zdmc+')] pointer-events-none" />
          
          {/* Map Section */}
          <div className="relative rounded-3xl border border-white/[0.1] overflow-hidden bg-[#0a0a0a]/90 backdrop-blur-md shadow-[0_10px_40px_rgba(0,0,0,0.6)] slide-up" style={{ height: 480 }}>
            {/* Map Frame Corners */}
            <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-emerald-500/50 rounded-tl-xl pointer-events-none z-10" />
            <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-emerald-500/50 rounded-tr-xl pointer-events-none z-10" />
            <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-emerald-500/50 rounded-bl-xl pointer-events-none z-10" />
            <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-emerald-500/50 rounded-br-xl pointer-events-none z-10" />
            
            {/* Map Scanner Overlay */}
            <div className="absolute inset-0 bg-gradient-to-b from-emerald-500/0 via-emerald-500/5 to-emerald-500/0 opacity-50 animate-scan pointer-events-none z-[5]" style={{ height: '200%', top: '-100%' }} />

            <ShipmentMapView
              selectedVehicle={selectedVehicle}
              showTraffic={showTraffic}
              highlightedVehicle={highlightedVehicle}
            />
            <ShipmentDetailPanel
              shipment={selectedShipment}
              vehicleLocation={selectedVehicle}
              onClose={handleCloseDetail}
            />
            {/* Traffic Legend */}
            {showTraffic && (
              <div className="absolute bottom-6 left-6 z-[1000] bg-[#0a0a0a]/90 backdrop-blur-xl rounded-xl p-3 border border-white/[0.1] shadow-[0_10px_30px_rgba(0,0,0,0.5)] slide-up flex flex-col gap-2">
                <span className="text-[9px] font-bold text-gray-500 uppercase tracking-widest mb-1 border-b border-white/[0.05] pb-1">Traffic Density</span>
                <span className="flex items-center gap-3 text-[10px] font-bold tracking-widest uppercase text-gray-300">
                  <span className="w-3 h-3 rounded-full bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.8)] border border-white/[0.2]" /> Optimal
                </span>
                <span className="flex items-center gap-3 text-[10px] font-bold tracking-widest uppercase text-gray-300">
                  <span className="w-3 h-3 rounded-full bg-amber-500 shadow-[0_0_10px_rgba(245,158,11,0.8)] border border-white/[0.2]" /> Congested
                </span>
                <span className="flex items-center gap-3 text-[10px] font-bold tracking-widest uppercase text-gray-300">
                  <span className="w-3 h-3 rounded-full bg-red-500 shadow-[0_0_10px_rgba(239,68,68,0.8)] border border-white/[0.2] animate-pulse" /> Severe
                </span>
              </div>
            )}
          </div>

          <div className="flex flex-col lg:flex-row gap-10 items-start slide-up" style={{ animationDelay: '100ms' }}>
            {/* New Shipment Form */}
            <div className="w-full lg:w-[380px] shrink-0">
              <form onSubmit={addShipment} className="bg-[#0a0a0a]/60 backdrop-blur-xl border border-white/[0.05] rounded-3xl p-8 shadow-[0_10px_30px_rgba(0,0,0,0.5)] relative overflow-hidden group">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-emerald-500 via-cyan-500 to-blue-500" />
                <div className="absolute -top-24 -right-24 w-48 h-48 bg-emerald-500/5 rounded-full blur-2xl pointer-events-none group-hover:bg-emerald-500/10 transition-colors" />
                
                <h3 className="text-[12px] font-bold text-white mb-8 flex items-center gap-3 uppercase tracking-widest">
                  <div className="p-2 rounded-xl bg-emerald-500/10 border border-emerald-500/20 shadow-[0_0_10px_rgba(16,185,129,0.15)]">
                    <Zap className="w-4 h-4 text-emerald-400 drop-shadow-[0_0_5px_currentColor]" />
                  </div>
                  Initialize Dispatch
                </h3>
                <div className="space-y-6 relative z-10">
                  <div>
                    <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-2 block">Vehicle Designation</label>
                    <input placeholder="e.g. MH-12-CD" className="w-full h-12 bg-black/40 border border-white/[0.05] rounded-xl px-4 text-sm font-mono text-white placeholder-gray-600 focus:outline-none focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/50 focus:bg-emerald-500/5 transition-all shadow-[inset_0_2px_4px_rgba(0,0,0,0.4)] backdrop-blur-md" value={vehicleNum} onChange={e => setVehicleNum(e.target.value)} />
                  </div>
                  <div>
                    <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-2 block">Invoice Parameter</label>
                    <input placeholder="e.g. INV-101" className="w-full h-12 bg-black/40 border border-white/[0.05] rounded-xl px-4 text-sm font-mono text-white placeholder-gray-600 focus:outline-none focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/50 focus:bg-emerald-500/5 transition-all shadow-[inset_0_2px_4px_rgba(0,0,0,0.4)] backdrop-blur-md" value={invoiceId} onChange={e => setInvoiceId(e.target.value)} />
                  </div>
                  <button type="submit" className="w-full relative overflow-hidden group/btn rounded-xl mt-4">
                    <div className="absolute inset-0 bg-gradient-to-r from-emerald-600 to-cyan-600 opacity-90 group-hover/btn:opacity-100 transition-opacity" />
                    <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0IiBoZWlnaHQ9IjQiPgo8cmVjdCB3aWR0aD0iNCIgaGVpZ2h0PSI0IiBmaWxsPSIjZmZmIiBmaWxsLW9wYWNpdHk9IjAuMDUiLz4KPC9zdmc+')] opacity-30 mix-blend-overlay" />
                    <span className="relative flex items-center justify-center gap-3 h-14 text-white text-[12px] font-bold tracking-[0.2em] uppercase shadow-[0_0_15px_rgba(16,185,129,0.3)] transition-transform group-hover/btn:-translate-y-0.5">
                      <Truck className="w-5 h-5" /> Deploy Asset
                    </span>
                  </button>
                </div>
              </form>
            </div>

            {/* Kanban Columns */}
            <div className="flex-1 grid grid-cols-1 md:grid-cols-3 gap-8 relative z-10">
              {columns.map(col => {
                const items = filtered.filter(s => s.status === col.status);
                return (
                  <div key={col.status} className="flex flex-col h-[650px] bg-black/20 rounded-3xl border border-white/[0.02] p-3">
                    <div className="flex items-center gap-4 mb-6 px-4 pt-4">
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center border ${col.bg} ${col.border} ${col.shadow}`}>
                        <col.icon className={`w-5 h-5 ${col.color} drop-shadow-[0_0_5px_currentColor]`} />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-[11px] font-bold text-gray-300 uppercase tracking-[0.2em] drop-shadow-[0_0_5px_rgba(255,255,255,0.1)]">{col.title}</h3>
                        <div className="flex items-center gap-2 mt-1">
                          <span className={`w-2 h-2 rounded-full ${col.dot} shadow-[0_0_5px_currentColor]`} />
                          <span className={`text-[10px] font-mono font-bold ${col.color}`}>COUNT: {items.length}</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex-1 overflow-y-auto custom-scrollbar px-3 space-y-4 pb-6">
                      {items.map(ship => (
                        <div
                          key={ship.id}
                          onClick={() => handleSelectVehicle(ship.vehicleNumber)}
                          className={`relative overflow-hidden bg-[#0a0a0a]/80 backdrop-blur-md rounded-2xl p-5 cursor-pointer transition-all duration-300 transform group hover:-translate-y-1 ${
                            highlightedVehicle === ship.vehicleNumber
                              ? `border-emerald-500 ring-1 ring-emerald-500/50 shadow-[0_10px_30px_rgba(16,185,129,0.2)] ${col.glow}`
                              : `border border-white/[0.05] hover:border-white/[0.1] hover:shadow-[0_10px_30px_rgba(0,0,0,0.5)] hover:${col.shadow}`
                          }`}
                        >
                          <div className={`absolute top-0 right-0 w-16 h-16 rounded-bl-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity ${col.bg.replace('/10', '/20')}`} />
                          
                          <div className="flex items-start justify-between mb-4 relative z-10">
                            <span className="text-base font-bold font-mono text-white drop-shadow-[0_0_5px_rgba(255,255,255,0.2)]">{ship.vehicleNumber}</span>
                            <span className="text-[10px] text-emerald-400 font-mono bg-emerald-500/10 px-2 py-1 rounded border border-emerald-500/20 shadow-[0_0_5px_rgba(16,185,129,0.1)]">{ship.createdAt.toISOString().slice(0, 10)}</span>
                          </div>
                          
                          <div className="flex items-center justify-between mb-4 bg-black/40 p-3 rounded-xl border border-white/[0.02] relative z-10">
                            <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">INV-ID</span>
                            <span className="text-[11px] font-mono text-gray-300">{ship.invoiceId}</span>
                          </div>
                          
                          <div className="flex items-center gap-3 mt-4 relative z-10">
                            <div className="flex-1 bg-black/40 p-3 rounded-xl border border-white/[0.02]">
                              <p className="text-[9px] font-bold text-gray-500 uppercase tracking-[0.2em] mb-1.5 text-center">Origin</p>
                              <p className="text-[11px] text-gray-300 font-medium text-center truncate">{ship.origin}</p>
                            </div>
                            <div className="flex items-center justify-center">
                              <ArrowRight className="w-4 h-4 text-gray-600" />
                            </div>
                            <div className="flex-1 bg-black/40 p-3 rounded-xl border border-white/[0.02]">
                              <p className="text-[9px] font-bold text-gray-500 uppercase tracking-[0.2em] mb-1.5 text-center">Destination</p>
                              <p className="text-[11px] text-gray-300 font-medium text-center truncate">{ship.destination}</p>
                            </div>
                          </div>
                          
                          <div className="flex items-center justify-between mt-5 pt-4 border-t border-white/[0.05] relative z-10">
                            {ship.cargoType ? (
                              <span className={`inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] px-3 py-1.5 rounded border ${col.bg} ${col.color} ${col.border}`}>
                                <PackageCheck className="w-3.5 h-3.5" /> {ship.cargoType}
                              </span>
                            ) : <span />}
                            
                            {ship.status !== 'delivered' && (
                              <button
                                onClick={(e) => { e.stopPropagation(); advanceShipment(ship.id); }}
                                className="h-9 px-4 flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-white hover:text-emerald-400 bg-white/[0.05] hover:bg-emerald-500/10 border border-white/[0.1] hover:border-emerald-500/30 rounded-xl transition-all drop-shadow-[0_0_5px_currentColor]"
                              >
                                {ship.status === 'upcoming' ? 'Deploy' : 'Complete'}
                                <Zap className="w-3 h-3" />
                              </button>
                            )}
                          </div>
                        </div>
                      ))}
                      {items.length === 0 && (
                        <div className="text-[10px] font-bold uppercase tracking-widest text-gray-600 text-center py-16 border border-dashed border-white/[0.05] rounded-xl bg-black/20 flex flex-col items-center gap-2">
                          <Clock className="w-6 h-6 text-gray-700 mb-1" />
                          Zero Active Units
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </main>
        <AIAgentInterface contextType="logistics" contextData={{ shipments, searchQuery }} />
      </div>
    </AppNav>
  );
}
