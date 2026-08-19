import React, { useState } from "react";
import { useApp } from "../../context/AppContext";
import PageHeader from "../../components/PageHeader";
import DataTable from "../../components/DataTable";
import Badge from "../../components/Badge";
import { fmt } from "../../utils";
import { Download } from "lucide-react";

const TABS = ["Requisitions", "Purchase Orders", "Inventory", "Financial"];

export default function Reports() {
  const { requisitions, lpos, items, suppliers } = useApp();
  const [tab, setTab] = useState("Requisitions");

  const totalPurchase = lpos.reduce((s, l) => s + l.lines.reduce((a, x) => a + x.qty * x.price, 0), 0);
  const bySupplier = suppliers.map((s) => ({
    name: s.name,
    total: lpos.filter((l) => l.supplier === s.name).reduce((a, l) => a + l.lines.reduce((b, x) => b + x.qty * x.price, 0), 0),
  }));

  return (
    <div>
      <PageHeader title="Reports" subtitle="Procurement, inventory and financial reporting"
        action={<button className="flex items-center gap-1.5 text-[13px] px-3 py-1.5 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50"><Download size={14} /> Export</button>}
      />
      <div className="flex gap-1 mb-4 bg-white border border-slate-200 rounded-lg p-1 w-fit">
        {TABS.map((t) => (
          <button key={t} onClick={() => setTab(t)} className={`px-3 py-1.5 rounded-md text-[12.5px] ${tab === t ? "bg-slate-900 text-white" : "text-slate-600 hover:bg-slate-50"}`}>{t}</button>
        ))}
      </div>

      {tab === "Requisitions" && (
        <DataTable
          columns={[
            { key: "reqNo", label: "Req No." }, { key: "dept", label: "Department" }, { key: "requester", label: "Requester" },
            { key: "date", label: "Date" }, { key: "status", label: "Status", render: (r) => <Badge status={r.status} /> },
          ]}
          rows={requisitions}
        />
      )}
      {tab === "Purchase Orders" && (
        <DataTable
          columns={[
            { key: "lpoNo", label: "LPO No." }, { key: "supplier", label: "Supplier" },
            { key: "amount", label: "Amount", align: "right", render: (l) => fmt(l.lines.reduce((s, x) => s + x.qty * x.price, 0)) },
            { key: "status", label: "Status", render: (l) => <Badge status={l.status} /> },
          ]}
          rows={lpos}
        />
      )}
      {tab === "Inventory" && (
        <DataTable
          columns={[
            { key: "name", label: "Item" }, { key: "id", label: "Code" },
            { key: "stock", label: "Current stock", align: "right" }, { key: "min", label: "Minimum", align: "right" },
          ]}
          rows={items}
        />
      )}
      {tab === "Financial" && (
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-white rounded-xl border border-slate-200 p-4">
            <div className="text-[12px] text-slate-500">Total purchase value</div>
            <div className="text-2xl font-semibold text-slate-900 mt-1">{fmt(totalPurchase)}</div>
          </div>
          <div className="bg-white rounded-xl border border-slate-200 p-4">
            <div className="text-[13px] font-medium text-slate-700 mb-2">Supplier-wise spending</div>
            <div className="space-y-2">
              {bySupplier.map((s) => (
                <div key={s.name} className="flex items-center gap-2">
                  <div className="w-28 text-[12.5px] text-slate-600 truncate">{s.name}</div>
                  <div className="flex-1 bg-slate-100 rounded-full h-2">
                    <div className="bg-indigo-500 h-2 rounded-full" style={{ width: `${totalPurchase ? (s.total / totalPurchase) * 100 : 0}%` }} />
                  </div>
                  <div className="w-20 text-right text-[12px] text-slate-500">{fmt(s.total)}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
