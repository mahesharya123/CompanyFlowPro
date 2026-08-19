const tones = {
  "Draft": "bg-slate-100 text-slate-600",
  "Pending Approval": "bg-amber-100 text-amber-700",
  "Approved": "bg-blue-100 text-blue-700",
  "Rejected": "bg-red-100 text-red-700",
  "Revision Required": "bg-orange-100 text-orange-700",
  "LPO Created": "bg-indigo-100 text-indigo-700",
  "Issued": "bg-indigo-100 text-indigo-700",
  "Partially Received": "bg-amber-100 text-amber-700",
  "Fully Received": "bg-teal-100 text-teal-700",
  "Completed": "bg-emerald-100 text-emerald-700",
  "Active": "bg-emerald-100 text-emerald-700",
  "Inactive": "bg-slate-100 text-slate-500",
  "Confirmed": "bg-emerald-100 text-emerald-700",
  "In Stock": "bg-emerald-100 text-emerald-700",
  "Low Stock": "bg-amber-100 text-amber-700",
  "Out of Stock": "bg-red-100 text-red-700",
};

export default function Badge({ status }) {
  return (
    <span className={`px-2 py-0.5 rounded-full text-xs font-medium whitespace-nowrap ${tones[status] || "bg-slate-100 text-slate-600"}`}>
      {status}
    </span>
  );
}
