import React, { useState } from "react";
import { useApp } from "../../context/AppContext";
import PageHeader from "../../components/PageHeader";
import DataTable from "../../components/DataTable";
import Badge from "../../components/Badge";
import Modal from "../../components/Modal";
import { fmt } from "../../utils";
import { Plus } from "lucide-react";

export default function Suppliers() {
  const { suppliers, lpos, addSupplier } = useApp();
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState(null);
  const [form, setForm] = useState({ name: "", contact: "", phone: "", email: "", city: "" });

  function submit() {
    if (!form.name.trim()) return;
    addSupplier(form);
    setForm({ name: "", contact: "", phone: "", email: "", city: "" });
    setOpen(false);
  }

  const supplierLpos = selected ? lpos.filter((l) => l.supplier === selected.name) : [];

  return (
    <div>
      <PageHeader title="Suppliers" subtitle="Supplier master and purchase history"
        action={<button onClick={() => setOpen(true)} className="flex items-center gap-1.5 bg-slate-900 text-white text-[13px] px-3.5 py-2 rounded-lg hover:bg-slate-800"><Plus size={15} /> New supplier</button>}
      />
      <DataTable
        columns={[
          { key: "id", label: "Code" },
          { key: "name", label: "Name" },
          { key: "contact", label: "Contact" },
          { key: "phone", label: "Phone" },
          { key: "city", label: "City" },
          { key: "status", label: "Status", render: (s) => <Badge status={s.status} /> },
        ]}
        rows={suppliers}
        onRowClick={(s) => setSelected(s)}
      />
      {open && (
        <Modal title="New supplier" onClose={() => setOpen(false)} footer={<>
          <button onClick={() => setOpen(false)} className="px-3.5 py-2 text-[13px] rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50">Cancel</button>
          <button onClick={submit} className="px-3.5 py-2 text-[13px] rounded-lg bg-slate-900 text-white hover:bg-slate-800">Save supplier</button>
        </>}>
          <div className="grid grid-cols-2 gap-3">
            <LField label="Supplier name" value={form.name} onChange={(v) => setForm({ ...form, name: v })} />
            <LField label="Contact person" value={form.contact} onChange={(v) => setForm({ ...form, contact: v })} />
            <LField label="Phone" value={form.phone} onChange={(v) => setForm({ ...form, phone: v })} />
            <LField label="Email" value={form.email} onChange={(v) => setForm({ ...form, email: v })} />
            <LField label="City" value={form.city} onChange={(v) => setForm({ ...form, city: v })} />
          </div>
        </Modal>
      )}
      {selected && (
        <Modal title={selected.name} onClose={() => setSelected(null)}>
          <div className="grid grid-cols-2 gap-3 text-[13px] mb-4">
            <Info label="Contact" value={selected.contact} />
            <Info label="Phone" value={selected.phone} />
            <Info label="Email" value={selected.email} />
            <Info label="City" value={selected.city} />
          </div>
          <div className="grid grid-cols-3 gap-2 mb-4">
            <Stat label="Total LPOs" value={supplierLpos.length} />
            <Stat label="Pending" value={supplierLpos.filter((l) => l.status !== "Fully Received").length} />
            <Stat label="Total value" value={fmt(supplierLpos.reduce((s, l) => s + l.lines.reduce((a, x) => a + x.qty * x.price, 0), 0))} />
          </div>
          <div className="text-[12.5px] font-medium text-slate-700 mb-2">Purchase history</div>
          <DataTable
            columns={[{ key: "lpoNo", label: "LPO" }, { key: "status", label: "Status", render: (l) => <Badge status={l.status} /> }]}
            rows={supplierLpos} empty="No purchase orders with this supplier yet"
          />
        </Modal>
      )}
    </div>
  );
}

function LField({ label, value, onChange }) {
  return <div><label className="text-[12px] text-slate-500">{label}</label><input value={value} onChange={(e) => onChange(e.target.value)} className="input mt-1" /></div>;
}
function Info({ label, value }) { return <div><div className="text-[11.5px] text-slate-400">{label}</div><div className="text-slate-700">{value || "—"}</div></div>; }
function Stat({ label, value }) { return <div className="bg-slate-50 rounded-lg p-2.5 text-center"><div className="text-[11px] text-slate-500">{label}</div><div className="text-[14px] font-semibold text-slate-800">{value}</div></div>; }
