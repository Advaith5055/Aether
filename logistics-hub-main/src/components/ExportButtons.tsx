import { Download, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { Shipment } from "@/components/ShipmentCard";

interface ExportButtonsProps {
  shipments: Shipment[];
}

export function ExportButtons({ shipments }: ExportButtonsProps) {
  const exportCSV = () => {
    const headers = ["Vehicle Number", "Invoice ID", "Status", "Created At"];
    const rows = shipments.map((s) => [
      s.vehicleNumber,
      s.invoiceId,
      s.status,
      s.createdAt.toISOString().slice(0, 10),
    ]);
    const csv = [headers, ...rows].map((r) => r.join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `shipments_${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const exportPDF = () => {
    const content = shipments.map((s) =>
      `Vehicle: ${s.vehicleNumber} | Invoice: ${s.invoiceId} | Status: ${s.status} | Date: ${s.createdAt.toISOString().slice(0, 10)}`
    ).join("\n");

    const header = `LOGITRACK SHIPMENT REPORT\nGenerated: ${new Date().toISOString().slice(0, 10)}\n${"=".repeat(60)}\n\n`;
    const summary = `Total: ${shipments.length} | Upcoming: ${shipments.filter((s) => s.status === "upcoming").length} | Ongoing: ${shipments.filter((s) => s.status === "ongoing").length} | Delivered: ${shipments.filter((s) => s.status === "delivered").length}\n\n`;

    const blob = new Blob([header + summary + content], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `shipment_report_${new Date().toISOString().slice(0, 10)}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="flex items-center gap-2">
      <Button variant="outline" size="sm" className="h-8 text-xs gap-1.5" onClick={exportCSV}>
        <Download className="size-3.5" />
        Export CSV
      </Button>
      <Button variant="outline" size="sm" className="h-8 text-xs gap-1.5" onClick={exportPDF}>
        <FileText className="size-3.5" />
        Download Report
      </Button>
    </div>
  );
}
