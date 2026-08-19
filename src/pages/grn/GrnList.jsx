import React, { useState } from "react";
import { useApp } from "../../context/AppContext";
import PageHeader from "../../components/PageHeader";
import DataTable from "../../components/DataTable";
import Badge from "../../components/Badge";

export default function GrnList() {
  const { lpos, grns, items, confirmGrn } = useApp();
  const awaiting = lpos.filter((l) => l.status === "Issued" || l.status === "Partially Received");
  const [open, setOpen] = useState(null);
  const [receiveQty, setReceiveQty] = useState({});
  const [deliveryNote, setDeliveryNote] = useState("");
  const [invoiceNo, setInvoiceNo] = useState("");

  function startReceive(lpo) {
    setOpen(lpo.lpoNo);
    const init = {};
    lpo.lines.forEach((l) => { init[l.itemId] = Math.max(0, l.qty - l.received); });
    setReceiveQty(init);
    setDeliveryNote("");
    setInvoiceNo("");
  }
  function confirm(lpo) {
    const receivedLines = lpo.lines.map((l) => ({ itemId: l.itemId, ordered: l.qty, accepted: Number(receiveQty[l.itemId] || 0) }));
    confirmGrn(lpo.lpoNo, receivedLines, { deliveryNote, invoiceNo });
    setOpen(null);
  }

  return (
    <div>
      <PageHeader title="Goods received" subtitle="Record deliveries against purchase orders — accepted quantities are added to stock automatically, partial deliveries are supported" />

      <div className="space-y-3 mb-6">
        {awaiting.map((lpo) => (
          <div key={lpo.lpoNo} className="bg-white rounded-xl border border-slate-200 p-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="font-medium text-slate-800 text-[14px]">{lpo.lpoNo} <span className="text-slate-400 font-normal">· {lpo.supplier}</span></div>
                <div className="text-[12.5px] text-slate-500">From {lpo.reqNo}</div>
              </div>
              <Badge status={lpo.status} />
            </div>

            {open === lpo.lpoNo ? (
              <div className="mt-3 space-y-3">
                <div className="grid grid-cols-2 gap-2">
                  <input value={deliveryNote} onChange={(e) => setDeliveryNote(e.target.value)} placeholder="Delivery note number" className="input" />
                  <input value={invoiceNo} onChange={(e) => setInvoiceNo(e.target.value)} placeholder="Invoice number" className="input" />
                </div>
                {lpo.lines.map((l) => {
                  const item = items.find((i) => i.id === l.itemId);
                  const remaining = l.qty - l.received;
                  return (
                    <div key={l.itemId} className="flex items-center justify-between text-[12.5px]">
                      <div className="text-slate-600">{item?.name} <span className="text-slate-400">· ordered {l.qty}, remaining {remaining}</span></div>
                      <input type="number" min="0" max={remaining} value={receiveQty[l.itemId] ?? 0}
                        onChange={(e) => setReceiveQty({ ...receiveQty, [l.itemId]: Math.min(Number(e.target.value), remaining) })}
                        className="input w-24 text-right" />
                    </div>
                  );
                })}
                <div className="flex gap-2 pt-1">
                  <button onClick={() => confirm(lpo)} className="text-[12.5px] px-3 py-1.5 rounded-lg bg-teal-600 text-white hover:bg-teal-700">Confirm receipt</button>
                  <button onClick={() => setOpen(null)} className="text-[12.5px] px-3 py-1.5 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50">Cancel</button>
                </div>
              </div>
            ) : (
              <button onClick={() => startReceive(lpo)} className="mt-3 text-[12.5px] px-3 py-1.5 rounded-lg bg-slate-900 text-white hover:bg-slate-800">Record GRN</button>
            )}
          </div>
        ))}
        {awaiting.length === 0 && <div className="text-[13px] text-slate-400 bg-white rounded-xl border border-slate-200 p-6 text-center">No deliveries awaiting receipt.</div>}
      </div>

      <DataTable
        columns={[
          { key: "grnNo", label: "GRN No." },
          { key: "lpoNo", label: "LPO" },
          { key: "date", label: "Date" },
          { key: "status", label: "Status", render: () => <Badge status="Confirmed" /> },
        ]}
        rows={grns}
        empty="No GRNs recorded yet"
      />
    </div>
  );
}
