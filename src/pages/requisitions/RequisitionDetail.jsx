import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useApp } from "../../context/AppContext";
import Badge from "../../components/Badge";
import Timeline from "../../components/Timeline";
import { fmt } from "../../utils";
import { ArrowLeft, Check, XCircle, RotateCcw } from "lucide-react";

export default function RequisitionDetail() {
  const { reqNo } = useParams();
  const navigate = useNavigate();
  const { requisitions, items, role, approveReq, rejectReq, sendBackReq, generateLpo } = useApp();
  const req = requisitions.find((r) => r.reqNo === reqNo);
  const [comment, setComment] = useState("");
  const [showReject, setShowReject] = useState(false);

  if (!req) return <div className="text-slate-500 text-[13px]">Requisition not found.</div>;

  const subtotal = req.lines.reduce((s, l) => s + l.qty * l.price, 0);
  const tax = Math.round(subtotal * 0.09);
  const total = subtotal + tax;
  const canApprove = role === "General Manager" && req.status === "Pending Approval";
  const canGenerateLpo = (role === "Procurement Officer" || role === "Super Admin") && req.status === "Approved";

  return (
    <div className="max-w-4xl">
      <button onClick={() => navigate(-1)} className="flex items-center gap-1 text-[12.5px] text-slate-500 hover:text-slate-800 mb-3">
        <ArrowLeft size={14} /> Back
      </button>

      <div className="flex items-center justify-between mb-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-lg font-semibold text-slate-900">{req.reqNo}</h1>
            <Badge status={req.status} />
          </div>
          <p className="text-[13px] text-slate-500 mt-0.5">{req.dept} · Requested {req.date}</p>
        </div>
        {canGenerateLpo && (
          <button onClick={() => generateLpo(req.reqNo, "ABC Suppliers")} className="text-[13px] px-3.5 py-2 rounded-lg bg-slate-900 text-white hover:bg-slate-800">
            Generate LPO
          </button>
        )}
      </div>

      <div className="grid grid-cols-3 gap-4">
        <div className="col-span-2 space-y-4">
          <div className="bg-white rounded-xl border border-slate-200 p-4">
            <div className="grid grid-cols-2 gap-3 text-[13px] mb-4">
              <Info label="Requested by" value={req.requester} />
              <Info label="Employee ID" value={req.empId} />
              <Info label="Required date" value={req.requiredDate || "—"} />
              <Info label="Priority" value={req.priority} />
            </div>
            <div className="text-[12.5px] font-medium text-slate-700 mb-1">Purpose</div>
            <p className="text-[13px] text-slate-600 mb-4">{req.purpose}</p>

            <table className="w-full text-[13px]">
              <thead className="text-slate-500 text-[12px] border-b border-slate-100">
                <tr><th className="text-left py-1.5 font-medium">Item</th><th className="text-right py-1.5 font-medium">Qty</th><th className="text-right py-1.5 font-medium">Price</th><th className="text-right py-1.5 font-medium">Total</th></tr>
              </thead>
              <tbody>
                {req.lines.map((l, i) => {
                  const item = items.find((it) => it.id === l.itemId);
                  return (
                    <tr key={i} className="border-b border-slate-50">
                      <td className="py-1.5 text-slate-700">{item?.name || l.itemId}</td>
                      <td className="py-1.5 text-right text-slate-600">{l.qty}</td>
                      <td className="py-1.5 text-right text-slate-600">{fmt(l.price)}</td>
                      <td className="py-1.5 text-right text-slate-600">{fmt(l.qty * l.price)}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
            <div className="mt-3 space-y-1 text-[13px] border-t border-slate-100 pt-2">
              <div className="flex justify-between text-slate-500"><span>Subtotal</span><span>{fmt(subtotal)}</span></div>
              <div className="flex justify-between text-slate-500"><span>Tax / VAT</span><span>{fmt(tax)}</span></div>
              <div className="flex justify-between font-semibold text-slate-900"><span>Grand total</span><span>{fmt(total)}</span></div>
            </div>
          </div>

          {canApprove && (
            <div className="bg-white rounded-xl border border-slate-200 p-4">
              <div className="text-[12.5px] font-medium text-slate-700 mb-2">Approval action</div>
              <textarea value={comment} onChange={(e) => setComment(e.target.value)} placeholder="Add a comment (required for reject / send back)"
                className="input h-16 mb-3" />
              <div className="flex gap-2">
                <button onClick={() => approveReq(req.reqNo, comment)} className="flex items-center gap-1 text-[12.5px] px-3 py-1.5 rounded-lg bg-teal-600 text-white hover:bg-teal-700"><Check size={13} /> Approve</button>
                <button
                  onClick={() => { if (!comment.trim()) { setShowReject(true); return; } rejectReq(req.reqNo, comment); }}
                  className="flex items-center gap-1 text-[12.5px] px-3 py-1.5 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50"><XCircle size={13} /> Reject</button>
                <button
                  onClick={() => { if (!comment.trim()) { setShowReject(true); return; } sendBackReq(req.reqNo, comment); }}
                  className="flex items-center gap-1 text-[12.5px] px-3 py-1.5 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50"><RotateCcw size={13} /> Send back</button>
              </div>
              {showReject && <div className="text-[12px] text-red-600 mt-2">A comment is required to reject or send back a requisition.</div>}
            </div>
          )}
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-4 h-fit">
          <div className="text-[12.5px] font-medium text-slate-700 mb-3">Document history</div>
          <Timeline history={req.history} />
        </div>
      </div>
    </div>
  );
}

function Info({ label, value }) {
  return <div><div className="text-[11.5px] text-slate-400">{label}</div><div className="text-slate-700">{value}</div></div>;
}
