import { Link } from 'react-router-dom'
import { FiPhone, FiMail, FiMapPin, FiClock } from 'react-icons/fi'

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 mt-16">
      <div className="tricolor-bar" />
      <div className="max-w-7xl mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Brand */}
        <div className="col-span-1 md:col-span-1">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-saffron-500 rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-lg font-devanagari">ग्रा</span>
            </div>
            <div>
              <p className="text-white font-bold font-devanagari text-sm">ग्रामपंचायत नवरगाव (पू)</p>
              <p className="text-xs text-gray-400">ता. सेलू, जि. वर्धा</p>
            </div>
          </div>
          <p className="text-sm text-gray-400 font-devanagari leading-relaxed">स्वच्छ सुंदर, निसर्गमय व आदिवासी गाव</p>
          <div className="mt-4 flex gap-2">
            <span className="w-8 h-2 bg-saffron-500 rounded-full" />
            <span className="w-8 h-2 bg-white rounded-full" />
            <span className="w-8 h-2 bg-forest-500 rounded-full" />
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-white font-semibold mb-4 font-devanagari">त्वरित लिंक</h3>
          <ul className="space-y-2 text-sm">
            {[
              { to: '/', label: 'मुख्यपृष्ठ' },
              { to: '/about', label: 'आमच्याबद्दल' },
              { to: '/services', label: 'सेवा' },
              { to: '/schemes', label: 'योजना' },
              { to: '/notices', label: 'सूचना' },
              { to: '/track', label: 'तक्रार ट्रॅक करा' },
              { to: '/tax-check', label: 'कर तपासा' },
            ].map(({ to, label }) => (
              <li key={to}><Link to={to} className="hover:text-saffron-400 transition-colors font-devanagari">{label}</Link></li>
            ))}
          </ul>
        </div>

        {/* Services */}
        <div>
          <h3 className="text-white font-semibold mb-4 font-devanagari">नागरिक सेवा</h3>
          <ul className="space-y-2 text-sm font-devanagari">
            {['जन्म दाखला', 'मृत्यू दाखला', 'विवाह दाखला', 'रहिवासी दाखला', 'उत्पन्न दाखला', 'BPL दाखला', 'निराधार दाखला', 'नमुना ८'].map(s => (
              <li key={s}><Link to="/citizen/certificate" className="hover:text-saffron-400 transition-colors">{s}</Link></li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-white font-semibold mb-4 font-devanagari">संपर्क माहिती</h3>
          <div className="space-y-3 text-sm">
            <div className="flex gap-3">
              <FiMapPin className="text-saffron-400 mt-0.5 flex-shrink-0" size={16} />
              <span className="font-devanagari text-gray-400">ग्रामपंचायत नवरगाव (पू), ता. सेलू, जि. वर्धा, महाराष्ट्र</span>
            </div>
            <a href="tel:9665753999" className="flex gap-3 hover:text-saffron-400 transition-colors">
              <FiPhone className="text-saffron-400 flex-shrink-0" size={16} />
              <span>9665753999</span>
            </a>
            <a href="mailto:gpnawargaon822@gmail.com" className="flex gap-3 hover:text-saffron-400 transition-colors break-all">
              <FiMail className="text-saffron-400 flex-shrink-0 mt-0.5" size={16} />
              <span>gpnawargaon822@gmail.com</span>
            </a>
            <div className="flex gap-3">
              <FiClock className="text-saffron-400 flex-shrink-0" size={16} />
              <span className="font-devanagari text-gray-400">सकाळी 9:45 ते सायंकाळी 6:15</span>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-gray-800 py-4 text-center text-xs text-gray-500">
        <p className="font-devanagari">© 2024 ग्रामपंचायत नवरगाव (पू) | सर्व हक्क राखीव | Digital India Initiative</p>
        <p className="mt-1">Designed for Smart Gram Panchayat | Maharashtra Government</p>
      </div>
    </footer>
  )
}
