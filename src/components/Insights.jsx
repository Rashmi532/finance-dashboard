import { useFinanceStore } from '../store/useFinanceStore'

function fmt(n) {
  return n.toLocaleString(undefined, { style: 'currency', currency: 'USD', maximumFractionDigits: 0 })
}

export default function Insights() {
  const getInsights = useFinanceStore((s) => s.getInsights)
  const insights = getInsights()
  const top = insights.topCategory
  const m = insights.monthlyComparison

  return (
    <div className="panel">
      <h3>Insights</h3>
      <div className="grid">
        <div className="summary-card">
          <div className="kpi">
            <div className="summary-label">Highest spending category</div>
            <div className="summary-metric">{top ? top.category : '—'}</div>
          </div>
          <div className="delta down">{top ? `▼ ${fmt(top.amount)}` : 'No data'}</div>
        </div>
        <div className="summary-card">
          <div className="kpi">
            <div className="summary-label">This month vs last month (expenses)</div>
            <div className="summary-metric">{fmt(m.thisMonth)} vs {fmt(m.prevMonth)}</div>
          </div>
          <div className={`delta ${m.delta >= 0 ? 'down' : 'up'}`}>
            {m.delta >= 0 ? '▼' : '▲'} {Math.abs(m.deltaPct).toFixed(1)}%
          </div>
        </div>
      </div>
    </div>
  )
}

