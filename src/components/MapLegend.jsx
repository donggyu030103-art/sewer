import { STATUS_COLORS, STATUS_LABELS, ISSUE_META } from '../data/mockData'
import { IssueIcon } from './icons'

export default function MapLegend() {
  return (
    <div className="flex flex-wrap items-center gap-x-5 gap-y-2 px-4 py-2.5 border-t border-white/10 text-[11px] text-white/55">
      <span className="text-white/35 font-medium">관로 상태</span>
      {Object.entries(STATUS_LABELS).map(([key, label]) => (
        <span key={key} className="flex items-center gap-1.5">
          <span className="status-dot" style={{ backgroundColor: STATUS_COLORS[key] }} />
          {label}
        </span>
      ))}
      <span className="w-px h-3.5 bg-white/10 mx-1" />
      <span className="text-white/35 font-medium">이슈</span>
      {Object.entries(ISSUE_META).map(([key, meta]) => (
        <span key={key} className="flex items-center gap-1.5">
          <IssueIcon type={key} size={12} color={meta.color} />
          {meta.label}
        </span>
      ))}
      <span className="ml-auto text-white/30">드래그로 이동 · 스크롤/버튼으로 확대</span>
    </div>
  )
}
