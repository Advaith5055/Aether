import { useState, useRef, useEffect } from 'react';
import { Search } from 'lucide-react';

export default function VehicleSearch({ onSearch, vehicleIds = [] }) {
  const [query, setQuery] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);
  const ref = useRef(null);

  const filtered = query.length > 0
    ? vehicleIds.filter(id => id.toLowerCase().includes(query.toLowerCase()))
    : [];

  useEffect(() => {
    function handleClick(e) {
      if (ref.current && !ref.current.contains(e.target)) setShowSuggestions(false);
    }
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (query.trim()) {
      onSearch(query.trim());
      setShowSuggestions(false);
    }
  };

  const handleSelect = (id) => {
    setQuery(id);
    onSearch(id);
    setShowSuggestions(false);
  };

  return (
    <div className="relative group/search" ref={ref}>
      <form onSubmit={handleSubmit}>
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-500 group-focus-within/search:text-emerald-400 transition-colors z-10" />
        <input
          placeholder="Search Asset ID..."
          value={query}
          onChange={(e) => { setQuery(e.target.value); setShowSuggestions(true); }}
          onFocus={() => setShowSuggestions(true)}
          className="w-full h-9 bg-black/40 border border-white/[0.05] rounded-lg pl-9 pr-3 text-[11px] font-mono tracking-wider text-white placeholder-gray-600 focus:outline-none focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/50 focus:bg-emerald-500/5 transition-all shadow-[inset_0_2px_4px_rgba(0,0,0,0.4)] backdrop-blur-md"
        />
      </form>
      {showSuggestions && filtered.length > 0 && (
        <div className="absolute top-11 left-0 right-0 bg-[#0a0a0a]/90 backdrop-blur-xl border border-white/[0.1] rounded-xl shadow-[0_10px_30px_rgba(0,0,0,0.8)] z-50 overflow-hidden slide-up custom-scrollbar max-h-48">
          {filtered.map((id, index) => (
            <button
              key={id}
              onClick={() => handleSelect(id)}
              className="w-full text-left px-4 py-2.5 text-[11px] font-mono tracking-wider text-gray-300 hover:bg-emerald-500/10 hover:text-emerald-400 transition-colors border-b border-white/[0.05] last:border-0 relative overflow-hidden group"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <div className="absolute left-0 inset-y-1 w-1 bg-emerald-400 rounded-r-full shadow-[0_0_10px_currentColor] opacity-0 group-hover:opacity-100 transition-opacity" />
              <span className="relative z-10 group-hover:pl-2 transition-all">{id}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
