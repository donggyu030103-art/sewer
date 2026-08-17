import { GitBranch, CheckCircle2, AlertCircle, AlertOctagon } from 'lucide-react'

export default function KpiBar({ kpi, statusFilter, onFilter }) {
  const cards = [
    { key: 'all', label: '전체 관로', value: kpi.total, unit: '개소', Icon: GitBranch, tint: 'text-accent-300', ring: 'border-accent-400/25' },
    { key: 'normal', label: '정상', value: kpi.normal, unit: '개소', Icon: CheckCircle2, tint: 'text-status-normal', ring: 'border-status-normal/25' },
    { key: 'warning', label: '주의', value: kpi.warning, unit: '개소', Icon: AlertCircle, tint: 'text-status-warning', ring: 'border-status-warning/25' },
    { key: 'danger', label: '위험', value: kpi.danger, unit: '개소', Icon: AlertOctagon, tint: 'text-status-danger', ring: 'border-status-danger/25' },
  ]

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
      {cards.map((c) => (
        <button
          key={c.key}
          onClick={() => onFilter(c.key)}
          className={`glass-card p-4 text-left transition-all hover:border-white/25 ${statusFilter === c.key ? `${c.ring} shadow-glow` : ''}`}
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] text-white/50">{c.label}</span>
            <c.Icon size={15} className={c.tint} />
          </div>
          <div className="flex items-baseline gap-1">
            <span className={`text-2xl font-semibold tabular ${c.tint}`}>{c.value}</span>
            <span className="text-[11px] text-white/35">{c.unit}</span>
          </div>
        </button>
      ))}
    </div>
  )
}
