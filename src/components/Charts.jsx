import { Line, Doughnut } from 'react-chartjs-2'
import {
  Chart as ChartJS,
  LineElement,
  ArcElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Tooltip,
  Legend,
  Filler,
} from 'chart.js'
import { useFinanceStore } from '../store/useFinanceStore'

ChartJS.register(LineElement, ArcElement, CategoryScale, LinearScale, PointElement, Tooltip, Legend, Filler)

const lineOptions = {
  responsive: true,
  plugins: {
    legend: { display: true, position: 'bottom' },
    tooltip: { mode: 'index', intersect: false },
  },
  interaction: { mode: 'index', intersect: false },
  scales: {
    x: { grid: { display: false } },
    y: { grid: { color: 'rgba(0,0,0,.05)' } },
  },
}

export default function Charts() {
  const getMonthlySeries = useFinanceStore((s) => s.getMonthlySeries)
  const getExpenseByCategory = useFinanceStore((s) => s.getExpenseByCategory)
  const series = getMonthlySeries()
  const byCat = getExpenseByCategory()

  const lineData = {
    labels: series.labels,
    datasets: [
      {
        label: 'Balance',
        data: series.balance,
        borderColor: '#2563eb',
        backgroundColor: 'rgba(37,99,235,.15)',
        fill: true,
        tension: 0.35,
      },
      {
        label: 'Income',
        data: series.income,
        borderColor: '#059669',
        backgroundColor: 'rgba(5,150,105,.1)',
        fill: false,
        tension: 0.35,
      },
      {
        label: 'Expenses',
        data: series.expense,
        borderColor: '#e11d48',
        backgroundColor: 'rgba(225,29,72,.08)',
        fill: false,
        tension: 0.35,
      },
    ],
  }

  const doughnutData = {
    labels: byCat.labels,
    datasets: [
      {
        data: byCat.data,
        backgroundColor: [
          '#60a5fa', '#34d399', '#f472b6', '#f59e0b', '#818cf8', '#f87171', '#22d3ee', '#93c5fd', '#a7f3d0',
        ],
        borderWidth: 0,
      },
    ],
  }

  return (
    <div className="grid cols-2">
      <div className="panel">
        <h3>Trend (last 6 months)</h3>
        {series.labels.length ? <Line data={lineData} options={lineOptions} /> : <div className="empty">No data</div>}
      </div>
      <div className="panel">
        <h3>Spending by category</h3>
        {byCat.labels.length ? <Doughnut data={doughnutData} /> : <div className="empty">No expenses</div>}
      </div>
    </div>
  )
}

