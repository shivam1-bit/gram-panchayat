import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts'
import { FiUsers, FiMessageSquare, FiFileText, FiBell, FiClock, FiCheckCircle } from 'react-icons/fi'
import api from '../../utils/api'
import { Link } from 'react-router-dom'

const COLORS = ['#f97316', '#22c55e', '#3b82f6', '#a855f7', '#ec4899', '#14b8a6', '#eab308']

const catLabel = { ROAD: 'रस्ता', WATER: 'पाणी', SANITATION: 'स्वच्छता', ELECTRICITY: 'वीज', DRAINAGE: 'गटार', LAND: 'जमीन', OTHER: 'इतर' }

export default function AdminDashboard() {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api.get('/admin/dashboard').then(r => setData(r.data)).catch(() => {}).finally(() => setLoading(false))
  }, [])

  if (loading) return <div className="flex items-center justify-center h-64"><div className="animate-spin w-10 h-10 border-4 border-saffron-500 border-t-transparent rounded-full" /></div>
  if (!data) return <div className="text-center py-16 text-gray-500">डेटा लोड करण्यात अडचण आली</div>

  const { stats, complaintsByCategory, recentComplaints, recentCertificates } = data

  const statCards = [
    { label: 'एकूण वापरकर्ते', value: stats.totalUsers, icon: FiUsers, color: 'text-blue-500', bg: 'bg-blue-50', link: '/admin/users' },
    { label: 'एकूण तक्रारी', value: stats.totalComplaints, icon: FiMessageSquare, color: 'text-orange-500', bg: 'bg-orange-50', link: '/admin/complaints' },
    { label: 'प्रलंबित तक्रारी', value: stats.pendingComplaints, icon: FiClock, color: 'text-amber-500', bg: 'bg-amber-50', link: '/admin/complaints?status=PENDING' },
    { label: 'निराकरण तक्रारी', value: stats.resolvedComplaints, icon: FiCheckCircle, color: 'text-green-500', bg: 'bg-green-50', link: '/admin/complaints?status=RESOLVED' },
    { label: 'प्रमाणपत्र अर्ज', value: stats.totalCertificates, icon: FiFileText, color: 'text-purple-500', bg: 'bg-purple-50', link: '/admin/certificates' },
    { label: 'प्रलंबित अर्ज', value: stats.pendingCertificates, icon: FiClock, color: 'text-red-500', bg: 'bg-red-50', link: '/admin/certificates?status=PENDING' },
    { label: 'सक्रिय सूचना', value: stats.totalNotices, icon: FiBell, color: 'text-teal-500', bg: 'bg-teal-50', link: '/admin/notices' },
  ]

  const chartData = complaintsByCategory.map(({ category, _count }) => ({
    name: catLabel[category] || category,
    value: _count.id
  }))

  const SB = { PENDING: 'badge-pending', IN_PROGRESS: 'badge-progress', RESOLVED: 'badge-resolved', REJECTED: 'badge-rejected', APPROVED: 'badge-resolved', READY: 'badge-resolved' }
  const SL = { PENDING: 'प्रलंबित', IN_PROGRESS: 'प्रगती', RESOLVED: 'निराकरण', REJECTED: 'नाकारले', APPROVED: 'मंजूर', READY: 'तयार' }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 font-devanagari">डॅशबोर्ड</h1>
        <p className="text-gray-500 text-sm mt-1">ग्रामपंचायत नवरगाव (पू) — प्रशासन पॅनेल</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7 gap-4">
        {statCards.map(({ label, value, icon: Icon, color, bg, link }) => (
          <motion.div key={label} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
            <Link to={link} className="card p-4 block hover:shadow-md transition-shadow">
              <div className={`w-10 h-10 ${bg} rounded-xl flex items-center justify-center mb-3`}>
                <Icon className={color} size={18} />
              </div>
              <p className="text-2xl font-bold text-gray-900">{value}</p>
              <p className="text-xs text-gray-500 font-devanagari mt-1 leading-tight">{label}</p>
            </Link>
          </motion.div>
        ))}
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Bar chart */}
        <div className="card p-6">
          <h2 className="font-bold text-gray-900 mb-4 font-devanagari">तक्रारी श्रेणीनुसार</h2>
          {chartData.length > 0 ? (
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={chartData} margin={{ top: 5, right: 5, bottom: 5, left: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip />
                <Bar dataKey="value" fill="#f97316" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          ) : <div className="h-48 flex items-center justify-center text-gray-400 text-sm">डेटा उपलब्ध नाही</div>}
        </div>

        {/* Pie chart */}
        <div className="card p-6">
          <h2 className="font-bold text-gray-900 mb-4 font-devanagari">श्रेणी वितरण</h2>
          {chartData.length > 0 ? (
            <div className="flex items-center gap-4">
              <ResponsiveContainer width="60%" height={200}>
                <PieChart>
                  <Pie data={chartData} cx="50%" cy="50%" innerRadius={50} outerRadius={80} dataKey="value">
                    {chartData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
              <div className="flex-1 space-y-1.5">
                {chartData.map(({ name, value }, i) => (
                  <div key={name} className="flex items-center gap-2 text-xs">
                    <span className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: COLORS[i % COLORS.length] }} />
                    <span className="text-gray-600 font-devanagari">{name}</span>
                    <span className="ml-auto font-bold text-gray-900">{value}</span>
                  </div>
                ))}
              </div>
            </div>
          ) : <div className="h-48 flex items-center justify-center text-gray-400 text-sm">डेटा उपलब्ध नाही</div>}
        </div>
      </div>

      {/* Recent rows */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card">
          <div className="flex items-center justify-between px-6 py-4 border-b">
            <h2 className="font-bold text-gray-900 font-devanagari">अलीकडील तक्रारी</h2>
            <Link to="/admin/complaints" className="text-saffron-500 text-sm hover:text-saffron-600">सर्व →</Link>
          </div>
          <div className="divide-y">
            {recentComplaints.length === 0 ? (
              <p className="p-5 text-center text-gray-400 text-sm">तक्रारी नाहीत</p>
            ) : recentComplaints.map(c => (
              <div key={c.id} className="px-6 py-3 flex items-center justify-between gap-3">
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900 truncate">{c.title}</p>
                  <p className="text-xs text-gray-400">{c.user?.name} • {c.category}</p>
                </div>
                <span className={SB[c.status]}>{SL[c.status]}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between px-6 py-4 border-b">
            <h2 className="font-bold text-gray-900 font-devanagari">अलीकडील अर्ज</h2>
            <Link to="/admin/certificates" className="text-saffron-500 text-sm hover:text-saffron-600">सर्व →</Link>
          </div>
          <div className="divide-y">
            {recentCertificates.length === 0 ? (
              <p className="p-5 text-center text-gray-400 text-sm">अर्ज नाहीत</p>
            ) : recentCertificates.map(c => (
              <div key={c.id} className="px-6 py-3 flex items-center justify-between gap-3">
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900 truncate">{c.applicantName}</p>
                  <p className="text-xs text-gray-400">{c.type} • {new Date(c.createdAt).toLocaleDateString('mr-IN')}</p>
                </div>
                <span className={SB[c.status]}>{SL[c.status]}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
