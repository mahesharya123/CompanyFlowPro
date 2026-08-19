import React, { useState } from "react";
import { useApp } from "../../context/AppContext";
import PageHeader from "../../components/PageHeader";
import DataTable from "../../components/DataTable";
import Badge from "../../components/Badge";
import Modal from "../../components/Modal";
import { fmt } from "../../utils";
import { Plus } from "lucide-react";

export default function Items() {
  const { items, addItem } = useApp();
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ name: "", category: "", unit: "PCS", price: "", min: "", reorder: "", stock: "" });

  function submit() {
    if (!form.name.trim()) return;
    addItem(form);
    setForm({ name: "", category: "", unit: "PCS", price: "", min: "", reorder: "", stock: "" });
    setOpen(false);
  }

  return (
    <div>
      <PageHeader title="Items" subtitle="Centralized item master used by requisitions, LPOs, GRNs and stock"
        action={<button onClick={() => setOpen(true)} className="flex items-center gap-1.5 bg-slate-900 text-white text-[13px] px-3.5 py-2 rounded-lg hover:bg-slate-800"><Plus size={15} /> New item</button>}
      />
      <DataTable
        columns={[
          { key: "id", label: "Code" },
          { key: "name", label: "Name" },
          { key: "category", label: "Category" },
          { key: "unit", label: "Unit" },
          { key: "price", label: "Default price", align: "right", render: (i) => fmt(i.price) },
          { key: "min", label: "Min. stock", align: "right" },
          { key: "stock", label: "Current stock", align: "right" },
          { key: "status", label: "Status", render: (i) => <Badge status={i.status} /> },
        ]}
        rows={items}
      />
      {open && (
        <Modal title="New item" onClose={() => setOpen(false)} footer={<>
          <button onClick={() => setOpen(false)} className="px-3.5 py-2 text-[13px] rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50">Cancel</button>
          <button onClick={submit} className="px-3.5 py-2 text-[13px] rounded-lg bg-slate-900 text-white hover:bg-slate-800">Save item</button>
        </>}>
          <div className="grid grid-cols-2 gap-3">
            <LField label="Item name" value={form.name} onChange={(v) => setForm({ ...form, name: v })} />
            <LField label="Category" value={form.category} onChange={(v) => setForm({ ...form, category: v })} />
            <LField label="Unit" value={form.unit} onChange={(v) => setForm({ ...form, unit: v })} />
            <LField label="Default price" type="number" value={form.price} onChange={(v) => setForm({ ...form, price: v })} />
            <LField label="Minimum stock" type="number" value={form.min} onChange={(v) => setForm({ ...form, min: v })} />
            <LField label="Reorder level" type="number" value={form.reorder} onChange={(v) => setForm({ ...form, reorder: v })} />
            <LField label="Opening stock" type="number" value={form.stock} onChange={(v) => setForm({ ...form, stock: v })} />
          </div>
        </Modal>
      )}
    </div>
  );
}

function LField({ label, value, onChange, type = "text" }) {
  return (
    <div>
      <label className="text-[12px] text-slate-500">{label}</label>
      <input type={type} value={value} onChange={(e) => onChange(e.target.value)} className="input mt-1" />
    </div>
  );
}
