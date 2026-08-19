import React from "react";
import { useNavigate } from "react-router-dom";
import { useApp } from "../../context/AppContext";
import PageHeader from "../../components/PageHeader";
import KpiCard from "../../components/KpiCard";
import Badge from "../../components/Badge";
import DataTable from "../../components/DataTable";
import { fmt, lineTotal } from "../../utils";

export default function Dashboard() {
  const { role, currentUser, kpis, requisitions, lpos, items, stockOuts, grns } = useApp();
  const navigate = useNavigate();

  const myReqs = requisitions.filter((r) => r.requester === currentUser?.name);

  const kpiCards = {
    "Super Admin": [
      { label: "Total requisitions", value: kpis.totalReq, tone: "slate", to: "/requisitions" },
      { label: "Pending approval", value: kpis.pending, tone: "amber", to: "/approvals" },
      { label: "Total LPOs", value: kpis.totalLpo, tone: "indigo", to: "/purchase-orders" },
      { label: "Goods received", value: kpis.goodsReceived, tone: "teal", to: "/goods-received" },
      { label: "Stock out", value: kpis.stockOutCount, tone: "blue", to: "/stock-out" },
      { label: "Low stock items", value: kpis.lowStock, tone: "red", to: "/stock" },
    ],
    "General Manager": [
      { label: "Pending my approval", value: kpis.pending, tone: "amber", to: "/approvals" },
      { label: "Approved this month", value: kpis.approved, tone: "blue", to: "/requisitions" },
      { label: "Rejected", value: kpis.rejected, tone: "red", to: "/requisitions" },
    ],
    "Procurement Officer": [
      { label: "Approved · ready for LPO", value: requisitions.filter(r => r.status === "Approved").length, tone: "indigo", to: "/purchase-orders" },
      { label: "Pending LPOs", value: kpis.pendingLpo, tone: "amber", to: "/purchase-orders" },
      { label: "Total LPOs issued", value: kpis.totalLpo, tone: "slate", to: "/purchase-orders" },
    ],
    "Storekeeper": [
      { label: "Awaiting receipt", value: lpos.filter(l => l.status === "Issued" || l.status === "Partially Received").length, tone: "amber", to: "/goods-received" },
      { label: "Low stock items", value: kpis.lowStock, tone: "red", to: "/stock" },
      { label: "Stock out issued", value: kpis.stockOutCount, tone: "teal", to: "/stock-out" },
    ],
    "Management": [
      { label: "Total requisitions", value: kpis.totalReq, tone: "slate", to: "/reports" },
      { label: "Total purchase orders", value: kpis.totalLpo, tone: "indigo", to: "/reports" },
      { label: "Low stock items", value: kpis.lowStock, tone: "red", to: "/reports" },
    ],
    "Requester": [
      { label: "My requisitions", value: myReqs.length, tone: "slate", to: "/requisitions" },
      { label: "Pending approval", value: myReqs.filter(r => r.status === "Pending Approval").length, tone: "amber", to: "/requisitions" },
      { label: "Approved", value: myReqs.filter(r => ["Approved", "LPO Created", "Completed", "Partially Received"].includes(r.status)).length, tone: "blue", to: "/requisitions" },
    ],
  };

  const cards = kpiCards[role] || kpiCards["Requester"];
  const lowStockItems = items.filter((i) => i.stock <= i.min);

  return (
    <div>
      <PageHeader title={`Welcome back, ${currentUser?.name?.split(" ")[0] || ""}`} subtitle={`${role} dashboard — overview of what needs your attention`} />

      <div className="grid grid-cols-3 gap-3 mb-6">
        {cards.map((c) => <KpiCard key={c.label} {...c} onClick={() => navigate(c.to)} />)}
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="bg-white rounded-xl border border-slate-200 p-4">
          <div className="text-[13px] font-medium text-slate-700 mb-3">
            {role === "Requester" ? "My recent requisitions" : "Recent requisitions"}
          </div>
          <DataTable
            columns={[
              { key: "reqNo", label: "Req No." },
              { key: "dept", label: "Dept" },
              { key: "amount", label: "Amount", align: "right", render: (r) => fmt(lineTotal(r.lines)) },
              { key: "status", label: "Status", render: (r) => <Badge status={r.status} /> },
            ]}
            rows={(role === "Requester" ? myReqs : requisitions).slice(-6).reverse()}
            onRowClick={(r) => navigate(`/requisitions/${r.reqNo}`)}
          />
        </div>
        <div className="bg-white rounded-xl border border-slate-200 p-4">
          <div className="text-[13px] font-medium text-slate-700 mb-3">Low stock items</div>
          <DataTable
            columns={[
              { key: "name", label: "Item" },
              { key: "code", label: "Code", render: (i) => i.id },
              { key: "stock", label: "Stock", render: (i) => `${i.stock} / min ${i.min}` },
              { key: "status", label: "Status", render: () => <Badge status="Low Stock" /> },
            ]}
            rows={lowStockItems}
            empty="All items healthy"
          />
        </div>
      </div>
    </div>
  );
}
