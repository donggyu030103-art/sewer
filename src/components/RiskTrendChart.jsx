import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, ReferenceLine } from 'recharts'

export default function RiskTrendChart({ pipe, height = 160 }) {
  const data = [
    ...pipe.riskHistory.map((h) => ({ date: h.date, actual: h.score, predicted: null })),
    ...pipe.riskForecast.map((f) => ({ date: f.date, actual: null, predicted: f.score })),
  ]
  // 실측-예측 라인을 매끄럽게 이어주기 위해 마지막 실측점을 예측 시작점으로 복제
  const bridgeIdx = pipe.riskHistory.length - 1
  data[bridgeIdx] = { ...data[bridgeIdx], predicted: data[bridgeIdx].actual }

  return (
    <div style={{ height }}>
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data} margin={{ top: 6, right: 8, bottom: 0, left: -18 }}>
          <CartesianGrid stroke="#ffffff10" vertical={false} />
          <XAxis dataKey="date" tick={{ fill: '#ffffff55', fontSize: 9.5 }} axisLine={{ stroke: '#ffffff1a' }} tickLine={false} interval={2} />
          <YAxis domain={[0, 100]} tick={{ fill: '#ffffff55', fontSize: 9.5 }} axisLine={false} tickLine={false} width={28} />
          <ReferenceLine y={70} stroke="#f8717155" strokeDasharray="3 4" />
          <ReferenceLine y={40} stroke="#fbbf2455" strokeDasharray="3 4" />
          <Tooltip
            contentStyle={{ background: '#0e2138', border: '1px solid #ffffff1f', borderRadius: 8, fontSize: 11 }}
            labelStyle={{ color: '#ffffff99' }}
            formatter={(v, name) => [v, name === 'actual' ? '실측 위험도' : 'AI 예측']}
          />
          <Line type="monotone" dataKey="actual" stroke="#22d3ee" strokeWidth={2} dot={false} isAnimationActive={false} />
          <Line type="monotone" dataKey="predicted" stroke="#c084fc" strokeWidth={2} strokeDasharray="5 4" dot={false} isAnimationActive={false} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}
