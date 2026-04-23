import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FiFileText, FiMessageSquare, FiClock, FiCheckCircle, FiArrowRight, FiPlus } from 'react-icons/fi'
import { useAuth } from '../../context/AuthContext'
import api from '../../utils/api'

const statusBadge = { PENDING: 'badge-pending', IN_PROGRESS: 'badge-progress', RESOLVED: 'badge-resolved', REJECTED: 'badge-rejected', APPROVED: 'badge-resolved', READY: 'badge-resolved', UNDER_REVIEW: 'badge-progress' }
const statusLabel = { PENDING: 'प्रलंबित', IN_PROGRESS: 'प्रगतीपथावर', RESOLVED: 'निराकरण', REJECTED: 'नाकारले', APPROVED: 'मंजूर', READY: 'तयार', UNDER_REVIEW: 'पुनरावलोकन' }

export default function CitizenDashboard() {
  const { user } = useAuth()
  const [complaints, setComplaints] = useState([])
  const [certs, setCerts] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    Promise.all([
      api.get('/complaints/my'),
      api.get('/certificates/my'),
    ]).then(([c, cert]) => { setComplaints(c.data.slice(0, 5)); setCerts(cert.data.slice(0, 5)) })
      .catch(() => {}).finally(() => setLoading(false))
  }, [])

  const stats = [
    { label: 'एकूण तक्रारी', value: complaints.length, icon: FiMessageSquare, color: 'text-orange-500', bg: 'bg-orange-50' },
    { label: 'प्रलंबित', value: complaints.filter(c => c.status === 'PENDING').length, icon: FiClock, color: 'text-amber-500', bg: 'bg-amber-50' },
    { label: 'निराकरण', value: complaints.filter(c => c.status === 'RESOLVED').length, icon: FiCheckCircle, color: 'text-green-500', bg: 'bg-green-50' },
    { label: 'प्रमाणपत्र अर्ज', value: certs.length, icon: FiFileText, color: 'text-blue-500', bg: 'bg-blue-50' },
  ]

  return (
    <div className="py-8 max-w-5xl mx-auto px-4">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900 font-devanagari">नमस्कार, {user?.name}! 🙏</h1>
        <p className="text-gray-500 text-sm mt-1">ग्रामपंचायत नवरगाव (पू) — नागरिक खाते</p>
      </motion.div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
        {stats.map(({ label, value, icon: Icon, color, bg }) => (
          <motion.div key={label} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
            className="card p-5 text-center">
            <div className={`w-12 h-12 ${bg} rounded-2xl flex items-center justify-center mx-auto mb-3`}>
              <Icon className={color} size={22} />
            </div>
            <p className="text-2xl font-bold text-gray-900">{loading ? '—' : value}</p>
            <p className="text-xs text-gray-500 font-devanagari mt-1">{label}</p>
          </motion.div>
        ))}
      </div>

      {/* Quick actions */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
        <Link to="/citizen/complaint" className="card p-5 flex items-center gap-4 hover:shadow-md hover:-translate-y-0.5 transition-all group">
          <div className="w-12 h-12 bg-saffron-100 rounded-2xl flex items-center justify-center group-hover:bg-saffron-500 transition-colors">
            <FiPlus className="text-saffron-600 group-hover:text-white transition-colors" size={22} />
          </div>
          <div>
            <p className="font-bold text-gray-900 font-devanagari">नवीन तक्रार नोंदवा</p>
            <p className="text-xs text-gray-500">समस्या नोंदवा आणि ट्रॅक करा</p>
          </div>
          <FiArrowRight className="ml-auto text-gray-300 group-hover:text-saffron-500 transition-colors" />
        </Link>
        <Link to="/citizen/certificate" className="card p-5 flex items-center gap-4 hover:shadow-md hover:-translate-y-0.5 transition-all group">
          <div className="w-12 h-12 bg-blue-100 rounded-2xl flex items-center justify-center group-hover:bg-blue-500 transition-colors">
            <FiFileText className="text-blue-600 group-hover:text-white transition-colors" size={22} />
          </div>
          <div>
            <p className="font-bold text-gray-900 font-devanagari">प्रमाणपत्र अर्ज करा</p>
            <p className="text-xs text-gray-500">जन्म, मृत्यू, विवाह, रहिवासी दाखले</p>
          </div>
          <FiArrowRight className="ml-auto text-gray-300 group-hover:text-blue-500 transition-colors" />
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent complaints */}
        <div className="card">
          <div className="flex items-center justify-between px-6 py-4 border-b">
            <h2 className="font-bold text-gray-900 font-devanagari">अलीकडील तक्रारी</h2>
            <Link to="/citizen/my-complaints" className="text-saffron-500 text-sm hover:text-saffron-600 flex items-center gap-1">सर्व <FiArrowRight size={13} /></Link>
          </div>
          <div className="divide-y">
            {loading ? (
              <div className="p-6 text-center text-gray-400 text-sm">लोड होत आहे...</div>
            ) : complaints.length === 0 ? (
              <div className="p-6 text-center text-gray-400 text-sm font-devanagari">कोणतीही तक्रार नाही</div>
            ) : complaints.map(c => (
              <div key={c.id} className="px-6 py-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-gray-900 text-sm truncate">{c.title}</p>
                    <p className="text-xs text-gray-400 mt-0.5">{c.category} • {new Date(c.createdAt).toLocaleDateString('mr-IN')}</p>
                  </div>
                  <span className={statusBadge[c.status]}>{statusLabel[c.status]}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent certs */}
        <div className="card">
          <div className="flex items-center justify-between px-6 py-4 border-b">
            <h2 className="font-bold text-gray-900 font-devanagari">प्रमाणपत्र अर्ज</h2>
            <Link to="/citizen/my-certificates" className="text-saffron-500 text-sm hover:text-saffron-600 flex items-center gap-1">सर्व <FiArrowRight size={13} /></Link>
          </div>
          <div className="divide-y">
            {loading ? (
              <div className="p-6 text-center text-gray-400 text-sm">लोड होत आहे...</div>
            ) : certs.length === 0 ? (
              <div className="p-6 text-center text-gray-400 text-sm font-devanagari">कोणताही अर्ज नाही</div>
            ) : certs.map(c => (
              <div key={c.id} className="px-6 py-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-gray-900 text-sm">{c.applicantName}</p>
                    <p className="text-xs text-gray-400 mt-0.5">{c.type} • {new Date(c.createdAt).toLocaleDateString('mr-IN')}</p>
                  </div>
                  <span className={statusBadge[c.status]}>{statusLabel[c.status]}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
