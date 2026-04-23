import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiFilter, FiX, FiCheck, FiMessageSquare } from 'react-icons/fi'
import api from '../../utils/api'
import toast from 'react-hot-toast'

const statusColors = { PENDING: 'badge-pending', IN_PROGRESS: 'badge-progress', RESOLVED: 'badge-resolved', REJECTED: 'badge-rejected' }
const statusLabels = { PENDING: 'प्रलंबित', IN_PROGRESS: 'प्रगतीपथावर', RESOLVED: 'निराकरण', REJECTED: 'नाकारले' }
const STATUSES = ['PENDING', 'IN_PROGRESS', 'RESOLVED', 'REJECTED']

export default function AdminComplaints() {
  const [complaints, setComplaints] = useState([])
  const [total, setTotal] = useState(0)
  const [loading, setLoading] = useState(true)
  const [statusFilter, setStatusFilter] = useState('')
  const [page, setPage] = useState(1)
  const [updating, setUpdating] = useState(null)
  const [modal, setModal] = useState(null) // { complaint, newStatus, remark }

  const load = async () => {
    setLoading(true)
    try {
      const params = new URLSearchParams({ page, limit: 15 })
      if (statusFilter) params.append('status', statusFilter)
      const r = await api.get(`/complaints?${params}`)
      setComplaints(r.data.complaints); setTotal(r.data.total)
    } catch { toast.error('लोड करण्यात अडचण') } finally { setLoading(false) }
  }

  useEffect(() => { load() }, [page, statusFilter])

  const handleUpdate = async () => {
    if (!modal?.remark?.trim()) return toast.error('टिप्पणी आवश्यक आहे')
    setUpdating(modal.complaint.id)
    try {
      await api.patch(`/complaints/${modal.complaint.id}/status`, { status: modal.newStatus, remark: modal.remark })
      toast.success('स्थिती अद्यतनित!')
      setModal(null)
      load()
    } catch { toast.error('अद्यतन अयशस्वी') } finally { setUpdating(null) }
  }

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-gray-900 font-devanagari">तक्रार व्यवस्थापन</h1>
          <p className="text-sm text-gray-500 mt-0.5">एकूण {total} तक्रारी</p>
        </div>
      </div>

      {/* Filters */}
      <div className="flex gap-2 flex-wrap">
        <button onClick={() => { setStatusFilter(''); setPage(1) }} className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium transition-all ${!statusFilter ? 'bg-saffron-500 text-white' : 'bg-white text-gray-600 border border-gray-200 hover:border-saffron-300'}`}>
          <FiFilter size={13} /> सर्व
        </button>
        {STATUSES.map(s => (
          <button key={s} onClick={() => { setStatusFilter(s); setPage(1) }} className={`px-4 py-2 rounded-full text-sm font-medium transition-all font-devanagari ${statusFilter === s ? 'bg-saffron-500 text-white' : 'bg-white text-gray-600 border border-gray-200 hover:border-saffron-300'}`}>
            {statusLabels[s]}
          </button>
        ))}
      </div>

      {/* Table */}
      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b">
              <tr>
                {['ID', 'विषय', 'नागरिक', 'श्रेणी', 'प्राधान्य', 'स्थिती', 'दिनांक', 'कृती'].map(h => (
                  <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase font-devanagari whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y">
              {loading ? (
                <tr><td colSpan={8} className="py-12 text-center text-gray-400">लोड होत आहे...</td></tr>
              ) : complaints.length === 0 ? (
                <tr><td colSpan={8} className="py-12 text-center">
                  <FiMessageSquare className="mx-auto text-gray-300 mb-2" size={32} />
                  <p className="text-gray-400 font-devanagari">तक्रारी नाहीत</p>
                </td></tr>
              ) : complaints.map(c => (
                <tr key={c.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-4 py-3 font-mono text-xs text-gray-400">#{c.id}</td>
                  <td className="px-4 py-3 max-w-48">
                    <p className="font-medium text-gray-900 truncate">{c.title}</p>
                    <p className="text-xs text-gray-400 font-mono">{c.trackingId}</p>
                  </td>
                  <td className="px-4 py-3 text-gray-600 whitespace-nowrap">{c.user?.name}<br/><span className="text-xs text-gray-400">{c.user?.phone}</span></td>
                  <td className="px-4 py-3"><span className="bg-gray-100 text-gray-700 px-2 py-0.5 rounded-full text-xs">{c.category}</span></td>
                  <td className="px-4 py-3"><span className={`text-xs px-2 py-0.5 rounded-full ${c.priority === 'URGENT' ? 'bg-red-100 text-red-700' : c.priority === 'HIGH' ? 'bg-orange-100 text-orange-700' : 'bg-gray-100 text-gray-600'}`}>{c.priority}</span></td>
                  <td className="px-4 py-3"><span className={statusColors[c.status]}>{statusLabels[c.status]}</span></td>
                  <td className="px-4 py-3 text-xs text-gray-400 whitespace-nowrap">{new Date(c.createdAt).toLocaleDateString('mr-IN')}</td>
                  <td className="px-4 py-3">
                    <button onClick={() => setModal({ complaint: c, newStatus: c.status, remark: '' })}
                      className="text-xs bg-saffron-50 text-saffron-700 hover:bg-saffron-100 px-3 py-1.5 rounded-lg font-semibold transition-colors whitespace-nowrap">
                      अद्यतन करा
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {total > 15 && (
          <div className="px-6 py-4 border-t flex items-center justify-between">
            <p className="text-sm text-gray-500">{total} पैकी {Math.min(page * 15, total)} दाखवत आहे</p>
            <div className="flex gap-2">
              <button disabled={page === 1} onClick={() => setPage(p => p - 1)} className="px-3 py-1 rounded border text-sm disabled:opacity-40 hover:bg-gray-50">←</button>
              <button disabled={page * 15 >= total} onClick={() => setPage(p => p + 1)} className="px-3 py-1 rounded border text-sm disabled:opacity-40 hover:bg-gray-50">→</button>
            </div>
          </div>
        )}
      </div>

      {/* Modal */}
      <AnimatePresence>
        {modal && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
            onClick={() => setModal(null)}>
            <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9 }}
              onClick={e => e.stopPropagation()} className="bg-white rounded-2xl p-6 w-full max-w-md shadow-2xl">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-bold text-gray-900 font-devanagari">तक्रार स्थिती अद्यतन</h3>
                <button onClick={() => setModal(null)} className="p-1 hover:bg-gray-100 rounded-lg"><FiX size={18} /></button>
              </div>
              <p className="text-sm text-gray-500 mb-4 font-medium">{modal.complaint.title}</p>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5 font-devanagari">नवीन स्थिती</label>
                  <select value={modal.newStatus} onChange={e => setModal({ ...modal, newStatus: e.target.value })} className="input-field">
                    {STATUSES.map(s => <option key={s} value={s}>{statusLabels[s]}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5 font-devanagari">टिप्पणी *</label>
                  <textarea value={modal.remark} onChange={e => setModal({ ...modal, remark: e.target.value })} rows={3}
                    className="input-field resize-none" placeholder="अद्यतनाबद्दल टिप्पणी लिहा..." />
                </div>
                <button onClick={handleUpdate} disabled={!!updating} className="btn-primary w-full flex items-center justify-center gap-2">
                  {updating ? <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" /> : <FiCheck size={16} />}
                  {updating ? 'जतन करत आहे...' : 'जतन करा'}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
