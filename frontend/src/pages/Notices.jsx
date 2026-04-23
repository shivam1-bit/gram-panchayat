import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { FiBell, FiCalendar, FiFilter } from 'react-icons/fi'
import api from '../utils/api'

const typeColors = {
  GENERAL: 'bg-blue-100 text-blue-700',
  TAX: 'bg-red-100 text-red-700',
  MEETING: 'bg-green-100 text-green-700',
  TENDER: 'bg-purple-100 text-purple-700',
  ELECTION: 'bg-orange-100 text-orange-700',
  EMERGENCY: 'bg-red-100 text-red-800',
}
const typeLabels = { GENERAL: 'सामान्य', TAX: 'कर', MEETING: 'बैठक', TENDER: 'निविदा', ELECTION: 'निवडणूक', EMERGENCY: 'आपत्कालीन' }

export default function Notices() {
  const [notices, setNotices] = useState([])
  const [filter, setFilter] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const url = filter ? `/notices?type=${filter}` : '/notices'
    api.get(url).then(r => setNotices(r.data)).catch(() => {}).finally(() => setLoading(false))
  }, [filter])

  return (
    <div className="py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-12">
          <span className="text-saffron-500 font-semibold text-sm uppercase tracking-widest mb-3 block">Announcements</span>
          <h1 className="text-4xl font-display font-bold text-gray-900 mb-4 font-devanagari">सूचना फलक</h1>
          <p className="text-gray-500 font-devanagari">ग्रामपंचायतच्या ताज्या सूचना आणि घोषणा</p>
        </motion.div>

        {/* Filter */}
        <div className="flex flex-wrap gap-2 mb-8 justify-center">
          <button onClick={() => setFilter('')} className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium transition-all ${!filter ? 'bg-saffron-500 text-white' : 'bg-white text-gray-600 border border-gray-200 hover:border-saffron-300'}`}>
            <FiFilter size={13} /> सर्व
          </button>
          {Object.entries(typeLabels).map(([k, v]) => (
            <button key={k} onClick={() => setFilter(k)} className={`px-4 py-2 rounded-full text-sm font-medium transition-all font-devanagari ${filter === k ? 'bg-saffron-500 text-white' : 'bg-white text-gray-600 border border-gray-200 hover:border-saffron-300'}`}>
              {v}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="text-center py-16"><div className="animate-spin w-10 h-10 border-4 border-saffron-500 border-t-transparent rounded-full mx-auto" /></div>
        ) : notices.length === 0 ? (
          <div className="text-center py-16 text-gray-400">
            <FiBell size={48} className="mx-auto mb-4 opacity-30" />
            <p className="font-devanagari">सध्या कोणत्याही सूचना नाहीत</p>
          </div>
        ) : (
          <div className="space-y-4">
            {notices.map((n, i) => (
              <motion.div key={n.id} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }}
                className="card p-6 hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2 flex-wrap">
                      <span className={`text-xs font-semibold px-3 py-1 rounded-full font-devanagari ${typeColors[n.type] || 'bg-gray-100 text-gray-700'}`}>
                        {typeLabels[n.type] || n.type}
                      </span>
                      <span className="flex items-center gap-1 text-xs text-gray-400">
                        <FiCalendar size={11} />
                        {new Date(n.publishedAt).toLocaleDateString('mr-IN', { year: 'numeric', month: 'long', day: 'numeric' })}
                      </span>
                    </div>
                    <h3 className="font-bold text-gray-900 mb-2 font-devanagari">{n.titleMr || n.title}</h3>
                    <p className="text-sm text-gray-600 font-devanagari leading-relaxed">{n.contentMr || n.content}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
