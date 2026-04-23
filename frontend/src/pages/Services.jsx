import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FiArrowRight, FiFileText, FiMessageSquare, FiSearch, FiDollarSign } from 'react-icons/fi'

const certTypes = [
  { type: 'BIRTH', icon: '👶', label: 'जन्म नोंद दाखला', labelEn: 'Birth Certificate', desc: 'बाळाचा जन्म नोंदणी दाखला', days: '3-5' },
  { type: 'DEATH', icon: '📋', label: 'मृत्यू नोंद दाखला', labelEn: 'Death Certificate', desc: 'मृत्यू नोंदणी दाखला', days: '3-5' },
  { type: 'MARRIAGE', icon: '💒', label: 'विवाह नोंद दाखला', labelEn: 'Marriage Certificate', desc: 'विवाह नोंदणी दाखला', days: '5-7' },
  { type: 'RESIDENCE', icon: '🏠', label: 'रहिवासी दाखला', labelEn: 'Residence Certificate', desc: 'ग्रामात राहण्याचा पुरावा', days: '2-3' },
  { type: 'INCOME', icon: '💰', label: 'उत्पन्न दाखला', labelEn: 'Income Certificate', desc: 'वार्षिक उत्पन्नाचा दाखला', days: '3-5' },
  { type: 'BPL', icon: '📉', label: 'दरिद्र रेषेखालील दाखला', labelEn: 'BPL Certificate', desc: 'BPL यादीतील असल्याचा दाखला', days: '5-7' },
  { type: 'NO_DUES', icon: '✅', label: 'येणे बाकी नसल्याचा दाखला', labelEn: 'No Dues Certificate', desc: 'ग्रामपंचायत थकबाकी नसल्याचा दाखला', days: '1-2' },
  { type: 'NIRADHAR', icon: '🤲', label: 'निराधार दाखला', labelEn: 'Niradhar Certificate', desc: 'निराधार असल्याचा दाखला', days: '5-7' },
  { type: 'FORM8', icon: '📄', label: 'नमूना ८ चा उतारा', labelEn: 'Form 8 Extract', desc: '7/12 नमुना ८ उतारा', days: '2-3' },
]

export default function Services() {
  return (
    <div className="py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-14">
          <span className="text-saffron-500 font-semibold text-sm uppercase tracking-widest mb-3 block">Citizen Services</span>
          <h1 className="text-4xl font-display font-bold text-gray-900 mb-4 font-devanagari">नागरिक सेवा</h1>
          <p className="text-gray-500 font-devanagari">ग्रामपंचायतच्या सर्व सेवा एका ठिकाणी</p>
        </motion.div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-14">
          {[
            { icon: FiFileText, label: 'प्रमाणपत्र अर्ज', href: '/citizen/certificate', color: 'from-blue-500 to-blue-600' },
            { icon: FiMessageSquare, label: 'तक्रार नोंदवा', href: '/citizen/complaint', color: 'from-saffron-500 to-orange-500' },
            { icon: FiSearch, label: 'अर्ज ट्रॅक करा', href: '/track', color: 'from-green-500 to-green-600' },
            { icon: FiDollarSign, label: 'कर तपासा', href: '/tax-check', color: 'from-purple-500 to-purple-600' },
          ].map(({ icon: Icon, label, href, color }) => (
            <Link key={href} to={href}
              className={`bg-gradient-to-br ${color} text-white rounded-2xl p-5 flex flex-col items-center text-center hover:shadow-lg hover:-translate-y-1 transition-all`}>
              <Icon size={28} className="mb-3" />
              <span className="font-bold font-devanagari text-sm">{label}</span>
              <FiArrowRight className="mt-2 opacity-70" size={14} />
            </Link>
          ))}
        </div>

        {/* Certificates */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-2 font-devanagari">📜 प्रमाणपत्रे</h2>
          <p className="text-gray-500 font-devanagari mb-6">खालील प्रमाणपत्रांसाठी ऑनलाईन अर्ज करा</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {certTypes.map(({ type, icon, label, labelEn, desc, days }, i) => (
              <motion.div key={type} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07 }}>
                <div className="card p-5 hover:shadow-md hover:-translate-y-0.5 transition-all">
                  <div className="flex items-start gap-4">
                    <span className="text-3xl">{icon}</span>
                    <div className="flex-1">
                      <h3 className="font-bold text-gray-900 font-devanagari text-sm mb-0.5">{label}</h3>
                      <p className="text-xs text-gray-400 mb-1">{labelEn}</p>
                      <p className="text-xs text-gray-500 font-devanagari mb-3">{desc}</p>
                      <div className="flex items-center justify-between">
                        <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full font-medium">⏱ {days} दिवस</span>
                        <Link to={`/citizen/certificate?type=${type}`}
                          className="text-xs bg-saffron-500 hover:bg-saffron-600 text-white px-3 py-1.5 rounded-lg font-semibold transition-colors flex items-center gap-1">
                          अर्ज करा <FiArrowRight size={11} />
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* How it works */}
        <div className="card p-8 bg-gradient-to-br from-saffron-50 to-orange-50">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 font-devanagari text-center">🔄 ऑनलाईन अर्ज कसा करावा?</h2>
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-6">
            {[
              { step: '1', label: 'नोंदणी करा', desc: 'पोर्टलवर मोफत नोंदणी करा' },
              { step: '2', label: 'अर्ज भरा', desc: 'आवश्यक माहिती भरा' },
              { step: '3', label: 'ट्रॅकिंग ID मिळवा', desc: 'अर्जाचा ट्रॅकिंग नंबर मिळवा' },
              { step: '4', label: 'प्रमाणपत्र घ्या', desc: 'मंजूर झाल्यावर कार्यालयात घ्या' },
            ].map(({ step, label, desc }) => (
              <div key={step} className="text-center">
                <div className="w-12 h-12 bg-saffron-500 text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-3 shadow-md">{step}</div>
                <p className="font-bold text-gray-900 font-devanagari text-sm mb-1">{label}</p>
                <p className="text-xs text-gray-500 font-devanagari">{desc}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link to="/register" className="btn-primary">आत्ता नोंदणी करा</Link>
          </div>
        </div>
      </div>
    </div>
  )
}
