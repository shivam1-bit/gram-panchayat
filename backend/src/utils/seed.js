require('dotenv').config();
const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding database...');

  // Admin user
  const adminPassword = await bcrypt.hash('Admin@2024', 12);
  await prisma.user.upsert({
    where: { email: 'admin@gpnawargaon.gov.in' },
    update: {},
    create: { name: 'Administrator', email: 'admin@gpnawargaon.gov.in', password: adminPassword, role: 'ADMIN', phone: '9665753999' }
  });

  const staffPassword = await bcrypt.hash('Staff@2024', 12);
  await prisma.user.upsert({
    where: { email: 'staff@gpnawargaon.gov.in' },
    update: {},
    create: { name: 'Swapnil Mujbaile', email: 'staff@gpnawargaon.gov.in', password: staffPassword, role: 'STAFF', phone: '9665753999' }
  });

  // Village Info - real data from Excel
  const villageData = [
    { key: 'village_name', value: 'नवरगाव (पू)', label: 'Village Name', labelMr: 'गावाचे नाव', category: 'basic' },
    { key: 'village_name_en', value: 'Nawargaon (Pu)', label: 'Village Name (English)', labelMr: '', category: 'basic' },
    { key: 'taluka', value: 'सेलू', label: 'Taluka', labelMr: 'तालुका', category: 'basic' },
    { key: 'district', value: 'वर्धा', label: 'District', labelMr: 'जिल्हा', category: 'basic' },
    { key: 'state', value: 'महाराष्ट्र', label: 'State', labelMr: 'राज्य', category: 'basic' },
    { key: 'area_hectare', value: '580', label: 'Area (Hectares)', labelMr: 'हेक्टर क्षेत्रफळ', category: 'statistics' },
    { key: 'total_population', value: '291', label: 'Total Population', labelMr: 'एकूण लोकसंख्या', category: 'statistics' },
    { key: 'total_families', value: '74', label: 'Total Families', labelMr: 'कुटुंब संख्या', category: 'statistics' },
    { key: 'ward_count', value: '3', label: 'Number of Wards', labelMr: 'वार्ड संख्या', category: 'statistics' },
    { key: 'email', value: 'gpnawargaon822@gmail.com', label: 'Email', labelMr: 'ईमेल', category: 'contact' },
    { key: 'phone', value: '9665753999', label: 'Phone', labelMr: 'फोन', category: 'contact' },
    { key: 'office_hours', value: 'सकाळी 9:45 ते सायंकाळी 6:15', label: 'Office Hours', labelMr: 'कार्यालय वेळ', category: 'contact' },
    { key: 'address', value: 'ग्रामपंचायत नवरगाव (पू), ता. सेलू, जि. वर्धा, महाराष्ट्र', label: 'Address', labelMr: 'पत्ता', category: 'contact' },
    { key: 'about', value: 'नवरगाव गाव हे सेलू तालुक्यातील पुनर्वसित गाव आहे. गावात 98 टक्के आदिवासी समाजाचे लोक राहतात. गावची लोकसंख्या २९१ आहे. गावामध्ये अंगणवाडी, ग्रामपंचायत, वाचनालय, खुली व्यायाम शाळा, सार्वजनिक ठिकाणी कचरापेटी, सीसीटीव्ही कॅमेऱ्याची व्यवस्था आहे.', label: 'About Village', labelMr: 'गावाची माहिती', category: 'info' },
    { key: 'history', value: 'नवरगाव गावामध्ये बिरसा मुंडा यांचा पुतळा आहे, त्याचे सौंदर्यकरण गावातील लोकांनी एकजुटीने केले आहे. गावात एक देवीचे मंदिर सुद्धा आहे. गाव पुनर्वसित असल्यामुळे भरपूर कुटुंबाकडे शेती नसून त्यांचे रोज मजुरीवर घर चालवत आहे, तरीसुद्धा ग्रामपंचायतचा कर भरून ते ग्राम विकासात मोठे योगदान देत आहे.', label: 'History', labelMr: 'इतिहास', category: 'info' },
  ];

  for (const data of villageData) {
    await prisma.villageInfo.upsert({ where: { key: data.key }, update: data, create: data });
  }

  // Staff from Excel data
  const staffData = [
    { name: 'श्री. जगदीश जंगम', nameMr: 'श्री. जगदीश जंगम', designation: 'Administrator', designationMr: 'प्रशासक', phone: '9960212967', department: 'administration', sortOrder: 1 },
    { name: 'Swapnil Pan. Mujbaile', nameMr: 'श्री. स्वप्नील पां. मुजबैले', designation: 'Gram Panchayat Officer', designationMr: 'ग्रामपंचायत आधिकारी', phone: '9665753999', email: 'staff@gpnawargaon.gov.in', department: 'administration', sortOrder: 2 },
    { name: 'Atam Pokale', nameMr: 'श्री. आतम पोकले', designation: 'Assistant Agriculture Officer', designationMr: 'सहाय्यक कृषि आधिकारी', phone: '7057595979', department: 'agriculture', sortOrder: 3 },
    { name: 'Sou. Dipa Naik', nameMr: 'सौ. दिपा नाईक', designation: 'Village Revenue Officer', designationMr: 'ग्राम महसूल आधिकारी', phone: '9503905195', department: 'revenue', sortOrder: 4 },
    { name: 'Janardhan Uike', nameMr: 'श्री. जंनार्धन उईके', designation: 'Peon', designationMr: 'शिपाई', phone: '8421859032', department: 'general', sortOrder: 5 },
    { name: 'Laxman Pattlavar', nameMr: 'श्री. लक्ष्मण पट्टलवार', designation: 'Water Supply Staff', designationMr: 'पाणी पुरवठा कर्मचारी', phone: '9373829347', department: 'water', sortOrder: 6 },
    { name: 'Akash Pohane', nameMr: 'श्री. आकाश पोहणे', designation: 'Computer Operator', designationMr: 'संगणक चालक', phone: '8390731147', department: 'administration', sortOrder: 7 },
    { name: 'Manoj Pattlavar', nameMr: 'श्री. मनोज पट्टलवार', designation: 'Employment Sevak', designationMr: 'रोजगार सेवक', phone: '8830046516', department: 'employment', sortOrder: 8 },
    { name: 'Sou. Sarita Pattlavar', nameMr: 'सौ. सरिता पट्टलवार', designation: 'ASHA Worker', designationMr: 'आशा सेविका', phone: '9322436181', department: 'health', sortOrder: 9 },
    { name: 'Sou. Durga Kourti', nameMr: 'सौ. दुर्गा कौरती', designation: 'Anganwadi Sevika', designationMr: 'अंगणवाडी सेविका', phone: '9579389557', department: 'child', sortOrder: 10 },
    { name: 'Nitin Nanotkar', nameMr: 'श्री. नितिन ननोटकर', designation: 'Police Patil', designationMr: 'पोलिस पाटील', phone: '9923598741', department: 'police', sortOrder: 11 },
  ];

  for (const s of staffData) {
    await prisma.staff.upsert({ where: { id: staffData.indexOf(s) + 1 }, update: s, create: s }).catch(() => prisma.staff.create({ data: s }));
  }

  // Schemes
  const schemes = [
    { name: 'Swachh Bharat Mission', nameMr: 'स्वच्छ भारत मिशन', description: 'Waste management and sanitation improvement scheme', descriptionMr: 'कचरा व्यवस्थापन आणि स्वच्छता सुधारणा योजना', ministry: 'Ministry of Jal Shakti', benefit: 'Toilet construction, waste management', eligibility: 'All households' },
    { name: 'PM Awas Yojana', nameMr: 'पंतप्रधान आवास योजना', description: 'Housing for all - affordable housing for rural poor', descriptionMr: 'सर्वांसाठी घरे - ग्रामीण गरीबांसाठी परवडणारे घर', ministry: 'Ministry of Rural Development', benefit: 'Financial assistance for house construction', eligibility: 'BPL families without proper housing' },
    { name: 'MNREGA', nameMr: 'मनरेगा', description: '100 days guaranteed employment scheme', descriptionMr: '100 दिवस हमी रोजगार योजना', ministry: 'Ministry of Rural Development', benefit: '100 days of wage employment per year', eligibility: 'Rural households willing to do unskilled work' },
    { name: 'Mukhyamantri Samruddha Gram', nameMr: 'मुख्यमंत्री समृद्ध पंचायतराज अभियान', description: 'Village development through community participation', descriptionMr: 'समुदाय सहभागाद्वारे ग्राम विकास', ministry: 'Maharashtra Government', benefit: 'Infrastructure development, plantation', eligibility: 'All village residents' },
    { name: 'Atal Pension Yojana', nameMr: 'अटल पेन्शन योजना', description: 'Pension scheme for unorganized workers', descriptionMr: 'असंघटित कामगारांसाठी पेन्शन योजना', ministry: 'Ministry of Finance', benefit: 'Monthly pension of Rs 1000-5000', eligibility: 'Age 18-40 years' },
    { name: 'PM Kisan Samman Nidhi', nameMr: 'पंतप्रधान किसान सन्मान निधी', description: 'Income support to farmer families', descriptionMr: 'शेतकरी कुटुंबांना उत्पन्न आधार', ministry: 'Ministry of Agriculture', benefit: 'Rs 6000 per year in 3 installments', eligibility: 'Small and marginal farmers' },
  ];

  for (const scheme of schemes) {
    await prisma.scheme.create({ data: scheme }).catch(() => {});
  }

  // Notices
  await prisma.notice.createMany({
    skipDuplicates: true,
    data: [
      { title: 'Property Tax Due - 2024-25', titleMr: 'मालमत्ता कर देय - 2024-25', content: 'All property tax payments for FY 2024-25 are due. Please pay before 31 March 2025 to avoid penalties.', contentMr: 'सर्व मालमत्ता कर 2024-25 साठी देय आहे. दंड टाळण्यासाठी 31 मार्च 2025 पूर्वी भरा.', type: 'TAX', createdBy: 1 },
      { title: 'Gram Sabha Meeting', titleMr: 'ग्राम सभा बैठक', content: 'Monthly Gram Sabha meeting will be held on 15th of every month at Gram Panchayat office at 11:00 AM.', contentMr: 'मासिक ग्राम सभा बैठक दरमहा 15 तारखेला ग्रामपंचायत कार्यालयात सकाळी 11:00 वाजता होईल.', type: 'MEETING', createdBy: 1 },
      { title: 'Swachh Bharat Campaign', titleMr: 'स्वच्छ भारत अभियान', content: 'Village cleanliness drive every Sunday morning. All residents are requested to participate.', contentMr: 'प्रत्येक रविवारी सकाळी गाव स्वच्छता मोहीम. सर्व रहिवाशांना सहभागी होण्याची विनंती.', type: 'GENERAL', createdBy: 1 },
    ]
  });

  // Tax Records
  await prisma.taxRecord.createMany({
    skipDuplicates: true,
    data: [
      { propertyNo: 'NW001', ownerName: 'Ramesh Pattlavar', address: 'Ward 1, Nawargaon', taxAmount: 500, paidAmount: 500, dueAmount: 0, financialYear: '2024-25', isPaid: true, paidOn: new Date('2024-07-15') },
      { propertyNo: 'NW002', ownerName: 'Suresh Uike', address: 'Ward 2, Nawargaon', taxAmount: 600, paidAmount: 0, dueAmount: 600, financialYear: '2024-25', isPaid: false },
      { propertyNo: 'NW003', ownerName: 'Mangal Nanotkar', address: 'Ward 1, Nawargaon', taxAmount: 450, paidAmount: 450, dueAmount: 0, financialYear: '2024-25', isPaid: true, paidOn: new Date('2024-08-10') },
      { propertyNo: 'NW004', ownerName: 'Sunita Pokale', address: 'Ward 3, Nawargaon', taxAmount: 550, paidAmount: 0, dueAmount: 550, financialYear: '2024-25', isPaid: false },
      { propertyNo: 'NW005', ownerName: 'Vijay Mujbaile', address: 'Ward 2, Nawargaon', taxAmount: 500, paidAmount: 250, dueAmount: 250, financialYear: '2024-25', isPaid: false },
    ]
  });

  // Gallery
  await prisma.galleryImage.createMany({
    skipDuplicates: true,
    data: [
      { title: 'Birsa Munda Statue', titleMr: 'बिरसा मुंडा पुतळा', description: 'Beautifully beautified Birsa Munda statue - pride of Nawargaon', imageUrl: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600', category: 'landmarks', sortOrder: 1 },
      { title: 'Durga Mata Temple', titleMr: 'दुर्गा माता मंदिर', description: 'Sacred temple - center of annual celebrations', imageUrl: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=600', category: 'landmarks', sortOrder: 2 },
      { title: 'Gram Panchayat Office', titleMr: 'ग्रामपंचायत कार्यालय', description: 'Village administrative office', imageUrl: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=600', category: 'infrastructure', sortOrder: 3 },
      { title: 'Anganwadi Center', titleMr: 'अंगणवाडी केंद्र', description: 'Child care center serving village children', imageUrl: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=600', category: 'infrastructure', sortOrder: 4 },
      { title: 'Open Gymnasium', titleMr: 'खुली व्यायाम शाळा', description: 'Open air gym for village youth', imageUrl: 'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=600', category: 'facilities', sortOrder: 5 },
      { title: 'Village Plantation Drive', titleMr: 'गाव वृक्षारोपण मोहीम', description: 'Tree plantation under Samruddha Gram campaign', imageUrl: 'https://images.unsplash.com/photo-1513836279014-a89f7a76ae86?w=600', category: 'events', sortOrder: 6 },
    ]
  });

  // Sample complaint
  const citizen = await prisma.user.upsert({
    where: { email: 'citizen@example.com' },
    update: {},
    create: { name: 'Ramesh Pattlavar', email: 'citizen@example.com', password: await bcrypt.hash('Citizen@2024', 12), phone: '9876543210', role: 'CITIZEN' }
  });

  await prisma.complaint.create({
    data: {
      userId: citizen.id, title: 'Road repair needed near temple', trackingId: 'DEMO-001',
      description: 'The road near Durga Mata temple has developed large potholes and is causing accidents. Immediate repair is needed.',
      category: 'ROAD', status: 'IN_PROGRESS', priority: 'HIGH', address: 'Near Durga Mata Temple, Ward 2',
      updates: { create: [{ status: 'IN_PROGRESS', remark: 'Repair work scheduled for next week', updatedBy: 1 }] }
    }
  }).catch(() => {});

  console.log('✅ Seeding complete!');
  console.log('');
  console.log('Default Credentials:');
  console.log('Admin: admin@gpnawargaon.gov.in / Admin@2024');
  console.log('Staff: staff@gpnawargaon.gov.in / Staff@2024');
  console.log('Citizen: citizen@example.com / Citizen@2024');
}

main().catch(console.error).finally(() => prisma.$disconnect());
