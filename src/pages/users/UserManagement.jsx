import React, { useState } from "react";
import { useApp } from "../../context/AppContext";
import PageHeader from "../../components/PageHeader";
import DataTable from "../../components/DataTable";
import Badge from "../../components/Badge";
import Modal from "../../components/Modal";
import { roleList } from "../../data/seed";
import { Plus, Power } from "lucide-react";

export default function UserManagement() {
  const { users, departments, addUser, toggleUserStatus } = useApp();
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ name: "", empId: "", email: "", dept: departments[0]?.name || "", role: roleList[0].role });

  function submit() {
    if (!form.name.trim()) return;
    addUser(form);
    setForm({ name: "", empId: "", email: "", dept: departments[0]?.name || "", role: roleList[0].role });
    setOpen(false);
  }

  return (
    <div>
      <PageHeader title="Users" subtitle="Manage system users and their role assignments"
        action={<button onClick={() => setOpen(true)} className="flex items-center gap-1.5 bg-slate-900 text-white text-[13px] px-3.5 py-2 rounded-lg hover:bg-slate-800"><Plus size={15} /> New user</button>}
      />
      <DataTable
        columns={[
          { key: "name", label: "Name" },
          { key: "empId", label: "Employee ID" },
          { key: "email", label: "Email" },
          { key: "dept", label: "Department" },
          { key: "role", label: "Role" },
          { key: "status", label: "Status", render: (u) => <Badge status={u.status} /> },
          { key: "actions", label: "", render: (u) => (
            <button onClick={(e) => { e.stopPropagation(); toggleUserStatus(u.id); }} className="text-slate-400 hover:text-slate-700 flex items-center gap-1 text-[12px]">
              <Power size={13} /> {u.status === "Active" ? "Deactivate" : "Activate"}
            </button>
          ) },
        ]}
        rows={users}
      />
      {open && (
        <Modal title="New user" onClose={() => setOpen(false)} footer={<>
          <button onClick={() => setOpen(false)} className="px-3.5 py-2 text-[13px] rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50">Cancel</button>
          <button onClick={submit} className="px-3.5 py-2 text-[13px] rounded-lg bg-slate-900 text-white hover:bg-slate-800">Create user</button>
        </>}>
          <div className="grid grid-cols-2 gap-3">
            <div><label className="text-[12px] text-slate-500">Full name</label><input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="input mt-1" /></div>
            <div><label className="text-[12px] text-slate-500">Employee ID</label><input value={form.empId} onChange={(e) => setForm({ ...form, empId: e.target.value })} className="input mt-1" /></div>
            <div><label className="text-[12px] text-slate-500">Email</label><input value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="input mt-1" /></div>
            <div><label className="text-[12px] text-slate-500">Department</label>
              <select value={form.dept} onChange={(e) => setForm({ ...form, dept: e.target.value })} className="input mt-1">
                {departments.map((d) => <option key={d.id}>{d.name}</option>)}
              </select>
            </div>
            <div className="col-span-2"><label className="text-[12px] text-slate-500">Role</label>
              <select value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })} className="input mt-1">
                {roleList.map((r) => <option key={r.role}>{r.role}</option>)}
              </select>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}
