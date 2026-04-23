import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import api from '../../utils/api'
import toast from 'react-hot-toast'

const roleColors = { ADMIN: 'bg-red-100 text-red-700', STAFF: 'bg-blue-100 text-blue-700', CITIZEN: 'bg-green-100 text-green-700' }

export default function AdminUsers() {
  const [users, setUsers] = useState([])
  const [total, setTotal] = useState(0)
  const [loading, setLoading] = useState(true)

  const load = () => {
    api.get('/admin/users').then(r => { setUsers(r.data.users); setTotal(r.data.total) }).catch(() => {}).finally(() => setLoading(false))
  }

  useEffect(() => { load() }, [])

  const changeRole = async (id, role) => {
    try {
      await api.patch(`/admin/users/${id}/role`, { role })
      toast.success('भूमिका बदलली!'); load()
    } catch { toast.error('बदल अयशस्वी') }
  }

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-xl font-bold text-gray-900 font-devanagari">वापरकर्ते व्यवस्थापन</h1>
        <p className="text-sm text-gray-500 mt-0.5">एकूण {total} वापरकर्ते नोंदणीकृत</p>
      </div>
      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b">
              <tr>{['#', 'नाव', 'ईमेल', 'फोन', 'भूमिका', 'नोंदणी दिनांक', 'कृती'].map(h => (
                <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase font-devanagari whitespace-nowrap">{h}</th>
              ))}</tr>
            </thead>
            <tbody className="divide-y">
              {loading ? <tr><td colSpan={7} className="py-12 text-center text-gray-400">लोड होत आहे...</td></tr>
                : users.map((u, i) => (
                  <motion.tr key={u.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.03 }} className="hover:bg-gray-50">
                    <td className="px-4 py-3 text-gray-400 text-xs">#{u.id}</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-saffron-100 rounded-full flex items-center justify-center">
                          <span className="text-saffron-600 font-bold text-xs">{u.name[0]}</span>
                        </div>
                        <span className="font-medium text-gray-900">{u.name}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-gray-500 text-xs">{u.email}</td>
                    <td className="px-4 py-3 text-gray-500 text-xs">{u.phone || '—'}</td>
                    <td className="px-4 py-3"><span className={`text-xs px-2.5 py-0.5 rounded-full font-semibold ${roleColors[u.role]}`}>{u.role}</span></td>
                    <td className="px-4 py-3 text-xs text-gray-400">{new Date(u.createdAt).toLocaleDateString('mr-IN')}</td>
                    <td className="px-4 py-3">
                      <select value={u.role} onChange={e => changeRole(u.id, e.target.value)}
                        className="text-xs border border-gray-200 rounded-lg px-2 py-1 focus:outline-none focus:ring-1 focus:ring-saffron-400">
                        <option value="CITIZEN">Citizen</option>
                        <option value="STAFF">Staff</option>
                        <option value="ADMIN">Admin</option>
                      </select>
                    </td>
                  </motion.tr>
                ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
