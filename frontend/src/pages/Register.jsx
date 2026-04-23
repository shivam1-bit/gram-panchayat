import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FiUser, FiMail, FiPhone, FiLock, FiEye, FiEyeOff, FiArrowLeft } from 'react-icons/fi'
import { useAuth } from '../context/AuthContext'
import toast from 'react-hot-toast'

export default function Register() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '', confirm: '' })
  const [showPw, setShowPw] = useState(false)
  const [loading, setLoading] = useState(false)
  const { register } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (form.password !== form.confirm) return toast.error('पासवर्ड जुळत नाही!')
    if (form.password.length < 6) return toast.error('पासवर्ड किमान 6 अक्षरे असावा!')
    setLoading(true)
    try {
      await register({ name: form.name, email: form.email, phone: form.phone, password: form.password })
      toast.success('नोंदणी यशस्वी! स्वागत आहे.')
      navigate('/citizen')
    } catch (err) {
      toast.error(err.response?.data?.error || 'नोंदणी अयशस्वी. पुन्हा प्रयत्न करा.')
    } finally { setLoading(false) }
  }

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value })

  return (
    <div className="min-h-screen bg-gradient-to-br from-saffron-50 via-white to-orange-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <Link to="/" className="flex items-center gap-2 text-gray-500 hover:text-gray-700 mb-6 transition-colors text-sm">
          <FiArrowLeft size={16} /> मुख्यपृष्ठावर परत
        </Link>

        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} className="card p-8">
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-gradient-to-br from-forest-500 to-green-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
              <FiUser className="text-white" size={28} />
            </div>
            <h1 className="text-2xl font-bold text-gray-900 font-devanagari">नवीन नोंदणी</h1>
            <p className="text-gray-500 text-sm mt-1">ग्रामपंचायत नवरगाव (पू) पोर्टल</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5 font-devanagari">संपूर्ण नाव *</label>
              <div className="relative">
                <FiUser className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                <input value={form.name} onChange={set('name')} required className="input-field pl-10" placeholder="तुमचे संपूर्ण नाव" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">ईमेल *</label>
              <div className="relative">
                <FiMail className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                <input type="email" value={form.email} onChange={set('email')} required className="input-field pl-10" placeholder="email@example.com" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5 font-devanagari">मोबाईल नंबर</label>
              <div className="relative">
                <FiPhone className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                <input type="tel" value={form.phone} onChange={set('phone')} className="input-field pl-10" placeholder="9XXXXXXXXX" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5 font-devanagari">पासवर्ड *</label>
              <div className="relative">
                <FiLock className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                <input type={showPw ? 'text' : 'password'} value={form.password} onChange={set('password')} required className="input-field pl-10 pr-10" placeholder="किमान 6 अक्षरे" />
                <button type="button" onClick={() => setShowPw(!showPw)} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                  {showPw ? <FiEyeOff size={16} /> : <FiEye size={16} />}
                </button>
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5 font-devanagari">पासवर्ड पुन्हा टाका *</label>
              <div className="relative">
                <FiLock className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                <input type={showPw ? 'text' : 'password'} value={form.confirm} onChange={set('confirm')} required className="input-field pl-10" placeholder="पासवर्ड पुन्हा टाका" />
              </div>
            </div>
            <button type="submit" disabled={loading} className="btn-primary w-full flex items-center justify-center gap-2 disabled:opacity-60 mt-2">
              {loading && <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />}
              {loading ? 'नोंदणी होत आहे...' : 'नोंदणी करा'}
            </button>
          </form>

          <p className="text-center text-sm text-gray-500 mt-5">
            आधीच खाते आहे? <Link to="/login" className="text-saffron-600 font-semibold hover:text-saffron-700">लॉगिन करा</Link>
          </p>
        </motion.div>
      </div>
    </div>
  )
}
