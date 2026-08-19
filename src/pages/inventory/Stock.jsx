import React from "react";
import { Link } from "react-router-dom";
import { useApp } from "../../context/AppContext";
import PageHeader from "../../components/PageHeader";
import DataTable from "../../components/DataTable";
import Badge from "../../components/Badge";

function statusFor(i) {
  if (i.stock === 0) return "Out of Stock";
  if (i.stock <= i.min) return "Low Stock";
  return "In Stock";
}

export default function Stock() {
  const { items } = useApp();
  return (
    <div>
      <PageHeader
        title="Stock"
        subtitle="Current inventory levels across all items"
        action={<Link to="/stock/movement" className="text-[13px] text-indigo-600 hover:underline">View movement history →</Link>}
      />
      <DataTable
        columns={[
          { key: "name", label: "Item" },
          { key: "id", label: "Code" },
          { key: "category", label: "Category" },
          { key: "stock", label: "Current stock", align: "right", render: (i) => `${i.stock} ${i.unit}` },
          { key: "min", label: "Minimum", align: "right" },
          { key: "status", label: "Status", render: (i) => <Badge status={statusFor(i)} /> },
        ]}
        rows={items}
      />
    </div>
  );
}
