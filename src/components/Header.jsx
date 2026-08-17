import { useEffect, useState } from 'react'
import { Search, Layers, Waves, ShieldCheck } from 'lucide-react'
import { STATUS_LABELS } from '../data/mockData'

const FILTERS = ['all', 'normal', 'warning', 'danger']

export default function Header({ searchQuery, onSearch, statusFilter, onFilter, showHeatmap, onToggleHeatmap }) {
  const [now, setNow] = useState(new Date())

  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(t)
  }, [])

  const timeStr = now.toLocaleTimeString('ko-KR', { hour12: false })
  const dateStr = now.toLocaleDateString('ko-KR', { year: 'numeric', month: '2-digit', day: '2-digit', weekday: 'short' })

  return (
    <header className="sticky top-0 z-30 border-b border-white/10 bg-navy-950/85 backdrop-blur-md">
      <div className="mx-auto max-w-[1600px] px-6 py-3 flex flex-wrap items-center gap-3">
        <div className="flex items-center gap-2.5 pr-4 border-r border-white/10">
          <div className="w-9 h-9 rounded-lg bg-accent-500/15 border border-accent-400/30 flex items-center justify-center">
            <ShieldCheck className="text-accent-400" size={18} />
          </div>
          <div className="leading-tight">
            <div className="text-[13px] font-semibold tracking-wide text-white">사상~하단선 1공구 AI 스마트 하수관로 관제 시스템</div>
            <div className="text-[11px] text-white/40">Sewer Network Digital Twin · 부산 사상구 새벽로 (사상역~민창철강)</div>
          </div>
        </div>

        <div className="relative flex-1 min-w-[180px] max-w-xs">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-white/35" size={15} />
          <input
            value={searchQuery}
            onChange={(e) => onSearch(e.target.value)}
            placeholder="관로 ID 또는 도로명 검색 (예: SH-002, 새벽로)"
            className="w-full bg-navy-800/70 border border-white/10 rounded-lg pl-9 pr-3 py-1.5 text-xs text-white placeholder-white/30 outline-none focus:border-accent-400/60 transition-colors"
          />
        </div>

        <div className="flex items-center gap-1.5">
          {FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => onFilter(f)}
              className={`chip ${statusFilter === f
                ? 'bg-accent-500/20 border-accent-400/50 text-accent-300'
                : 'bg-white/[0.03] border-white/10 text-white/55 hover:border-white/25 hover:text-white/80'}`}
            >
              {f === 'all' ? '전체' : STATUS_LABELS[f]}
            </button>
          ))}
        </div>

        <button
          onClick={() => onToggleHeatmap(!showHeatmap)}
          className={`chip flex items-center gap-1.5 ${showHeatmap
            ? 'bg-purple-500/20 border-purple-400/50 text-purple-300'
            : 'bg-white/[0.03] border-white/10 text-white/55 hover:border-white/25 hover:text-white/80'}`}
        >
          <Waves size={13} /> 지반침하 히트맵
        </button>

        <div className="ml-auto flex items-center gap-2 text-right pl-3">
          <Layers size={14} className="text-white/30" />
          <div className="leading-tight">
            <div className="text-xs font-mono text-accent-300 tabular">{timeStr}</div>
            <div className="text-[10px] text-white/40">{dateStr}</div>
          </div>
        </div>
      </div>
    </header>
  )
}
