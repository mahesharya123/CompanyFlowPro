import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useApp } from "../../context/AppContext";
import PageHeader from "../../components/PageHeader";
import DataTable from "../../components/DataTable";
import Badge from "../../components/Badge";
import { fmt, lineTotal } from "../../utils";
import { Plus, Search } from "lucide-react";

export default function RequisitionList() {
  const { requisitions, role, currentUser } = useApp();
  const navigate = useNavigate();
  const [q, setQ] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const scoped = role === "Requester" ? requisitions.filter((r) => r.requester === currentUser?.name) : requisitions;
  const filtered = scoped.filter((r) => {
    const matchesQ = !q || r.reqNo.toLowerCase().includes(q.toLowerCase()) || r.dept.toLowerCase().includes(q.toLowerCase());
    const matchesStatus = statusFilter === "All" || r.status === statusFilter;
    return matchesQ && matchesStatus;
  });

  const statuses = ["All", "Draft", "Pending Approval", "Approved", "Rejected", "Revision Required", "LPO Created", "Completed"];

  return (
    <div>
      <PageHeader
        title="Requisitions"
        subtitle="All requests raised across departments"
        action={
          <button onClick={() => navigate("/requisitions/new")} className="flex items-center gap-1.5 bg-slate-900 text-white text-[13px] px-3.5 py-2 rounded-lg hover:bg-slate-800">
            <Plus size={15} /> New requisition
          </button>
        }
      />

      <div className="flex items-center gap-2 mb-4">
        <div className="relative">
          <Search size={14} className="absolute left-2.5 top-2.5 text-slate-400" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search by req no. or department"
            className="pl-8 pr-3 py-1.5 border border-slate-200 rounded-lg text-[13px] w-64" />
        </div>
        <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="border border-slate-200 rounded-lg px-2.5 py-1.5 text-[13px]">
          {statuses.map((s) => <option key={s}>{s}</option>)}
        </select>
      </div>

      <DataTable
        columns={[
          { key: "reqNo", label: "Req No." },
          { key: "dept", label: "Department" },
          { key: "requester", label: "Requester" },
          { key: "priority", label: "Priority" },
          { key: "amount", label: "Amount", align: "right", render: (r) => fmt(lineTotal(r.lines)) },
          { key: "status", label: "Status", render: (r) => <Badge status={r.status} /> },
        ]}
        rows={filtered}
        onRowClick={(r) => navigate(`/requisitions/${r.reqNo}`)}
      />
    </div>
  );
}
