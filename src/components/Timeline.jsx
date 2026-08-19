export default function Timeline({ history = [] }) {
  return (
    <div className="space-y-3">
      {history.map((h, i) => (
        <div key={i} className="flex gap-3">
          <div className="flex flex-col items-center">
            <div className="w-2 h-2 rounded-full bg-slate-800 mt-1.5" />
            {i < history.length - 1 && <div className="w-px flex-1 bg-slate-200 mt-1" />}
          </div>
          <div className="pb-3">
            <div className="text-[13px] font-medium text-slate-800">{h.action}</div>
            <div className="text-[12px] text-slate-500">
              {h.by && <>by {h.by} · </>}{h.date}{h.ref && <> · {h.ref}</>}
            </div>
            {h.comment && <div className="text-[12px] text-slate-500 mt-0.5 italic">"{h.comment}"</div>}
          </div>
        </div>
      ))}
      {history.length === 0 && <div className="text-[13px] text-slate-400">No history yet</div>}
    </div>
  );
}
