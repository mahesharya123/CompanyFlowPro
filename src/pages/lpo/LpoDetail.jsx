import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useApp } from "../../context/AppContext";
import Badge from "../../components/Badge";
import { fmt } from "../../utils";
import { ArrowLeft } from "lucide-react";

export default function LpoDetail() {
  const { lpoNo } = useParams();
  const navigate = useNavigate();
  const { lpos, items } = useApp();
  const lpo = lpos.find((l) => l.lpoNo === lpoNo);
  if (!lpo) return <div className="text-slate-500 text-[13px]">LPO not found.</div>;
  const total = lpo.lines.reduce((s, l) => s + l.qty * l.price, 0);

  return (
    <div className="max-w-3xl">
      <button onClick={() => navigate(-1)} className="flex items-center gap-1 text-[12.5px] text-slate-500 hover:text-slate-800 mb-3"><ArrowLeft size={14} /> Back</button>
      <div className="flex items-center gap-2 mb-1">
        <h1 className="text-lg font-semibold text-slate-900">{lpo.lpoNo}</h1>
        <Badge status={lpo.status} />
      </div>
      <p className="text-[13px] text-slate-500 mb-4">From {lpo.reqNo} · Supplier: {lpo.supplier} · Issued {lpo.date}</p>

      <div className="bg-white rounded-xl border border-slate-200 p-4">
        <table className="w-full text-[13px]">
          <thead className="text-slate-500 text-[12px] border-b border-slate-100">
            <tr><th className="text-left py-1.5 font-medium">Item</th><th className="text-right py-1.5 font-medium">Ordered</th><th className="text-right py-1.5 font-medium">Received</th><th className="text-right py-1.5 font-medium">Price</th><th className="text-right py-1.5 font-medium">Total</th></tr>
          </thead>
          <tbody>
            {lpo.lines.map((l, i) => {
              const item = items.find((it) => it.id === l.itemId);
              return (
                <tr key={i} className="border-b border-slate-50">
                  <td className="py-1.5 text-slate-700">{item?.name || l.itemId}</td>
                  <td className="py-1.5 text-right text-slate-600">{l.qty}</td>
                  <td className="py-1.5 text-right text-slate-600">{l.received || 0}</td>
                  <td className="py-1.5 text-right text-slate-600">{fmt(l.price)}</td>
                  <td className="py-1.5 text-right text-slate-600">{fmt(l.qty * l.price)}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
        <div className="flex justify-between font-semibold text-slate-900 text-[14px] border-t border-slate-100 pt-2 mt-2">
          <span>Grand total</span><span>{fmt(total)}</span>
        </div>
      </div>
    </div>
  );
}
