import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FiMail, FiLock, FiEye, FiEyeOff, FiArrowLeft } from 'react-icons/fi'
import { useAuth } from '../context/AuthContext'
import toast from 'react-hot-toast'

export default function Login() {
  const [form, setForm] = useState({ email: '', password: '' })
  const [showPw, setShowPw] = useState(false)
  const [loading, setLoading] = useState(false)
  const { login } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      const user = await login(form.email, form.password)
      toast.success(`स्वागत आहे, ${user.name}!`)
      navigate(['ADMIN', 'STAFF'].includes(user.role) ? '/admin' : '/citizen')
    } catch (err) {
      toast.error(err.response?.data?.error || 'लॉगिन अयशस्वी. कृपया पुन्हा प्रयत्न करा.')
    } finally { setLoading(false) }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-saffron-50 via-white to-orange-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <Link to="/" className="flex items-center gap-2 text-gray-500 hover:text-gray-700 mb-6 transition-colors text-sm">
          <FiArrowLeft size={16} /> मुख्यपृष्ठावर परत
        </Link>

        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} className="card p-8">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-gradient-to-br from-saffron-500 to-orange-500 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
              <span className="text-white font-bold text-2xl font-devanagari">ग्रा</span>
            </div>
            <h1 className="text-2xl font-bold text-gray-900 font-devanagari">लॉगिन करा</h1>
            <p className="text-gray-500 text-sm mt-1">ग्रामपंचायत नवरगाव (पू) पोर्टल</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">ईमेल / Email</label>
              <div className="relative">
                <FiMail className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                <input type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} required
                  className="input-field pl-10" placeholder="email@example.com" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">पासवर्ड / Password</label>
              <div className="relative">
                <FiLock className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                <input type={showPw ? 'text' : 'password'} value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} required
                  className="input-field pl-10 pr-10" placeholder="••••••••" />
                <button type="button" onClick={() => setShowPw(!showPw)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                  {showPw ? <FiEyeOff size={16} /> : <FiEye size={16} />}
                </button>
              </div>
            </div>

            <button type="submit" disabled={loading}
              className="btn-primary w-full flex items-center justify-center gap-2 disabled:opacity-60">
              {loading && <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />}
              {loading ? 'लॉगिन होत आहे...' : 'लॉगिन करा'}
            </button>
          </form>

          {/* Demo creds */}
          <div className="mt-5 bg-blue-50 rounded-xl p-4 text-xs text-gray-600 space-y-1">
            <p className="font-semibold text-blue-700 mb-2">Demo Credentials:</p>
            <p>🔴 Admin: <code className="bg-white px-1 rounded">admin@gpnawargaon.gov.in</code> / <code className="bg-white px-1 rounded">Admin@2024</code></p>
            <p>🟡 Staff: <code className="bg-white px-1 rounded">staff@gpnawargaon.gov.in</code> / <code className="bg-white px-1 rounded">Staff@2024</code></p>
            <p>🟢 Citizen: <code className="bg-white px-1 rounded">citizen@example.com</code> / <code className="bg-white px-1 rounded">Citizen@2024</code></p>
          </div>

          <p className="text-center text-sm text-gray-500 mt-6">
            खाते नाही? <Link to="/register" className="text-saffron-600 font-semibold hover:text-saffron-700">नोंदणी करा</Link>
          </p>
        </motion.div>
      </div>
    </div>
  )
}
