import { Camera, History } from 'lucide-react'

function InspectionFrame({ pipe }) {
  const { crackDetected, confidence, bbox } = pipe.inspectionImage
  return (
    <div>
      <div className="flex items-center gap-1.5 text-[11px] text-white/45 mb-2">
        <Camera size={13} /> 점검 카메라 스냅샷 · {pipe.lastInspection}
      </div>
      <div
        className="relative w-full aspect-video rounded-xl overflow-hidden border border-white/10"
        style={{
          background: 'radial-gradient(ellipse at center, #24384a 0%, #101d2c 55%, #060d16 100%)',
        }}
      >
        {/* 관 내부 원근 라인 연출 */}
        <svg className="absolute inset-0 w-full h-full opacity-40" viewBox="0 0 100 56" preserveAspectRatio="none">
          {[8, 16, 24].map((r, i) => (
            <ellipse key={i} cx="50" cy="28" rx={50 - r * 2.2} ry={28 - r * 1.1} fill="none" stroke="#5fb8d6" strokeWidth="0.3" />
          ))}
        </svg>

        {bbox && (
          <div
            className="absolute border-2 rounded-sm"
            style={{
              left: `${bbox.x * 100}%`, top: `${bbox.y * 100}%`,
              width: `${bbox.w * 100}%`, height: `${bbox.h * 100}%`,
              borderColor: crackDetected ? '#f87171' : '#fbbf24',
              boxShadow: `0 0 0 1px ${crackDetected ? '#f8717166' : '#fbbf2466'}`,
            }}
          >
            <div
              className="absolute -top-6 left-0 whitespace-nowrap text-[10px] font-medium px-1.5 py-0.5 rounded"
              style={{ backgroundColor: crackDetected ? '#f87171' : '#fbbf24', color: '#0b1420' }}
            >
              {crackDetected ? '균열 감지' : '이상 징후'} · 신뢰도 {confidence}%
            </div>
          </div>
        )}

        <div className="absolute left-2 bottom-2 text-[9.5px] text-white/40 font-mono tabular">CAM-{pipe.id} · AI VISION MODEL v2.3</div>
      </div>
    </div>
  )
}

export default function InspectionPanel({ pipe }) {
  return (
    <div className="space-y-5">
      <InspectionFrame pipe={pipe} />

      <div>
        <div className="flex items-center gap-1.5 text-[11px] text-white/45 mb-3">
          <History size={13} /> 관로별 점검 이력
        </div>
        <div className="space-y-0">
          {pipe.inspectionHistory.map((h, idx) => (
            <div key={idx} className="flex gap-3">
              <div className="flex flex-col items-center">
                <span className="w-2 h-2 rounded-full bg-accent-400 mt-1.5 shrink-0" />
                {idx < pipe.inspectionHistory.length - 1 && <span className="w-px flex-1 bg-white/10" />}
              </div>
              <div className="pb-4 min-w-0">
                <div className="flex items-center gap-2 text-[11.5px]">
                  <span className="font-medium text-white/85">{h.type}</span>
                  <span className="text-white/35 tabular">{h.date}</span>
                </div>
                <div className="text-[10.5px] text-white/50 mt-0.5">{h.inspector} · {h.result}</div>
                <div className="text-[10.5px] text-white/40 mt-0.5">{h.note}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
