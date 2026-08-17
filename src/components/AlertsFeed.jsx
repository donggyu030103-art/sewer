import { Bell } from 'lucide-react'
import { alerts, STATUS_COLORS } from '../data/mockData'

export default function AlertsFeed({ onSelect }) {
  return (
    <div className="glass-card flex flex-col h-full">
      <div className="flex items-center gap-2 px-4 py-3 border-b border-white/10">
        <Bell size={14} className="text-accent-400" />
        <span className="text-xs font-semibold">실시간 알림</span>
        <span className="ml-auto flex items-center gap-1 text-[10px] text-status-danger">
          <span className="w-1.5 h-1.5 rounded-full bg-status-danger animate-pulse" /> LIVE
        </span>
      </div>
      <div className="flex-1 overflow-y-auto divide-y divide-white/5">
        {alerts.map((a) => (
          <button
            key={a.id}
            onClick={() => onSelect(a.pipeId)}
            className="w-full flex items-start gap-3 px-4 py-2.5 text-left hover:bg-white/5 transition-colors"
          >
            <span className="mt-1 status-dot shrink-0" style={{ backgroundColor: STATUS_COLORS[a.severity] }} />
            <div className="min-w-0">
              <div className="text-[11.5px] text-white/80 leading-snug">{a.message}</div>
              <div className="text-[10px] text-white/35 mt-0.5">{a.time} · {a.pipeId}</div>
            </div>
          </button>
        ))}
      </div>
    </div>
  )
}
