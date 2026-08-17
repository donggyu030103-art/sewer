import { MapPinned, Sparkles, ChevronRight } from 'lucide-react'
import { STATUS_COLORS, STATUS_LABELS } from '../data/mockData'
import RiskOverview from './RiskOverview'
import SensorPanel from './SensorPanel'
import InspectionPanel from './InspectionPanel'
import RainfallSimulator from './RainfallSimulator'
import LiveFeedPanel from './LiveFeedPanel'

const TABS = [
  { key: 'overview', label: '개요' },
  { key: 'sensor', label: '센서' },
  { key: 'inspection', label: '점검' },
  { key: 'live', label: '현장영상' },
  { key: 'simulation', label: '시뮬레이션' },
]

function EmptyState({ pipes, onSelect }) {
  const kpiDanger = pipes.filter((p) => p.status === 'danger')
  const top = [...pipes].sort((a, b) => b.riskScore - a.riskScore).slice(0, 3)

  return (
    <div className="p-5 space-y-5">
      <div className="text-center py-6">
        <MapPinned className="mx-auto text-accent-400/70 mb-3" size={30} />
        <div className="text-sm font-medium text-white/80">지도에서 관로 또는 이슈 아이콘을 선택하세요</div>
        <div className="text-[11px] text-white/40 mt-1">AI 위험도, 센서 데이터, 점검 이력을 확인할 수 있습니다</div>
      </div>

      <div className="rounded-xl border border-accent-400/20 bg-accent-500/[0.06] px-3.5 py-3">
        <div className="flex items-center gap-1.5 text-[11px] font-medium text-accent-300 mb-1.5">
          <Sparkles size={13} /> AI 네트워크 종합 요약
        </div>
        <p className="text-[11.5px] text-white/75 leading-relaxed">
          현재 사상~하단선 1공구 전체 관로 중 <span className="text-status-danger font-semibold">{kpiDanger.length}개소</span>가 위험 등급으로 분류되어 있으며,
          이 중 <span className="text-white font-semibold">{top[0]?.id}</span>의 위험도가 가장 높습니다({top[0]?.riskScore}/100).
          지반침하 연관성이 높은 구간은 지도의 히트맵 레이어에서 확인할 수 있습니다.
        </p>
      </div>

      <div>
        <div className="text-[11px] text-white/45 mb-2">위험도 상위 관로</div>
        <div className="space-y-1.5">
          {top.map((p) => (
            <button
              key={p.id}
              onClick={() => onSelect(p.id)}
              className="w-full flex items-center gap-2.5 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2 text-left hover:border-accent-400/40 transition-colors"
            >
              <span className="status-dot" style={{ backgroundColor: STATUS_COLORS[p.status] }} />
              <span className="text-xs font-medium flex-1 truncate">{p.id} · {p.road}</span>
              <span className="text-xs font-semibold tabular" style={{ color: STATUS_COLORS[p.status] }}>{p.riskScore}</span>
              <ChevronRight size={13} className="text-white/25" />
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

export default function DetailPanel({ pipe, pipes, activeTab, setActiveTab, onSelect }) {
  if (!pipe) return <EmptyState pipes={pipes} onSelect={onSelect} />

  const color = STATUS_COLORS[pipe.status]

  return (
    <div className="flex flex-col h-full">
      <div className="px-5 pt-4 pb-3 border-b border-white/10">
        <div className="flex items-center gap-2">
          <span className="status-dot" style={{ backgroundColor: color }} />
          <span className="text-sm font-semibold">{pipe.id}</span>
          <span className="text-[11px] px-1.5 py-0.5 rounded border" style={{ color, borderColor: `${color}55` }}>{STATUS_LABELS[pipe.status]}</span>
        </div>
        <div className="text-[11px] text-white/45 mt-1">{pipe.road} · φ{pipe.diameterMm}mm · {pipe.material} · {pipe.installYear}년 설치</div>

        <div className="flex flex-wrap gap-1 mt-3">
          {TABS.map((t) => (
            <button
              key={t.key}
              onClick={() => setActiveTab(t.key)}
              className={`px-2 py-1.5 rounded-lg text-[11px] font-medium transition-colors ${activeTab === t.key ? 'bg-accent-500/20 text-accent-300 border border-accent-400/40' : 'text-white/50 border border-transparent hover:text-white/80 hover:bg-white/5'}`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-5 py-4">
        {activeTab === 'overview' && <RiskOverview pipe={pipe} />}
        {activeTab === 'sensor' && <SensorPanel pipe={pipe} />}
        {activeTab === 'inspection' && <InspectionPanel pipe={pipe} />}
        {activeTab === 'live' && <LiveFeedPanel pipe={pipe} />}
        {activeTab === 'simulation' && <RainfallSimulator pipe={pipe} />}
      </div>
    </div>
  )
}
