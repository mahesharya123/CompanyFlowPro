import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useApp } from "../context/AppContext";
import {
  LayoutDashboard, FileText, CheckSquare, ShoppingCart, PackageCheck, Boxes,
  PackageMinus, Package, Truck, Building2, Users, ShieldCheck, BarChart3,
  ClipboardList, Settings, LogOut, Check, Bell,
} from "lucide-react";

const NAV = {
  dashboard: { to: "/", label: "Dashboard", icon: LayoutDashboard },
  requisitions: { to: "/requisitions", label: "Requisitions", icon: FileText },
  approvals: { to: "/approvals", label: "Pending Approvals", icon: CheckSquare },
  lpo: { to: "/purchase-orders", label: "Purchase Orders / LPO", icon: ShoppingCart },
  grn: { to: "/goods-received", label: "Goods Received / GRN", icon: PackageCheck },
  stock: { to: "/stock", label: "Stock", icon: Boxes },
  stockout: { to: "/stock-out", label: "Stock Out", icon: PackageMinus },
  items: { to: "/items", label: "Items", icon: Package },
  suppliers: { to: "/suppliers", label: "Suppliers", icon: Truck },
  departments: { to: "/departments", label: "Departments", icon: Building2 },
  reports: { to: "/reports", label: "Reports", icon: BarChart3 },
  users: { to: "/users", label: "Users", icon: Users },
  roles: { to: "/roles", label: "Roles & Permissions", icon: ShieldCheck },
  audit: { to: "/audit-log", label: "Audit Log", icon: ClipboardList },
  settings: { to: "/settings", label: "Settings", icon: Settings },
};

const NAV_BY_ROLE = {
  "Super Admin": {
    groups: [
      { label: "", items: ["dashboard"] },
      { label: "PROCUREMENT", items: ["requisitions", "approvals", "lpo"] },
      { label: "INVENTORY", items: ["grn", "stock", "stockout"] },
      { label: "MASTERS", items: ["items", "suppliers", "departments"] },
      { label: "REPORTS", items: ["reports"] },
      { label: "ADMINISTRATION", items: ["users", "roles", "audit", "settings"] },
    ],
  },
  "Requester": { groups: [{ label: "", items: ["dashboard"] }, { label: "PROCUREMENT", items: ["requisitions"] }] },
  "General Manager": { groups: [{ label: "", items: ["dashboard"] }, { label: "PROCUREMENT", items: ["approvals", "requisitions"] }, { label: "REPORTS", items: ["reports"] }] },
  "Procurement Officer": { groups: [{ label: "", items: ["dashboard"] }, { label: "PROCUREMENT", items: ["requisitions", "lpo"] }, { label: "MASTERS", items: ["suppliers"] }, { label: "REPORTS", items: ["reports"] }] },
  "Storekeeper": { groups: [{ label: "", items: ["dashboard"] }, { label: "INVENTORY", items: ["grn", "stock", "stockout"] }, { label: "MASTERS", items: ["items"] }] },
  "Management": { groups: [{ label: "", items: ["dashboard"] }, { label: "REPORTS", items: ["reports"] }] },
};

export default function AppLayout({ children }) {
  const { role, currentUser, logout, toast, kpis } = useApp();
  const navigate = useNavigate();
  const config = NAV_BY_ROLE[role] || NAV_BY_ROLE["Requester"];

  function handleLogout() {
    logout();
    navigate("/login");
  }

  return (
    <div className="min-h-screen flex bg-[#eef1f6]">
      {/* Sidebar */}
      <div className="w-60 bg-[#0f1b33] text-slate-300 flex flex-col shrink-0">
        <div className="px-5 py-5 text-white font-semibold text-[15px] tracking-tight border-b border-white/10">
          Company Flow
        </div>
        <nav className="flex-1 py-3 overflow-y-auto">
          {config.groups.map((g, gi) => (
            <div key={gi} className="mb-1">
              {g.label && <div className="px-5 pt-3 pb-1 text-[10.5px] font-semibold tracking-wider text-slate-500">{g.label}</div>}
              {g.items.map((key) => {
                const n = NAV[key];
                const Icon = n.icon;
                return (
                  <NavLink key={key} to={n.to} end={n.to === "/"}
                    className={({ isActive }) => `w-full flex items-center gap-2.5 px-5 py-2.5 text-[13px] transition-colors ${
                      isActive ? "bg-white/10 text-white border-r-2 border-teal-400" : "hover:bg-white/5 hover:text-white"
                    }`}>
                    <Icon size={16} />
                    {n.label}
                    {key === "approvals" && kpis.pending > 0 && (
                      <span className="ml-auto bg-amber-400 text-amber-950 text-[10px] font-bold rounded-full px-1.5 py-0.5">{kpis.pending}</span>
                    )}
                  </NavLink>
                );
              })}
            </div>
          ))}
        </nav>
        <div className="px-5 py-4 border-t border-white/10">
          <div className="text-[12.5px] text-white font-medium">{currentUser?.name}</div>
          <div className="text-[11px] text-slate-500">{role}</div>
          <button onClick={handleLogout} className="mt-2 flex items-center gap-1.5 text-[12px] text-slate-400 hover:text-white">
            <LogOut size={13} /> Switch role
          </button>
        </div>
      </div>

      {/* Main */}
      <div className="flex-1 min-w-0">
        <div className="h-14 bg-white border-b border-slate-200 flex items-center justify-between px-6 sticky top-0 z-10">
          <div className="text-[13px] text-slate-400">Company Flow / <span className="text-slate-700 font-medium">{role}</span></div>
          <div className="flex items-center gap-4">
            <Bell size={17} className="text-slate-400" />
            <div className="w-7 h-7 rounded-full bg-slate-800 text-white text-[11px] flex items-center justify-center font-medium">
              {currentUser?.name?.split(" ").map((p) => p[0]).slice(0, 2).join("")}
            </div>
          </div>
        </div>
        <div className="p-6 max-w-[1200px]">{children}</div>
      </div>

      {toast && (
        <div className="fixed top-4 right-4 z-50 bg-slate-900 text-white text-[13px] px-3.5 py-2 rounded-lg shadow-lg flex items-center gap-2">
          <Check size={14} className="text-teal-400" /> {toast}
        </div>
      )}
    </div>
  );
}
