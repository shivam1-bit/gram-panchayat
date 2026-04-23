import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FiPlus, FiFileText } from 'react-icons/fi'
import api from '../../utils/api'

const SB = { PENDING: 'badge-pending', UNDER_REVIEW: 'badge-progress', APPROVED: 'badge-resolved', REJECTED: 'badge-rejected', READY: 'badge-resolved' }
const SL = { PENDING: 'प्रलंबित', UNDER_REVIEW: 'पुनरावलोकन', APPROVED: 'मंजूर', REJECTED: 'नाकारले', READY: 'तयार आहे' }

export default function MyCertificates() {
  const [certs, setCerts] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api.get('/certificates/my').then(r => setCerts(r.data)).catch(() => {}).finally(() => setLoading(false))
  }, [])

  return (
    <div className="py-8 max-w-4xl mx-auto px-4">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 font-devanagari">माझे प्रमाणपत्र अर्ज</h1>
          <p className="text-gray-500 text-sm mt-1">सर्व सादर केलेले प्रमाणपत्र अर्ज</p>
        </div>
        <Link to="/citizen/certificate" className="btn-primary flex items-center gap-2 text-sm"><FiPlus size={16} /> नवीन अर्ज</Link>
      </div>

      {loading ? (
        <div className="text-center py-16"><div className="animate-spin w-10 h-10 border-4 border-saffron-500 border-t-transparent rounded-full mx-auto" /></div>
      ) : certs.length === 0 ? (
        <div className="text-center py-16">
          <FiFileText className="mx-auto text-gray-300 mb-4" size={48} />
          <p className="text-gray-500 font-devanagari mb-4">कोणताही अर्ज सादर केलेला नाही</p>
          <Link to="/citizen/certificate" className="btn-primary inline-flex items-center gap-2"><FiPlus size={16} /> पहिला अर्ज करा</Link>
        </div>
      ) : (
        <div className="space-y-4">
          {certs.map((c, i) => (
            <motion.div key={c.id} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }}
              className="card p-6">
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap mb-1">
                    <h3 className="font-bold text-gray-900">{c.applicantName}</h3>
                    <span className="text-xs bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full font-medium">{c.type}</span>
                  </div>
                  <p className="text-sm text-gray-500 mb-1 font-devanagari">{c.address}</p>
                  {c.purpose && <p className="text-xs text-gray-400 mb-2">उद्देश: {c.purpose}</p>}
                  <div className="flex items-center gap-4 text-xs text-gray-400">
                    <span>ID: <code className="font-mono">{c.trackingId}</code></span>
                    <span>{new Date(c.createdAt).toLocaleDateString('mr-IN')}</span>
                  </div>
                  {c.remarks && (
                    <div className="mt-3 bg-amber-50 rounded-xl px-3 py-2 text-xs text-amber-800 font-devanagari">
                      <strong>टिप्पणी:</strong> {c.remarks}
                    </div>
                  )}
                  {(c.status === 'APPROVED' || c.status === 'READY') && (
                    <div className="mt-3 bg-green-50 rounded-xl px-3 py-2 text-xs text-green-700 font-devanagari">
                      ✅ प्रमाणपत्र मंजूर झाले आहे. ग्रामपंचायत कार्यालयात येऊन घ्या.
                    </div>
                  )}
                </div>
                <span className={SB[c.status] || 'badge-pending'}>{SL[c.status] || c.status}</span>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  )
}
