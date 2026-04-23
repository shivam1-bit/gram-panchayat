import { useState } from 'react'
import { motion } from 'framer-motion'
import { FiPhone, FiMail, FiMapPin, FiClock, FiSend } from 'react-icons/fi'
import toast from 'react-hot-toast'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' })
  const [sending, setSending] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSending(true)
    await new Promise(r => setTimeout(r, 1000))
    toast.success('संदेश पाठवला! आम्ही लवकरच संपर्क करू.')
    setForm({ name: '', email: '', phone: '', message: '' })
    setSending(false)
  }

  return (
    <div className="py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-14">
          <span className="text-saffron-500 font-semibold text-sm uppercase tracking-widest mb-3 block">Contact Us</span>
          <h1 className="text-4xl font-display font-bold text-gray-900 mb-4 font-devanagari">संपर्क करा</h1>
          <p className="text-gray-500 font-devanagari">ग्रामपंचायत नवरगाव (पू) शी संपर्क साधा</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* Info */}
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 }} className="space-y-6">
            <div className="card p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-6 font-devanagari border-b pb-3">📋 संपर्क माहिती</h2>
              <div className="space-y-5">
                {[
                  { icon: FiMapPin, label: 'पत्ता', value: 'ग्रामपंचायत नवरगाव (पू), ता. सेलू, जि. वर्धा, महाराष्ट्र', href: null },
                  { icon: FiPhone, label: 'फोन', value: '9665753999', href: 'tel:9665753999' },
                  { icon: FiMail, label: 'ईमेल', value: 'gpnawargaon822@gmail.com', href: 'mailto:gpnawargaon822@gmail.com' },
                  { icon: FiClock, label: 'कार्यालय वेळ', value: 'सोमवार - शनिवार: सकाळी 9:45 ते सायंकाळी 6:15', href: null },
                ].map(({ icon: Icon, label, value, href }) => (
                  <div key={label} className="flex gap-4">
                    <div className="w-10 h-10 bg-saffron-100 rounded-xl flex items-center justify-center flex-shrink-0">
                      <Icon className="text-saffron-600" size={18} />
                    </div>
                    <div>
                      <p className="text-xs text-gray-400 font-devanagari mb-0.5">{label}</p>
                      {href ? (
                        <a href={href} className="text-sm text-gray-800 hover:text-saffron-600 transition-colors font-medium break-all">{value}</a>
                      ) : (
                        <p className="text-sm text-gray-800 font-devanagari">{value}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Staff quick contact */}
            <div className="card p-6">
              <h3 className="font-bold text-gray-900 mb-4 font-devanagari">👤 थेट संपर्क</h3>
              <div className="space-y-3">
                {[
                  { name: 'श्री. स्वप्नील मुजबैले', role: 'ग्रामपंचायत आधिकारी', phone: '9665753999' },
                  { name: 'श्री. जगदीश जंगम', role: 'प्रशासक', phone: '9960212967' },
                  { name: 'श्री. नितिन ननोटकर', role: 'पोलिस पाटील', phone: '9923598741' },
                ].map(s => (
                  <div key={s.phone} className="flex items-center justify-between bg-gray-50 rounded-xl px-4 py-3">
                    <div>
                      <p className="text-sm font-semibold text-gray-800 font-devanagari">{s.name}</p>
                      <p className="text-xs text-gray-500 font-devanagari">{s.role}</p>
                    </div>
                    <a href={`tel:${s.phone}`} className="flex items-center gap-1.5 bg-saffron-500 text-white px-3 py-1.5 rounded-lg text-xs font-semibold hover:bg-saffron-600 transition-colors">
                      <FiPhone size={11} /> {s.phone}
                    </a>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }}>
            <div className="card p-8">
              <h2 className="text-xl font-bold text-gray-900 mb-6 font-devanagari border-b pb-3">✉️ संदेश पाठवा</h2>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5 font-devanagari">नाव *</label>
                  <input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required
                    className="input-field" placeholder="तुमचे संपूर्ण नाव" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Email</label>
                    <input type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })}
                      className="input-field" placeholder="email@example.com" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5 font-devanagari">फोन</label>
                    <input type="tel" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })}
                      className="input-field" placeholder="9XXXXXXXXX" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5 font-devanagari">संदेश *</label>
                  <textarea value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} required rows={5}
                    className="input-field resize-none" placeholder="तुमचा संदेश येथे लिहा..." />
                </div>
                <button type="submit" disabled={sending}
                  className="btn-primary w-full flex items-center justify-center gap-2 disabled:opacity-60">
                  {sending ? <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" /> : <FiSend size={16} />}
                  {sending ? 'पाठवत आहे...' : 'संदेश पाठवा'}
                </button>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
