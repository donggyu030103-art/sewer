// 하단동 AI 스마트 하수관로 관리 시스템 — 데모용 가상 데이터
// 실제 GPS 좌표가 아닌, 하단동을 모티브로 한 SVG 개념도 좌표계(viewBox 0 0 1000 640)를 사용한다.

export const MAP_VIEWBOX = { w: 1000, h: 640 }

export const STATUS_COLORS = {
  normal: '#4ade80',
  warning: '#fbbf24',
  danger: '#f87171',
}

export const STATUS_LABELS = {
  normal: '정상',
  warning: '주의',
  danger: '위험',
}

export const ISSUE_META = {
  crack: { label: '균열', color: '#f87171', icon: 'crack' },
  leak: { label: '누수', color: '#38bdf8', icon: 'leak' },
  flow: { label: '유량 이상', color: '#fb923c', icon: 'flow' },
  subsidence: { label: '지반침하 위험', color: '#c084fc', icon: 'subsidence' },
  sensor: { label: '센서 이상', color: '#94a3b8', icon: 'sensor' },
}

// ---- 배경 지형 (강 / 도로망 / 街廓) ----------------------------------------

export const riverPolygon = [
  { x: 0, y: 0 }, { x: 150, y: 0 }, { x: 128, y: 42 }, { x: 152, y: 90 }, { x: 122, y: 132 },
  { x: 158, y: 150 }, { x: 132, y: 190 }, { x: 118, y: 230 }, { x: 145, y: 268 }, { x: 150, y: 310 },
  { x: 120, y: 350 }, { x: 108, y: 390 }, { x: 136, y: 430 }, { x: 140, y: 470 }, { x: 112, y: 510 },
  { x: 100, y: 550 }, { x: 128, y: 596 }, { x: 132, y: 640 }, { x: 0, y: 640 },
]

// 간선(주도로) — 관로 대부분이 이 축을 따라 매설된다
const MAJOR_V = [220, 380, 520, 680, 820]
const MAJOR_H = [100, 220, 340, 460, 560]
// 이면도로(보조 가로망) — 街廓을 세분해 실제 도시 조직에 가깝게 표현
const MINOR_V = [300, 450, 600, 750, 900]
const MINOR_H = [160, 280, 400, 520]
// 외곽 경계도로
const EDGE_V = [175, 950]
const EDGE_H = [60, 600]

export const roadsBackdrop = [
  ...MAJOR_V.map((x) => ({ id: `mv-${x}`, tier: 'major', points: [{ x, y: 60 }, { x, y: 600 }] })),
  ...MAJOR_H.map((y) => ({ id: `mh-${y}`, tier: 'major', points: [{ x: 175, y }, { x: 950, y }] })),
  ...MINOR_V.map((x) => ({ id: `nv-${x}`, tier: 'minor', points: [{ x, y: 60 }, { x, y: 600 }] })),
  ...MINOR_H.map((y) => ({ id: `nh-${y}`, tier: 'minor', points: [{ x: 175, y }, { x: 950, y }] })),
  { id: 'edge-top', tier: 'minor', points: [{ x: 175, y: 60 }, { x: 950, y: 60 }] },
  { id: 'edge-bottom', tier: 'minor', points: [{ x: 175, y: 600 }, { x: 950, y: 600 }] },
]

// 街廓(블록) 자동 생성 — 주/이면도로 격자 사이 공간을 건물 밀집지로 표현
const ALL_V = [...new Set([...EDGE_V, ...MAJOR_V, ...MINOR_V])].sort((a, b) => a - b)
const ALL_H = [...new Set([...EDGE_H, ...MAJOR_H, ...MINOR_H])].sort((a, b) => a - b)
const BLOCK_MARGIN = 7

export const cityBlocks = []
for (let i = 0; i < ALL_V.length - 1; i++) {
  for (let j = 0; j < ALL_H.length - 1; j++) {
    const x = ALL_V[i] + BLOCK_MARGIN
    const y = ALL_H[j] + BLOCK_MARGIN
    const w = ALL_V[i + 1] - ALL_V[i] - BLOCK_MARGIN * 2
    const h = ALL_H[j + 1] - ALL_H[j] - BLOCK_MARGIN * 2
    if (w <= 8 || h <= 8) continue
    const seed = (i * 7 + j * 13) % 11
    cityBlocks.push({
      id: `blk-${i}-${j}`, x, y, w, h,
      density: seed % 3, // 0: 저밀도(공터/저층) 1: 중밀도 2: 고밀도(건물군)
      buildings: seed % 3 === 0 ? [] : buildLots(x, y, w, h, seed),
    })
  }
}

function buildLots(x, y, w, h, seed) {
  const cols = seed % 2 === 0 ? 2 : 3
  const rows = seed % 5 >= 3 ? 2 : 1
  const lots = []
  const gap = 3
  const lw = (w - gap * (cols - 1)) / cols
  const lh = (h - gap * (rows - 1)) / rows
  if (lw < 6 || lh < 6) return []
  for (let c = 0; c < cols; c++) {
    for (let r = 0; r < rows; r++) {
      if ((c + r + seed) % 4 === 3) continue
      lots.push({ x: x + c * (lw + gap), y: y + r * (lh + gap), w: lw, h: lh })
    }
  }
  return lots
}

export const roadLabels = [
  { text: '낙동대로', x: 220, y: 46 },
  { text: '하단로', x: 480, y: 88 },
  { text: '을숙도로', x: 480, y: 208 },
  { text: '신평로', x: 480, y: 328 },
  { text: '괴정로', x: 552, y: 96 },
  { text: '승학로', x: 712, y: 96 },
  { text: '강변순환로', x: 200, y: 500 },
]

export const landmarks = [
  { name: '하단역', x: 230, y: 232 },
  { name: '하단오거리', x: 388, y: 348 },
  { name: '을숙도', x: 68, y: 460 },
  { name: '하단2동 주민센터', x: 610, y: 244 },
  { name: '하단하수처리장', x: 150, y: 592 },
]

// ---- 관로 기초 정의 --------------------------------------------------------
// path: 관로가 지나는 도로 구간의 폴리라인 좌표

const BASE_PIPES = [
  { id: 'HD-001', road: '낙동대로 1구간', path: [{ x: 220, y: 100 }, { x: 220, y: 220 }], diameterMm: 600, material: 'PVC', installYear: 2009, status: 'normal', riskScore: 14, issue: null },
  { id: 'HD-002', road: '낙동대로 2구간', path: [{ x: 220, y: 220 }, { x: 220, y: 340 }], diameterMm: 600, material: 'PVC', installYear: 2009, status: 'normal', riskScore: 19, issue: null },
  { id: 'HD-003', road: '낙동대로 3구간', path: [{ x: 220, y: 340 }, { x: 220, y: 460 }], diameterMm: 900, material: '흄관', installYear: 1994, status: 'warning', riskScore: 46, issue: 'subsidence' },
  { id: 'HD-004', road: '낙동대로 4구간', path: [{ x: 220, y: 460 }, { x: 220, y: 560 }], diameterMm: 600, material: 'PVC', installYear: 2011, status: 'normal', riskScore: 16, issue: null },
  { id: 'HD-005', road: '하단로 1구간', path: [{ x: 220, y: 100 }, { x: 380, y: 100 }], diameterMm: 500, material: 'PVC', installYear: 2013, status: 'normal', riskScore: 11, issue: null },
  { id: 'HD-006', road: '하단로 2구간', path: [{ x: 380, y: 100 }, { x: 520, y: 100 }], diameterMm: 800, material: '흄관', installYear: 1992, status: 'warning', riskScore: 53, issue: 'crack' },
  { id: 'HD-007', road: '하단로 3구간', path: [{ x: 520, y: 100 }, { x: 680, y: 100 }], diameterMm: 500, material: 'PVC', installYear: 2015, status: 'normal', riskScore: 21, issue: null },
  { id: 'HD-008', road: '을숙도로 1구간', path: [{ x: 220, y: 220 }, { x: 380, y: 220 }], diameterMm: 600, material: 'PVC', installYear: 2008, status: 'normal', riskScore: 24, issue: null },
  { id: 'HD-009', road: '을숙도로 2구간', path: [{ x: 380, y: 220 }, { x: 520, y: 220 }], diameterMm: 1350, material: '철근콘크리트', installYear: 1988, status: 'danger', riskScore: 66, issue: 'leak' },
  { id: 'HD-010', road: '을숙도로 3구간', path: [{ x: 520, y: 220 }, { x: 680, y: 220 }], diameterMm: 600, material: 'PVC', installYear: 2016, status: 'normal', riskScore: 9, issue: null },
  { id: 'HD-011', road: '신평로 1구간', path: [{ x: 220, y: 340 }, { x: 380, y: 340 }], diameterMm: 700, material: 'PVC', installYear: 2005, status: 'normal', riskScore: 31, issue: null },
  { id: 'HD-018', road: '하단로 지하횡단 구간', path: [{ x: 380, y: 340 }, { x: 520, y: 340 }], diameterMm: 1800, material: '철근콘크리트', installYear: 1985, status: 'danger', riskScore: 78, issue: 'crack' },
  { id: 'HD-012', road: '신평로 2구간', path: [{ x: 520, y: 340 }, { x: 680, y: 340 }], diameterMm: 700, material: 'PVC', installYear: 2006, status: 'normal', riskScore: 27, issue: null },
  { id: 'HD-013', road: '괴정로 1구간', path: [{ x: 520, y: 100 }, { x: 520, y: 220 }], diameterMm: 800, material: '흄관', installYear: 1997, status: 'warning', riskScore: 48, issue: 'sensor' },
  { id: 'HD-014', road: '하단중앙로', path: [{ x: 380, y: 100 }, { x: 380, y: 220 }, { x: 380, y: 340 }], diameterMm: 600, material: 'PVC', installYear: 2010, status: 'normal', riskScore: 33, issue: null },
  { id: 'HD-015', road: '승학로 1구간', path: [{ x: 680, y: 100 }, { x: 680, y: 220 }], diameterMm: 600, material: 'PVC', installYear: 2012, status: 'normal', riskScore: 19, issue: null },
  { id: 'HD-016', road: '하단로 4구간', path: [{ x: 220, y: 460 }, { x: 380, y: 460 }], diameterMm: 600, material: 'PVC', installYear: 2007, status: 'normal', riskScore: 27, issue: null },
  { id: 'HD-017', road: '하단로 5구간', path: [{ x: 380, y: 460 }, { x: 520, y: 460 }], diameterMm: 900, material: '흄관', installYear: 1993, status: 'warning', riskScore: 55, issue: 'leak' },
  { id: 'HD-019', road: '승학로 2구간', path: [{ x: 680, y: 340 }, { x: 680, y: 460 }], diameterMm: 1200, material: '철근콘크리트', installYear: 1991, status: 'danger', riskScore: 71, issue: 'flow' },
  { id: 'HD-020', road: '하단로 6구간', path: [{ x: 520, y: 460 }, { x: 680, y: 460 }], diameterMm: 600, material: 'PVC', installYear: 2014, status: 'normal', riskScore: 24, issue: null },

  // 간선 차집관로(트렁크 라인) — 강변을 따라 하단하수처리장으로 이어지는 대구경 본선
  { id: 'HD-000', road: '하단 간선 차집관로 (강변순환로)', path: [
    { x: 190, y: 70 }, { x: 168, y: 110 }, { x: 192, y: 150 }, { x: 172, y: 190 }, { x: 158, y: 230 },
    { x: 185, y: 270 }, { x: 190, y: 310 }, { x: 160, y: 350 }, { x: 148, y: 390 }, { x: 176, y: 430 },
    { x: 180, y: 470 }, { x: 152, y: 510 }, { x: 140, y: 550 }, { x: 152, y: 592 },
  ], diameterMm: 2400, material: '철근콘크리트', installYear: 1990, status: 'normal', riskScore: 32, issue: null },

  // 이면도로 보조 관로 — 세부 가로망을 따라가는 지선
  { id: 'HD-021', road: '하단2로 1구간', path: [{ x: 300, y: 100 }, { x: 300, y: 220 }], diameterMm: 400, material: 'PVC', installYear: 2015, status: 'normal', riskScore: 13, issue: null },
  { id: 'HD-022', road: '하단2로 2구간', path: [{ x: 300, y: 220 }, { x: 300, y: 340 }], diameterMm: 400, material: 'PVC', installYear: 2015, status: 'normal', riskScore: 17, issue: null },
  { id: 'HD-023', road: '승학3로', path: [{ x: 600, y: 100 }, { x: 600, y: 220 }], diameterMm: 400, material: 'PVC', installYear: 2017, status: 'normal', riskScore: 12, issue: null },
  { id: 'HD-024', road: '하단중앙2로', path: [{ x: 220, y: 160 }, { x: 380, y: 160 }], diameterMm: 450, material: 'PVC', installYear: 2011, status: 'normal', riskScore: 22, issue: null },
  { id: 'HD-025', road: '을숙도2로', path: [{ x: 380, y: 280 }, { x: 520, y: 280 }], diameterMm: 450, material: 'PVC', installYear: 1999, status: 'warning', riskScore: 44, issue: 'sensor' },
  { id: 'HD-026', road: '신평2로', path: [{ x: 520, y: 400 }, { x: 680, y: 400 }], diameterMm: 450, material: 'PVC', installYear: 2013, status: 'normal', riskScore: 20, issue: null },
  { id: 'HD-027', road: '승학중로', path: [{ x: 750, y: 340 }, { x: 750, y: 460 }], diameterMm: 400, material: 'PVC', installYear: 2016, status: 'normal', riskScore: 15, issue: null },
  { id: 'HD-028', road: '하단로 7구간', path: [{ x: 220, y: 520 }, { x: 380, y: 520 }], diameterMm: 450, material: 'PVC', installYear: 2009, status: 'normal', riskScore: 26, issue: null },
  { id: 'HD-029', road: '신평3로', path: [{ x: 450, y: 460 }, { x: 450, y: 560 }], diameterMm: 400, material: 'PVC', installYear: 2012, status: 'normal', riskScore: 18, issue: null },

  // 간선-지선 연결관 — 낙동대로 축 관로를 강변 차집관로 본선에 연결하는 연결관
  { id: 'HD-031', road: 'HD-001 연결관', path: [{ x: 220, y: 100 }, { x: 190, y: 70 }], diameterMm: 500, material: 'PVC', installYear: 2009, status: 'normal', riskScore: 14, issue: null },
  { id: 'HD-032', road: 'HD-002 연결관', path: [{ x: 220, y: 220 }, { x: 158, y: 230 }], diameterMm: 500, material: 'PVC', installYear: 2009, status: 'normal', riskScore: 19, issue: null },
  { id: 'HD-033', road: 'HD-003 연결관', path: [{ x: 220, y: 340 }, { x: 160, y: 350 }], diameterMm: 700, material: '흄관', installYear: 1994, status: 'warning', riskScore: 41, issue: null },
  { id: 'HD-034', road: 'HD-004 연결관', path: [{ x: 220, y: 460 }, { x: 180, y: 470 }], diameterMm: 500, material: 'PVC', installYear: 2011, status: 'normal', riskScore: 16, issue: null },
  { id: 'HD-035', road: '하단하수처리장 유입관', path: [{ x: 220, y: 560 }, { x: 152, y: 592 }], diameterMm: 600, material: '철근콘크리트', installYear: 2011, status: 'normal', riskScore: 21, issue: null },
]

// ---- 유틸리티 ---------------------------------------------------------------

const clip = (v, lo = 3, hi = 98) => Math.max(lo, Math.min(hi, Math.round(v)))

function monthLabel(offset) {
  // offset 0 = 현재월(2026.08), 음수=과거, 양수=미래
  let y = 2026
  let m = 8 + offset
  while (m > 12) { m -= 12; y += 1 }
  while (m < 1) { m += 12; y -= 1 }
  return `${String(y).slice(2)}.${String(m).padStart(2, '0')}`
}

function buildRiskHistory(current, status, seed) {
  const drift = status === 'danger' ? 2.3 : status === 'warning' ? 1.15 : 0.2
  const volatility = status === 'danger' ? 3.2 : status === 'warning' ? 2.6 : 1.8
  const base = current - drift * 11
  const points = []
  for (let idx = 0; idx <= 11; idx++) {
    const wobble = Math.sin(idx * 1.7 + seed) * volatility + Math.cos(idx * 0.9 + seed) * (volatility * 0.4)
    const score = idx === 11 ? current : clip(base + drift * idx + wobble)
    points.push({ date: monthLabel(idx - 11), score })
  }
  return points
}

function buildRiskForecast(current, status, seed) {
  const drift = status === 'danger' ? 3.6 : status === 'warning' ? 2.1 : 0.4
  const points = []
  for (let k = 1; k <= 3; k++) {
    const wobble = Math.sin(k * 2.1 + seed) * 1.6
    points.push({ date: monthLabel(k), score: clip(current + drift * k + wobble, 3, 99) })
  }
  return points
}

function buildRiskFactors(pipe) {
  const ageYears = 2026 - pipe.installYear
  const { status, issue, riskScore } = pipe
  const seed = riskScore % 7
  const factors = [
    { key: 'age', label: '관로 노후도', value: clip((ageYears / 42) * 100 + seed * 2), desc: `설치 후 ${ageYears}년 경과 (${pipe.material})` },
    { key: 'crack', label: '균열 가능성', value: clip(issue === 'crack' ? 78 + seed * 2 : status === 'danger' ? 58 : status === 'warning' ? 38 : 12 + seed), desc: issue === 'crack' ? 'AI 영상 분석에서 균열 패턴 반복 감지' : '점검 영상 기준 특이 균열 없음' },
    { key: 'flow', label: '수위·유량 변화', value: clip(issue === 'flow' || issue === 'leak' ? 70 + seed : status === 'warning' ? 40 : 14 + seed), desc: issue === 'flow' ? '평균 대비 유량 변동폭 확대' : issue === 'leak' ? '구간 유량 손실 패턴 감지' : '정상 범위 내 변동' },
    { key: 'vibration', label: '진동 변화', value: clip(issue === 'sensor' ? 60 : status === 'danger' ? 50 + seed : status === 'warning' ? 30 : 10 + seed), desc: issue === 'sensor' ? '센서 신호 불안정으로 진동값 변동성 증가' : '진동 패턴 안정적' },
    { key: 'rain', label: '강우 영향', value: clip(status === 'danger' ? 60 + seed : status === 'warning' ? 40 : 18 + seed), desc: '최근 강우 시 유입량 증가 상관도 반영' },
  ]
  return factors
}

function buildSensors(pipe) {
  const d = pipe.diameterMm / 1000
  const seed = pipe.riskScore % 5
  const bump = pipe.status === 'danger' ? 1.6 : pipe.status === 'warning' ? 1.25 : 1
  return {
    level: Number((0.6 + d * 0.7 + seed * 0.05 * bump).toFixed(2)),
    flow: Number((Math.pow(d, 1.25) * 1.55 * bump + seed * 0.06).toFixed(2)),
    pressure: Math.round(95 + d * 55 + seed * 3 * bump),
    vibration: Number((pipe.status === 'danger' ? 5.4 + seed * 0.5 : pipe.status === 'warning' ? 2.6 + seed * 0.3 : 0.6 + seed * 0.15).toFixed(1)),
  }
}

function buildInspectionImage(pipe) {
  if (!pipe.issue) return { crackDetected: false, confidence: null, bbox: null }
  const seed = pipe.riskScore % 6
  const crackDetected = pipe.issue === 'crack'
  const confidence = pipe.id === 'HD-018'
    ? 97
    : crackDetected
      ? clip(86 + seed, 80, 99)
      : clip(58 + seed * 3, 50, 90)
  const bbox = { x: 0.36 + seed * 0.01, y: 0.32 + seed * 0.015, w: 0.24 + (seed % 3) * 0.02, h: 0.2 + (seed % 2) * 0.03 }
  return { crackDetected, confidence, bbox }
}

const RECOMMENDATION_TEXT = {
  danger: {
    crack: '현장 정밀점검 권고 — 균열 진행 여부를 확인하고 보수 우선순위를 최상위로 지정하십시오.',
    leak: '누수 지점 긴급 굴착 확인 및 보수 공사를 즉시 검토하십시오.',
    flow: '유량 이상 원인 조사와 관로 내부 재점검(CCTV)을 권고합니다.',
    subsidence: '주변 지반 정밀조사 및 도로 통제 여부 검토가 필요합니다.',
    sensor: '센서 재보정 또는 예비 센서 교체 후 재점검을 권고합니다.',
    default: '현장 정밀점검을 권고합니다.',
  },
  warning: {
    crack: '2주 이내 추가 정밀점검을 권고하며 균열 진행 여부를 추적 관찰하십시오.',
    leak: '유량 손실 구간에 대한 보완 점검과 인근 구간 연계 모니터링을 강화하십시오.',
    flow: '유량 패턴을 지속 모니터링하고 이상 지속 시 정밀점검으로 전환하십시오.',
    subsidence: '지표 침하 징후를 정기 순찰로 추적 관찰하십시오.',
    sensor: '센서 오차 범위를 재확인하고 보정 일정을 앞당기십시오.',
    default: '정기 점검 주기를 단축하여 관찰을 강화하십시오.',
  },
  normal: { default: '정기 점검 일정을 유지하십시오. 특이사항 없음.' },
}

function buildRecommendation(pipe) {
  const table = RECOMMENDATION_TEXT[pipe.status]
  return table[pipe.issue] || table.default
}

function buildAiSummary(pipe, factors) {
  const top = [...factors].sort((a, b) => b.value - a.value)[0]
  if (pipe.status === 'normal') {
    return `현재까지 수집된 센서·점검 데이터 기준 특이 위험 신호는 없습니다. 위험도 ${pipe.riskScore}/100로 안정 범위이며 정기 점검만으로 관리 가능한 상태입니다.`
  }
  const issueLabel = pipe.issue ? ISSUE_META[pipe.issue].label : '복합 요인'
  return `최근 데이터에서 '${issueLabel}' 관련 신호가 반복 감지되었습니다. 주요 원인은 ${top.label}(${top.value}/100)이며, 위험도가 최근 추세대로 진행될 경우 3개월 내 상승이 예상됩니다. ${buildRecommendation(pipe)}`
}

function buildInspectionHistory(pipe) {
  const seedBase = pipe.riskScore
  const history = [
    { date: '25.02.18', type: '정기점검', inspector: '부산환경공단 하단반', result: '이상 없음', note: '육안 점검 및 CCTV 촬영 완료' },
    { date: '25.08.09', type: '정기점검', inspector: '부산환경공단 하단반', result: pipe.status === 'normal' ? '이상 없음' : '경미한 이상 소견', note: pipe.status === 'normal' ? '특이사항 없음' : '균열/유량 패턴 추적 관찰 필요' },
  ]
  if (pipe.status !== 'normal') {
    history.push({
      date: '26.07.2' + (seedBase % 8),
      type: pipe.status === 'danger' ? '긴급 정밀점검' : '수시점검',
      inspector: 'AI 진단반 · 로봇캠 투입',
      result: pipe.status === 'danger' ? '위험 등급 상향' : '주의 등급 유지',
      note: pipe.issue ? `${ISSUE_META[pipe.issue].label} 관련 소견, AI 신뢰도 ${buildInspectionImage(pipe).confidence ?? '-'}%` : 'AI 종합 분석 결과 반영',
    })
  }
  return history
}

// ---- 파생 데이터 생성 --------------------------------------------------------

export const pipes = BASE_PIPES.map((base) => {
  const seed = base.riskScore % 9
  const riskHistory = buildRiskHistory(base.riskScore, base.status, seed)
  const riskForecast = buildRiskForecast(base.riskScore, base.status, seed)
  const riskFactors = buildRiskFactors(base)
  const sensors = base.id === 'HD-018'
    ? { level: 2.3, flow: 4.76, pressure: 184, vibration: 6.8 }
    : buildSensors(base)
  const inspectionImage = buildInspectionImage(base)
  const subsidenceRisk = base.issue === 'subsidence'
    ? clip(base.riskScore + 18, 10, 96)
    : base.status === 'danger'
      ? clip(base.riskScore + 8, 10, 96)
      : base.status === 'warning'
        ? clip(base.riskScore - 4, 10, 96)
        : clip(base.riskScore - 6, 3, 40)
  const lastPt = base.path[base.path.length - 1]
  const firstPt = base.path[0]
  const midPoint = base.path.length === 3
    ? base.path[1]
    : { x: (firstPt.x + lastPt.x) / 2, y: (firstPt.y + lastPt.y) / 2 }

  return {
    ...base,
    lastInspection: '2025.08.09',
    riskHistory,
    riskForecast,
    riskFactors,
    sensors,
    inspectionImage,
    subsidenceRisk,
    recommendation: buildRecommendation(base),
    aiSummary: base.id === 'HD-018'
      ? '최근 4주간 균열 신뢰도 97%로 지속 감지되었고, 진동값이 평균 대비 약 32% 증가했습니다. 인근 지반침하 위험도 함께 상승 중이므로 24시간 이내 현장 정밀점검을 권고합니다.'
      : buildAiSummary(base, riskFactors),
    inspectionHistory: buildInspectionHistory(base),
    issueAt: base.issue ? midPoint : null,
  }
})

export const pipesById = Object.fromEntries(pipes.map((p) => [p.id, p]))

// ---- 지반침하 히트맵 --------------------------------------------------------

export const subsidenceHeatPoints = pipes
  .filter((p) => p.subsidenceRisk >= 38)
  .map((p) => {
    const pt = p.issueAt || p.path[0]
    return { x: pt.x, y: pt.y, intensity: p.subsidenceRisk / 100, radius: 40 + p.subsidenceRisk * 0.9, pipeId: p.id }
  })

// ---- 실시간 알림 ------------------------------------------------------------

export const alerts = [
  { id: 'AL-01', time: '08:41', pipeId: 'HD-018', severity: 'danger', message: 'HD-018 균열 신뢰도 97% — 현장 정밀점검 필요' },
  { id: 'AL-02', time: '07:58', pipeId: 'HD-019', severity: 'danger', message: 'HD-019 유량 이상 패턴 감지 (평균 대비 +41%)' },
  { id: 'AL-03', time: '07:20', pipeId: 'HD-009', severity: 'danger', message: 'HD-009 구간 누수 의심, 유량 손실 지속' },
  { id: 'AL-04', time: '06:47', pipeId: 'HD-017', severity: 'warning', message: 'HD-017 소규모 누수 징후, 추적 관찰 등록' },
  { id: 'AL-05', time: '05:55', pipeId: 'HD-013', severity: 'warning', message: 'HD-013 센서 신호 불안정, 재보정 대기' },
  { id: 'AL-06', time: '05:12', pipeId: 'HD-006', severity: 'warning', message: 'HD-006 균열 의심 구간 AI 재검토 완료' },
  { id: 'AL-07', time: '04:30', pipeId: 'HD-003', severity: 'warning', message: 'HD-003 인근 지표침하 0.4mm 변위 감지' },
]

// ---- KPI ---------------------------------------------------------------

export function computeKpi() {
  const total = pipes.length
  const normal = pipes.filter((p) => p.status === 'normal').length
  const warning = pipes.filter((p) => p.status === 'warning').length
  const danger = pipes.filter((p) => p.status === 'danger').length
  return { total, normal, warning, danger }
}

export function rainfallAdjustedForecast(pipe, rainfallMm) {
  // 강우량(mm)에 따른 위험도 변화 시뮬레이션 — 데모용 단순 모델
  const sensitivity = pipe.status === 'danger' ? 0.34 : pipe.status === 'warning' ? 0.22 : 0.1
  return pipe.riskForecast.map((pt, idx) => ({
    ...pt,
    score: clip(pt.score + rainfallMm * sensitivity * (0.7 + idx * 0.25), 3, 99),
  }))
}
