import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { FiStar, FiChevronDown, FiChevronUp } from 'react-icons/fi'
import api from '../utils/api'

const staticSchemes = [
  { id: 1, nameMr: 'स्वच्छ भारत मिशन', name: 'Swachh Bharat Mission', ministry: 'Ministry of Jal Shakti', benefit: 'शौचालय बांधणी, कचरा व्यवस्थापन', eligibility: 'सर्व कुटुंबे', descriptionMr: 'स्वच्छता सुधारणा योजना - घनकचरा व्यवस्थापन, सार्वजनिक शौचालये' },
  { id: 2, nameMr: 'पंतप्रधान आवास योजना', name: 'PM Awas Yojana', ministry: 'Ministry of Rural Development', benefit: 'घर बांधणीसाठी आर्थिक सहाय्य', eligibility: 'BPL कुटुंबे', descriptionMr: 'ग्रामीण गरीब कुटुंबांना परवडणारे घर' },
  { id: 3, nameMr: 'मनरेगा', name: 'MNREGA', ministry: 'Ministry of Rural Development', benefit: 'वर्षाला 100 दिवस हमी रोजगार', eligibility: 'ग्रामीण कुटुंबे', descriptionMr: '100 दिवस हमी रोजगार योजना - अकुशल कामासाठी' },
  { id: 4, nameMr: 'मुख्यमंत्री समृद्ध पंचायतराज अभियान', name: 'CM Samruddha Gram', ministry: 'महाराष्ट्र शासन', benefit: 'पायाभूत सुविधा विकास, वृक्षारोपण', eligibility: 'सर्व ग्रामस्थ', descriptionMr: 'समुदाय सहभागाद्वारे ग्राम विकास अभियान' },
  { id: 5, nameMr: 'अटल पेन्शन योजना', name: 'Atal Pension Yojana', ministry: 'Ministry of Finance', benefit: 'दरमहा ₹1000-5000 पेन्शन', eligibility: '18-40 वर्षे वय', descriptionMr: 'असंघटित कामगारांसाठी पेन्शन सुरक्षा' },
  { id: 6, nameMr: 'पंतप्रधान किसान सन्मान निधी', name: 'PM Kisan Samman Nidhi', ministry: 'Ministry of Agriculture', benefit: 'वार्षिक ₹6000 (3 हप्त्यांत)', eligibility: 'लहान व अल्पभूधारक शेतकरी', descriptionMr: 'शेतकरी कुटुंबांना उत्पन्न आधार' },
]

export default function Schemes() {
  const [schemes, setSchemes] = useState(staticSchemes)
  const [open, setOpen] = useState(null)

  useEffect(() => {
    api.get('/schemes').then(r => { if (r.data.length) setSchemes(r.data) }).catch(() => {})
  }, [])

  return (
    <div className="py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-14">
          <span className="text-saffron-500 font-semibold text-sm uppercase tracking-widest mb-3 block">Government Schemes</span>
          <h1 className="text-4xl font-display font-bold text-gray-900 mb-4 font-devanagari">सरकारी योजना</h1>
          <p className="text-gray-500 font-devanagari">नवरगाव गावातील नागरिकांसाठी उपलब्ध सरकारी योजना</p>
        </motion.div>

        <div className="space-y-4">
          {schemes.map((s, i) => (
            <motion.div key={s.id} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}
              className="card overflow-hidden">
              <button onClick={() => setOpen(open === s.id ? null : s.id)} className="w-full flex items-center justify-between p-5 text-left hover:bg-gray-50 transition-colors">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-saffron-400 to-orange-500 rounded-xl flex items-center justify-center flex-shrink-0">
                    <FiStar className="text-white" size={20} />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 font-devanagari">{s.nameMr || s.name}</h3>
                    <p className="text-xs text-gray-500">{s.name} • {s.ministry}</p>
                  </div>
                </div>
                {open === s.id ? <FiChevronUp className="text-gray-400 flex-shrink-0" /> : <FiChevronDown className="text-gray-400 flex-shrink-0" />}
              </button>
              {open === s.id && (
                <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} className="px-5 pb-5 border-t border-gray-100">
                  <div className="pt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="bg-green-50 rounded-xl p-4">
                      <p className="text-xs text-green-600 font-semibold mb-1 font-devanagari">💰 लाभ</p>
                      <p className="text-sm text-gray-800 font-devanagari">{s.benefit}</p>
                    </div>
                    <div className="bg-blue-50 rounded-xl p-4">
                      <p className="text-xs text-blue-600 font-semibold mb-1 font-devanagari">✅ पात्रता</p>
                      <p className="text-sm text-gray-800 font-devanagari">{s.eligibility}</p>
                    </div>
                    {(s.descriptionMr || s.description) && (
                      <div className="sm:col-span-2 bg-gray-50 rounded-xl p-4">
                        <p className="text-xs text-gray-500 font-semibold mb-1 font-devanagari">📋 तपशील</p>
                        <p className="text-sm text-gray-700 font-devanagari">{s.descriptionMr || s.description}</p>
                      </div>
                    )}
                  </div>
                  <div className="mt-4">
                    <a href="https://www.india.gov.in" target="_blank" rel="noopener noreferrer"
                      className="text-sm text-saffron-600 hover:text-saffron-700 font-semibold">अधिक माहितीसाठी →</a>
                  </div>
                </motion.div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}
