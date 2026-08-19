import React from "react";
import { useNavigate } from "react-router-dom";
import { useApp } from "../context/AppContext";
import { roleList } from "../data/seed";
import { ShieldCheck, FileText, CheckSquare, ShoppingCart, PackageCheck, BarChart3 } from "lucide-react";

const icons = {
  "Super Admin": ShieldCheck,
  "Requester": FileText,
  "General Manager": CheckSquare,
  "Procurement Officer": ShoppingCart,
  "Storekeeper": PackageCheck,
  "Management": BarChart3,
};

export default function Login() {
  const { login } = useApp();
  const navigate = useNavigate();

  function pick(role) {
    login(role);
    navigate("/");
  }

  return (
    <div className="min-h-screen bg-[#0f1b33] flex items-center justify-center p-6">
      <div className="w-full max-w-3xl">
        <div className="text-center mb-8">
          <div className="text-white text-2xl font-semibold tracking-tight">Company Flow</div>
          <p className="text-slate-400 text-[13px] mt-1.5">Requisition · Approval · Purchase · Receiving · Inventory · Issuance</p>
        </div>
        <div className="bg-white rounded-2xl p-6">
          <div className="text-[13px] font-medium text-slate-700 mb-1">Demo sign-in</div>
          <p className="text-[12.5px] text-slate-500 mb-4">Pick a role to explore the screens and permissions that role sees.</p>
          <div className="grid grid-cols-2 gap-3">
            {roleList.map(({ role, blurb }) => {
              const Icon = icons[role];
              return (
                <button key={role} onClick={() => pick(role)}
                  className="text-left border border-slate-200 rounded-xl p-4 hover:border-slate-900 hover:shadow-sm transition-all">
                  <div className="w-9 h-9 rounded-lg bg-slate-900 text-white flex items-center justify-center mb-2.5">
                    <Icon size={17} />
                  </div>
                  <div className="text-[13.5px] font-medium text-slate-800">{role}</div>
                  <div className="text-[12px] text-slate-500 mt-0.5">{blurb}</div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
