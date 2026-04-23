import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FiPlus, FiMessageSquare } from 'react-icons/fi'
import api from '../../utils/api'

const SB = { PENDING: 'badge-pending', IN_PROGRESS: 'badge-progress', RESOLVED: 'badge-resolved', REJECTED: 'badge-rejected' }
const SL = { PENDING: 'प्रलंबित', IN_PROGRESS: 'प्रगतीपथावर', RESOLVED: 'निराकरण', REJECTED: 'नाकारले' }

export default function MyComplaints() {
  const [complaints, setComplaints] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api.get('/complaints/my').then(r => setComplaints(r.data)).catch(() => {}).finally(() => setLoading(false))
  }, [])

  return (
    <div className="py-8 max-w-4xl mx-auto px-4">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 font-devanagari">माझ्या तक्रारी</h1>
          <p className="text-gray-500 text-sm mt-1">सर्व नोंदवलेल्या तक्रारी</p>
        </div>
        <Link to="/citizen/complaint" className="btn-primary flex items-center gap-2 text-sm"><FiPlus size={16} /> नवीन तक्रार</Link>
      </div>

      {loading ? (
        <div className="text-center py-16"><div className="animate-spin w-10 h-10 border-4 border-saffron-500 border-t-transparent rounded-full mx-auto" /></div>
      ) : complaints.length === 0 ? (
        <div className="text-center py-16">
          <FiMessageSquare className="mx-auto text-gray-300 mb-4" size={48} />
          <p className="text-gray-500 font-devanagari">कोणतीही तक्रार नोंदवलेली नाही</p>
          <Link to="/citizen/complaint" className="btn-primary mt-4 inline-flex items-center gap-2"><FiPlus size={16} /> पहिली तक्रार नोंदवा</Link>
        </div>
      ) : (
        <div className="space-y-4">
          {complaints.map((c, i) => (
            <motion.div key={c.id} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }}
              className="card p-6">
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap mb-1">
                    <h3 className="font-bold text-gray-900">{c.title}</h3>
                    <span className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full">{c.category}</span>
                  </div>
                  <p className="text-sm text-gray-500 line-clamp-2 mb-2">{c.description}</p>
                  <div className="flex items-center gap-4 text-xs text-gray-400">
                    <span>ID: <code className="font-mono">{c.trackingId}</code></span>
                    <span>{new Date(c.createdAt).toLocaleDateString('mr-IN')}</span>
                  </div>
                  {c.updates?.[0] && (
                    <div className="mt-3 bg-blue-50 rounded-xl px-3 py-2 text-xs text-blue-700">
                      <strong>ताजे अपडेट:</strong> {c.updates[0].remark}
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
