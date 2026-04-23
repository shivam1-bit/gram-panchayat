import { useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FiSend, FiCheckCircle } from 'react-icons/fi'
import api from '../../utils/api'
import toast from 'react-hot-toast'
import { useAuth } from '../../context/AuthContext'

const certTypes = [
  { value: 'BIRTH', label: 'जन्म नोंद दाखला' },
  { value: 'DEATH', label: 'मृत्यू नोंद दाखला' },
  { value: 'MARRIAGE', label: 'विवाह नोंद दाखला' },
  { value: 'RESIDENCE', label: 'रहिवासी दाखला' },
  { value: 'INCOME', label: 'उत्पन्न दाखला' },
  { value: 'BPL', label: 'दरिद्र रेषेखालील दाखला' },
  { value: 'NO_DUES', label: 'येणे बाकी नसल्याचा दाखला' },
  { value: 'NIRADHAR', label: 'निराधार दाखला' },
  { value: 'FORM8', label: 'नमूना ८ चा उतारा' },
]

export default function ApplyCertificate() {
  const [params] = useSearchParams()
  const { user } = useAuth()
  const [form, setForm] = useState({
    type: params.get('type') || '',
    applicantName: user?.name || '',
    applicantNameMr: '',
    fatherName: '',
    address: '',
    purpose: '',
  })
  const [loading, setLoading] = useState(false)
  const [submitted, setSubmitted] = useState(null)
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      const res = await api.post('/certificates', form)
      setSubmitted(res.data)
      toast.success('अर्ज यशस्वीरित्या सादर केला!')
    } catch (err) {
      toast.error(err.response?.data?.error || 'अर्ज सादर करण्यात अडचण आली')
    } finally { setLoading(false) }
  }

  if (submitted) return (
    <div className="py-12 max-w-lg mx-auto px-4 text-center">
      <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}>
        <FiCheckCircle className="text-green-500 mx-auto mb-4" size={64} />
        <h2 className="text-2xl font-bold text-gray-900 font-devanagari mb-2">अर्ज सादर झाला!</h2>
        <div className="bg-blue-50 border border-blue-200 rounded-2xl p-5 mb-6">
          <p className="text-sm text-gray-600 font-devanagari mb-1">ट्रॅकिंग ID</p>
          <p className="font-mono font-bold text-blue-700 text-xl">{submitted.trackingId}</p>
          <p className="text-xs text-gray-500 mt-2 font-devanagari">मंजूर झाल्यावर ग्रामपंचायत कार्यालयात प्रमाणपत्र घ्या</p>
        </div>
        <div className="flex gap-3 justify-center">
          <button onClick={() => setSubmitted(null)} className="btn-secondary">नवीन अर्ज</button>
          <button onClick={() => navigate('/citizen/my-certificates')} className="btn-primary">माझे अर्ज</button>
        </div>
      </motion.div>
    </div>
  )

  return (
    <div className="py-8 max-w-2xl mx-auto px-4">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-bold text-gray-900 font-devanagari mb-1">प्रमाणपत्र अर्ज</h1>
        <p className="text-gray-500 text-sm mb-8 font-devanagari">ऑनलाईन प्रमाणपत्रासाठी अर्ज करा</p>
        <div className="card p-8">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5 font-devanagari">प्रमाणपत्र प्रकार *</label>
              <select value={form.type} onChange={e => setForm({ ...form, type: e.target.value })} required className="input-field">
                <option value="">प्रमाणपत्र निवडा</option>
                {certTypes.map(c => <option key={c.value} value={c.value}>{c.label}</option>)}
              </select>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">अर्जदाराचे नाव (English) *</label>
                <input value={form.applicantName} onChange={e => setForm({ ...form, applicantName: e.target.value })} required
                  className="input-field" placeholder="Full Name" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5 font-devanagari">अर्जदाराचे नाव (मराठी)</label>
                <input value={form.applicantNameMr} onChange={e => setForm({ ...form, applicantNameMr: e.target.value })}
                  className="input-field font-devanagari" placeholder="संपूर्ण नाव" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5 font-devanagari">वडिलांचे नाव</label>
              <input value={form.fatherName} onChange={e => setForm({ ...form, fatherName: e.target.value })}
                className="input-field" placeholder="Father's Name" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5 font-devanagari">पत्ता *</label>
              <textarea value={form.address} onChange={e => setForm({ ...form, address: e.target.value })} required rows={2}
                className="input-field resize-none" placeholder="संपूर्ण पत्ता" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5 font-devanagari">उद्देश / कारण</label>
              <input value={form.purpose} onChange={e => setForm({ ...form, purpose: e.target.value })}
                className="input-field" placeholder="प्रमाणपत्राचा उद्देश" />
            </div>
            <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 text-sm text-amber-800 font-devanagari">
              ⚠️ अर्ज मंजूर झाल्यावर ग्रामपंचायत कार्यालयात मूळ कागदपत्रे घेऊन येणे आवश्यक आहे.
            </div>
            <button type="submit" disabled={loading} className="btn-primary w-full flex items-center justify-center gap-2">
              {loading ? <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" /> : <FiSend size={16} />}
              {loading ? 'पाठवत आहे...' : 'अर्ज सादर करा'}
            </button>
          </form>
        </div>
      </motion.div>
    </div>
  )
}
