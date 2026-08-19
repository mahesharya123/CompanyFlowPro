import React, { createContext, useContext, useMemo, useState, useCallback } from "react";
import {
  ROLES, departments as seedDepartments, suppliers as seedSuppliers, items as seedItems,
  users as seedUsers, initialRequisitions, auditSeed,
} from "../data/seed";

const AppContext = createContext(null);

function nextNo(prefix, list) {
  return `${prefix}-${String(list.length + 1).padStart(4, "0")}`;
}

export function AppProvider({ children }) {
  const [role, setRole] = useState(null);
  const [currentUser, setCurrentUser] = useState(null);

  const [departments, setDepartments] = useState(seedDepartments);
  const [suppliers, setSuppliers] = useState(seedSuppliers);
  const [items, setItems] = useState(seedItems);
  const [users, setUsers] = useState(seedUsers);
  const [requisitions, setRequisitions] = useState(initialRequisitions);
  const [lpos, setLpos] = useState([]);
  const [grns, setGrns] = useState([]);
  const [stockOuts, setStockOuts] = useState([]);
  const [stockMovements, setStockMovements] = useState([]);
  const [auditLog, setAuditLog] = useState(auditSeed);
  const [notifications, setNotifications] = useState([]);
  const [toast, setToast] = useState(null);

  const notify = useCallback((msg) => {
    setToast(msg);
    setNotifications((n) => [{ id: Date.now(), msg, date: new Date().toISOString() }, ...n].slice(0, 20));
    setTimeout(() => setToast((t) => (t === msg ? null : t)), 2800);
  }, []);

  const logAudit = useCallback((user, action, ref) => {
    const now = new Date();
    setAuditLog((a) => [{ user, action, ref, date: now.toISOString().slice(0, 10), time: now.toLocaleTimeString() }, ...a]);
  }, []);

  function login(selectedRole) {
    const match = users.find((u) => u.role === selectedRole) || { name: "Guest", role: selectedRole };
    setRole(selectedRole);
    setCurrentUser(match);
  }
  function logout() {
    setRole(null);
    setCurrentUser(null);
  }

  // ---- Requisitions ----
  function createRequisition(data) {
    const reqNo = nextNo("REQ", requisitions);
    const entry = {
      ...data, reqNo, status: "Pending Approval",
      history: [
        { action: "Created", by: currentUser?.name || data.requester, date: data.date },
        { action: "Submitted", by: currentUser?.name || data.requester, date: data.date },
      ],
    };
    setRequisitions((r) => [...r, entry]);
    logAudit(currentUser?.name || data.requester, "Submitted Requisition", reqNo);
    notify(`${reqNo} submitted for approval`);
    return reqNo;
  }

  function saveDraftRequisition(data) {
    const reqNo = nextNo("REQ", requisitions);
    const entry = { ...data, reqNo, status: "Draft", history: [{ action: "Created", by: currentUser?.name || data.requester, date: data.date }] };
    setRequisitions((r) => [...r, entry]);
    notify(`${reqNo} saved as draft`);
    return reqNo;
  }

  function approveReq(reqNo, comment) {
    setRequisitions((rs) => rs.map((r) => r.reqNo === reqNo ? {
      ...r, status: "Approved",
      history: [...r.history, { action: "Approved", by: currentUser?.name, date: today(), comment }],
    } : r));
    logAudit(currentUser?.name, "Approved Requisition", reqNo);
    notify(`${reqNo} approved`);
  }
  function rejectReq(reqNo, comment) {
    setRequisitions((rs) => rs.map((r) => r.reqNo === reqNo ? {
      ...r, status: "Rejected",
      history: [...r.history, { action: "Rejected", by: currentUser?.name, date: today(), comment }],
    } : r));
    logAudit(currentUser?.name, "Rejected Requisition", reqNo);
    notify(`${reqNo} rejected`);
  }
  function sendBackReq(reqNo, comment) {
    setRequisitions((rs) => rs.map((r) => r.reqNo === reqNo ? {
      ...r, status: "Revision Required",
      history: [...r.history, { action: "Sent Back", by: currentUser?.name, date: today(), comment }],
    } : r));
    logAudit(currentUser?.name, "Sent Back Requisition", reqNo);
    notify(`${reqNo} sent back for correction`);
  }

  // ---- LPO ----
  function generateLpo(reqNo, supplier, terms) {
    const req = requisitions.find((r) => r.reqNo === reqNo);
    const lpoNo = nextNo("LPO", lpos);
    setLpos((l) => [...l, {
      lpoNo, reqNo, supplier, date: today(), terms: terms || "Net 30",
      lines: req.lines.map((l) => ({ ...l, received: 0 })),
      status: "Issued",
    }]);
    setRequisitions((rs) => rs.map((r) => r.reqNo === reqNo ? {
      ...r, status: "LPO Created", history: [...r.history, { action: "LPO Created", by: currentUser?.name, date: today(), ref: lpoNo }],
    } : r));
    logAudit(currentUser?.name, "LPO Issued", lpoNo);
    notify(`${lpoNo} generated from ${reqNo}`);
    return lpoNo;
  }

  // ---- GRN ----
  function confirmGrn(lpoNo, receivedLines, meta) {
    const lpo = lpos.find((l) => l.lpoNo === lpoNo);
    const grnNo = nextNo("GRN", grns);
    setGrns((g) => [...g, { grnNo, lpoNo, reqNo: lpo.reqNo, lines: receivedLines, status: "Confirmed", date: today(), ...meta }]);

    setItems((its) => its.map((it) => {
      const line = receivedLines.find((l) => l.itemId === it.id);
      return line ? { ...it, stock: it.stock + Number(line.accepted || 0) } : it;
    }));

    setStockMovements((sm) => [
      ...receivedLines.filter((l) => Number(l.accepted) > 0).map((l) => ({
        date: today(), itemId: l.itemId, type: "GRN", ref: grnNo, qtyIn: l.accepted, qtyOut: 0, by: currentUser?.name,
      })),
      ...sm,
    ]);

    const fullyDone = lpo.lines.every((l) => {
      const rl = receivedLines.find((x) => x.itemId === l.itemId);
      return Number(rl?.accepted || 0) + Number(l.received || 0) >= l.qty;
    });

    setLpos((ls) => ls.map((l) => l.lpoNo === lpoNo ? {
      ...l,
      lines: l.lines.map((line) => {
        const rl = receivedLines.find((x) => x.itemId === line.itemId);
        return { ...line, received: Number(line.received || 0) + Number(rl?.accepted || 0) };
      }),
      status: fullyDone ? "Fully Received" : "Partially Received",
    } : l));

    setRequisitions((rs) => rs.map((r) => r.reqNo === lpo.reqNo ? {
      ...r, status: fullyDone ? "Completed" : "LPO Created",
      history: [...r.history, { action: fullyDone ? "Fully Received" : "Partially Received", by: currentUser?.name, date: today(), ref: grnNo }],
    } : r));

    logAudit(currentUser?.name, "GRN Confirmed", grnNo);
    notify(`${grnNo} confirmed — stock updated`);
    return grnNo;
  }

  // ---- Stock Out ----
  function issueStockOut(data) {
    const sonNo = nextNo("SON", stockOuts);
    setStockOuts((s) => [...s, { ...data, sonNo, status: "Issued", date: today() }]);
    setItems((its) => its.map((it) => {
      const line = data.lines.find((l) => l.itemId === it.id);
      return line ? { ...it, stock: it.stock - Number(line.qty || 0) } : it;
    }));
    setStockMovements((sm) => [
      ...data.lines.map((l) => ({ date: today(), itemId: l.itemId, type: "Stock Out", ref: sonNo, qtyIn: 0, qtyOut: l.qty, by: currentUser?.name })),
      ...sm,
    ]);
    logAudit(currentUser?.name, "Stock Issued", sonNo);
    notify(`${sonNo} issued to ${data.dept}`);
    return sonNo;
  }

  // ---- Masters ----
  function addSupplier(data) {
    const id = nextNo("SUP", suppliers);
    setSuppliers((s) => [...s, { ...data, id, status: "Active" }]);
    notify(`Supplier "${data.name}" added`);
  }
  function addItem(data) {
    const id = data.id || nextNo("ITM", items);
    setItems((its) => [...its, { ...data, id, stock: Number(data.stock) || 0, status: "Active" }]);
    notify(`Item "${data.name}" added`);
  }
  function addDepartment(data) {
    const id = nextNo("DEP", departments);
    setDepartments((d) => [...d, { ...data, id, status: "Active" }]);
    notify(`Department "${data.name}" added`);
  }
  function addUser(data) {
    const id = nextNo("USR", users);
    setUsers((u) => [...u, { ...data, id, status: "Active" }]);
    notify(`User "${data.name}" created`);
  }
  function toggleUserStatus(id) {
    setUsers((u) => u.map((x) => x.id === id ? { ...x, status: x.status === "Active" ? "Inactive" : "Active" } : x));
  }

  const kpis = useMemo(() => ({
    totalReq: requisitions.length,
    pending: requisitions.filter((r) => r.status === "Pending Approval").length,
    approved: requisitions.filter((r) => ["Approved", "LPO Created", "Completed", "Partially Received"].includes(r.status)).length,
    rejected: requisitions.filter((r) => r.status === "Rejected").length,
    totalLpo: lpos.length,
    pendingLpo: lpos.filter((l) => l.status === "Issued" || l.status === "Partially Received").length,
    goodsReceived: grns.length,
    currentStockItems: items.length,
    stockOutCount: stockOuts.length,
    lowStock: items.filter((i) => i.stock <= i.min).length,
  }), [requisitions, lpos, grns, items, stockOuts]);

  const value = {
    ROLES, role, currentUser, login, logout,
    departments, suppliers, items, users,
    requisitions, lpos, grns, stockOuts, stockMovements, auditLog, notifications, toast,
    kpis,
    createRequisition, saveDraftRequisition, approveReq, rejectReq, sendBackReq,
    generateLpo, confirmGrn, issueStockOut,
    addSupplier, addItem, addDepartment, addUser, toggleUserStatus,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
}

export function today() {
  return new Date().toISOString().slice(0, 10);
}
