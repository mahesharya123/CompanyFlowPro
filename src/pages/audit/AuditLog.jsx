import React from "react";
import { useApp } from "../../context/AppContext";
import PageHeader from "../../components/PageHeader";
import DataTable from "../../components/DataTable";

export default function AuditLog() {
  const { auditLog } = useApp();
  return (
    <div>
      <PageHeader title="Audit log" subtitle="Every important action recorded across the system" />
      <DataTable
        columns={[
          { key: "user", label: "User" },
          { key: "action", label: "Action" },
          { key: "ref", label: "Reference" },
          { key: "date", label: "Date" },
          { key: "time", label: "Time" },
        ]}
        rows={auditLog}
        empty="No activity recorded yet"
      />
    </div>
  );
}
