import React from "react";
import { useNavigate } from "react-router-dom";
import { useApp } from "../../context/AppContext";
import PageHeader from "../../components/PageHeader";
import DataTable from "../../components/DataTable";
import { ArrowLeft } from "lucide-react";

export default function StockMovement() {
  const { stockMovements, items } = useApp();
  const navigate = useNavigate();
  return (
    <div>
      <button onClick={() => navigate(-1)} className="flex items-center gap-1 text-[12.5px] text-slate-500 hover:text-slate-800 mb-3"><ArrowLeft size={14} /> Back</button>
      <PageHeader title="Stock movement history" subtitle="Every stock-in and stock-out transaction, in order" />
      <DataTable
        columns={[
          { key: "date", label: "Date" },
          { key: "item", label: "Item", render: (m) => items.find((i) => i.id === m.itemId)?.name || m.itemId },
          { key: "type", label: "Type" },
          { key: "ref", label: "Reference" },
          { key: "qtyIn", label: "Qty in", align: "right", render: (m) => m.qtyIn || "—" },
          { key: "qtyOut", label: "Qty out", align: "right", render: (m) => m.qtyOut || "—" },
          { key: "by", label: "Performed by" },
        ]}
        rows={stockMovements}
        empty="No stock movements recorded yet"
      />
    </div>
  );
}
