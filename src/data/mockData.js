// =============================================================
// Demo ma'lumotlar — ilova birinchi ochilganda shu bilan to'ldiriladi.
// Haqiqiy loyihada bular crm-backend-api'dan olinadi (src/api.js).
// =============================================================

// Oylik daromad tarixi (mln so'm) — grafik uchun
export const monthlyRevenue = [
  { month: 'Yan', revenue: 42 }, { month: 'Fev', revenue: 51 }, { month: 'Mar', revenue: 48 },
  { month: 'Apr', revenue: 63 }, { month: 'May', revenue: 71 }, { month: 'Iyn', revenue: 68 },
  { month: 'Iyl', revenue: 84 }, { month: 'Avg', revenue: 92 }, { month: 'Sen', revenue: 88 },
  { month: 'Okt', revenue: 105 }, { month: 'Noy', revenue: 118 }, { month: 'Dek', revenue: 131 },
];

const names = [
  'Aziz Rahimov', 'Malika Yusupova', 'Javohir Tursunov', 'Nodira Aliyeva', 'Sardor Qodirov',
  'Gulnoza Ergasheva', 'Bekzod Hamidov', 'Shahnoza Nazarova', 'Otabek Mirzayev', 'Zarina Saidova',
  'Jasur Abdullayev', 'Dilfuza Rasulova', 'Rustam Sobirov', 'Kamola Ismoilova', 'Farrux Xolmatov',
];
const companies = ['Texnomart', 'Korzinka', 'Uzum', 'Artel', 'Click', 'Payme', 'Beeline', 'Makro'];
const statuses = ['lead', 'prospect', 'customer', 'lost'];
const sources = ['instagram', 'telegram', 'website', 'referral', 'cold_call'];

// Deterministik (har safar bir xil) demo mijozlar
export const contacts = names.map((full_name, i) => ({
  id: i + 1,
  full_name,
  company: companies[i % companies.length],
  phone: `+99890${String(1000000 + i * 734591).slice(0, 7)}`,
  email: `${full_name.split(' ')[0].toLowerCase()}@example.uz`,
  status: statuses[(i * 7) % 4],
  source: sources[(i * 3) % sources.length],
  value: (((i * 37) % 50) + 5) * 1_000_000,
  lastContact: `2026-12-${String(20 - (i % 18)).padStart(2, '0')}`,
}));

const dealTitles = [
  'CRM joriy qilish', 'Telegram bot', 'Korporativ sayt', 'Kassa integratsiyasi', 'Mobil ilova',
  'SMS tarqatma', 'Ombor hisobi', 'Onlayn do\'kon', 'Texnik qo\'llab-quvvatlash', '1C integratsiya',
];
const stages = ['new', 'qualified', 'proposal', 'negotiation', 'won', 'lost'];

export const deals = dealTitles.map((title, i) => ({
  id: i + 1,
  title,
  contactId: ((i * 4) % contacts.length) + 1,
  amount: (((i * 23) % 40) + 4) * 1_000_000,
  stage: stages[(i * 5) % stages.length],
}));

export const tasks = [
  { id: 1, title: "Aziz Rahimov bilan qo'ng'iroq — taklifni muhokama", due: '2026-12-22', done: false, priority: 'high' },
  { id: 2, title: 'Korzinka uchun tijoriy taklif tayyorlash', due: '2026-12-23', done: false, priority: 'high' },
  { id: 3, title: 'Uzum bilan uchrashuv (ofisda)', due: '2026-12-24', done: false, priority: 'medium' },
  { id: 4, title: "Oylik hisobotni rahbariyatga yuborish", due: '2026-12-20', done: true, priority: 'low' },
  { id: 5, title: "Instagram lidlariga qayta qo'ng'iroq", due: '2026-12-19', done: false, priority: 'medium' },
];
