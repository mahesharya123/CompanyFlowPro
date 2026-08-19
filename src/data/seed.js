export const ROLES = {
  SUPER_ADMIN: "Super Admin",
  REQUESTER: "Requester",
  APPROVER: "General Manager",
  PROCUREMENT: "Procurement Officer",
  STOREKEEPER: "Storekeeper",
  MANAGEMENT: "Management",
};

export const roleList = [
  { role: ROLES.SUPER_ADMIN, blurb: "Full system access — users, roles, masters, audit log" },
  { role: ROLES.REQUESTER, blurb: "Create and track requisitions" },
  { role: ROLES.APPROVER, blurb: "Approve, reject, or send back requisitions" },
  { role: ROLES.PROCUREMENT, blurb: "Manage suppliers and purchase orders" },
  { role: ROLES.STOREKEEPER, blurb: "Receive goods, manage stock, issue stock out" },
  { role: ROLES.MANAGEMENT, blurb: "View dashboards, KPIs and reports" },
];

export const departments = [
  { id: "DEP-1", name: "IT", head: "Neha Kapoor", status: "Active" },
  { id: "DEP-2", name: "HR", head: "Ravi Sharma", status: "Active" },
  { id: "DEP-3", name: "Finance", head: "Ananya Rao", status: "Active" },
  { id: "DEP-4", name: "Operations", head: "Vikram Singh", status: "Active" },
];

export const suppliers = [
  { id: "SUP-1", name: "ABC Suppliers", contact: "Amit Verma", phone: "+91 98765 43210", email: "sales@abcsuppliers.com", city: "Indore", status: "Active" },
  { id: "SUP-2", name: "Metro Traders", contact: "Sunil Gupta", phone: "+91 91234 56780", email: "info@metrotraders.com", city: "Bhopal", status: "Active" },
  { id: "SUP-3", name: "Zenith Distributors", contact: "Priya Nair", phone: "+91 99887 66554", email: "contact@zenithdist.com", city: "Pune", status: "Active" },
];

export const items = [
  { id: "IT-001", name: "Laptop", category: "IT Accessories", unit: "PCS", stock: 8, min: 5, reorder: 8, price: 50000, status: "Active" },
  { id: "IT-002", name: "Mouse", category: "IT Accessories", unit: "PCS", stock: 22, min: 15, reorder: 20, price: 1000, status: "Active" },
  { id: "IT-003", name: "Keyboard", category: "IT Accessories", unit: "PCS", stock: 6, min: 10, reorder: 15, price: 1500, status: "Active" },
  { id: "IT-004", name: "Printer", category: "IT Accessories", unit: "PCS", stock: 3, min: 2, reorder: 3, price: 20000, status: "Active" },
  { id: "ST-001", name: "A4 Paper Ream", category: "Stationery", unit: "PCS", stock: 40, min: 20, reorder: 30, price: 350, status: "Active" },
  { id: "ST-002", name: "Marker Pens (box)", category: "Stationery", unit: "BOX", stock: 12, min: 10, reorder: 15, price: 450, status: "Active" },
];

export const users = [
  { id: "USR-1", name: "John Mathew", empId: "EMP-101", email: "john.mathew@company.com", dept: "IT", role: ROLES.REQUESTER, status: "Active" },
  { id: "USR-2", name: "Karen Fernandes", empId: "EMP-102", email: "karen.f@company.com", dept: "Administration", role: ROLES.APPROVER, status: "Active" },
  { id: "USR-3", name: "Sanjay Iyer", empId: "EMP-103", email: "sanjay.iyer@company.com", dept: "Operations", role: ROLES.PROCUREMENT, status: "Active" },
  { id: "USR-4", name: "Meena Joshi", empId: "EMP-104", email: "meena.joshi@company.com", dept: "Operations", role: ROLES.STOREKEEPER, status: "Active" },
  { id: "USR-5", name: "Arvind Rao", empId: "EMP-105", email: "arvind.rao@company.com", dept: "Finance", role: ROLES.MANAGEMENT, status: "Active" },
  { id: "USR-6", name: "Admin User", empId: "EMP-001", email: "admin@company.com", dept: "Administration", role: ROLES.SUPER_ADMIN, status: "Active" },
];

export const initialRequisitions = [
  {
    reqNo: "REQ-0001", date: "2026-08-10", dept: "IT", requester: "John Mathew", empId: "EMP-101",
    requiredDate: "2026-08-20", priority: "Normal", purpose: "New joiner setup",
    lines: [
      { itemId: "IT-001", qty: 5, price: 50000 },
      { itemId: "IT-002", qty: 5, price: 1000 },
    ],
    status: "Pending Approval",
    history: [{ action: "Created", by: "John Mathew", date: "2026-08-10" }, { action: "Submitted", by: "John Mathew", date: "2026-08-10" }],
  },
  {
    reqNo: "REQ-0002", date: "2026-08-05", dept: "HR", requester: "Divya Menon", empId: "EMP-201",
    requiredDate: "2026-08-15", priority: "Urgent", purpose: "Office stationery restock",
    lines: [
      { itemId: "ST-001", qty: 20, price: 350 },
      { itemId: "ST-002", qty: 10, price: 450 },
    ],
    status: "Approved",
    history: [
      { action: "Created", by: "Divya Menon", date: "2026-08-05" },
      { action: "Submitted", by: "Divya Menon", date: "2026-08-05" },
      { action: "Approved", by: "Karen Fernandes", date: "2026-08-06" },
    ],
  },
];

export const auditSeed = [
  { user: "Divya Menon", action: "Submitted Requisition", ref: "REQ-0002", date: "2026-08-05", time: "11:20 AM" },
  { user: "Karen Fernandes", action: "Approved Requisition", ref: "REQ-0002", date: "2026-08-06", time: "10:35 AM" },
  { user: "John Mathew", action: "Submitted Requisition", ref: "REQ-0001", date: "2026-08-10", time: "09:12 AM" },
];
