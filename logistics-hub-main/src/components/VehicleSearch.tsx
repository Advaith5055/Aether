import { useState, useRef, useEffect } from "react";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";

interface VehicleSearchProps {
  onSearch: (vehicleNumber: string) => void;
  vehicleIds: string[];
}

export function VehicleSearch({ onSearch, vehicleIds }: VehicleSearchProps) {
  const [query, setQuery] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  const filtered = query.length > 0
    ? vehicleIds.filter((id) => id.toLowerCase().includes(query.toLowerCase()))
    : [];

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setShowSuggestions(false);
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      onSearch(query.trim());
      setShowSuggestions(false);
    }
  };

  const handleSelect = (id: string) => {
    setQuery(id);
    onSearch(id);
    setShowSuggestions(false);
  };

  return (
    <div className="relative" ref={ref}>
      <form onSubmit={handleSubmit}>
        <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 size-4 text-muted-foreground z-10" />
        <Input
          placeholder="Search Vehicle ID..."
          value={query}
          onChange={(e) => { setQuery(e.target.value); setShowSuggestions(true); }}
          onFocus={() => setShowSuggestions(true)}
          className="pl-9 h-9 text-sm"
        />
      </form>
      {showSuggestions && filtered.length > 0 && (
        <div className="absolute top-10 left-0 right-0 bg-card border border-border/60 rounded-md shadow-lg z-50 overflow-hidden">
          {filtered.map((id) => (
            <button
              key={id}
              onClick={() => handleSelect(id)}
              className="w-full text-left px-3 py-2 text-xs text-foreground hover:bg-muted/50 transition-colors"
            >
              {id}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
