import { useMemo } from 'react'
import { useFinanceStore } from '../store/useFinanceStore'

function formatCurrency(n) {
  return n.toLocaleString(undefined, { style: 'currency', currency: 'USD', maximumFractionDigits: 0 })
}

export default function SummaryCards() {
  const getSummary = useFinanceStore((s) => s.getSummary)
  const summary = getSummary()
  const deltas = useMemo(() => {
    // mock deltas for visual feedback
    return {
      balance: { v: Math.round((Math.random() * 8 + 1) * 10) / 10, dir: Math.random() > 0.4 ? 'up' : 'down' },
      income: { v: Math.round((Math.random() * 5 + 1) * 10) / 10, dir: 'up' },
      expenses: { v: Math.round((Math.random() * 6 + 1) * 10) / 10, dir: 'down' },
    }
  }, [])

  const items = [
    { label: 'Total Balance', value: summary.balance, delta: deltas.balance },
    { label: 'Income', value: summary.income, delta: deltas.income },
    { label: 'Expenses', value: summary.expenses, delta: deltas.expenses },
  ]

  return (
    <div className="grid cols-3">
      {items.map((it) => (
        <div key={it.label} className="summary-card">
          <div className="kpi">
            <div className="summary-metric">{formatCurrency(Math.max(0, Math.round(it.value)))}</div>
            <div className="summary-label">{it.label}</div>
          </div>
          <div style={{ justifySelf: 'end', textAlign: 'right' }}>
            <div className={`delta ${it.delta.dir}`}>{it.delta.dir === 'up' ? '▲' : '▼'} {it.delta.v}%</div>
            <div className="summary-label">vs last month</div>
          </div>
        </div>
      ))}
    </div>
  )
}

