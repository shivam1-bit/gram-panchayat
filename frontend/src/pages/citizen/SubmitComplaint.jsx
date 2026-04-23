import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FiSend, FiCheckCircle } from 'react-icons/fi'
import api from '../../utils/api'
import toast from 'react-hot-toast'

const categories = [
  { value: 'ROAD', label: 'रस्ता / Road' },
  { value: 'WATER', label: 'पाणी / Water' },
  { value: 'SANITATION', label: 'स्वच्छता / Sanitation' },
  { value: 'ELECTRICITY', label: 'वीज / Electricity' },
  { value: 'DRAINAGE', label: 'गटार / Drainage' },
  { value: 'LAND', label: 'जमीन / Land' },
  { value: 'OTHER', label: 'इतर / Other' },
]

export default function SubmitComplaint() {
  const [form, setForm] = useState({ title: '', description: '', category: '', address: '' })
  const [loading, setLoading] = useState(false)
  const [submitted, setSubmitted] = useState(null)
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (form.description.length < 20) return toast.error('तक्रार किमान 20 अक्षरे असावी')
    setLoading(true)
    try {
      const res = await api.post('/complaints', form)
      setSubmitted(res.data)
      toast.success('तक्रार यशस्वीरित्या नोंदवली!')
    } catch (err) {
      toast.error(err.response?.data?.error || 'तक्रार नोंदवण्यात अडचण आली')
    } finally { setLoading(false) }
  }

  if (submitted) return (
    <div className="py-12 max-w-lg mx-auto px-4 text-center">
      <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}>
        <FiCheckCircle className="text-green-500 mx-auto mb-4" size={64} />
        <h2 className="text-2xl font-bold text-gray-900 font-devanagari mb-2">तक्रार नोंदवली!</h2>
        <p className="text-gray-500 mb-4 font-devanagari">तुमची तक्रार यशस्वीरित्या नोंदवली गेली आहे.</p>
        <div className="bg-saffron-50 border border-saffron-200 rounded-2xl p-5 mb-6">
          <p className="text-sm text-gray-600 font-devanagari mb-1">ट्रॅकिंग ID</p>
          <p className="font-mono font-bold text-saffron-700 text-xl">{submitted.trackingId}</p>
          <p className="text-xs text-gray-500 mt-2 font-devanagari">हा ID जपून ठेवा - तक्रारीची स्थिती जाणण्यासाठी वापरा</p>
        </div>
        <div className="flex gap-3 justify-center">
          <button onClick={() => setSubmitted(null)} className="btn-secondary">नवीन तक्रार</button>
          <button onClick={() => navigate('/citizen/my-complaints')} className="btn-primary">माझ्या तक्रारी</button>
        </div>
      </motion.div>
    </div>
  )

  return (
    <div className="py-8 max-w-2xl mx-auto px-4">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-bold text-gray-900 font-devanagari mb-1">तक्रार नोंदवा</h1>
        <p className="text-gray-500 text-sm mb-8 font-devanagari">तुमची समस्या ग्रामपंचायतपर्यंत पोहोचवा</p>
        <div className="card p-8">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5 font-devanagari">तक्रारीचा विषय *</label>
              <input value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} required
                className="input-field" placeholder="थोडक्यात विषय लिहा" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5 font-devanagari">श्रेणी *</label>
              <select value={form.category} onChange={e => setForm({ ...form, category: e.target.value })} required className="input-field">
                <option value="">श्रेणी निवडा</option>
                {categories.map(c => <option key={c.value} value={c.value}>{c.label}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5 font-devanagari">तक्रारीचे संपूर्ण वर्णन *</label>
              <textarea value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} required rows={5}
                className="input-field resize-none" placeholder="समस्येचे सविस्तर वर्णन करा (किमान 20 अक्षरे)..." />
              <p className="text-xs text-gray-400 mt-1">{form.description.length} / किमान 20 अक्षरे</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5 font-devanagari">स्थान / पत्ता</label>
              <input value={form.address} onChange={e => setForm({ ...form, address: e.target.value })}
                className="input-field" placeholder="समस्या कुठे आहे ते सांगा" />
            </div>
            <button type="submit" disabled={loading} className="btn-primary w-full flex items-center justify-center gap-2">
              {loading ? <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" /> : <FiSend size={16} />}
              {loading ? 'पाठवत आहे...' : 'तक्रार नोंदवा'}
            </button>
          </form>
        </div>
      </motion.div>
    </div>
  )
}
