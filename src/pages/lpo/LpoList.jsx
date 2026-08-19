import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useApp } from "../../context/AppContext";
import PageHeader from "../../components/PageHeader";
import DataTable from "../../components/DataTable";
import Badge from "../../components/Badge";
import { fmt } from "../../utils";
import { ArrowRight } from "lucide-react";

export default function LpoList() {
  const { requisitions, lpos, suppliers, generateLpo } = useApp();
  const navigate = useNavigate();
  const approvedReqs = requisitions.filter((r) => r.status === "Approved");
  const [supplierPick, setSupplierPick] = useState({});

  return (
    <div>
      <PageHeader title="Purchase orders" subtitle="Generate LPOs from approved requisitions — items and quantities are copied automatically" />

      {approvedReqs.length > 0 && (
        <div className="bg-indigo-50 border border-indigo-100 rounded-xl p-4 space-y-2.5 mb-6">
          <div className="text-[13px] font-medium text-indigo-800">Approved · ready for LPO</div>
          {approvedReqs.map((r) => (
            <div key={r.reqNo} className="flex items-center justify-between bg-white rounded-lg px-3 py-2 border border-indigo-100">
              <div className="text-[13px] text-slate-700">{r.reqNo} <span className="text-slate-400">· {r.dept}</span></div>
              <div className="flex items-center gap-2">
                <select value={supplierPick[r.reqNo] || suppliers[0]?.name} onChange={(e) => setSupplierPick({ ...supplierPick, [r.reqNo]: e.target.value })} className="input w-44">
                  {suppliers.map((s) => <option key={s.id}>{s.name}</option>)}
                </select>
                <button onClick={() => { const lpoNo = generateLpo(r.reqNo, supplierPick[r.reqNo] || suppliers[0]?.name); navigate(`/purchase-orders/${lpoNo}`); }}
                  className="flex items-center gap-1 text-[12.5px] px-3 py-1.5 rounded-lg bg-slate-900 text-white hover:bg-slate-800 whitespace-nowrap">
                  Generate LPO <ArrowRight size={13} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      <DataTable
        columns={[
          { key: "lpoNo", label: "LPO No." },
          { key: "reqNo", label: "From req." },
          { key: "supplier", label: "Supplier" },
          { key: "amount", label: "Amount", align: "right", render: (l) => fmt(l.lines.reduce((s, x) => s + x.qty * x.price, 0)) },
          { key: "status", label: "Status", render: (l) => <Badge status={l.status} /> },
        ]}
        rows={lpos}
        onRowClick={(l) => navigate(`/purchase-orders/${l.lpoNo}`)}
        empty="No purchase orders yet"
      />
    </div>
  );
}
