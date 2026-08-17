import { useRef, useState } from 'react'
import { ZoomIn, ZoomOut, RotateCcw, Compass } from 'lucide-react'
import { MAP_VIEWBOX, riverPolygon, roadsBackdrop, cityBlocks, roadLabels, landmarks, STATUS_COLORS, ISSUE_META, subsidenceHeatPoints } from '../data/mockData'
import { IssueIcon } from './icons'

const toPoints = (pts) => pts.map((p) => `${p.x},${p.y}`).join(' ')
const pipeWidth = (diameterMm) => Math.min(10, Math.max(3, 2.4 + diameterMm / 260))

export default function MapView({ pipes, statusFilter, searchQuery, selectedPipeId, onSelect, showHeatmap }) {
  const [view, setView] = useState({ x: 0, y: 0, w: MAP_VIEWBOX.w, h: MAP_VIEWBOX.h })
  const [hover, setHover] = useState(null)
  const dragRef = useRef(null)
  const svgRef = useRef(null)

  const q = searchQuery.trim().toLowerCase()

  const zoomBy = (factor) => {
    setView((v) => {
      const nw = Math.min(MAP_VIEWBOX.w, Math.max(220, v.w * factor))
      const nh = nw * (MAP_VIEWBOX.h / MAP_VIEWBOX.w)
      const cx = v.x + v.w / 2
      const cy = v.y + v.h / 2
      let nx = cx - nw / 2
      let ny = cy - nh / 2
      nx = Math.min(MAP_VIEWBOX.w - nw, Math.max(0, nx))
      ny = Math.min(MAP_VIEWBOX.h - nh, Math.max(0, ny))
      return { x: nx, y: ny, w: nw, h: nh }
    })
  }
  const resetView = () => setView({ x: 0, y: 0, w: MAP_VIEWBOX.w, h: MAP_VIEWBOX.h })

  const onBgPointerDown = (e) => {
    dragRef.current = { startX: e.clientX, startY: e.clientY, view }
    e.currentTarget.setPointerCapture(e.pointerId)
  }
  const onBgPointerMove = (e) => {
    if (!dragRef.current || !svgRef.current) return
    const rect = svgRef.current.getBoundingClientRect()
    const { startX, startY, view: startView } = dragRef.current
    const dx = (e.clientX - startX) * (startView.w / rect.width)
    const dy = (e.clientY - startY) * (startView.h / rect.height)
    let nx = startView.x - dx
    let ny = startView.y - dy
    nx = Math.min(MAP_VIEWBOX.w - startView.w, Math.max(0, nx))
    ny = Math.min(MAP_VIEWBOX.h - startView.h, Math.max(0, ny))
    setView({ ...startView, x: nx, y: ny })
  }
  const onBgPointerUp = () => { dragRef.current = null }

  const matches = (pipe) => {
    const passesFilter = statusFilter === 'all' || pipe.status === statusFilter
    const passesSearch = !q || pipe.id.toLowerCase().includes(q) || pipe.road.toLowerCase().includes(q)
    return passesFilter && passesSearch
  }

  const majorRoads = roadsBackdrop.filter((r) => r.tier === 'major')
  const minorRoads = roadsBackdrop.filter((r) => r.tier === 'minor')

  // 굵은 관로가 시각적으로 앞서지 않도록, 얇은 관로가 위에 겹치도록 정렬
  const pipesForRender = [...pipes].sort((a, b) => b.diameterMm - a.diameterMm)

  return (
    <div className="relative w-full h-full select-none">
      <svg
        ref={svgRef}
        viewBox={`${view.x} ${view.y} ${view.w} ${view.h}`}
        className="w-full h-full cursor-grab active:cursor-grabbing"
        onPointerMove={onBgPointerMove}
      >
        <defs>
          <linearGradient id="riverGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#0a3a52" />
            <stop offset="100%" stopColor="#0e2c40" />
          </linearGradient>
          {subsidenceHeatPoints.map((h) => (
            <radialGradient key={h.pipeId} id={`heat-${h.pipeId}`}>
              <stop offset="0%" stopColor="#c084fc" stopOpacity={0.55 * h.intensity + 0.15} />
              <stop offset="55%" stopColor="#a855f7" stopOpacity={0.28 * h.intensity} />
              <stop offset="100%" stopColor="#a855f7" stopOpacity="0" />
            </radialGradient>
          ))}
        </defs>

        {/* 배경 드래그 캡처 영역 */}
        <rect
          x={-50} y={-50} width={MAP_VIEWBOX.w + 100} height={MAP_VIEWBOX.h + 100}
          fill="#081527"
          onPointerDown={onBgPointerDown}
          onPointerUp={onBgPointerUp}
        />

        {/* 강 */}
        <polygon points={toPoints(riverPolygon)} fill="url(#riverGrad)" opacity={0.92} />
        <polyline points={toPoints(riverPolygon.slice(1, -1))} fill="none" stroke="#3d8fae" strokeWidth={0.8} opacity={0.35} />
        <text x={50} y={330} fill="#5fb8d6" fontSize="13" opacity={0.55} letterSpacing="2">낙 동 강</text>

        {/* 街廓(블록) — 도시 조직 텍스처 */}
        <g className="pointer-events-none">
          {cityBlocks.map((b) => (
            <g key={b.id}>
              <rect
                x={b.x} y={b.y} width={b.w} height={b.h} rx={2}
                fill={b.density === 2 ? '#122844' : b.density === 1 ? '#0f2038' : '#0c1b2e'}
                opacity={b.density === 2 ? 0.85 : b.density === 1 ? 0.65 : 0.4}
              />
              {b.buildings.map((bl, i) => (
                <rect
                  key={i} x={bl.x} y={bl.y} width={bl.w} height={bl.h} rx={1}
                  fill="#1c3a58" opacity={0.55}
                />
              ))}
            </g>
          ))}
        </g>

        {/* 이면도로 */}
        {minorRoads.map((r) => (
          <polyline key={r.id} points={toPoints(r.points)} fill="none" stroke="#16283f" strokeWidth={6} strokeLinecap="round" />
        ))}

        {/* 주도로 */}
        {majorRoads.map((r) => (
          <polyline key={r.id} points={toPoints(r.points)} fill="none" stroke="#1c3350" strokeWidth={15} strokeLinecap="round" />
        ))}
        {majorRoads.map((r) => (
          <polyline key={`${r.id}-c`} points={toPoints(r.points)} fill="none" stroke="#2c4c78" strokeWidth={1} strokeDasharray="1 7" strokeLinecap="round" />
        ))}

        {/* 주요 교차로 마커 */}
        {majorRoads.filter((r) => r.id.startsWith('mv-')).flatMap((v) => (
          majorRoads.filter((r) => r.id.startsWith('mh-')).map((h) => (
            <circle key={`${v.id}-${h.id}`} cx={v.points[0].x} cy={h.points[0].y} r={2.2} fill="#324f74" opacity={0.7} />
          ))
        ))}

        {/* 도로명 라벨 */}
        {roadLabels.map((l) => (
          <text key={l.text} x={l.x} y={l.y} fill="#8ea6c4" fontSize="11" opacity={0.65}>{l.text}</text>
        ))}

        {/* 랜드마크 */}
        {landmarks.map((l) => (
          <g key={l.name} opacity={0.6}>
            <circle cx={l.x} cy={l.y} r={2.5} fill="#9fc2dd" />
            <text x={l.x + 6} y={l.y + 3} fill="#9fc2dd" fontSize="9.5">{l.name}</text>
          </g>
        ))}

        {/* 지반침하 히트맵 */}
        {showHeatmap && subsidenceHeatPoints.map((h) => (
          <circle key={h.pipeId} cx={h.x} cy={h.y} r={h.radius} fill={`url(#heat-${h.pipeId})`} className="pointer-events-none" />
        ))}

        {/* 관로 */}
        {pipesForRender.map((pipe) => {
          const ok = matches(pipe)
          const isSelected = pipe.id === selectedPipeId
          const isHovered = hover === pipe.id
          const color = STATUS_COLORS[pipe.status]
          const w = pipeWidth(pipe.diameterMm)
          return (
            <g key={pipe.id} opacity={ok || isSelected ? 1 : 0.14}>
              {isSelected && (
                <polyline
                  points={toPoints(pipe.path)}
                  fill="none" stroke={color} strokeWidth={w + 7} strokeLinecap="round" strokeLinejoin="round"
                  opacity={0.35}
                />
              )}
              <polyline
                points={toPoints(pipe.path)}
                fill="none"
                stroke="#04101c"
                strokeWidth={w + 1.6}
                strokeLinecap="round"
                strokeLinejoin="round"
                opacity={0.6}
              />
              <polyline
                points={toPoints(pipe.path)}
                fill="none"
                stroke={color}
                strokeWidth={isSelected ? w + 1.8 : isHovered ? w + 1 : w}
                strokeLinecap="round"
                strokeLinejoin="round"
                className="cursor-pointer transition-[stroke-width]"
                onClick={() => onSelect(pipe.id)}
                onPointerEnter={() => setHover(pipe.id)}
                onPointerLeave={() => setHover(null)}
              />
            </g>
          )
        })}

        {/* 이슈 아이콘 */}
        {pipes.filter((p) => p.issue && p.issueAt).map((pipe) => {
          const ok = matches(pipe)
          const meta = ISSUE_META[pipe.issue]
          const isSelected = pipe.id === selectedPipeId
          return (
            <g
              key={`issue-${pipe.id}`}
              transform={`translate(${pipe.issueAt.x}, ${pipe.issueAt.y})`}
              opacity={ok || isSelected ? 1 : 0.18}
              className="cursor-pointer"
              onClick={() => onSelect(pipe.id, 'inspection')}
              onPointerEnter={() => setHover(pipe.id)}
              onPointerLeave={() => setHover(null)}
            >
              {isSelected && <circle r={13} fill={meta.color} opacity={0.25} />}
              <circle r={9.5} fill="#0b1b2c" stroke={meta.color} strokeWidth={1.6} />
              <IssueIcon type={pipe.issue} x={-6} y={-6} width={12} height={12} color={meta.color} />
            </g>
          )
        })}
      </svg>

      {/* 줌 컨트롤 */}
      <div className="absolute right-3 top-3 flex flex-col gap-1">
        <button onClick={() => zoomBy(0.8)} className="w-8 h-8 rounded-lg bg-navy-800/85 border border-white/10 flex items-center justify-center text-white/70 hover:text-accent-300 hover:border-accent-400/40 transition-colors">
          <ZoomIn size={15} />
        </button>
        <button onClick={() => zoomBy(1.25)} className="w-8 h-8 rounded-lg bg-navy-800/85 border border-white/10 flex items-center justify-center text-white/70 hover:text-accent-300 hover:border-accent-400/40 transition-colors">
          <ZoomOut size={15} />
        </button>
        <button onClick={resetView} className="w-8 h-8 rounded-lg bg-navy-800/85 border border-white/10 flex items-center justify-center text-white/70 hover:text-accent-300 hover:border-accent-400/40 transition-colors">
          <RotateCcw size={13} />
        </button>
      </div>

      {/* 방위/축척 */}
      <div className="absolute left-3 top-3 flex items-center gap-2 px-2.5 py-1.5 rounded-lg bg-navy-800/70 border border-white/10 text-white/50">
        <Compass size={14} className="text-accent-400/80" />
        <div className="w-px h-3 bg-white/10" />
        <div className="flex items-center gap-1 text-[9.5px]">
          <span className="inline-block w-5 border-t border-white/40" />
          100m
        </div>
      </div>

      {/* 호버 툴팁 */}
      {hover && (
        <TooltipCard pipeId={hover} pipes={pipes} />
      )}
    </div>
  )
}

function TooltipCard({ pipeId, pipes }) {
  const pipe = pipes.find((p) => p.id === pipeId)
  if (!pipe) return null
  const color = STATUS_COLORS[pipe.status]
  return (
    <div className="pointer-events-none absolute left-3 bottom-3 glass-card px-3 py-2 text-xs">
      <div className="flex items-center gap-1.5 font-medium">
        <span className="status-dot" style={{ backgroundColor: color }} />
        {pipe.id} · {pipe.road}
      </div>
      <div className="text-white/45 mt-0.5">위험도 {pipe.riskScore} · φ{pipe.diameterMm}mm</div>
    </div>
  )
}
