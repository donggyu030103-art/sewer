import { ListOrdered, ChevronRight } from 'lucide-react'
import { STATUS_COLORS, STATUS_LABELS } from '../data/mockData'

export default function PriorityList({ pipes, selectedPipeId, onSelect }) {
  const sorted = [...pipes].sort((a, b) => b.riskScore - a.riskScore).slice(0, 8)

  return (
    <div className="glass-card flex flex-col h-full">
      <div className="flex items-center gap-2 px-4 py-3 border-b border-white/10">
        <ListOrdered size={14} className="text-accent-400" />
        <span className="text-xs font-semibold">위험 관로 우선순위</span>
        <span className="ml-auto text-[10px] text-white/35">위험도순</span>
      </div>
      <div className="flex-1 overflow-y-auto divide-y divide-white/5">
        {sorted.map((p, idx) => (
          <button
            key={p.id}
            onClick={() => onSelect(p.id)}
            className={`w-full flex items-center gap-3 px-4 py-2.5 text-left transition-colors hover:bg-white/5 ${selectedPipeId === p.id ? 'bg-accent-500/10' : ''}`}
          >
            <span className="w-4 text-[11px] text-white/30 tabular">{idx + 1}</span>
            <span className="status-dot" style={{ backgroundColor: STATUS_COLORS[p.status] }} />
            <div className="min-w-0 flex-1">
              <div className="text-xs font-medium truncate">{p.id} <span className="text-white/40 font-normal">· {p.road}</span></div>
              <div className="text-[10px] text-white/40">{STATUS_LABELS[p.status]} · φ{p.diameterMm}mm</div>
            </div>
            <span className="text-sm font-semibold tabular" style={{ color: STATUS_COLORS[p.status] }}>{p.riskScore}</span>
            <ChevronRight size={13} className="text-white/25" />
          </button>
        ))}
      </div>
    </div>
  )
}
