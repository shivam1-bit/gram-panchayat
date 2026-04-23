import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiX } from 'react-icons/fi'
import api from '../utils/api'

const staticImages = [
  { id: 1, title: 'Birsa Munda Statue', titleMr: 'बिरसा मुंडा पुतळा', imageUrl: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600', category: 'landmarks' },
  { id: 2, title: 'Durga Mata Temple', titleMr: 'दुर्गा माता मंदिर', imageUrl: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=600', category: 'landmarks' },
  { id: 3, title: 'Gram Panchayat Office', titleMr: 'ग्रामपंचायत कार्यालय', imageUrl: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=600', category: 'infrastructure' },
  { id: 4, title: 'Anganwadi Center', titleMr: 'अंगणवाडी केंद्र', imageUrl: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=600', category: 'infrastructure' },
  { id: 5, title: 'Open Gymnasium', titleMr: 'खुली व्यायाम शाळा', imageUrl: 'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=600', category: 'facilities' },
  { id: 6, title: 'Village Plantation', titleMr: 'वृक्षारोपण', imageUrl: 'https://images.unsplash.com/photo-1513836279014-a89f7a76ae86?w=600', category: 'events' },
]

export default function Gallery() {
  const [images, setImages] = useState(staticImages)
  const [filter, setFilter] = useState('')
  const [lightbox, setLightbox] = useState(null)

  useEffect(() => {
    api.get('/gallery').then(r => { if (r.data.length) setImages(r.data) }).catch(() => {})
  }, [])

  const cats = ['', ...new Set(images.map(i => i.category))]
  const filtered = filter ? images.filter(i => i.category === filter) : images

  return (
    <div className="py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-12">
          <span className="text-saffron-500 font-semibold text-sm uppercase tracking-widest mb-3 block">Photo Gallery</span>
          <h1 className="text-4xl font-display font-bold text-gray-900 mb-4 font-devanagari">फोटो गॅलरी</h1>
        </motion.div>

        <div className="flex flex-wrap gap-2 mb-8 justify-center">
          {cats.map(c => (
            <button key={c} onClick={() => setFilter(c)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all capitalize ${filter === c ? 'bg-saffron-500 text-white' : 'bg-white text-gray-600 border border-gray-200 hover:border-saffron-300'}`}>
              {c || 'सर्व'}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((img, i) => (
            <motion.div key={img.id} initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.07 }}
              onClick={() => setLightbox(img)} className="cursor-pointer group rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all">
              <div className="relative overflow-hidden aspect-video bg-gray-100">
                <img src={img.imageUrl} alt={img.titleMr || img.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors flex items-end p-4 opacity-0 group-hover:opacity-100">
                  <p className="text-white font-bold font-devanagari text-sm">{img.titleMr || img.title}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
            onClick={() => setLightbox(null)}>
            <button className="absolute top-4 right-4 text-white bg-white/20 rounded-full p-2 hover:bg-white/40 transition-colors">
              <FiX size={24} />
            </button>
            <motion.div initial={{ scale: 0.8 }} animate={{ scale: 1 }} exit={{ scale: 0.8 }}
              onClick={e => e.stopPropagation()} className="max-w-4xl w-full">
              <img src={lightbox.imageUrl} alt={lightbox.titleMr} className="w-full rounded-2xl" />
              <p className="text-white text-center mt-4 font-devanagari font-semibold">{lightbox.titleMr || lightbox.title}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
