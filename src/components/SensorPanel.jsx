import { Waves, Droplets, Gauge, Activity, ScanEye } from 'lucide-react'

function metricStatus(value, warn, danger) {
  if (value >= danger) return 'danger'
  if (value >= warn) return 'warning'
  return 'normal'
}

const STATUS_TEXT = { normal: '정상', warning: '주의', danger: '위험' }
const STATUS_COLOR = { normal: '#4ade80', warning: '#fbbf24', danger: '#f87171' }

export default function SensorPanel({ pipe }) {
  const s = pipe.sensors
  const metrics = [
    { key: 'level', label: '수위', value: s.level, unit: 'm', Icon: Waves, status: metricStatus(s.level, 2.2, 3.2) },
    { key: 'flow', label: '유량', value: s.flow, unit: 'm³/s', Icon: Droplets, status: metricStatus(s.flow, 3.2, 4.4), display: `Q ${s.flow.toFixed(2)}` },
    { key: 'pressure', label: '압력', value: s.pressure, unit: 'kPa', Icon: Gauge, status: metricStatus(s.pressure, 150, 180) },
    { key: 'vibration', label: '진동', value: s.vibration, unit: 'mm/s', Icon: Activity, status: metricStatus(s.vibration, 3, 5.5) },
  ]

  return (
    <div className="space-y-4">
      <div className="text-[11px] text-white/45">IoT 센서 실시간 데이터 · 5분 간격 갱신</div>
      <div className="grid grid-cols-2 gap-3">
        {metrics.map((m) => (
          <div key={m.key} className="rounded-xl border border-white/10 bg-white/[0.03] p-3">
            <div className="flex items-center justify-between mb-2">
              <span className="flex items-center gap-1.5 text-[11px] text-white/55"><m.Icon size={13} /> {m.label}</span>
              <span className="text-[9.5px] px-1.5 py-0.5 rounded-full border" style={{ color: STATUS_COLOR[m.status], borderColor: `${STATUS_COLOR[m.status]}55` }}>
                {STATUS_TEXT[m.status]}
              </span>
            </div>
            <div className="text-lg font-semibold tabular">
              {m.display || m.value}
              <span className="text-[11px] text-white/40 font-normal ml-1">{m.unit}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3">
        <div className="flex items-center justify-between mb-1">
          <span className="flex items-center gap-1.5 text-[11px] text-white/55"><ScanEye size={13} /> 균열 감지 (AI 영상 분석)</span>
          {pipe.inspectionImage.crackDetected ? (
            <span className="text-[10px] px-2 py-0.5 rounded-full bg-status-danger/15 text-status-danger border border-status-danger/40">균열 감지</span>
          ) : (
            <span className="text-[10px] px-2 py-0.5 rounded-full bg-status-normal/10 text-status-normal border border-status-normal/30">이상 없음</span>
          )}
        </div>
        {pipe.inspectionImage.crackDetected && (
          <div className="text-[11px] text-white/60">신뢰도 <span className="text-white/90 font-semibold tabular">{pipe.inspectionImage.confidence}%</span> · 상세 이미지는 '점검' 탭에서 확인</div>
        )}
      </div>
    </div>
  )
}
