const tones = {
  slate: "bg-white border-slate-200 text-slate-900",
  amber: "bg-amber-50 border-amber-100 text-amber-800",
  blue: "bg-blue-50 border-blue-100 text-blue-800",
  red: "bg-red-50 border-red-100 text-red-800",
  indigo: "bg-indigo-50 border-indigo-100 text-indigo-800",
  teal: "bg-teal-50 border-teal-100 text-teal-800",
};

export default function KpiCard({ label, value, tone = "slate", onClick }) {
  return (
    <button
      onClick={onClick}
      className={`text-left rounded-xl border p-4 transition-shadow hover:shadow-sm ${tones[tone]} ${onClick ? "cursor-pointer" : "cursor-default"}`}
    >
      <div className="text-[12px] opacity-70">{label}</div>
      <div className="text-2xl font-semibold mt-1">{value}</div>
    </button>
  );
}
