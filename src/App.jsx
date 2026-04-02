import './App.css'
import RoleSwitcher from './components/RoleSwitcher'
import SummaryCards from './components/SummaryCards'
import Charts from './components/Charts'
import Transactions from './components/Transactions'
import Insights from './components/Insights'
import { useFinanceStore } from './store/useFinanceStore'

export default function App() {
  const dark = useFinanceStore((s) => s.dark)

  // reflect dark toggle on root to leverage prefers-color-scheme styles
  if (typeof document !== 'undefined') {
    document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light')
  }

  return (
    <>
      <header className="app-header">
        <div className="title">
          <span className="title-badge">Finance</span>
          Dashboard
        </div>
        <RoleSwitcher />
      </header>

      <main className="container">
        <SummaryCards />
        <Charts />
        <div className="grid">
          <Transactions />
          <Insights />
        </div>
      </main>
    </>
  )
}
