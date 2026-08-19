import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useApp } from "../../context/AppContext";
import PageHeader from "../../components/PageHeader";
import { fmt, today } from "../../utils";
import { departments as seedDepartments } from "../../data/seed";
import { Plus, X, AlertTriangle, Paperclip } from "lucide-react";

export default function NewRequisition() {
  const { items, currentUser, departments, createRequisition, saveDraftRequisition } = useApp();
  const navigate = useNavigate();

  const [dept, setDept] = useState(departments[0]?.name || "IT");
  const [requiredDate, setRequiredDate] = useState("");
  const [priority, setPriority] = useState("Normal");
  const [purpose, setPurpose] = useState("");
  const [remarks, setRemarks] = useState("");
  const [lines, setLines] = useState([{ itemId: items[0].id, qty: 1, price: items[0].price }]);
  const [attachment, setAttachment] = useState("");
  const [error, setError] = useState("");

  function updateLine(idx, field, value) {
    setLines(lines.map((l, i) => {
      if (i !== idx) return l;
      if (field === "itemId") { const it = items.find((x) => x.id === value); return { ...l, itemId: value, price: it.price }; }
      return { ...l, [field]: value };
    }));
  }
  function addLine() { setLines([...lines, { itemId: items[0].id, qty: 1, price: items[0].price }]); }
  function removeLine(idx) { setLines(lines.filter((_, i) => i !== idx)); }

  const subtotal = lines.reduce((s, l) => s + Number(l.qty || 0) * Number(l.price || 0), 0);
  const tax = Math.round(subtotal * 0.09);
  const total = subtotal + tax;

  function buildData() {
    return {
      dept, requester: currentUser?.name || "Guest", empId: currentUser?.empId || "-",
      date: today(), requiredDate, priority, purpose, remarks, lines, attachment,
    };
  }

  function submit() {
    if (lines.some((l) => !l.qty || l.qty <= 0)) { setError("Every line needs a quantity greater than 0"); return; }
    if (!purpose.trim()) { setError("Purpose is required"); return; }
    const reqNo = createRequisition(buildData());
    navigate(`/requisitions/${reqNo}`);
  }
  function saveDraft() {
    const reqNo = saveDraftRequisition(buildData());
    navigate(`/requisitions/${reqNo}`);
  }

  return (
    <div className="max-w-3xl">
      <PageHeader title="New requisition" subtitle="Raise a request for items — every field below feeds the approval and purchase stages downstream" />

      <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-5">
        <div>
          <div className="text-[12.5px] font-medium text-slate-700 mb-2">Requisition header</div>
          <div className="grid grid-cols-2 gap-3">
            <Field label="Department">
              <select value={dept} onChange={(e) => setDept(e.target.value)} className="input">
                {departments.map((d) => <option key={d.id}>{d.name}</option>)}
              </select>
            </Field>
            <Field label="Requested by">
              <input value={currentUser?.name || ""} disabled className="input bg-slate-50 text-slate-500" />
            </Field>
            <Field label="Required date">
              <input type="date" value={requiredDate} onChange={(e) => setRequiredDate(e.target.value)} className="input" />
            </Field>
            <Field label="Priority">
              <select value={priority} onChange={(e) => setPriority(e.target.value)} className="input">
                <option>Normal</option><option>Urgent</option><option>Emergency</option>
              </select>
            </Field>
            <Field label="Purpose" full>
              <input value={purpose} onChange={(e) => setPurpose(e.target.value)} placeholder="Why is this needed?" className="input" />
            </Field>
            <Field label="Remarks" full>
              <input value={remarks} onChange={(e) => setRemarks(e.target.value)} placeholder="Optional notes" className="input" />
            </Field>
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between mb-1.5">
            <div className="text-[12.5px] font-medium text-slate-700">Items</div>
            <button onClick={addLine} className="text-[12px] text-indigo-600 flex items-center gap-1 hover:underline"><Plus size={13} /> Add item</button>
          </div>
          <div className="space-y-2">
            {lines.map((l, idx) => (
              <div key={idx} className="flex items-center gap-2">
                <select value={l.itemId} onChange={(e) => updateLine(idx, "itemId", e.target.value)} className="input flex-1">
                  {items.map((it) => <option key={it.id} value={it.id}>{it.name} ({it.id})</option>)}
                </select>
                <input type="number" min="1" value={l.qty} onChange={(e) => updateLine(idx, "qty", Number(e.target.value))} className="input w-20" placeholder="Qty" />
                <div className="w-28 text-right text-[13px] text-slate-500">{fmt(l.qty * l.price)}</div>
                <button onClick={() => removeLine(idx)} className="text-slate-300 hover:text-red-500"><X size={15} /></button>
              </div>
            ))}
          </div>
        </div>

        <div className="border-t border-slate-100 pt-3 space-y-1 text-[13px]">
          <div className="flex justify-between text-slate-500"><span>Subtotal</span><span>{fmt(subtotal)}</span></div>
          <div className="flex justify-between text-slate-500"><span>Tax / VAT (9%)</span><span>{fmt(tax)}</span></div>
          <div className="flex justify-between font-semibold text-slate-900 text-[14px]"><span>Grand total</span><span>{fmt(total)}</span></div>
        </div>

        <div>
          <div className="text-[12.5px] font-medium text-slate-700 mb-1.5">Attachments</div>
          <label className="flex items-center gap-2 text-[12.5px] text-slate-500 border border-dashed border-slate-300 rounded-lg px-3 py-2.5 cursor-pointer hover:bg-slate-50">
            <Paperclip size={14} />
            {attachment || "Attach quotation, spec sheet, or supporting document (demo only, not uploaded)"}
            <input type="file" className="hidden" onChange={(e) => setAttachment(e.target.files[0]?.name || "")} />
          </label>
        </div>

        {error && <div className="text-[12.5px] text-red-600 flex items-center gap-1.5"><AlertTriangle size={13} />{error}</div>}

        <div className="flex justify-end gap-2 pt-2 border-t border-slate-100">
          <button onClick={() => navigate("/requisitions")} className="px-3.5 py-2 text-[13px] rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50">Cancel</button>
          <button onClick={saveDraft} className="px-3.5 py-2 text-[13px] rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50">Save draft</button>
          <button onClick={submit} className="px-3.5 py-2 text-[13px] rounded-lg bg-slate-900 text-white hover:bg-slate-800">Submit for approval</button>
        </div>
      </div>
    </div>
  );
}

function Field({ label, children, full }) {
  return (
    <div className={full ? "col-span-2" : ""}>
      <label className="text-[12px] text-slate-500">{label}</label>
      <div className="mt-1">{children}</div>
    </div>
  );
}
