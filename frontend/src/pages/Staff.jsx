import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { FiPhone, FiMail, FiBriefcase } from 'react-icons/fi'
import api from '../utils/api'

const deptColors = {
  administration: 'from-blue-500 to-blue-600',
  agriculture: 'from-green-500 to-green-600',
  revenue: 'from-purple-500 to-purple-600',
  water: 'from-cyan-500 to-cyan-600',
  health: 'from-red-500 to-red-600',
  child: 'from-pink-500 to-pink-600',
  employment: 'from-orange-500 to-orange-600',
  police: 'from-gray-600 to-gray-700',
  general: 'from-teal-500 to-teal-600',
}

// Fallback static data from Excel
const staticStaff = [
  { id: 1, nameMr: 'श्री. जगदीश जंगम', designationMr: 'प्रशासक', phone: '9960212967', department: 'administration' },
  { id: 2, nameMr: 'श्री. स्वप्नील पां. मुजबैले', designationMr: 'ग्रामपंचायत आधिकारी', phone: '9665753999', department: 'administration' },
  { id: 3, nameMr: 'श्री. आतम पोकले', designationMr: 'सहाय्यक कृषि आधिकारी', phone: '7057595979', department: 'agriculture' },
  { id: 4, nameMr: 'सौ. दिपा नाईक', designationMr: 'ग्राम महसूल आधिकारी', phone: '9503905195', department: 'revenue' },
  { id: 5, nameMr: 'श्री. जंनार्धन उईके', designationMr: 'शिपाई', phone: '8421859032', department: 'general' },
  { id: 6, nameMr: 'श्री. लक्ष्मण पट्टलवार', designationMr: 'पाणी पुरवठा कर्मचारी', phone: '9373829347', department: 'water' },
  { id: 7, nameMr: 'श्री. आकाश पोहणे', designationMr: 'संगणक चालक', phone: '8390731147', department: 'administration' },
  { id: 8, nameMr: 'श्री. मनोज पट्टलवार', designationMr: 'रोजगार सेवक', phone: '8830046516', department: 'employment' },
  { id: 9, nameMr: 'सौ. सरिता पट्टलवार', designationMr: 'आशा सेविका', phone: '9322436181', department: 'health' },
  { id: 10, nameMr: 'सौ. दुर्गा कौरती', designationMr: 'अंगणवाडी सेविका', phone: '9579389557', department: 'child' },
  { id: 11, nameMr: 'श्री. नितिन ननोटकर', designationMr: 'पोलिस पाटील', phone: '9923598741', department: 'police' },
]

export default function Staff() {
  const [staff, setStaff] = useState(staticStaff)

  useEffect(() => {
    api.get('/staff').then(r => { if (r.data.length) setStaff(r.data) }).catch(() => {})
  }, [])

  return (
    <div className="py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-14">
          <span className="text-saffron-500 font-semibold text-sm uppercase tracking-widest mb-3 block">Our Team</span>
          <h1 className="text-4xl font-display font-bold text-gray-900 mb-4 font-devanagari">कार्यकारी मंडळ</h1>
          <p className="text-gray-500 font-devanagari">ग्रामपंचायत नवरगाव (पू) चे कर्मचारी वर्ग</p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {staff.map((s, i) => (
            <motion.div key={s.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07 }}
              className="card overflow-hidden hover:shadow-lg transition-shadow">
              <div className={`h-2 bg-gradient-to-r ${deptColors[s.department] || 'from-gray-400 to-gray-500'}`} />
              <div className="p-6">
                <div className="flex items-start gap-4">
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${deptColors[s.department] || 'from-gray-400 to-gray-500'} flex items-center justify-center flex-shrink-0 shadow-md`}>
                    <span className="text-white font-bold text-xl font-devanagari">{(s.nameMr || s.name || '?')[0]}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-bold text-gray-900 font-devanagari text-sm leading-tight mb-1 truncate">
                      {s.nameMr || s.name}
                    </h3>
                    <p className="text-xs text-saffron-600 font-semibold font-devanagari mb-0.5">
                      {s.designationMr || s.designation}
                    </p>
                    <div className="flex items-center gap-1 text-xs text-gray-500 capitalize">
                      <FiBriefcase size={11} />
                      {s.department}
                    </div>
                  </div>
                </div>
                {s.phone && (
                  <a href={`tel:${s.phone}`}
                    className="mt-4 flex items-center gap-2 text-sm text-gray-600 hover:text-saffron-600 transition-colors bg-gray-50 rounded-xl px-3 py-2">
                    <FiPhone size={14} className="text-saffron-500" />
                    {s.phone}
                  </a>
                )}
                {s.email && (
                  <a href={`mailto:${s.email}`}
                    className="mt-2 flex items-center gap-2 text-xs text-gray-500 hover:text-saffron-600 transition-colors px-3">
                    <FiMail size={12} className="text-saffron-400" />
                    {s.email}
                  </a>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}
