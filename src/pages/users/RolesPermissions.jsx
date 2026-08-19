import React from "react";
import PageHeader from "../../components/PageHeader";
import { roleList } from "../../data/seed";
import { Check, X } from "lucide-react";

const PERMS = ["Create requisition", "Approve requisition", "Create LPO", "Create GRN", "Issue stock out", "Manage masters", "Manage users", "View reports"];

const MATRIX = {
  "Super Admin": [1, 1, 1, 1, 1, 1, 1, 1],
  "Requester": [1, 0, 0, 0, 0, 0, 0, 0],
  "General Manager": [0, 1, 0, 0, 0, 0, 0, 1],
  "Procurement Officer": [0, 0, 1, 0, 0, 0, 0, 1],
  "Storekeeper": [0, 0, 0, 1, 1, 0, 0, 0],
  "Management": [0, 0, 0, 0, 0, 0, 0, 1],
};

export default function RolesPermissions() {
  return (
    <div>
      <PageHeader title="Roles & permissions" subtitle="What each role can do across the system" />
      <div className="bg-white rounded-xl border border-slate-200 overflow-x-auto">
        <table className="w-full text-[13px]">
          <thead className="bg-slate-50 text-slate-500 text-[12px]">
            <tr>
              <th className="text-left px-4 py-2.5 font-medium">Permission</th>
              {roleList.map((r) => <th key={r.role} className="px-3 py-2.5 font-medium text-center whitespace-nowrap">{r.role}</th>)}
            </tr>
          </thead>
          <tbody>
            {PERMS.map((perm, pi) => (
              <tr key={perm} className="border-t border-slate-100">
                <td className="px-4 py-2.5 text-slate-700">{perm}</td>
                {roleList.map((r) => (
                  <td key={r.role} className="px-3 py-2.5 text-center">
                    {MATRIX[r.role][pi] ? <Check size={15} className="inline text-teal-600" /> : <X size={15} className="inline text-slate-300" />}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
