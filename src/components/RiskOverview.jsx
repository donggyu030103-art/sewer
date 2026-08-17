import { Sparkles, Wrench, ClipboardCheck } from 'lucide-react'
import { STATUS_COLORS, STATUS_LABELS } from '../data/mockData'
import RiskTrendChart from './RiskTrendChart'

const MAINTENANCE = {
  crack: { method: '비굴착 CIPP 라이닝 보강 공법', duration: '3~5일', crew: '정밀보수반 A팀' },
  leak: { method: '누수 구간 국부 굴착 보수', duration: '2~4일', crew: '긴급복구반' },
  flow: { method: '관로 내부 이물질 준설 및 CCTV 재조사', duration: '1~2일', crew: '점검반 B팀' },
  subsidence: { method: '주변 지반 그라우팅 보강 + 도로 침하 모니터링', duration: '5~7일', crew: '지반보강 협력사' },
  sensor: { method: 'IoT 센서 모듈 교체 및 통신 재보정', duration: '1일', crew: '설비유지반' },
  default: { method: '정기 점검 유지', duration: '-', crew: '정기점검반' },
}

function Gauge({ value, color }) {
  const r = 54
  const c = Math.PI * r
  const pct = Math.min(100, Math.max(0, value)) / 100
  return (
    <svg viewBox="0 0 140 80" className="w-40 h-24">
      <path d="M 10 74 A 54 54 0 0 1 130 74" fill="none" stroke="#ffffff14" strokeWidth={11} strokeLinecap="round" />
      <path
        d="M 10 74 A 54 54 0 0 1 130 74"
        fill="none" stroke={color} strokeWidth={11} strokeLinecap="round"
        strokeDasharray={`${c * pct} ${c}`}
      />
      <text x="70" y="60" textAnchor="middle" fontSize="26" fontWeight="700" fill="white">{value}</text>
      <text x="70" y="76" textAnchor="middle" fontSize="9" fill="#ffffff70">/ 100</text>
    </svg>
  )
}

export default function RiskOverview({ pipe }) {
  const color = STATUS_COLORS[pipe.status]
  const maint = MAINTENANCE[pipe.issue] || MAINTENANCE.default

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-4">
        <Gauge value={pipe.riskScore} color={color} />
        <div className="flex-1">
          <div className="text-[11px] text-white/45 mb-1">AI 위험도 평가</div>
          <div className="text-sm font-semibold" style={{ color }}>{STATUS_LABELS[pipe.status]} 등급</div>
          <div className="mt-2 inline-flex items-start gap-1.5 bg-white/[0.04] border border-white/10 rounded-lg px-2.5 py-1.5 text-[11.5px] text-white/80 leading-snug">
            <ClipboardCheck size={13} className="mt-0.5 shrink-0 text-accent-400" />
            {pipe.recommendation}
          </div>
        </div>
      </div>

      <div>
        <div className="text-[11px] text-white/45 mb-2">위험도 판단 주요 원인</div>
        <div className="space-y-2">
          {pipe.riskFactors.map((f) => (
            <div key={f.key}>
              <div className="flex items-center justify-between text-[11px] mb-1">
                <span className="text-white/70">{f.label}</span>
                <span className="text-white/50 tabular">{f.value}</span>
              </div>
              <div className="h-1.5 rounded-full bg-white/[0.06] overflow-hidden">
                <div
                  className="h-full rounded-full"
                  style={{ width: `${f.value}%`, backgroundColor: f.value >= 70 ? STATUS_COLORS.danger : f.value >= 40 ? STATUS_COLORS.warning : '#22d3ee' }}
                />
              </div>
              <div className="text-[10px] text-white/35 mt-0.5">{f.desc}</div>
            </div>
          ))}
        </div>
      </div>

      <div>
        <div className="text-[11px] text-white/45 mb-2">위험도 추이 (실측 · AI 예측)</div>
        <RiskTrendChart pipe={pipe} />
      </div>

      <div className="rounded-xl border border-accent-400/20 bg-accent-500/[0.06] px-3.5 py-3">
        <div className="flex items-center gap-1.5 text-[11px] font-medium text-accent-300 mb-1.5">
          <Sparkles size={13} /> AI 자동 요약
        </div>
        <p className="text-[11.5px] text-white/75 leading-relaxed">{pipe.aiSummary}</p>
      </div>

      <div className="rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-3">
        <div className="flex items-center gap-1.5 text-[11px] font-medium text-white/70 mb-2">
          <Wrench size={13} className="text-accent-400" /> AI 유지보수 추천
        </div>
        <div className="grid grid-cols-3 gap-2 text-[11px]">
          <div>
            <div className="text-white/35 text-[10px] mb-0.5">권장 공법</div>
            <div className="text-white/85">{maint.method}</div>
          </div>
          <div>
            <div className="text-white/35 text-[10px] mb-0.5">예상 소요</div>
            <div className="text-white/85">{maint.duration}</div>
          </div>
          <div>
            <div className="text-white/35 text-[10px] mb-0.5">담당반</div>
            <div className="text-white/85">{maint.crew}</div>
          </div>
        </div>
      </div>
    </div>
  )
}
