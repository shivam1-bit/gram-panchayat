import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiPlus, FiX, FiTrash2 } from 'react-icons/fi'
import api from '../../utils/api'
import toast from 'react-hot-toast'

const TYPE_OPTS = ['GENERAL', 'TAX', 'MEETING', 'TENDER', 'ELECTION', 'EMERGENCY']
const TYPE_LABELS = { GENERAL: 'सामान्य', TAX: 'कर', MEETING: 'बैठक', TENDER: 'निविदा', ELECTION: 'निवडणूक', EMERGENCY: 'आपत्कालीन' }
const TYPE_COLORS = { GENERAL: 'bg-blue-100 text-blue-700', TAX: 'bg-red-100 text-red-700', MEETING: 'bg-green-100 text-green-700', TENDER: 'bg-purple-100 text-purple-700', ELECTION: 'bg-orange-100 text-orange-700', EMERGENCY: 'bg-red-200 text-red-800' }

export default function AdminNotices() {
  const [notices, setNotices] = useState([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState({ title: '', titleMr: '', content: '', contentMr: '', type: 'GENERAL' })
  const [submitting, setSubmitting] = useState(false)

  const load = () => {
    api.get('/notices').then(r => setNotices(r.data)).catch(() => {}).finally(() => setLoading(false))
  }

  useEffect(() => { load() }, [])

  const handleCreate = async (e) => {
    e.preventDefault()
    setSubmitting(true)
    try {
      await api.post('/notices', form)
      toast.success('सूचना प्रकाशित झाली!')
      setShowForm(false); setForm({ title: '', titleMr: '', content: '', contentMr: '', type: 'GENERAL' }); load()
    } catch { toast.error('सूचना प्रकाशित करण्यात अडचण') } finally { setSubmitting(false) }
  }

  const handleDelete = async (id) => {
    if (!confirm('ही सूचना काढायची आहे?')) return
    try {
      await api.delete(`/notices/${id}`)
      toast.success('सूचना काढली!'); load()
    } catch { toast.error('काढण्यात अडचण') }
  }

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-gray-900 font-devanagari">सूचना व्यवस्थापन</h1>
          <p className="text-sm text-gray-500 mt-0.5">सार्वजनिक सूचना प्रकाशित करा</p>
        </div>
        <button onClick={() => setShowForm(true)} className="btn-primary flex items-center gap-2 text-sm">
          <FiPlus size={16} /> नवीन सूचना
        </button>
      </div>

      {loading ? <div className="text-center py-16"><div className="animate-spin w-10 h-10 border-4 border-saffron-500 border-t-transparent rounded-full mx-auto" /></div>
        : (
          <div className="space-y-3">
            {notices.length === 0 ? (
              <div className="card p-12 text-center text-gray-400 font-devanagari">कोणत्याही सूचना नाहीत</div>
            ) : notices.map((n, i) => (
              <motion.div key={n.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
                className="card p-5">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1 flex-wrap">
                      <span className={`text-xs font-semibold px-2.5 py-0.5 rounded-full font-devanagari ${TYPE_COLORS[n.type]}`}>{TYPE_LABELS[n.type]}</span>
                      <span className="text-xs text-gray-400">{new Date(n.publishedAt).toLocaleDateString('mr-IN')}</span>
                    </div>
                    <h3 className="font-bold text-gray-900 mb-1 font-devanagari">{n.titleMr || n.title}</h3>
                    <p className="text-sm text-gray-500 font-devanagari line-clamp-2">{n.contentMr || n.content}</p>
                  </div>
                  <button onClick={() => handleDelete(n.id)} className="p-2 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors">
                    <FiTrash2 size={16} />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        )}

      {/* Create modal */}
      <AnimatePresence>
        {showForm && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={() => setShowForm(false)}>
            <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9 }}
              onClick={e => e.stopPropagation()} className="bg-white rounded-2xl p-6 w-full max-w-lg shadow-2xl max-h-[90vh] overflow-y-auto">
              <div className="flex items-center justify-between mb-5">
                <h3 className="font-bold text-gray-900 font-devanagari">नवीन सूचना प्रकाशित करा</h3>
                <button onClick={() => setShowForm(false)}><FiX size={18} /></button>
              </div>
              <form onSubmit={handleCreate} className="space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1">Title (English)</label>
                    <input value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} required className="input-field text-sm" placeholder="Notice title" />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1 font-devanagari">शीर्षक (मराठी)</label>
                    <input value={form.titleMr} onChange={e => setForm({ ...form, titleMr: e.target.value })} className="input-field text-sm font-devanagari" placeholder="सूचनेचे शीर्षक" />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1 font-devanagari">प्रकार</label>
                  <select value={form.type} onChange={e => setForm({ ...form, type: e.target.value })} className="input-field text-sm">
                    {TYPE_OPTS.map(t => <option key={t} value={t}>{TYPE_LABELS[t]}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">Content (English)</label>
                  <textarea value={form.content} onChange={e => setForm({ ...form, content: e.target.value })} required rows={3} className="input-field resize-none text-sm" placeholder="Notice content..." />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1 font-devanagari">मजकूर (मराठी)</label>
                  <textarea value={form.contentMr} onChange={e => setForm({ ...form, contentMr: e.target.value })} rows={3} className="input-field resize-none text-sm font-devanagari" placeholder="सूचनेचा मजकूर..." />
                </div>
                <button type="submit" disabled={submitting} className="btn-primary w-full flex items-center justify-center gap-2">
                  {submitting ? <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" /> : null}
                  {submitting ? 'प्रकाशित होत आहे...' : 'प्रकाशित करा'}
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
