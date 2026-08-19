import React, { useState } from "react";
import { useApp } from "../../context/AppContext";
import PageHeader from "../../components/PageHeader";
import DataTable from "../../components/DataTable";
import Badge from "../../components/Badge";
import Modal from "../../components/Modal";
import { Plus } from "lucide-react";

export default function Departments() {
  const { departments, addDepartment } = useApp();
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ name: "", head: "", description: "" });

  function submit() {
    if (!form.name.trim()) return;
    addDepartment(form);
    setForm({ name: "", head: "", description: "" });
    setOpen(false);
  }

  return (
    <div>
      <PageHeader title="Departments" subtitle="Departments linked to users and requisitions"
        action={<button onClick={() => setOpen(true)} className="flex items-center gap-1.5 bg-slate-900 text-white text-[13px] px-3.5 py-2 rounded-lg hover:bg-slate-800"><Plus size={15} /> New department</button>}
      />
      <DataTable
        columns={[
          { key: "id", label: "ID" },
          { key: "name", label: "Name" },
          { key: "head", label: "Department head" },
          { key: "status", label: "Status", render: (d) => <Badge status={d.status} /> },
        ]}
        rows={departments}
      />
      {open && (
        <Modal title="New department" onClose={() => setOpen(false)} footer={<>
          <button onClick={() => setOpen(false)} className="px-3.5 py-2 text-[13px] rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50">Cancel</button>
          <button onClick={submit} className="px-3.5 py-2 text-[13px] rounded-lg bg-slate-900 text-white hover:bg-slate-800">Save</button>
        </>}>
          <div className="space-y-3">
            <div><label className="text-[12px] text-slate-500">Department name</label><input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="input mt-1" /></div>
            <div><label className="text-[12px] text-slate-500">Department head</label><input value={form.head} onChange={(e) => setForm({ ...form, head: e.target.value })} className="input mt-1" /></div>
            <div><label className="text-[12px] text-slate-500">Description</label><input value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="input mt-1" /></div>
          </div>
        </Modal>
      )}
    </div>
  );
}
