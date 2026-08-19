import React from "react";
import { HashRouter, Routes, Route } from "react-router-dom";
import { AppProvider, useApp } from "./context/AppContext";
import Protected from "./components/Protected";

import Login from "./pages/Login";
import Dashboard from "./pages/dashboard/Dashboard";
import RequisitionList from "./pages/requisitions/RequisitionList";
import NewRequisition from "./pages/requisitions/NewRequisition";
import RequisitionDetail from "./pages/requisitions/RequisitionDetail";
import Approvals from "./pages/approvals/Approvals";
import LpoList from "./pages/lpo/LpoList";
import LpoDetail from "./pages/lpo/LpoDetail";
import GrnList from "./pages/grn/GrnList";
import Stock from "./pages/inventory/Stock";
import StockMovement from "./pages/inventory/StockMovement";
import StockOut from "./pages/stockout/StockOut";
import Items from "./pages/masters/Items";
import Suppliers from "./pages/masters/Suppliers";
import Departments from "./pages/masters/Departments";
import UserManagement from "./pages/users/UserManagement";
import RolesPermissions from "./pages/users/RolesPermissions";
import Reports from "./pages/reports/Reports";
import AuditLog from "./pages/audit/AuditLog";
import Settings from "./pages/settings/Settings";

const ALL = ["Super Admin", "Requester", "General Manager", "Procurement Officer", "Storekeeper", "Management"];
const ADMIN = ["Super Admin"];
const APPROVER = ["General Manager", "Super Admin"];
const PROCUREMENT = ["Procurement Officer", "Super Admin"];
const STORE = ["Storekeeper", "Super Admin"];
const REPORTING = ["Super Admin", "General Manager", "Procurement Officer", "Management"];
const REQ_ACCESS = ["Requester", "General Manager", "Procurement Officer", "Super Admin"];

function Routed() {
  const { role } = useApp();
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/" element={<Protected roles={ALL}><Dashboard /></Protected>} />

      <Route path="/requisitions" element={<Protected roles={REQ_ACCESS}><RequisitionList /></Protected>} />
      <Route path="/requisitions/new" element={<Protected roles={["Requester", "Super Admin"]}><NewRequisition /></Protected>} />
      <Route path="/requisitions/:reqNo" element={<Protected roles={ALL}><RequisitionDetail /></Protected>} />

      <Route path="/approvals" element={<Protected roles={APPROVER}><Approvals /></Protected>} />

      <Route path="/purchase-orders" element={<Protected roles={PROCUREMENT}><LpoList /></Protected>} />
      <Route path="/purchase-orders/:lpoNo" element={<Protected roles={PROCUREMENT}><LpoDetail /></Protected>} />

      <Route path="/goods-received" element={<Protected roles={STORE}><GrnList /></Protected>} />
      <Route path="/stock" element={<Protected roles={STORE}><Stock /></Protected>} />
      <Route path="/stock/movement" element={<Protected roles={STORE}><StockMovement /></Protected>} />
      <Route path="/stock-out" element={<Protected roles={STORE}><StockOut /></Protected>} />

      <Route path="/items" element={<Protected roles={[...ADMIN, ...STORE]}><Items /></Protected>} />
      <Route path="/suppliers" element={<Protected roles={[...ADMIN, ...PROCUREMENT]}><Suppliers /></Protected>} />
      <Route path="/departments" element={<Protected roles={ADMIN}><Departments /></Protected>} />

      <Route path="/reports" element={<Protected roles={REPORTING}><Reports /></Protected>} />

      <Route path="/users" element={<Protected roles={ADMIN}><UserManagement /></Protected>} />
      <Route path="/roles" element={<Protected roles={ADMIN}><RolesPermissions /></Protected>} />
      <Route path="/audit-log" element={<Protected roles={ADMIN}><AuditLog /></Protected>} />
      <Route path="/settings" element={<Protected roles={ADMIN}><Settings /></Protected>} />

      <Route path="*" element={<Protected roles={ALL}><Dashboard /></Protected>} />
    </Routes>
  );
}

export default function App() {
  return (
    <AppProvider>
      <HashRouter>
        <Routed />
      </HashRouter>
    </AppProvider>
  );
}
