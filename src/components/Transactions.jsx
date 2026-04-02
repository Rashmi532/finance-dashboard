import { useMemo, useState } from 'react'
import { useFinanceStore } from '../store/useFinanceStore'
import AddEditTransactionModal from './AddEditTransactionModal'

function fmt(n) {
  return n.toLocaleString(undefined, { style: 'currency', currency: 'USD', maximumFractionDigits: 2 })
}

export default function Transactions() {
  const role = useFinanceStore((s) => s.role)
  const categories = useFinanceStore((s) => s.categories)
  const filters = useFinanceStore((s) => s.filters)
  const setFilter = useFinanceStore((s) => s.setFilter)
  const resetFilters = useFinanceStore((s) => s.resetFilters)
  const getFilteredTransactions = useFinanceStore((s) => s.getFilteredTransactions)
  const deleteTx = useFinanceStore((s) => s.deleteTransaction)
  const [modalOpen, setModalOpen] = useState(false)
  const [edit, setEdit] = useState(null)

  const list = useMemo(() => getFilteredTransactions(), [filters, getFilteredTransactions])

  return (
    <div className="panel">
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8, marginBottom: 10 }}>
        <h3 style={{ margin: 0 }}>Transactions</h3>
        <div className="toolbar">
          <input className="input" placeholder="Search description or category…" value={filters.query} onChange={(e) => setFilter('query', e.target.value)} />
          <select className="select" value={filters.type} onChange={(e) => setFilter('type', e.target.value)}>
            <option value="all">All</option>
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>
          <select className="select" value={filters.category} onChange={(e) => setFilter('category', e.target.value)}>
            <option value="all">All categories</option>
            {categories.map((c) => (<option key={c} value={c}>{c}</option>))}
          </select>
          <select className="select" value={filters.sortBy} onChange={(e) => setFilter('sortBy', e.target.value)}>
            <option value="date">Sort by date</option>
            <option value="amount">Sort by amount</option>
          </select>
          <select className="select" value={filters.sortDir} onChange={(e) => setFilter('sortDir', e.target.value)}>
            <option value="desc">Desc</option>
            <option value="asc">Asc</option>
          </select>
          <button className="button" onClick={resetFilters}>Reset</button>
          {role === 'admin' && (
            <button className="button primary" onClick={() => { setEdit(null); setModalOpen(true) }}>Add</button>
          )}
        </div>
      </div>
      {!list.length ? (
        <div className="empty">No transactions match your filters.</div>
      ) : (
        <div style={{ overflowX: 'auto' }}>
          <table className="table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Description</th>
                <th>Category</th>
                <th>Type</th>
                <th style={{ textAlign: 'right' }}>Amount</th>
                {role === 'admin' && <th></th>}
              </tr>
            </thead>
            <tbody>
              {list.map((t) => (
                <tr key={t.id}>
                  <td>{t.date}</td>
                  <td>{t.description || '-'}</td>
                  <td><span className="chip">{t.category}</span></td>
                  <td><span className={`chip ${t.type}`}>{t.type}</span></td>
                  <td style={{ textAlign: 'right', color: t.type === 'expense' ? '#e11d48' : '#059669' }}>
                    {t.type === 'expense' ? '-' : '+'}{fmt(t.amount)}
                  </td>
                  {role === 'admin' && (
                    <td style={{ textAlign: 'right' }}>
                      <button className="button" onClick={() => { setEdit(t); setModalOpen(true) }}>Edit</button>{' '}
                      <button className="button" onClick={() => deleteTx(t.id)}>Delete</button>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <AddEditTransactionModal open={modalOpen} onClose={() => setModalOpen(false)} edit={edit} />
    </div>
  )
}

