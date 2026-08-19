import React, { useState } from "react";
import { useApp } from "../../context/AppContext";
import PageHeader from "../../components/PageHeader";
import DataTable from "../../components/DataTable";
import Badge from "../../components/Badge";
import { Plus, X, AlertTriangle } from "lucide-react";

export default function StockOut() {
  const { items, departments, stockOuts, issueStockOut } = useApp();
  const [dept, setDept] = useState(departments[0]?.name || "IT");
  const [issuedTo, setIssuedTo] = useState("");
  const [empId, setEmpId] = useState("");
  const [purpose, setPurpose] = useState("");
  const [lines, setLines] = useState([{ itemId: items[0].id, qty: 1 }]);
  const [error, setError] = useState("");

  function updateLine(idx, field, value) { setLines(lines.map((l, i) => i === idx ? { ...l, [field]: value } : l)); }
  function addLine() { setLines([...lines, { itemId: items[0].id, qty: 1 }]); }
  function removeLine(idx) { setLines(lines.filter((_, i) => i !== idx)); }

  function submit() {
    if (!issuedTo.trim()) { setError("Enter who is receiving the items"); return; }
    for (const l of lines) {
      const item = items.find((i) => i.id === l.itemId);
      if (!l.qty || l.qty <= 0) { setError("Every line needs a quantity greater than 0"); return; }
      if (Number(l.qty) > item.stock) { setError(`Cannot issue more than available stock for ${item.name} (${item.stock} left)`); return; }
    }
    setError("");
    issueStockOut({ dept, issuedTo, empId, purpose, lines });
    setIssuedTo(""); setEmpId(""); setPurpose("");
    setLines([{ itemId: items[0].id, qty: 1 }]);
  }

  return (
    <div>
      <PageHeader title="Stock out" subtitle="Issue items from store to a department or employee — cannot exceed available stock" />

      <div className="bg-white rounded-xl border border-slate-200 p-4 space-y-3 mb-6 max-w-2xl">
        <div className="grid grid-cols-3 gap-3">
          <div><label className="text-[12px] text-slate-500">Department</label>
            <select value={dept} onChange={(e) => setDept(e.target.value)} className="input mt-1">
              {departments.map((d) => <option key={d.id}>{d.name}</option>)}
            </select>
          </div>
          <div><label className="text-[12px] text-slate-500">Issued to</label>
            <input value={issuedTo} onChange={(e) => setIssuedTo(e.target.value)} placeholder="Employee name" className="input mt-1" />
          </div>
          <div><label className="text-[12px] text-slate-500">Employee ID</label>
            <input value={empId} onChange={(e) => setEmpId(e.target.value)} placeholder="EMP-###" className="input mt-1" />
          </div>
        </div>
        <div>
          <label className="text-[12px] text-slate-500">Purpose</label>
          <input value={purpose} onChange={(e) => setPurpose(e.target.value)} placeholder="Reason for issue" className="input mt-1" />
        </div>
        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label className="text-[12px] text-slate-500">Items</label>
            <button onClick={addLine} className="text-[12px] text-indigo-600 flex items-center gap-1 hover:underline"><Plus size={13} /> Add item</button>
          </div>
          <div className="space-y-2">
            {lines.map((l, idx) => (
              <div key={idx} className="flex items-center gap-2">
                <select value={l.itemId} onChange={(e) => updateLine(idx, "itemId", e.target.value)} className="input flex-1">
                  {items.map((it) => <option key={it.id} value={it.id}>{it.name} ({it.stock} available)</option>)}
                </select>
                <input type="number" min="1" value={l.qty} onChange={(e) => updateLine(idx, "qty", Number(e.target.value))} className="input w-24" />
                <button onClick={() => removeLine(idx)} className="text-slate-300 hover:text-red-500"><X size={15} /></button>
              </div>
            ))}
          </div>
        </div>
        {error && <div className="text-[12.5px] text-red-600 flex items-center gap-1.5"><AlertTriangle size={13} />{error}</div>}
        <button onClick={submit} className="text-[12.5px] px-3.5 py-2 rounded-lg bg-slate-900 text-white hover:bg-slate-800">Issue stock</button>
      </div>

      <DataTable
        columns={[
          { key: "sonNo", label: "SON No." },
          { key: "dept", label: "Department" },
          { key: "issuedTo", label: "Issued to" },
          { key: "date", label: "Date" },
          { key: "status", label: "Status", render: (s) => <Badge status={s.status} /> },
        ]}
        rows={stockOuts}
        empty="No stock issued yet"
      />
    </div>
  );
}
