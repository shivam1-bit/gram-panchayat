import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { FiPlus, FiTrash2 } from 'react-icons/fi'
import api from '../../utils/api'
import toast from 'react-hot-toast'

export default function AdminGallery() {
  const [images, setImages] = useState([])
  const [loading, setLoading] = useState(true)
  const [form, setForm] = useState({ title: '', titleMr: '', imageUrl: '', category: 'general', description: '' })
  const [showForm, setShowForm] = useState(false)

  const load = () => api.get('/gallery').then(r => setImages(r.data)).catch(() => {}).finally(() => setLoading(false))
  useEffect(() => { load() }, [])

  const handleAdd = async (e) => {
    e.preventDefault()
    try {
      await api.post('/gallery', form)
      toast.success('फोटो जोडला!'); setShowForm(false); setForm({ title: '', titleMr: '', imageUrl: '', category: 'general', description: '' }); load()
    } catch { toast.error('जोडण्यात अडचण') }
  }

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-gray-900 font-devanagari">गॅलरी व्यवस्थापन</h1>
          <p className="text-sm text-gray-500">{images.length} फोटो</p>
        </div>
        <button onClick={() => setShowForm(!showForm)} className="btn-primary flex items-center gap-2 text-sm">
          <FiPlus size={16} /> फोटो जोडा
        </button>
      </div>
      {showForm && (
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="card p-6">
          <form onSubmit={handleAdd} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">Title (English)</label>
              <input value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} required className="input-field text-sm" placeholder="Photo title" />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1 font-devanagari">शीर्षक (मराठी)</label>
              <input value={form.titleMr} onChange={e => setForm({ ...form, titleMr: e.target.value })} className="input-field text-sm font-devanagari" placeholder="फोटो शीर्षक" />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-xs font-medium text-gray-700 mb-1">Image URL</label>
              <input value={form.imageUrl} onChange={e => setForm({ ...form, imageUrl: e.target.value })} required className="input-field text-sm" placeholder="https://..." />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">Category</label>
              <select value={form.category} onChange={e => setForm({ ...form, category: e.target.value })} className="input-field text-sm">
                {['general', 'landmarks', 'infrastructure', 'events', 'facilities'].map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <div className="flex items-end gap-2">
              <button type="submit" className="btn-primary flex-1">जोडा</button>
              <button type="button" onClick={() => setShowForm(false)} className="btn-secondary flex-1">रद्द</button>
            </div>
          </form>
        </motion.div>
      )}
      {loading ? <div className="text-center py-16"><div className="animate-spin w-10 h-10 border-4 border-saffron-500 border-t-transparent rounded-full mx-auto" /></div>
        : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {images.map((img, i) => (
              <motion.div key={img.id} initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.05 }}
                className="card overflow-hidden group">
                <div className="aspect-video bg-gray-100 overflow-hidden relative">
                  <img src={img.imageUrl} alt={img.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                </div>
                <div className="p-3">
                  <p className="font-medium text-gray-900 text-xs truncate font-devanagari">{img.titleMr || img.title}</p>
                  <span className="text-xs bg-gray-100 text-gray-600 px-1.5 py-0.5 rounded mt-1 inline-block capitalize">{img.category}</span>
                </div>
              </motion.div>
            ))}
          </div>
        )}
    </div>
  )
}
