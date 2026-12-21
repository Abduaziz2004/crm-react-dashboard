# 📊 CRM React Dashboard

Rahbar va menejerlar uchun **zamonaviy CRM boshqaruv paneli**: KPI kartalar, daromad dinamikasi, savdo voronkasi, lid manbalari va qidiruv/saralash imkoniyatiga ega mijozlar jadvali.

> Modern CRM analytics dashboard built with React 18, Vite and Recharts. Works in demo mode or connected to a real API.

## ✨ Imkoniyatlar
- 💳 **KPI kartalar** — daromad, faol mijozlar, konversiya, bitim sikli
- 📈 **Grafiklar** — oylik daromad (area), voronka (bar), lid manbalari (donut)
- 🔍 **Mijozlar jadvali** — jonli qidiruv, status filtri, ustunlar bo'yicha saralash
- 🌙 **Tungi rejim** — CSS o'zgaruvchilari orqali
- 📱 **Responsive** — kompyuter, planshet va telefonda ishlaydi
- 🔌 **API'ga ulanish** — `VITE_API_URL` berilsa [crm-backend-api](../crm-backend-api) dan ma'lumot oladi

## 🚀 Ishga tushirish
```bash
npm install
npm run dev                 # demo rejim
# yoki haqiqiy backend bilan:
VITE_API_URL=http://localhost:4000/api npm run dev
```

## 📁 Tuzilma
```
src/
 ├─ App.jsx                 # sahifa kompozitsiyasi
 ├─ api.js                  # backend / demo ma'lumot qatlami
 ├─ hooks/useData.js        # ma'lumot yuklash hook'i
 ├─ components/             # KpiCard, Charts, ContactsTable
 └─ data/mockData.js        # demo ma'lumotlar
```

## 💼 Buyurtmachi uchun
Bu panel sizning savdo bo'limingiz ma'lumotlariga ulanib, real vaqtda hisobot ko'rsatadi. Excel, 1C, amoCRM yoki Bitrix24'dan ma'lumot import qilish mumkin.

MIT License
