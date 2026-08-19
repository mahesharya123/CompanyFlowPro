import React from "react";
import { useNavigate } from "react-router-dom";
import { useApp } from "../../context/AppContext";
import PageHeader from "../../components/PageHeader";
import { fmt } from "../../utils";
import { ChevronRight } from "lucide-react";

export default function Approvals() {
  const { requisitions } = useApp();
  const navigate = useNavigate();
  const pending = requisitions.filter((r) => r.status === "Pending Approval");

  return (
    <div>
      <PageHeader title="Pending approvals" subtitle="Requisitions waiting on your decision" />
      {pending.length === 0 && (
        <div className="text-[13px] text-slate-400 bg-white rounded-xl border border-slate-200 p-8 text-center">Nothing waiting on approval right now.</div>
      )}
      <div className="space-y-3">
        {pending.map((r) => {
          const total = r.lines.reduce((s, l) => s + l.qty * l.price, 0);
          return (
            <button key={r.reqNo} onClick={() => navigate(`/requisitions/${r.reqNo}`)}
              className="w-full text-left bg-white rounded-xl border border-slate-200 p-4 hover:border-slate-300 flex items-center justify-between">
              <div>
                <div className="font-medium text-slate-800 text-[14px]">{r.reqNo} <span className="text-slate-400 font-normal">· {r.dept}</span></div>
                <div className="text-[12.5px] text-slate-500 mt-0.5">Requested by {r.requester} · {r.priority} priority · {r.purpose}</div>
              </div>
              <div className="flex items-center gap-3">
                <div className="text-[14px] font-semibold text-slate-800">{fmt(total)}</div>
                <ChevronRight size={16} className="text-slate-300" />
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
