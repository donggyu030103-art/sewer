import { useEffect, useState } from 'react'
import { Camera, MapPin, Play, Square, SignalHigh, SignalMedium, BatteryMedium, Gauge, X, Radio } from 'lucide-react'
import { STATUS_COLORS, ISSUE_META } from '../data/mockData'

// 관로 개념도 좌표(x,y) → 시연용 가상 위경도 표기
function toLatLng(pt) {
  const lat = 35.1050 - pt.y * 0.00028
  const lng = 128.9550 + pt.x * 0.00034
  return `${lat.toFixed(5)}, ${lng.toFixed(5)}`
}

function fmtDuration(sec) {
  const m = String(Math.floor(sec / 60)).padStart(2, '0')
  const s = String(sec % 60).padStart(2, '0')
  return `${m}:${s}`
}

function fmtClock(d) {
  return d.toTimeString().slice(0, 8)
}

// ---- 현장 사진 -------------------------------------------------------------

function ManholePhoto() {
  return (
    <svg viewBox="0 0 320 180" className="w-full h-full">
      <defs>
        <linearGradient id="asphalt" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#33383e" />
          <stop offset="100%" stopColor="#1b1e22" />
        </linearGradient>
      </defs>
      <rect width="320" height="180" fill="url(#asphalt)" />
      {[0, 1, 2, 3].map((i) => (
        <rect key={i} x={20 + i * 90} y="86" width="46" height="8" fill="#e8e2cf" opacity="0.55" transform="skewX(-8)" />
      ))}
      <ellipse cx="160" cy="118" rx="54" ry="20" fill="#0e1012" stroke="#4b525a" strokeWidth="2.5" />
      <ellipse cx="160" cy="115" rx="54" ry="20" fill="#23262b" stroke="#5a626b" strokeWidth="2" />
      <ellipse cx="160" cy="115" rx="40" ry="14.5" fill="none" stroke="#3a3f45" strokeWidth="1.4" />
      <text x="160" y="112" textAnchor="middle" fontSize="7.5" fill="#767e87" letterSpacing="1">SEWER</text>
      <text x="160" y="121" textAnchor="middle" fontSize="6" fill="#5c636b">HADAN-DONG</text>
      {[...Array(10)].map((_, i) => {
        const ang = (i / 10) * Math.PI * 2
        return <circle key={i} cx={160 + Math.cos(ang) * 46} cy={115 + Math.sin(ang) * 16.5} r="1.6" fill="#666f79" />
      })}
      <g transform="translate(258,26)">
        <circle r="9" fill="#0b1b2c" opacity="0.75" />
        <MapPin x="-5.5" y="-5.5" width="11" height="11" color="#fca5a5" />
      </g>
    </svg>
  )
}

function SafetySitePhoto({ color }) {
  return (
    <svg viewBox="0 0 320 180" className="w-full h-full">
      <defs>
        <linearGradient id="ground" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#3a3f2e" />
          <stop offset="100%" stopColor="#1d211a" />
        </linearGradient>
      </defs>
      <rect width="320" height="180" fill="url(#ground)" />
      <rect x="0" y="100" width="320" height="80" fill="#26241f" opacity="0.6" />
      {/* 안전 펜스 */}
      <g stroke="#e8e2cf" strokeWidth="3" opacity="0.85">
        <line x1="20" y1="118" x2="300" y2="118" />
        <line x1="20" y1="128" x2="300" y2="128" />
      </g>
      {[10, 60, 110, 160, 210, 260, 300].map((x, i) => (
        <rect key={i} x={x} y="96" width="4" height="34" fill="#c7c1ac" />
      ))}
      {/* 라바콘 */}
      {[46, 132, 220].map((x, i) => (
        <g key={i} transform={`translate(${x},150)`}>
          <polygon points="0,-32 12,0 -12,0" fill="#fb923c" />
          <rect x="-12" y="-2" width="24" height="5" fill="#f4f4f4" />
          <rect x="-9" y="-16" width="18" height="4" fill="#f4f4f4" />
        </g>
      ))}
      <g transform="translate(238,44)">
        <rect x="-46" y="-20" width="92" height="34" rx="3" fill="#111417" stroke={color} strokeWidth="1.6" />
        <text x="0" y="-3" textAnchor="middle" fontSize="10" fontWeight="700" fill={color}>위험 · 접근금지</text>
        <text x="0" y="9" textAnchor="middle" fontSize="7" fill="#c9cdd2">하수관로 정밀점검 중</text>
      </g>
    </svg>
  )
}

function CloseupPhoto({ pipe, color }) {
  const seed = pipe.riskScore % 6
  const crackPath = `M ${70 + seed} 150 L ${100 + seed * 2} 118 L ${92 + seed} 92 L ${118 - seed} 60 L ${104} 30`
  return (
    <svg viewBox="0 0 320 180" className="w-full h-full">
      <defs>
        <radialGradient id="concrete" cx="45%" cy="40%" r="75%">
          <stop offset="0%" stopColor="#4a4b4c" />
          <stop offset="100%" stopColor="#232426" />
        </radialGradient>
      </defs>
      <rect width="320" height="180" fill="url(#concrete)" />
      {[...Array(60)].map((_, i) => (
        <circle key={i} cx={(i * 53) % 320} cy={(i * 97) % 180} r="0.7" fill="#000" opacity="0.25" />
      ))}
      <path d={crackPath} fill="none" stroke={color} strokeWidth="2.4" strokeLinecap="round" opacity="0.9" />
      <path d={crackPath} fill="none" stroke={color} strokeWidth="6" strokeLinecap="round" opacity="0.18" />
      {/* 축척자 */}
      <g transform="translate(200,150)">
        <rect width="90" height="10" fill="#f4f4f4" opacity="0.9" />
        {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
          <rect key={i} x={i * 10} width="5" height="10" fill="#111" opacity={i % 2 === 0 ? 0.85 : 0} />
        ))}
        <text x="45" y="22" textAnchor="middle" fontSize="7" fill="#e5e5e5">SCALE 10cm</text>
      </g>
    </svg>
  )
}

function SitePhotoCard({ title, dateLabel, gps, children, onOpen }) {
  return (
    <button
      onClick={onOpen}
      className="text-left rounded-xl overflow-hidden border border-white/10 bg-white/[0.02] hover:border-accent-400/40 transition-colors group"
    >
      <div className="relative aspect-video overflow-hidden">
        {children}
        <div className="absolute left-1.5 top-1.5 flex items-center gap-1 text-[9px] px-1.5 py-0.5 rounded bg-black/50 text-white/70">
          <Camera size={9} /> {dateLabel}
        </div>
      </div>
      <div className="px-2.5 py-2">
        <div className="text-[11px] font-medium text-white/80">{title}</div>
        <div className="text-[9.5px] text-white/35 mt-0.5 flex items-center gap-1"><MapPin size={9} /> {gps}</div>
      </div>
    </button>
  )
}

function PhotoLightbox({ photo, onClose }) {
  if (!photo) return null
  return (
    <div className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-6" onClick={onClose}>
      <div className="max-w-lg w-full glass-card p-3" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between mb-2">
          <div className="text-sm font-medium">{photo.title}</div>
          <button onClick={onClose} className="text-white/50 hover:text-white/90"><X size={16} /></button>
        </div>
        <div className="rounded-lg overflow-hidden aspect-video">{photo.render}</div>
        <div className="mt-2 text-[11px] text-white/50 space-y-0.5">
          <div>촬영일시 · {photo.dateLabel}</div>
          <div>촬영자 · 현장조사반 (부산환경공단 하단반)</div>
          <div>GPS 좌표 · {photo.gps}</div>
        </div>
      </div>
    </div>
  )
}

// ---- 실시간 내부 영상(로봇캠) 시뮬레이션 -------------------------------------

function LiveCameraFeed({ pipe }) {
  const color = STATUS_COLORS[pipe.status]
  const [connected, setConnected] = useState(pipe.status === 'danger')
  const [elapsed, setElapsed] = useState(0)
  const [depth, setDepth] = useState(0)
  const [battery, setBattery] = useState(88)
  const [now, setNow] = useState(() => new Date())
  const [showDetect, setShowDetect] = useState(false)

  const baseSpeed = pipe.status === 'danger' ? 7.4 : pipe.status === 'warning' ? 10.2 : 13.5

  useEffect(() => {
    if (!connected) return
    const t = setInterval(() => {
      setElapsed((s) => s + 1)
      setDepth((d) => d + baseSpeed / 60)
      setBattery((b) => Math.max(41, b - 0.06))
      setNow(new Date())
      setShowDetect((v) => (pipe.issue ? !v : false))
    }, 1000)
    return () => clearInterval(t)
  }, [connected, baseSpeed, pipe.issue])

  const signalOk = battery > 45
  const bbox = pipe.inspectionImage?.bbox

  return (
    <div>
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-1.5 text-[11px] text-white/45">
          <Radio size={13} /> 실시간 내부 점검(로봇캠) · RC-07
        </div>
        <button
          onClick={() => { setConnected((c) => !c); if (!connected) { setElapsed(0); setDepth(0) } }}
          className={`flex items-center gap-1 text-[10.5px] px-2.5 py-1 rounded-lg border transition-colors ${connected ? 'border-status-danger/50 text-status-danger bg-status-danger/10 hover:bg-status-danger/20' : 'border-accent-400/40 text-accent-300 bg-accent-500/10 hover:bg-accent-500/20'}`}
        >
          {connected ? <><Square size={11} /> 스트리밍 중지</> : <><Play size={11} /> 실시간 스트리밍 시작</>}
        </button>
      </div>

      <div
        className="relative w-full aspect-video rounded-xl overflow-hidden border border-white/10"
        style={{ background: 'radial-gradient(ellipse at center, #1c2f24 0%, #0d1a13 55%, #05100a 100%)' }}
      >
        {connected ? (
          <>
            <svg className="absolute inset-0 w-full h-full opacity-50" viewBox="0 0 100 56" preserveAspectRatio="none">
              {[0, 1, 2, 3].map((i) => {
                const phase = ((depth * 18 + i * 14) % 56)
                const t = phase / 56
                const rx = 4 + t * 46
                const ry = 2 + t * 26
                return <ellipse key={i} cx="50" cy="28" rx={rx} ry={ry} fill="none" stroke="#5fd6a0" strokeWidth="0.35" opacity={0.15 + t * 0.5} />
              })}
              <line x1="50" y1="0" x2="50" y2="56" stroke="#5fd6a0" strokeWidth="0.15" opacity="0.25" />
            </svg>

            {showDetect && bbox && (
              <div
                className="absolute border-2 rounded-sm animate-pulse"
                style={{
                  left: `${bbox.x * 100}%`, top: `${bbox.y * 100}%`,
                  width: `${bbox.w * 100}%`, height: `${bbox.h * 100}%`,
                  borderColor: color, boxShadow: `0 0 0 1px ${color}66`,
                }}
              >
                <div className="absolute -top-6 left-0 whitespace-nowrap text-[10px] font-medium px-1.5 py-0.5 rounded" style={{ backgroundColor: color, color: '#0b1420' }}>
                  {ISSUE_META[pipe.issue]?.label ?? '이상 징후'} 실시간 탐지
                </div>
              </div>
            )}

            {/* LIVE 배지 */}
            <div className="absolute left-2 top-2 flex items-center gap-1 px-1.5 py-0.5 rounded bg-black/50">
              <span className="w-1.5 h-1.5 rounded-full bg-status-danger animate-pulse" />
              <span className="text-[10px] font-semibold text-status-danger tracking-wide">LIVE</span>
              <span className="text-[9.5px] text-white/60 tabular ml-1">{fmtDuration(elapsed)}</span>
            </div>

            {/* 신호/배터리 */}
            <div className="absolute right-2 top-2 flex items-center gap-2 px-1.5 py-0.5 rounded bg-black/50 text-white/70">
              {signalOk ? <SignalHigh size={12} className="text-status-normal" /> : <SignalMedium size={12} className="text-status-warning" />}
              <span className="flex items-center gap-0.5 text-[9.5px] tabular"><BatteryMedium size={12} /> {battery.toFixed(0)}%</span>
            </div>

            {/* 하단 텔레메트리 */}
            <div className="absolute left-2 bottom-2 text-[9.5px] text-white/45 font-mono tabular">
              CAM-{pipe.id} · {fmtClock(now)} · SIM-FEED
            </div>
            <div className="absolute right-2 bottom-2 text-[9.5px] text-white/60 font-mono tabular text-right leading-tight">
              <div>진행거리 {depth.toFixed(1)}m</div>
              <div>속도 {baseSpeed.toFixed(1)}m/min</div>
            </div>
          </>
        ) : (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-1.5 text-white/35">
            <Radio size={22} className="opacity-50" />
            <div className="text-[11px]">카메라 연결 대기 중</div>
            <div className="text-[10px] text-white/25">{pipe.status === 'normal' ? '정기 점검 일정에 따라 촬영 예정' : '버튼을 눌러 원격 실시간 점검을 시작하세요'}</div>
          </div>
        )}
      </div>
      <div className="text-[9.5px] text-white/25 mt-1.5">※ 시연용 시뮬레이션 화면이며, 실제 로봇캠 영상 연동 시 동일 화면 구성으로 표출됩니다.</div>
    </div>
  )
}

// ---- 패널 ------------------------------------------------------------------

export default function LiveFeedPanel({ pipe }) {
  const color = STATUS_COLORS[pipe.status]
  const [openPhoto, setOpenPhoto] = useState(null)

  const photos = [
    { key: 'manhole', title: '맨홀 지상부 현황', dateLabel: '26.08.14 09:12', gps: toLatLng(pipe.path[0]), render: <ManholePhoto /> },
    { key: 'safety', title: '현장 안전조치 현황', dateLabel: '26.08.14 09:18', gps: toLatLng(pipe.issueAt || pipe.path[0]), render: <SafetySitePhoto color={color} /> },
    { key: 'closeup', title: '노면·구조물 근접 촬영', dateLabel: '26.08.14 09:24', gps: toLatLng(pipe.issueAt || pipe.path[pipe.path.length - 1]), render: <CloseupPhoto pipe={pipe} color={color} /> },
  ]

  return (
    <div className="space-y-5">
      <LiveCameraFeed pipe={pipe} />

      <div>
        <div className="flex items-center gap-1.5 text-[11px] text-white/45 mb-2">
          <Camera size={13} /> 현장 사진
        </div>
        <div className="grid grid-cols-3 gap-2">
          {photos.map((p) => (
            <SitePhotoCard key={p.key} title={p.title} dateLabel={p.dateLabel} gps={p.gps} onOpen={() => setOpenPhoto(p)}>
              {p.render}
            </SitePhotoCard>
          ))}
        </div>
      </div>

      <PhotoLightbox photo={openPhoto} onClose={() => setOpenPhoto(null)} />
    </div>
  )
}
