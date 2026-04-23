import { useEffect, useState } from 'react'
import api from '../../utils/api'
import toast from 'react-hot-toast'

export default function AdminTax() {
  const [records, setRecords] = useState([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState('')

  const load = () => {
    const params = filter !== '' ? `?isPaid=${filter}` : ''
    api.get(`/tax${params}`).then(r => setRecords(r.data)).catch(() => {}).finally(() => setLoading(false))
  }

  useEffect(() => { load() }, [filter])

  const markPaid = async (id, amount) => {
    try {
      await api.patch(`/tax/${id}/pay`, { amount })
      toast.success('कर भरणा नोंदवला!'); load()
    } catch { toast.error('अद्यतन अयशस्वी') }
  }

  const paid = records.filter(r => r.isPaid).length
  const due = records.filter(r => !r.isPaid).length
  const totalDue = records.filter(r => !r.isPaid).reduce((s, r) => s + Number(r.dueAmount), 0)

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-xl font-bold text-gray-900 font-devanagari">कर व्यवस्थापन</h1>
        <p className="text-sm text-gray-500 mt-0.5">मालमत्ता कर नोंदी</p>
      </div>
      <div className="grid grid-cols-3 gap-4">
        {[{ l: 'एकूण नोंदी', v: records.length, c: 'text-gray-900' }, { l: 'भरले', v: paid, c: 'text-green-600' }, { l: 'थकबाकी ₹', v: totalDue.toLocaleString('mr-IN'), c: 'text-red-600' }].map(({ l, v, c }) => (
          <div key={l} className="card p-4 text-center">
            <p className={`text-2xl font-bold ${c}`}>{v}</p>
            <p className="text-xs text-gray-500 font-devanagari mt-1">{l}</p>
          </div>
        ))}
      </div>
      <div className="flex gap-2">
        {[['', 'सर्व'], ['false', 'थकबाकी'], ['true', 'भरले']].map(([v, l]) => (
          <button key={v} onClick={() => setFilter(v)} className={`px-4 py-2 rounded-full text-sm font-medium transition-all font-devanagari ${filter === v ? 'bg-saffron-500 text-white' : 'bg-white text-gray-600 border border-gray-200'}`}>{l}</button>
        ))}
      </div>
      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b">
              <tr>{['मालमत्ता क्र.', 'मालक', 'पत्ता', 'एकूण कर', 'भरले', 'थकबाकी', 'स्थिती', 'कृती'].map(h => (
                <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase font-devanagari whitespace-nowrap">{h}</th>
              ))}</tr>
            </thead>
            <tbody className="divide-y">
              {loading ? <tr><td colSpan={8} className="py-10 text-center text-gray-400">लोड होत आहे...</td></tr>
                : records.map(r => (
                  <tr key={r.id} className="hover:bg-gray-50">
                    <td className="px-4 py-3 font-mono font-semibold text-gray-900">{r.propertyNo}</td>
                    <td className="px-4 py-3 font-medium text-gray-900">{r.ownerName}</td>
                    <td className="px-4 py-3 text-gray-500 text-xs">{r.address}</td>
                    <td className="px-4 py-3 font-semibold">₹{r.taxAmount}</td>
                    <td className="px-4 py-3 text-green-600">₹{r.paidAmount}</td>
                    <td className="px-4 py-3 text-red-600 font-semibold">₹{r.dueAmount}</td>
                    <td className="px-4 py-3">
                      <span className={`text-xs px-2.5 py-0.5 rounded-full font-semibold ${r.isPaid ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                        {r.isPaid ? 'भरले' : 'थकबाकी'}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      {!r.isPaid && (
                        <button onClick={() => markPaid(r.id, r.taxAmount)}
                          className="text-xs bg-green-50 text-green-700 hover:bg-green-100 px-3 py-1.5 rounded-lg font-semibold">भरणा नोंदवा</button>
                      )}
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
