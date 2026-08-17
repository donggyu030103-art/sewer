import { AlertTriangle, Droplets, Activity, Waves, RadioTower } from 'lucide-react'

export const ISSUE_ICON_MAP = {
  crack: AlertTriangle,
  leak: Droplets,
  flow: Activity,
  subsidence: Waves,
  sensor: RadioTower,
}

export function IssueIcon({ type, className, size = 14, ...rest }) {
  const Cmp = ISSUE_ICON_MAP[type] || AlertTriangle
  return <Cmp className={className} size={size} {...rest} />
}
