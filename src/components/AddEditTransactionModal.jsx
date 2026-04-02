import { useState, useEffect } from 'react'
import { useFinanceStore } from '../store/useFinanceStore'

export default function AddEditTransactionModal({ open, onClose, edit }) {
  const addTransaction = useFinanceStore((s) => s.addTransaction)
  const updateTransaction = useFinanceStore((s) => s.updateTransaction)
  const categories = useFinanceStore((s) => s.categories)

  const [form, setForm] = useState({
    date: new Date().toISOString().slice(0, 10),
    amount: '',
    category: 'Food',
    type: 'expense',
    description: '',
  })

  useEffect(() => {
    if (edit) {
      setForm({ date: edit.date, amount: String(edit.amount), category: edit.category, type: edit.type, description: edit.description || '' })
    }
  }, [edit])

  if (!open) return null

  function submit(e) {
    e.preventDefault()
    const payload = {
      ...form,
      amount: Math.abs(Number(form.amount || 0)),
    }
    if (!payload.amount) return
    if (edit) {
      updateTransaction(edit.id, payload)
    } else {
      addTransaction(payload)
    }
    onClose()
  }

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <h3>{edit ? 'Edit' : 'Add'} transaction</h3>
        <form className="form" onSubmit={submit}>
          <div className="row">
            <div>
              <div className="summary-label">Date</div>
              <input className="input" type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} required />
            </div>
            <div>
              <div className="summary-label">Amount</div>
              <input className="input" type="number" min="0" step="0.01" placeholder="0.00" value={form.amount} onChange={(e) => setForm({ ...form, amount: e.target.value })} required />
            </div>
          </div>
          <div className="row">
            <div>
              <div className="summary-label">Type</div>
              <select className="select" value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })}>
                <option value="income">Income</option>
                <option value="expense">Expense</option>
              </select>
            </div>
            <div>
              <div className="summary-label">Category</div>
              <select className="select" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
                {categories.map((c) => (<option key={c} value={c}>{c}</option>))}
              </select>
            </div>
          </div>
          <div>
            <div className="summary-label">Description</div>
            <input className="input" type="text" placeholder="Optional details…" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
          </div>
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8, marginTop: 6 }}>
            <button type="button" className="button" onClick={onClose}>Cancel</button>
            <button type="submit" className="button primary">{edit ? 'Save' : 'Add'}</button>
          </div>
        </form>
      </div>
    </div>
  )
}

