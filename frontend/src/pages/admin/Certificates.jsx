import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiX, FiCheck, FiFileText } from 'react-icons/fi'
import api from '../../utils/api'
import toast from 'react-hot-toast'

const SB = { PENDING: 'badge-pending', UNDER_REVIEW: 'badge-progress', APPROVED: 'badge-resolved', REJECTED: 'badge-rejected', READY: 'badge-resolved' }
const SL = { PENDING: 'प्रलंबित', UNDER_REVIEW: 'पुनरावलोकन', APPROVED: 'मंजूर', REJECTED: 'नाकारले', READY: 'तयार' }
const STATUSES = ['PENDING', 'UNDER_REVIEW', 'APPROVED', 'REJECTED', 'READY']

export default function AdminCertificates() {
  const [certs, setCerts] = useState([])
  const [total, setTotal] = useState(0)
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState('')
  const [page, setPage] = useState(1)
  const [modal, setModal] = useState(null)

  const load = async () => {
    setLoading(true)
    try {
      const params = new URLSearchParams({ page, limit: 15 })
      if (filter) params.append('status', filter)
      const r = await api.get(`/certificates?${params}`)
      setCerts(r.data.certificates); setTotal(r.data.total)
    } catch { } finally { setLoading(false) }
  }

  useEffect(() => { load() }, [page, filter])

  const handleUpdate = async () => {
    try {
      await api.patch(`/certificates/${modal.cert.id}/status`, { status: modal.newStatus, remarks: modal.remarks })
      toast.success('स्थिती अद्यतनित!')
      setModal(null); load()
    } catch { toast.error('अद्यतन अयशस्वी') }
  }

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-xl font-bold text-gray-900 font-devanagari">प्रमाणपत्र अर्ज</h1>
        <p className="text-sm text-gray-500 mt-0.5">एकूण {total} अर्ज</p>
      </div>
      <div className="flex gap-2 flex-wrap">
        <button onClick={() => { setFilter(''); setPage(1) }} className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${!filter ? 'bg-saffron-500 text-white' : 'bg-white text-gray-600 border border-gray-200'}`}>सर्व</button>
        {STATUSES.map(s => (
          <button key={s} onClick={() => { setFilter(s); setPage(1) }} className={`px-4 py-2 rounded-full text-sm font-medium transition-all font-devanagari ${filter === s ? 'bg-saffron-500 text-white' : 'bg-white text-gray-600 border border-gray-200'}`}>{SL[s]}</button>
        ))}
      </div>
      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b">
              <tr>{['#', 'अर्जदार', 'प्रकार', 'पत्ता', 'नागरिक', 'स्थिती', 'दिनांक', 'कृती'].map(h => (
                <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase font-devanagari whitespace-nowrap">{h}</th>
              ))}</tr>
            </thead>
            <tbody className="divide-y">
              {loading ? <tr><td colSpan={8} className="py-12 text-center text-gray-400">लोड होत आहे...</td></tr>
                : certs.length === 0 ? <tr><td colSpan={8} className="py-12 text-center"><FiFileText className="mx-auto text-gray-300 mb-2" size={32} /><p className="text-gray-400 font-devanagari">अर्ज नाहीत</p></td></tr>
                  : certs.map(c => (
                    <tr key={c.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-4 py-3 text-gray-400 text-xs">#{c.id}</td>
                      <td className="px-4 py-3 font-medium text-gray-900">{c.applicantName}<br /><span className="text-xs font-mono text-gray-400">{c.trackingId}</span></td>
                      <td className="px-4 py-3"><span className="bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full text-xs font-semibold">{c.type}</span></td>
                      <td className="px-4 py-3 text-gray-500 text-xs max-w-32 truncate">{c.address}</td>
                      <td className="px-4 py-3 text-gray-600 text-xs">{c.user?.name}<br />{c.user?.phone}</td>
                      <td className="px-4 py-3"><span className={SB[c.status]}>{SL[c.status]}</span></td>
                      <td className="px-4 py-3 text-xs text-gray-400 whitespace-nowrap">{new Date(c.createdAt).toLocaleDateString('mr-IN')}</td>
                      <td className="px-4 py-3">
                        <button onClick={() => setModal({ cert: c, newStatus: c.status, remarks: '' })}
                          className="text-xs bg-saffron-50 text-saffron-700 hover:bg-saffron-100 px-3 py-1.5 rounded-lg font-semibold whitespace-nowrap">अद्यतन</button>
                      </td>
                    </tr>
                  ))}
            </tbody>
          </table>
        </div>
      </div>
      <AnimatePresence>
        {modal && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={() => setModal(null)}>
            <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} exit={{ scale: 0.9 }}
              onClick={e => e.stopPropagation()} className="bg-white rounded-2xl p-6 w-full max-w-md shadow-2xl">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-bold text-gray-900 font-devanagari">अर्ज स्थिती अद्यतन</h3>
                <button onClick={() => setModal(null)}><FiX size={18} /></button>
              </div>
              <p className="text-sm text-gray-500 mb-4">{modal.cert.applicantName} — {modal.cert.type}</p>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5 font-devanagari">नवीन स्थिती</label>
                  <select value={modal.newStatus} onChange={e => setModal({ ...modal, newStatus: e.target.value })} className="input-field">
                    {STATUSES.map(s => <option key={s} value={s}>{SL[s]}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5 font-devanagari">टिप्पणी</label>
                  <textarea value={modal.remarks} onChange={e => setModal({ ...modal, remarks: e.target.value })} rows={3}
                    className="input-field resize-none" placeholder="टिप्पणी लिहा..." />
                </div>
                <button onClick={handleUpdate} className="btn-primary w-full flex items-center justify-center gap-2">
                  <FiCheck size={16} /> जतन करा
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
