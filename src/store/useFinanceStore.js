import { create } from 'zustand'

const categoriesSeed = ['Salary', 'Investments', 'Food', 'Transport', 'Rent', 'Shopping', 'Health', 'Entertainment', 'Utilities']

function monthShift(date, shift) {
  const d = new Date(date)
  d.setMonth(d.getMonth() + shift)
  return d
}

function randomAmount(min, max) {
  return Math.round((Math.random() * (max - min) + min) * 100) / 100
}

function generateSeedTransactions() {
  const now = new Date()
  const items = []
  for (let m = 5; m >= 0; m--) {
    const baseDate = monthShift(now, -m)
    // one income per month
    items.push({
      id: crypto.randomUUID(),
      date: new Date(baseDate.getFullYear(), baseDate.getMonth(), 1).toISOString().slice(0, 10),
      amount: randomAmount(2500, 4200),
      category: 'Salary',
      type: 'income',
      description: 'Monthly paycheck',
    })
    // some expenses
    const expenseCount = 6 + Math.floor(Math.random() * 5)
    for (let i = 0; i < expenseCount; i++) {
      const day = 2 + Math.floor(Math.random() * 26)
      const category = categoriesSeed[Math.floor(Math.random() * categoriesSeed.length)]
      const amount = category === 'Rent'
        ? randomAmount(700, 1300)
        : randomAmount(8, 220)
      items.push({
        id: crypto.randomUUID(),
        date: new Date(baseDate.getFullYear(), baseDate.getMonth(), day).toISOString().slice(0, 10),
        amount,
        category,
        type: 'expense',
        description: category,
      })
    }
  }
  // Sort newest first
  return items.sort((a, b) => new Date(b.date) - new Date(a.date))
}

const initialTransactions = generateSeedTransactions()

export const useFinanceStore = create((set, get) => ({
  transactions: initialTransactions,
  categories: categoriesSeed,
  role: 'viewer', // 'viewer' | 'admin'
  dark: false,
  filters: {
    query: '',
    type: 'all', // all | income | expense
    category: 'all',
    sortBy: 'date', // date | amount
    sortDir: 'desc', // asc | desc
  },

  setRole: (role) => set({ role }),
  toggleDark: () => set((s) => ({ dark: !s.dark })),

  setFilter: (key, value) => set((s) => ({ filters: { ...s.filters, [key]: value } })),
  resetFilters: () => set((s) => ({ filters: { ...s.filters, query: '', type: 'all', category: 'all', sortBy: 'date', sortDir: 'desc' } })),

  addTransaction: (tx) => set((s) => ({ transactions: [{ ...tx, id: crypto.randomUUID() }, ...s.transactions] })),
  updateTransaction: (id, patch) => set((s) => ({
    transactions: s.transactions.map((t) => (t.id === id ? { ...t, ...patch } : t)),
  })),
  deleteTransaction: (id) => set((s) => ({ transactions: s.transactions.filter((t) => t.id !== id) })),

  // Derived helpers
  getFilteredTransactions: () => {
    const { transactions, filters } = get()
    const q = filters.query.trim().toLowerCase()
    let list = transactions.filter((t) => {
      const matchesQuery =
        !q ||
        t.description?.toLowerCase().includes(q) ||
        t.category.toLowerCase().includes(q)
      const matchesType = filters.type === 'all' || t.type === filters.type
      const matchesCat = filters.category === 'all' || t.category === filters.category
      return matchesQuery && matchesType && matchesCat
    })
    list = list.sort((a, b) => {
      let cmp = 0
      if (filters.sortBy === 'date') {
        cmp = new Date(a.date) - new Date(b.date)
      } else {
        cmp = a.amount - b.amount
      }
      return filters.sortDir === 'asc' ? cmp : -cmp
    })
    return list
  },

  getSummary: () => {
    const { transactions } = get()
    const income = transactions.filter((t) => t.type === 'income').reduce((s, t) => s + t.amount, 0)
    const expenses = transactions.filter((t) => t.type === 'expense').reduce((s, t) => s + t.amount, 0)
    const balance = income - expenses
    return { income, expenses, balance }
  },

  getMonthlySeries: () => {
    const { transactions } = get()
    const map = new Map()
    transactions.forEach((t) => {
      const d = new Date(t.date)
      const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`
      if (!map.has(key)) map.set(key, { income: 0, expense: 0 })
      const entry = map.get(key)
      if (t.type === 'income') entry.income += t.amount
      else entry.expense += t.amount
    })
    // Keep last 6 months sorted
    const entries = [...map.entries()].sort((a, b) => a[0].localeCompare(b[0]))
    const last6 = entries.slice(-6)
    const labels = last6.map(([k]) => k)
    const income = last6.map(([, v]) => Math.round(v.income * 100) / 100)
    const expense = last6.map(([, v]) => Math.round(v.expense * 100) / 100)
    const balance = last6.map(([, v]) => Math.round((v.income - v.expense) * 100) / 100)
    return { labels, income, expense, balance }
  },

  getExpenseByCategory: () => {
    const { transactions } = get()
    const map = new Map()
    transactions.filter((t) => t.type === 'expense').forEach((t) => {
      map.set(t.category, (map.get(t.category) || 0) + t.amount)
    })
    const labels = [...map.keys()]
    const data = [...map.values()].map((v) => Math.round(v * 100) / 100)
    return { labels, data }
  },

  getInsights: () => {
    const { getExpenseByCategory, getMonthlySeries } = get()
    const byCat = getExpenseByCategory()
    let topCategory = null
    if (byCat.labels.length) {
      const maxIdx = byCat.data.indexOf(Math.max(...byCat.data))
      topCategory = { category: byCat.labels[maxIdx], amount: byCat.data[maxIdx] }
    }
    const series = getMonthlySeries()
    const n = series.labels.length
    const thisMonth = n ? series.expense[n - 1] : 0
    const prevMonth = n > 1 ? series.expense[n - 2] : 0
    const delta = thisMonth - prevMonth
    const deltaPct = prevMonth ? (delta / prevMonth) * 100 : 0
    return {
      topCategory,
      monthlyComparison: { thisMonth, prevMonth, delta, deltaPct },
    }
  },
})) 

