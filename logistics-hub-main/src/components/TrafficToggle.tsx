import { Layers } from "lucide-react";
import { Button } from "@/components/ui/button";

interface TrafficToggleProps {
  active: boolean;
  onToggle: () => void;
}

export function TrafficToggle({ active, onToggle }: TrafficToggleProps) {
  return (
    <Button
      variant={active ? "default" : "outline"}
      size="sm"
      className="h-8 text-xs gap-1.5"
      onClick={onToggle}
    >
      <Layers className="size-3.5" />
      Traffic
    </Button>
  );
}
