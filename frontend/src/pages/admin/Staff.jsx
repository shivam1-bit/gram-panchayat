import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { FiUser } from 'react-icons/fi'
import api from '../../utils/api'

export default function AdminStaff() {
  const [staff, setStaff] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api.get('/staff').then(r => setStaff(r.data)).catch(() => {}).finally(() => setLoading(false))
  }, [])

  const deptColors = { administration: 'from-blue-500 to-blue-600', agriculture: 'from-green-500 to-green-600', revenue: 'from-purple-500 to-purple-600', water: 'from-cyan-500 to-cyan-600', health: 'from-red-500 to-red-600', child: 'from-pink-500 to-pink-600', employment: 'from-orange-500 to-orange-600', police: 'from-gray-600 to-gray-700', general: 'from-teal-500 to-teal-600' }

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-xl font-bold text-gray-900 font-devanagari">कर्मचारी व्यवस्थापन</h1>
        <p className="text-sm text-gray-500 mt-0.5">ग्रामपंचायत कर्मचारी</p>
      </div>
      {loading ? <div className="text-center py-16"><div className="animate-spin w-10 h-10 border-4 border-saffron-500 border-t-transparent rounded-full mx-auto" /></div>
        : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {staff.map((s, i) => (
              <motion.div key={s.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
                className="card p-5 hover:shadow-md transition-shadow">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${deptColors[s.department] || 'from-gray-400 to-gray-500'} flex items-center justify-center mb-3`}>
                  <span className="text-white font-bold text-lg font-devanagari">{(s.nameMr || s.name)[0]}</span>
                </div>
                <h3 className="font-bold text-gray-900 font-devanagari text-sm">{s.nameMr || s.name}</h3>
                <p className="text-xs text-saffron-600 font-devanagari mb-2">{s.designationMr || s.designation}</p>
                {s.phone && <a href={`tel:${s.phone}`} className="text-xs text-gray-500 hover:text-saffron-600 block">{s.phone}</a>}
                <span className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full capitalize mt-2 inline-block">{s.department}</span>
              </motion.div>
            ))}
          </div>
        )}
    </div>
  )
}
