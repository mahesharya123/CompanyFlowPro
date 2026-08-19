import React from "react";
import PageHeader from "../../components/PageHeader";

export default function Settings() {
  return (
    <div className="max-w-xl">
      <PageHeader title="Settings" subtitle="System configuration" />
      <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
        <Row label="Company name" value="Your Company Pvt. Ltd." />
        <Row label="Currency" value="INR (₹)" />
        <Row label="Default tax / VAT rate" value="9%" />
        <Row label="Document numbering" value="Auto-generated (REQ / LPO / GRN / SON)" />
        <Row label="Email notifications" value="Disabled (demo)" />
        <p className="text-[12px] text-slate-400 pt-2 border-t border-slate-100">This is a static preview panel for the demo — wire it up to real settings once the backend is in place.</p>
      </div>
    </div>
  );
}
function Row({ label, value }) {
  return <div className="flex justify-between text-[13px]"><span className="text-slate-500">{label}</span><span className="text-slate-800 font-medium">{value}</span></div>;
}
