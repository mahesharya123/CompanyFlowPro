export default function DataTable({ columns, rows, onRowClick, empty = "No records found" }) {
  return (
    <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
      <table className="w-full text-[13px]">
        <thead className="bg-slate-50 text-slate-500 text-[12px]">
          <tr>
            {columns.map((c) => (
              <th key={c.key} className={`px-4 py-2.5 font-medium ${c.align === "right" ? "text-right" : "text-left"}`}>{c.label}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={row.__key || i} onClick={() => onRowClick && onRowClick(row)}
              className={`border-t border-slate-100 ${onRowClick ? "hover:bg-slate-50 cursor-pointer" : ""}`}>
              {columns.map((c) => (
                <td key={c.key} className={`px-4 py-2.5 text-slate-600 ${c.align === "right" ? "text-right" : "text-left"}`}>
                  {c.render ? c.render(row) : row[c.key]}
                </td>
              ))}
            </tr>
          ))}
          {rows.length === 0 && (
            <tr><td colSpan={columns.length} className="px-4 py-8 text-center text-slate-400">{empty}</td></tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
