// About Page
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

export default function About() {
  return (
    <div className="py-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-14">
          <span className="text-saffron-500 font-semibold text-sm uppercase tracking-widest mb-3 block">About Us</span>
          <h1 className="text-4xl font-display font-bold text-gray-900 mb-4 font-devanagari">ग्रामपंचायत नवरगाव (पू)</h1>
          <p className="text-xl text-gray-500 font-devanagari">ता. सेलू, जि. वर्धा, महाराष्ट्र</p>
        </motion.div>

        {/* Village Info Table */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
          className="card mb-10 overflow-hidden">
          <div className="bg-gradient-to-r from-saffron-500 to-orange-500 px-6 py-4">
            <h2 className="text-white font-bold text-lg font-devanagari">गावाची मूलभूत माहिती</h2>
          </div>
          <div className="p-6 grid grid-cols-2 sm:grid-cols-4 gap-6">
            {[
              { label: 'क्षेत्रफळ', value: '580 हेक्टर' },
              { label: 'लोकसंख्या', value: '291' },
              { label: 'कुटुंब संख्या', value: '74' },
              { label: 'वार्ड संख्या', value: '3' },
              { label: 'तालुका', value: 'सेलू' },
              { label: 'जिल्हा', value: 'वर्धा' },
              { label: 'राज्य', value: 'महाराष्ट्र' },
              { label: 'आदिवासी %', value: '98%' },
            ].map(({ label, value }) => (
              <div key={label} className="text-center">
                <p className="text-2xl font-bold text-saffron-600">{value}</p>
                <p className="text-sm text-gray-500 font-devanagari mt-1">{label}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* About content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-10">
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }} className="card p-6">
            <h3 className="text-xl font-bold text-gray-900 mb-4 font-devanagari border-b border-saffron-100 pb-3">🏘️ गावाची माहिती</h3>
            <p className="text-gray-700 font-devanagari text-sm leading-relaxed">
              नवरगाव गाव हे सेलू तालुक्यातील पुनर्वसित गाव आहे. गावात 98 टक्के आदिवासी समाजाचे लोक राहतात. गावची लोकसंख्या २९१ आहे तसेच गावामध्ये अंगणवाडी, ग्रामपंचायत, वाचनालय, खुली व्यायाम शाळा, सार्वजनिक ठिकाणी कचरापेटी, गावाच्या संरक्षणासाठी सीसीटीव्ही कॅमेऱ्याची व्यवस्था करण्यात आली आहे.
            </p>
            <p className="text-gray-600 font-devanagari text-sm leading-relaxed mt-3">
              गावात स्वच्छ भारत मिशन अंतर्गत शेग्रीगेशन शेड तसेच घनकचरा व्यवस्थापन व शोषखड्ड्यांचे काम खूप चांगल्या पद्धतीने झालेले आहे आणि त्यांचा वापर पण गावकरी खूप चांगल्या प्रकारे करत आहे.
            </p>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 }} className="card p-6">
            <h3 className="text-xl font-bold text-gray-900 mb-4 font-devanagari border-b border-saffron-100 pb-3">📜 इतिहास</h3>
            <p className="text-gray-700 font-devanagari text-sm leading-relaxed">
              नवरगाव गावामध्ये बिरसा मुंडा यांचा पुतळा आहे, त्याचे सौंदर्यकरण गावातील लोकांनी एकजुटीने केले आहे. गावात एक देवीचे मंदिर सुद्धा आहे, तिथे नेहमी दरवर्षी कार्यक्रम होत असतो.
            </p>
            <p className="text-gray-600 font-devanagari text-sm leading-relaxed mt-3">
              गाव पुनर्वसित असल्यामुळे भरपूर कुटुंबाकडे शेती नसून त्यांचे रोज मजुरीवर घर चालवत आहे, तरीसुद्धा ग्रामपंचायतचा कर भरून ते ग्राम विकासात मोठे योगदान देत आहे.
            </p>
            <p className="text-gray-600 font-devanagari text-sm leading-relaxed mt-3">
              मुख्यमंत्री समृद्ध पंचायतराज अभियान मध्ये गावातील लोकांनी तसेच गटातील महिलांनी श्रमदान करून गावात स्वच्छता तसेच वृक्षारोपण करून श्रमदान केलेले आहे.
            </p>
          </motion.div>
        </div>

        {/* Famous Places */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="card p-6 mb-10">
          <h3 className="text-xl font-bold text-gray-900 mb-6 font-devanagari">🏛️ गावातील प्रसिद्ध स्थळे</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-gradient-to-br from-saffron-50 to-orange-50 rounded-2xl p-5 border border-saffron-100">
              <h4 className="font-bold text-gray-900 font-devanagari mb-2">🗿 बिरसा मुंडा पुतळा</h4>
              <p className="text-sm text-gray-600 font-devanagari leading-relaxed">
                नवरगाव गावचे ग्रामदैवत असलेले बिरसा मुंडा गावकऱ्यांचे मुख्य श्रद्धास्थान आहे. दरवर्षी बिरसा मुंडा जयंतीला येथे मोठा सोहळा होतो, गावातील सर्व लोक या सोहळ्याला सहभागी होतात.
              </p>
            </div>
            <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-5 border border-purple-100">
              <h4 className="font-bold text-gray-900 font-devanagari mb-2">🛕 दुर्गा माता मंदिर</h4>
              <p className="text-sm text-gray-600 font-devanagari leading-relaxed">
                गावातील माता मंदिर हे धार्मिक देवस्थान असून तिथे दरवर्षी कार्तिकचा कार्यक्रम होत असतो. तेथील वातावरण खूप छान आहे तसेच सदर ठिकाणी व्यक्तीने वाचून निसर्गाच्या सान्निध्यात असण्याचा अनुभव मिळतो.
              </p>
            </div>
          </div>
        </motion.div>

        <div className="text-center">
          <Link to="/gallery" className="btn-primary mr-4">📷 फोटो गॅलरी पहा</Link>
          <Link to="/contact" className="btn-secondary">📞 संपर्क करा</Link>
        </div>
      </div>
    </div>
  )
}
