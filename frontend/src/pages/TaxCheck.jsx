import { useState } from 'react'
import { motion } from 'framer-motion'
import { FiSearch, FiCheckCircle, FiAlertCircle } from 'react-icons/fi'
import api from '../utils/api'

export default function TaxCheck() {
  const [propertyNo, setPropertyNo] = useState('')
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSearch = async (e) => {
    e.preventDefault()
    setLoading(true); setError(''); setResult(null)
    try {
      const res = await api.get(`/tax/check/${propertyNo.toUpperCase()}`)
      setResult(res.data)
    } catch {
      setError('मालमत्ता सापडली नाही. कृपया मालमत्ता क्रमांक तपासा.')
    } finally { setLoading(false) }
  }

  return (
    <div className="py-16">
      <div className="max-w-xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-12">
          <span className="text-saffron-500 font-semibold text-sm uppercase tracking-widest mb-3 block">Tax</span>
          <h1 className="text-4xl font-display font-bold text-gray-900 mb-4 font-devanagari">मालमत्ता कर तपासणी</h1>
          <p className="text-gray-500 font-devanagari">मालमत्ता क्रमांक टाकून कर माहिती पहा</p>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="card p-8 mb-6">
          <form onSubmit={handleSearch} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5 font-devanagari">मालमत्ता क्रमांक *</label>
              <input value={propertyNo} onChange={e => setPropertyNo(e.target.value)} required
                className="input-field text-center text-lg font-mono tracking-widest uppercase"
                placeholder="NW001" />
            </div>
            <button type="submit" disabled={loading} className="btn-primary w-full flex items-center justify-center gap-2">
              {loading ? <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" /> : <FiSearch size={16} />}
              {loading ? 'शोधत आहे...' : 'कर माहिती पहा'}
            </button>
          </form>
          <p className="text-xs text-center text-gray-400 mt-3 font-devanagari">Demo: <strong>NW001</strong> टाकून पहा</p>
        </motion.div>

        {error && (
          <div className="bg-red-50 border border-red-200 rounded-2xl p-5 text-center">
            <FiAlertCircle className="mx-auto text-red-400 mb-2" size={32} />
            <p className="text-red-600 font-devanagari">{error}</p>
          </div>
        )}

        {result && (
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="card overflow-hidden">
            <div className={`h-2 ${result.isPaid ? 'bg-green-500' : 'bg-red-500'}`} />
            <div className="p-6 space-y-4">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-xs text-gray-400">मालमत्ता क्रमांक</p>
                  <p className="font-mono font-bold text-gray-900 text-lg">{result.propertyNo}</p>
                </div>
                <span className={`px-3 py-1 rounded-full text-sm font-semibold ${result.isPaid ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                  {result.isPaid ? '✅ भरले आहे' : '⚠️ थकबाकी आहे'}
                </span>
              </div>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { l: 'मालकाचे नाव', v: result.ownerName },
                  { l: 'पत्ता', v: result.address },
                  { l: 'आर्थिक वर्ष', v: result.financialYear },
                  { l: 'एकूण कर', v: `₹${result.taxAmount}` },
                  { l: 'भरलेली रक्कम', v: `₹${result.paidAmount}` },
                  { l: 'बाकी रक्कम', v: `₹${result.dueAmount}`, highlight: Number(result.dueAmount) > 0 },
                ].map(({ l, v, highlight }) => (
                  <div key={l} className="bg-gray-50 rounded-xl p-3">
                    <p className="text-xs text-gray-400 font-devanagari mb-1">{l}</p>
                    <p className={`font-semibold ${highlight ? 'text-red-600' : 'text-gray-900'}`}>{v}</p>
                  </div>
                ))}
              </div>
              {result.isPaid && result.paidOn && (
                <div className="flex items-center gap-2 text-green-600 bg-green-50 rounded-xl p-3">
                  <FiCheckCircle size={16} />
                  <span className="text-sm font-devanagari">दिनांक: {new Date(result.paidOn).toLocaleDateString('mr-IN')}</span>
                </div>
              )}
              {!result.isPaid && (
                <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
                  <p className="text-sm text-amber-800 font-devanagari font-semibold">⚠️ कृपया कर भरण्यासाठी ग्रामपंचायत कार्यालयात भेट द्या</p>
                  <p className="text-xs text-amber-600 mt-1">कार्यालय वेळ: सकाळी 9:45 ते सायंकाळी 6:15</p>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </div>
    </div>
  )
}
