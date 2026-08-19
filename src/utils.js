export function fmt(n) {
  return "₹" + Number(n || 0).toLocaleString("en-IN");
}
export function lineTotal(lines = []) {
  return lines.reduce((s, l) => s + Number(l.qty || 0) * Number(l.price || 0), 0);
}
export function today() {
  return new Date().toISOString().slice(0, 10);
}
