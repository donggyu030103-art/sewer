import { useMemo, useState } from 'react'
import { CloudRain } from 'lucide-react'
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, ReferenceLine } from 'recharts'
import { rainfallAdjustedForecast, STATUS_COLORS } from '../data/mockData'

export default function RainfallSimulator({ pipe }) {
  const [rainfall, setRainfall] = useState(30)

  const adjusted = useMemo(() => rainfallAdjustedForecast(pipe, rainfall), [pipe, rainfall])

  const data = [
    { date: pipe.riskHistory.at(-1).date, base: pipe.riskHistory.at(-1).score, adj: pipe.riskHistory.at(-1).score },
    ...pipe.riskForecast.map((f, i) => ({ date: f.date, base: f.score, adj: adjusted[i].score })),
  ]

  const level = rainfall < 40 ? '약한 비' : rainfall < 80 ? '보통 비' : rainfall < 120 ? '강한 비' : '집중호우'
  const peakAdj = Math.max(...adjusted.map((d) => d.score))
  const peakBase = Math.max(...pipe.riskForecast.map((d) => d.score))
  const delta = peakAdj - peakBase

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-1.5 text-[11px] text-white/45">
        <CloudRain size={13} /> 강우량 변화에 따른 위험도 시뮬레이션
      </div>

      <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3.5">
        <div className="flex items-center justify-between text-[11px] mb-2">
          <span className="text-white/55">예상 강우량</span>
          <span className="text-white/85 font-medium tabular">{rainfall}mm/h · {level}</span>
        </div>
        <input
          type="range" min={0} max={150} step={5} value={rainfall}
          onChange={(e) => setRainfall(Number(e.target.value))}
          className="w-full accent-accent-400"
        />
        <div className="flex justify-between text-[9.5px] text-white/30 mt-1">
          <span>0mm</span><span>75mm</span><span>150mm</span>
        </div>
      </div>

      <div style={{ height: 150 }}>
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 6, right: 8, bottom: 0, left: -18 }}>
            <CartesianGrid stroke="#ffffff10" vertical={false} />
            <XAxis dataKey="date" tick={{ fill: '#ffffff55', fontSize: 9.5 }} axisLine={{ stroke: '#ffffff1a' }} tickLine={false} />
            <YAxis domain={[0, 100]} tick={{ fill: '#ffffff55', fontSize: 9.5 }} axisLine={false} tickLine={false} width={28} />
            <ReferenceLine y={70} stroke="#f8717155" strokeDasharray="3 4" />
            <Tooltip
              contentStyle={{ background: '#0e2138', border: '1px solid #ffffff1f', borderRadius: 8, fontSize: 11 }}
              labelStyle={{ color: '#ffffff99' }}
              formatter={(v, name) => [v, name === 'base' ? '평시 예측' : '강우 반영 예측']}
            />
            <Line type="monotone" dataKey="base" stroke="#ffffff55" strokeWidth={1.5} strokeDasharray="4 3" dot={false} isAnimationActive={false} />
            <Line type="monotone" dataKey="adj" stroke="#fb923c" strokeWidth={2.2} dot={{ r: 2.5, fill: '#fb923c' }} isAnimationActive={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="rounded-xl border border-accent-400/20 bg-accent-500/[0.06] px-3.5 py-3 text-[11.5px] text-white/75 leading-relaxed">
        {level} 시나리오({rainfall}mm/h) 기준, 3개월 내 최고 위험도가 평시 예측 대비 <span className="font-semibold" style={{ color: STATUS_COLORS.warning }}>+{Math.max(0, delta)}</span> 상승할 것으로 예측됩니다. 최고 예측치 <span className="font-semibold text-white">{peakAdj}/100</span>.
      </div>
    </div>
  )
}
