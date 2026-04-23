import { createContext, useContext, useState } from 'react'

const translations = {
  mr: {
    home: 'मुख्यपृष्ठ', about: 'आमच्याबद्दल', services: 'सेवा', notices: 'सूचना',
    gallery: 'गॅलरी', contact: 'संपर्क', schemes: 'योजना', staff: 'कर्मचारी',
    complaints: 'तक्रारी', certificates: 'प्रमाणपत्रे', login: 'लॉगिन', register: 'नोंदणी',
    logout: 'बाहेर पडा', dashboard: 'डॅशबोर्ड', trackComplaint: 'तक्रार ट्रॅक करा',
    submitComplaint: 'तक्रार नोंदवा', applyCertificate: 'प्रमाणपत्रासाठी अर्ज करा',
    villageInfo: 'गावाची माहिती', population: 'लोकसंख्या', area: 'क्षेत्रफळ',
    wards: 'वार्ड', families: 'कुटुंब', name: 'नाव', phone: 'फोन', address: 'पत्ता',
    status: 'स्थिती', pending: 'प्रलंबित', inProgress: 'प्रगतीपथावर',
    resolved: 'निराकरण झाले', rejected: 'नाकारले', submit: 'सादर करा',
    loading: 'लोड होत आहे...', error: 'चूक झाली', success: 'यशस्वी',
    welcome: 'स्वागत आहे', taluka: 'तालुका', district: 'जिल्हा',
  },
  en: {
    home: 'Home', about: 'About', services: 'Services', notices: 'Notices',
    gallery: 'Gallery', contact: 'Contact', schemes: 'Schemes', staff: 'Staff',
    complaints: 'Complaints', certificates: 'Certificates', login: 'Login', register: 'Register',
    logout: 'Logout', dashboard: 'Dashboard', trackComplaint: 'Track Complaint',
    submitComplaint: 'Submit Complaint', applyCertificate: 'Apply for Certificate',
    villageInfo: 'Village Info', population: 'Population', area: 'Area',
    wards: 'Wards', families: 'Families', name: 'Name', phone: 'Phone', address: 'Address',
    status: 'Status', pending: 'Pending', inProgress: 'In Progress',
    resolved: 'Resolved', rejected: 'Rejected', submit: 'Submit',
    loading: 'Loading...', error: 'Error occurred', success: 'Success',
    welcome: 'Welcome', taluka: 'Taluka', district: 'District',
  },
  hi: {
    home: 'मुख्य पृष्ठ', about: 'हमारे बारे में', services: 'सेवाएं', notices: 'सूचनाएं',
    gallery: 'गैलरी', contact: 'संपर्क', schemes: 'योजनाएं', staff: 'कर्मचारी',
    complaints: 'शिकायतें', certificates: 'प्रमाणपत्र', login: 'लॉगिन', register: 'पंजीकरण',
    logout: 'लॉगआउट', dashboard: 'डैशबोर्ड', trackComplaint: 'शिकायत ट्रैक करें',
    submitComplaint: 'शिकायत दर्ज करें', applyCertificate: 'प्रमाणपत्र के लिए आवेदन करें',
    villageInfo: 'ग्राम जानकारी', population: 'जनसंख्या', area: 'क्षेत्रफल',
    wards: 'वार्ड', families: 'परिवार', name: 'नाम', phone: 'फोन', address: 'पता',
    status: 'स्थिति', pending: 'लंबित', inProgress: 'प्रगति में',
    resolved: 'हल किया गया', rejected: 'अस्वीकृत', submit: 'जमा करें',
    loading: 'लोड हो रहा है...', error: 'त्रुटि हुई', success: 'सफल',
    welcome: 'स्वागत है', taluka: 'तालुका', district: 'जिला',
  }
}

const LangContext = createContext(null)

export function LangProvider({ children }) {
  const [lang, setLang] = useState(localStorage.getItem('lang') || 'mr')
  const t = (key) => translations[lang][key] || translations.en[key] || key
  const changeLang = (l) => { setLang(l); localStorage.setItem('lang', l) }
  return (
    <LangContext.Provider value={{ lang, t, changeLang }}>
      {children}
    </LangContext.Provider>
  )
}

export const useLang = () => useContext(LangContext)
