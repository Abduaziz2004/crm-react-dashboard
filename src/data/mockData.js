// =============================================================
// Demo ma'lumotlar. Haqiqiy loyihada bular crm-backend-api'dan
// `fetch('/api/reports/summary')` orqali olinadi (src/api.js ga qarang).
// =============================================================

export const monthlyRevenue = [
  { month: 'Yan', revenue: 42, deals: 12 },
  { month: 'Fev', revenue: 51, deals: 15 },
  { month: 'Mar', revenue: 48, deals: 13 },
  { month: 'Apr', revenue: 63, deals: 19 },
  { month: 'May', revenue: 71, deals: 22 },
  { month: 'Iyn', revenue: 68, deals: 20 },
  { month: 'Iyl', revenue: 84, deals: 26 },
  { month: 'Avg', revenue: 92, deals: 28 },
  { month: 'Sen', revenue: 88, deals: 25 },
  { month: 'Okt', revenue: 105, deals: 31 },
  { month: 'Noy', revenue: 118, deals: 34 },
  { month: 'Dek', revenue: 131, deals: 38 },
];

export const funnel = [
  { stage: 'Yangi lid', count: 420 },
  { stage: 'Malakali', count: 260 },
  { stage: 'Taklif', count: 140 },
  { stage: 'Muzokara', count: 78 },
  { stage: 'Yutildi', count: 46 },
];

export const sources = [
  { name: 'Instagram', value: 38 },
  { name: 'Telegram', value: 27 },
  { name: 'Veb-sayt', value: 18 },
  { name: 'Tavsiya', value: 11 },
  { name: "Qo'ng'iroq", value: 6 },
];

const names = [
  'Aziz Rahimov', 'Malika Yusupova', 'Javohir Tursunov', 'Nodira Aliyeva', 'Sardor Qodirov',
  'Gulnoza Ergasheva', 'Bekzod Hamidov', 'Shahnoza Nazarova', 'Otabek Mirzayev', 'Zarina Saidova',
  'Jasur Abdullayev', 'Dilfuza Rasulova', 'Rustam Sobirov', 'Kamola Ismoilova', 'Farrux Xolmatov',
];
const companies = ['Texnomart', 'Korzinka', 'Uzum', 'Artel', 'Click', 'Payme', 'Beeline', 'Makro'];
const statuses = ['lead', 'prospect', 'customer', 'lost'];

// Tasodifiy, lekin har safar bir xil chiqadigan (deterministik) mijozlar ro'yxati
export const contacts = names.map((full_name, i) => ({
  id: i + 1,
  full_name,
  company: companies[i % companies.length],
  phone: `+99890${String(1000000 + i * 734591).slice(0, 7)}`,
  status: statuses[(i * 7) % 4],
  value: ((i * 37) % 50 + 5) * 1_000_000,
  lastContact: `2026-12-${String(20 - (i % 18)).padStart(2, '0')}`,
}));
