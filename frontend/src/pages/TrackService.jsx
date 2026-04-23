import { useState } from 'react'
import { motion } from 'framer-motion'
import { FiSearch, FiCheckCircle, FiClock, FiXCircle, FiLoader } from 'react-icons/fi'
import api from '../utils/api'

const statusConfig = {
  PENDING: { label: 'प्रलंबित', color: 'badge-pending', icon: FiClock },
  IN_PROGRESS: { label: 'प्रगतीपथावर', color: 'badge-progress', icon: FiLoader },
  RESOLVED: { label: 'निराकरण झाले', color: 'badge-resolved', icon: FiCheckCircle },
  REJECTED: { label: 'नाकारले', color: 'badge-rejected', icon: FiXCircle },
  UNDER_REVIEW: { label: 'पुनरावलोकनात', color: 'badge-progress', icon: FiLoader },
  APPROVED: { label: 'मंजूर', color: 'badge-resolved', icon: FiCheckCircle },
  READY: { label: 'तयार आहे', color: 'badge-resolved', icon: FiCheckCircle },
}

export default function TrackService() {
  const [trackingId, setTrackingId] = useState('')
  const [type, setType] = useState('complaint')
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSearch = async (e) => {
    e.preventDefault()
    if (!trackingId.trim()) return
    setLoading(true); setError(''); setResult(null)
    try {
      const url = type === 'complaint' ? `/complaints/track/${trackingId}` : `/certificates/track/${trackingId}`
      const res = await api.get(url)
      setResult({ ...res.data, _type: type })
    } catch {
      setError('कोणतीही माहिती सापडली नाही. कृपया ट्रॅकिंग ID तपासा.')
    } finally { setLoading(false) }
  }

  const cfg = result ? statusConfig[result.status] : null

  return (
    <div className="py-16">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-12">
          <span className="text-saffron-500 font-semibold text-sm uppercase tracking-widest mb-3 block">Track</span>
          <h1 className="text-4xl font-display font-bold text-gray-900 mb-4 font-devanagari">अर्ज/तक्रार ट्रॅक करा</h1>
          <p className="text-gray-500 font-devanagari">ट्रॅकिंग ID टाकून तुमच्या अर्जाची स्थिती जाणून घ्या</p>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="card p-8 mb-6">
          <form onSubmit={handleSearch} className="space-y-4">
            <div className="flex gap-3">
              {[{ v: 'complaint', l: 'तक्रार' }, { v: 'certificate', l: 'प्रमाणपत्र' }].map(({ v, l }) => (
                <button key={v} type="button" onClick={() => { setType(v); setResult(null); setError('') }}
                  className={`flex-1 py-2.5 rounded-xl font-semibold font-devanagari text-sm transition-all ${type === v ? 'bg-saffron-500 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}>
                  {l}
                </button>
              ))}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5 font-devanagari">ट्रॅकिंग ID *</label>
              <input value={trackingId} onChange={e => setTrackingId(e.target.value)} required
                className="input-field text-center text-lg font-mono tracking-widest uppercase"
                placeholder="DEMO-001 किंवा cuid..." />
            </div>
            <button type="submit" disabled={loading}
              className="btn-primary w-full flex items-center justify-center gap-2">
              {loading ? <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" /> : <FiSearch size={16} />}
              {loading ? 'शोधत आहे...' : 'स्थिती पहा'}
            </button>
          </form>
          <p className="text-xs text-center text-gray-400 mt-3 font-devanagari">
            Demo: tracking ID म्हणून <strong>DEMO-001</strong> वापरून पहा
          </p>
        </motion.div>

        {error && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-red-50 border border-red-200 rounded-2xl p-5 text-center">
            <FiXCircle className="mx-auto text-red-400 mb-2" size={32} />
            <p className="text-red-600 font-devanagari">{error}</p>
          </motion.div>
        )}

        {result && cfg && (
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="card overflow-hidden">
            <div className={`h-2 ${result.status === 'RESOLVED' || result.status === 'APPROVED' || result.status === 'READY' ? 'bg-green-500' : result.status === 'REJECTED' ? 'bg-red-500' : 'bg-saffron-500'}`} />
            <div className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <p className="text-xs text-gray-400 mb-1">Tracking ID</p>
                  <p className="font-mono font-bold text-gray-900">{result.trackingId}</p>
                </div>
                <span className={cfg.color}>{cfg.label}</span>
              </div>
              <h3 className="font-bold text-gray-900 text-lg mb-1">{result.title || result.applicantName}</h3>
              {result.description && <p className="text-sm text-gray-600 font-devanagari mb-3">{result.description}</p>}
              {result.type && <p className="text-sm text-gray-500 mb-3">प्रकार: <strong>{result.type}</strong></p>}
              {result.category && <p className="text-sm text-gray-500 mb-3">श्रेणी: <strong>{result.category}</strong></p>}
              <p className="text-xs text-gray-400">
                सादर केले: {new Date(result.createdAt).toLocaleDateString('mr-IN', { year: 'numeric', month: 'long', day: 'numeric' })}
              </p>

              {result.updates?.length > 0 && (
                <div className="mt-5 border-t pt-5">
                  <h4 className="font-semibold text-gray-700 mb-3 font-devanagari text-sm">📋 अद्यतन इतिहास</h4>
                  <div className="space-y-3">
                    {result.updates.map(u => (
                      <div key={u.id} className="flex gap-3">
                        <div className="w-2 h-2 rounded-full bg-saffron-400 mt-1.5 flex-shrink-0" />
                        <div>
                          <span className={`text-xs font-semibold ${statusConfig[u.status]?.color}`}>{statusConfig[u.status]?.label}</span>
                          <p className="text-sm text-gray-600 font-devanagari">{u.remark}</p>
                          <p className="text-xs text-gray-400">{new Date(u.createdAt).toLocaleDateString('mr-IN')}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </div>
    </div>
  )
}
