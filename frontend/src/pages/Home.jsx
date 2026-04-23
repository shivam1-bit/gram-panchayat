import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  FiFileText, FiMessageSquare, FiSearch, FiArrowRight,
  FiUsers, FiMapPin, FiBell, FiShield, FiStar, FiPhone
} from 'react-icons/fi'
import api from '../utils/api'

const fadeUp = { initial: { opacity: 0, y: 24 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.5 } }

const services = [
  { icon: FiFileText, title: 'प्रमाणपत्रे', titleEn: 'Certificates', desc: 'जन्म, मृत्यू, विवाह दाखले', href: '/citizen/certificate', color: 'from-blue-500 to-blue-600' },
  { icon: FiMessageSquare, title: 'तक्रार नोंदणी', titleEn: 'File Complaint', desc: 'समस्या नोंदवा व ट्रॅक करा', href: '/citizen/complaint', color: 'from-orange-500 to-saffron-500' },
  { icon: FiSearch, title: 'स्थिती तपासा', titleEn: 'Track Status', desc: 'तक्रार / अर्जाची स्थिती', href: '/track', color: 'from-green-500 to-green-600' },
  { icon: FiShield, title: 'कर तपासणी', titleEn: 'Tax Check', desc: 'मालमत्ता कर माहिती', href: '/tax-check', color: 'from-purple-500 to-purple-600' },
  { icon: FiStar, title: 'सरकारी योजना', titleEn: 'Schemes', desc: 'लाभार्थी योजनांची माहिती', href: '/schemes', color: 'from-teal-500 to-teal-600' },
  { icon: FiBell, title: 'सूचना फलक', titleEn: 'Notices', desc: 'ताज्या सूचना व जाहिराती', href: '/notices', color: 'from-red-500 to-red-600' },
]

const stats = [
  { label: 'एकूण लोकसंख्या', labelEn: 'Population', value: '291', icon: FiUsers },
  { label: 'एकूण कुटुंब', labelEn: 'Families', value: '74', icon: FiUsers },
  { label: 'हेक्टर क्षेत्रफळ', labelEn: 'Area (Ha)', value: '580', icon: FiMapPin },
  { label: 'वार्ड संख्या', labelEn: 'Wards', value: '3', icon: FiShield },
]

export default function Home() {
  const [notices, setNotices] = useState([])

  useEffect(() => {
    api.get('/notices').then(r => setNotices(r.data.slice(0, 3))).catch(() => {})
  }, [])

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 min-h-[88vh] flex items-center">
        {/* Background pattern */}
        <div className="absolute inset-0 bg-hero-pattern opacity-20" />
        <div className="absolute top-0 right-0 w-96 h-96 bg-saffron-500/20 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-forest-500/20 rounded-full blur-3xl" />

        {/* Tricolor strips */}
        <div className="absolute left-0 top-0 bottom-0 w-1 bg-saffron-500" />
        <div className="absolute right-0 top-0 bottom-0 w-1 bg-forest-500" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left */}
          <motion.div {...fadeUp}>
            <div className="inline-flex items-center gap-2 bg-saffron-500/20 text-saffron-300 px-4 py-2 rounded-full text-sm font-medium mb-6 border border-saffron-500/30">
              🏛️ Digital India | Smart Village Initiative
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold text-white leading-tight mb-4">
              ग्रामपंचायत<br />
              <span className="text-saffron-400">नवरगाव (पू)</span>
            </h1>
            <p className="text-xl text-gray-300 font-devanagari mb-2">मध्ये आपले स्वागत आहे</p>
            <p className="text-gray-400 mb-2">ता. सेलू, जि. वर्धा, महाराष्ट्र</p>
            <p className="text-gray-300 font-devanagari text-sm mb-8 leading-relaxed max-w-md">
              स्वच्छ सुंदर, निसर्गमय व आदिवासी गाव — डिजिटल सेवांद्वारे नागरिकांना जोडणे
            </p>
            <div className="flex flex-wrap gap-3">
              <Link to="/citizen/complaint" className="btn-primary">
                तक्रार नोंदवा <FiArrowRight className="inline ml-2" />
              </Link>
              <Link to="/citizen/certificate" className="bg-white/10 hover:bg-white/20 text-white font-semibold px-6 py-3 rounded-lg transition-all border border-white/20">
                प्रमाणपत्र अर्ज
              </Link>
              <Link to="/track" className="bg-forest-500 hover:bg-forest-600 text-white font-semibold px-6 py-3 rounded-lg transition-all">
                स्थिती तपासा
              </Link>
            </div>
          </motion.div>

          {/* Right - Stats Card */}
          <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6, delay: 0.2 }}>
            <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-8 border border-white/20">
              <h2 className="text-white font-bold text-xl mb-6 font-devanagari text-center">गावाची माहिती</h2>
              <div className="grid grid-cols-2 gap-4">
                {stats.map(({ label, labelEn, value, icon: Icon }) => (
                  <div key={label} className="bg-white/10 rounded-2xl p-4 text-center border border-white/10">
                    <Icon className="mx-auto text-saffron-400 mb-2" size={24} />
                    <p className="text-3xl font-bold text-white">{value}</p>
                    <p className="text-xs text-gray-300 font-devanagari mt-1">{label}</p>
                    <p className="text-xs text-gray-500">{labelEn}</p>
                  </div>
                ))}
              </div>
              <div className="mt-6 text-center">
                <p className="text-gray-300 text-sm font-devanagari">98% आदिवासी समाज</p>
                <p className="text-xs text-gray-500 mt-1">Predominantly Tribal Community</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeUp} className="text-center mb-12">
            <span className="text-saffron-500 font-semibold text-sm uppercase tracking-widest mb-3 block">नागरिक सेवा</span>
            <h2 className="section-title">ऑनलाईन सेवा</h2>
            <p className="section-subtitle font-devanagari">घरबसल्या ग्रामपंचायतच्या सेवा मिळवा</p>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map(({ icon: Icon, title, titleEn, desc, href, color }, i) => (
              <motion.div key={href} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}>
                <Link to={href} className="card p-6 flex gap-4 hover:shadow-lg hover:-translate-y-1 transition-all duration-200 group block">
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${color} flex items-center justify-center flex-shrink-0 shadow-lg group-hover:scale-110 transition-transform`}>
                    <Icon size={24} className="text-white" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 font-devanagari">{title}</h3>
                    <p className="text-xs text-gray-500 mb-1">{titleEn}</p>
                    <p className="text-sm text-gray-500 font-devanagari">{desc}</p>
                  </div>
                  <FiArrowRight className="ml-auto text-gray-400 group-hover:text-saffron-500 group-hover:translate-x-1 transition-all flex-shrink-0 self-center" size={16} />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About Village */}
      <section className="py-20 bg-gradient-to-br from-saffron-50 to-orange-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div {...fadeUp}>
            <span className="text-saffron-500 font-semibold text-sm uppercase tracking-widest mb-3 block">About</span>
            <h2 className="section-title">गावाबद्दल माहिती</h2>
            <p className="text-gray-700 font-devanagari text-base leading-relaxed mb-4">
              नवरगाव गाव हे सेलू तालुक्यातील पुनर्वसित गाव आहे. गावात 98 टक्के आदिवासी समाजाचे लोक राहतात. गावची लोकसंख्या २९१ आहे तसेच गावामध्ये अंगणवाडी, ग्रामपंचायत, वाचनालय, खुली व्यायाम शाळा, सार्वजनिक ठिकाणी कचरापेटी, गावाच्या संरक्षणासाठी सीसीटीव्ही कॅमेऱ्याची व्यवस्था करण्यात आली आहे.
            </p>
            <p className="text-gray-600 font-devanagari text-sm leading-relaxed">
              गावात स्वच्छ भारत मिशन अंतर्गत शेग्रीगेशन शेड तसेच घनकचरा व्यवस्थापन व शोषखड्ड्यांचे काम खूप चांगल्या पद्धतीने झालेले आहे.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link to="/about" className="btn-primary">अधिक जाणून घ्या <FiArrowRight className="inline ml-1" /></Link>
              <a href="tel:9665753999" className="btn-secondary flex items-center gap-2"><FiPhone size={16} /> कॉल करा</a>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}>
            <div className="grid grid-cols-2 gap-4">
              {[
                { emoji: '🌿', title: 'स्वच्छ भारत मिशन', desc: 'कचरा व्यवस्थापन' },
                { emoji: '📹', title: 'CCTV सुरक्षा', desc: 'गाव संरक्षण' },
                { emoji: '📚', title: 'वाचनालय', desc: 'ज्ञान केंद्र' },
                { emoji: '🏋️', title: 'खुली व्यायाम शाळा', desc: 'आरोग्य सुविधा' },
                { emoji: '🏛️', title: 'बिरसा मुंडा पुतळा', desc: 'ऐतिहासिक स्थळ' },
                { emoji: '🛕', title: 'दुर्गा माता मंदिर', desc: 'धार्मिक स्थळ' },
              ].map(({ emoji, title, desc }) => (
                <div key={title} className="bg-white rounded-2xl p-4 shadow-sm border border-saffron-100">
                  <div className="text-3xl mb-2">{emoji}</div>
                  <p className="font-bold text-gray-900 text-sm font-devanagari">{title}</p>
                  <p className="text-xs text-gray-500 font-devanagari">{desc}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Latest Notices */}
      {notices.length > 0 && (
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-10">
              <div>
                <span className="text-saffron-500 font-semibold text-sm uppercase tracking-widest mb-2 block">ताज्या बातम्या</span>
                <h2 className="section-title mb-0">महत्त्वाच्या सूचना</h2>
              </div>
              <Link to="/notices" className="text-saffron-500 hover:text-saffron-600 font-semibold flex items-center gap-1">
                सर्व पहा <FiArrowRight size={16} />
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {notices.map((n, i) => (
                <motion.div key={n.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
                  className="card p-6 hover:shadow-md transition-shadow">
                  <span className="inline-block bg-saffron-100 text-saffron-700 text-xs font-semibold px-3 py-1 rounded-full mb-3 font-devanagari">{n.type}</span>
                  <h3 className="font-bold text-gray-900 mb-2 font-devanagari">{n.titleMr || n.title}</h3>
                  <p className="text-sm text-gray-500 font-devanagari line-clamp-3">{n.contentMr || n.content}</p>
                  <p className="text-xs text-gray-400 mt-3">{new Date(n.publishedAt).toLocaleDateString('mr-IN')}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="py-16 bg-gradient-to-r from-saffron-500 to-orange-500">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-display font-bold text-white mb-4">नागरिक सेवांसाठी नोंदणी करा</h2>
          <p className="text-white/80 font-devanagari mb-8 text-lg">ऑनलाईन तक्रार नोंदवा, प्रमाणपत्रासाठी अर्ज करा आणि अर्जाची स्थिती ट्रॅक करा</p>
          <div className="flex justify-center gap-4 flex-wrap">
            <Link to="/register" className="bg-white text-saffron-600 font-bold px-8 py-3 rounded-xl hover:bg-gray-50 transition-colors shadow-lg">
              मोफत नोंदणी करा
            </Link>
            <Link to="/login" className="bg-white/20 hover:bg-white/30 text-white font-bold px-8 py-3 rounded-xl transition-colors border border-white/30">
              लॉगिन करा
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
