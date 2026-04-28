import { useState } from 'react';
import { X, Plus, Truck, MapPin, Package, User, DollarSign, Thermometer, AlertCircle } from 'lucide-react';
import { cities, cargoTypes, generateTruckId, driverNames } from '../data/mockData';

export default function AddShipmentModal({ onAdd, onClose }) {
  const [form, setForm] = useState({
    cargoType: 'electronics',
    description: '',
    driver: driverNames[Math.floor(Math.random() * driverNames.length)],
    phone: '+91 98765 00000',
    origin: 'bangalore',
    destination: 'chennai',
    value: 50000,
    priority: 'normal',
  });
  const [errors, setErrors] = useState({});

  const selectedCargo = cargoTypes.find(c => c.value === form.cargoType);

  const handleChange = (field, value) => {
    setForm(prev => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors(prev => ({ ...prev, [field]: null }));
  };

  const validate = () => {
    const errs = {};
    if (!form.driver.trim()) errs.driver = 'Driver name required';
    if (form.origin === form.destination) errs.destination = 'Must differ from origin';
    if (form.value <= 0) errs.value = 'Enter valid value';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    const originCity = cities[form.origin];
    const destCity = cities[form.destination];
    const distance = Math.sqrt(
      Math.pow(originCity.lat - destCity.lat, 2) + Math.pow(originCity.lng - destCity.lng, 2)
    ) * 111; // rough km
    const etaHours = distance / 55; // avg speed 55 km/h

    onAdd({
      id: generateTruckId(),
      cargoType: form.cargoType,
      cargoLabel: selectedCargo.label,
      description: form.description || selectedCargo.label,
      driver: form.driver,
      phone: form.phone,
      origin: form.origin,
      destination: form.destination,
      value: form.value,
      priority: form.priority,
      tempReq: selectedCargo.tempReq,
      etaHours,
    });
  };

  const cityOptions = Object.entries(cities).map(([key, val]) => ({ value: key, label: val.name }));

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center modal-backdrop fade-in" onClick={onClose}>
      <div
        className="w-full max-w-lg mx-4 rounded-2xl bg-gray-900 border border-gray-700/50 shadow-2xl shadow-black/60 overflow-hidden slide-up"
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-800/60 bg-gradient-to-r from-cyan-500/5 to-blue-500/5">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center">
              <Plus className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="text-sm font-bold text-white">New Shipment</h2>
              <p className="text-xs text-gray-500">Add a new vehicle to the fleet</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 rounded-lg hover:bg-gray-800 transition-colors">
            <X className="w-4 h-4 text-gray-500" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4 max-h-[65vh] overflow-y-auto">
          {/* Cargo Type */}
          <div>
            <label className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1.5 block">
              Cargo Type
            </label>
            <div className="grid grid-cols-4 gap-2">
              {cargoTypes.slice(0, 8).map(ct => (
                <button
                  key={ct.value}
                  type="button"
                  onClick={() => handleChange('cargoType', ct.value)}
                  className={`flex flex-col items-center gap-1 p-2.5 rounded-xl border text-center transition-all duration-200 ${
                    form.cargoType === ct.value
                      ? 'border-cyan-500/50 bg-cyan-500/10 text-cyan-400'
                      : 'border-gray-800 bg-gray-800/40 text-gray-500 hover:border-gray-700 hover:text-gray-300'
                  }`}
                >
                  <span className="text-xl">{ct.icon}</span>
                  <span className="text-xs font-semibold leading-tight">{ct.label.split('/')[0].trim()}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Description */}
          <InputField
            label="Description"
            placeholder="e.g. 2,400 units of consumer electronics"
            value={form.description}
            onChange={v => handleChange('description', v)}
            icon={<Package className="w-3.5 h-3.5" />}
          />

          {/* Driver + Phone Row */}
          <div className="grid grid-cols-2 gap-3">
            <InputField
              label="Driver Name"
              value={form.driver}
              onChange={v => handleChange('driver', v)}
              icon={<User className="w-3.5 h-3.5" />}
              error={errors.driver}
            />
            <InputField
              label="Phone"
              value={form.phone}
              onChange={v => handleChange('phone', v)}
              icon={<User className="w-3.5 h-3.5" />}
            />
          </div>

          {/* Origin + Destination */}
          <div className="grid grid-cols-2 gap-3">
            <SelectField
              label="Origin City"
              value={form.origin}
              onChange={v => handleChange('origin', v)}
              options={cityOptions}
              icon={<MapPin className="w-3.5 h-3.5 text-emerald-400" />}
            />
            <SelectField
              label="Destination City"
              value={form.destination}
              onChange={v => handleChange('destination', v)}
              options={cityOptions}
              icon={<MapPin className="w-3.5 h-3.5 text-red-400" />}
              error={errors.destination}
            />
          </div>

          {/* Value + Priority */}
          <div className="grid grid-cols-2 gap-3">
            <InputField
              label="Cargo Value ($)"
              type="number"
              value={form.value}
              onChange={v => handleChange('value', parseInt(v) || 0)}
              icon={<DollarSign className="w-3.5 h-3.5" />}
              error={errors.value}
            />
            <SelectField
              label="Priority"
              value={form.priority}
              onChange={v => handleChange('priority', v)}
              options={[
                { value: 'normal', label: 'Normal' },
                { value: 'high', label: 'High' },
                { value: 'critical', label: 'Critical' },
              ]}
              icon={<AlertCircle className="w-3.5 h-3.5" />}
            />
          </div>

          {/* Temp + Cargo Info */}
          {selectedCargo && (
            <div className="flex items-center gap-3 p-3 rounded-xl bg-gray-800/50 border border-gray-700/40">
              <Thermometer className="w-5 h-5 text-cyan-400" />
              <div>
                <p className="text-xs font-bold text-gray-300 uppercase tracking-wider">Temperature Requirement</p>
                <p className="text-sm text-cyan-400 font-mono">{selectedCargo.tempReq}</p>
              </div>
              <div className="ml-auto">
                <span className={`text-xs font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${
                  selectedCargo.riskLevel === 'critical' ? 'bg-red-500/15 text-red-400' :
                  selectedCargo.riskLevel === 'high' ? 'bg-amber-500/15 text-amber-400' :
                  selectedCargo.riskLevel === 'medium' ? 'bg-cyan-500/15 text-cyan-400' :
                  'bg-gray-700/50 text-gray-500'
                }`}>
                  {selectedCargo.riskLevel} risk
                </span>
              </div>
            </div>
          )}

          {/* Submit */}
          <button
            type="submit"
            className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white font-bold text-sm tracking-wide shadow-lg shadow-cyan-600/20 transition-all duration-200 hover:shadow-cyan-500/30 hover:scale-[1.01] active:scale-[0.99]"
          >
            <Truck className="w-5 h-5" />
            ADD TO FLEET
          </button>
        </form>
      </div>
    </div>
  );
}

function InputField({ label, value, onChange, placeholder, type = 'text', icon, error }) {
  return (
    <div>
      <label className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1.5 block">{label}</label>
      <div className="relative">
        {icon && <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-600">{icon}</span>}
        <input
          type={type}
          value={value}
          onChange={e => onChange(e.target.value)}
          placeholder={placeholder}
          className={`w-full ${icon ? 'pl-9' : 'pl-3'} pr-3 py-2 rounded-lg bg-gray-800/60 border text-sm text-white placeholder-gray-600 focus:outline-none focus:ring-1 transition-all ${
            error ? 'border-red-500/50 focus:ring-red-500/30' : 'border-gray-700/50 focus:ring-cyan-500/30 focus:border-cyan-500/40'
          }`}
        />
      </div>
      {error && <p className="text-xs text-red-400 mt-1">{error}</p>}
    </div>
  );
}

function SelectField({ label, value, onChange, options, icon, error }) {
  return (
    <div>
      <label className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1.5 block">{label}</label>
      <div className="relative">
        {icon && <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-600">{icon}</span>}
        <select
          value={value}
          onChange={e => onChange(e.target.value)}
          className={`w-full ${icon ? 'pl-9' : 'pl-3'} pr-8 py-2 rounded-lg bg-gray-800/60 border text-sm text-white focus:outline-none focus:ring-1 transition-all ${
            error ? 'border-red-500/50 focus:ring-red-500/30' : 'border-gray-700/50 focus:ring-cyan-500/30 focus:border-cyan-500/40'
          }`}
        >
          {options.map(opt => (
            <option key={opt.value} value={opt.value}>{opt.label}</option>
          ))}
        </select>
      </div>
      {error && <p className="text-xs text-red-400 mt-1">{error}</p>}
    </div>
  );
}
