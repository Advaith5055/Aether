import { useState } from "react";
import { Plus } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface NewShipmentFormProps {
  onSubmit: (vehicleNumber: string, invoiceId: string) => void;
}

export function NewShipmentForm({ onSubmit }: NewShipmentFormProps) {
  const [vehicleNumber, setVehicleNumber] = useState("");
  const [invoiceId, setInvoiceId] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!vehicleNumber.trim() || !invoiceId.trim()) return;
    onSubmit(vehicleNumber.trim(), invoiceId.trim());
    setVehicleNumber("");
    setInvoiceId("");
  };

  return (
    <Card className="bg-card border-border/60">
      <CardHeader className="pb-3">
        <CardTitle className="text-sm font-semibold">New Shipment</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-3">
          <Input
            placeholder="Vehicle Number"
            value={vehicleNumber}
            onChange={(e) => setVehicleNumber(e.target.value)}
          />
          <Input
            placeholder="Invoice ID"
            value={invoiceId}
            onChange={(e) => setInvoiceId(e.target.value)}
          />
          <Button type="submit" className="w-full" size="sm">
            <Plus className="size-4" />
            Add Shipment
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
