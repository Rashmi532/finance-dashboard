import { useFinanceStore } from '../store/useFinanceStore'

export default function RoleSwitcher() {
  const role = useFinanceStore((s) => s.role)
  const dark = useFinanceStore((s) => s.dark)
  const setRole = useFinanceStore((s) => s.setRole)
  const toggleDark = useFinanceStore((s) => s.toggleDark)

  return (
    <div className="toolbar">
      <span className="chip">Role</span>
      <select className="select" value={role} onChange={(e) => setRole(e.target.value)}>
        <option value="viewer">Viewer</option>
        <option value="admin">Admin</option>
      </select>
      <button className="button" onClick={toggleDark}>{dark ? '🌙 Dark' : '☀️ Light'}</button>
    </div>
  )
}

