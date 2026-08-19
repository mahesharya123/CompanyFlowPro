import React from "react";
import { Navigate } from "react-router-dom";
import { useApp } from "../context/AppContext";
import AppLayout from "../layouts/AppLayout";

export default function Protected({ roles, children }) {
  const { role } = useApp();
  if (!role) return <Navigate to="/login" replace />;
  if (roles && !roles.includes(role)) {
    return (
      <AppLayout>
        <div className="bg-white border border-slate-200 rounded-xl p-8 text-center max-w-md mx-auto mt-16">
          <div className="text-[14px] font-medium text-slate-800 mb-1">Access restricted</div>
          <p className="text-[13px] text-slate-500">Your role ({role}) doesn't have access to this page.</p>
        </div>
      </AppLayout>
    );
  }
  return <AppLayout>{children}</AppLayout>;
}
