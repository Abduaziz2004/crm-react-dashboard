<div align="center">

# ⚡ SmartCRM — React Dashboard

**Savdo bo'limi uchun zamonaviy CRM boshqaruv paneli**

Mijozlar · Savdo voronkasi · Vazifalar · Analitika · Tungi rejim · Mobil moslashuv

### 🔗 [Jonli demoni ochish →](https://abduaziz2004.github.io/crm-react-dashboard/)

[![CI & Deploy](https://github.com/Abduaziz2004/crm-react-dashboard/actions/workflows/deploy.yml/badge.svg)](https://github.com/Abduaziz2004/crm-react-dashboard/actions/workflows/deploy.yml)
![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-6-646CFF?logo=vite&logoColor=white)
![Recharts](https://img.shields.io/badge/Recharts-2-22b5bf)
![Tests](https://img.shields.io/badge/tests-19%20passed-brightgreen)
![License](https://img.shields.io/badge/license-MIT-blue)

*A fully interactive CRM dashboard built with React 18, Vite and Recharts: contacts CRUD with validation, drag-and-drop sales pipeline, tasks, live analytics, dark mode and responsive layout. Deployed to GitHub Pages via CI.*

<img src="docs/dashboard.png" alt="SmartCRM dashboard" width="900">

</div>

---

## 📌 Bu panel nima beradi?

Rahbar ertalab panelni ochadi va **bir qarashda** ko'radi: qancha pul topildi, voronkada qancha bitim turibdi, konversiya qanday, qaysi kanal ko'proq mijoz olib kelyapti. Menejer esa shu yerning o'zida yangi lid qo'shadi, bitimni keyingi bosqichga suradi va bugungi vazifalarini belgilaydi.

Barcha raqamlar **jonli hisoblanadi**: bitim "Yutildi" ustuniga o'tkazilsa, daromad, konversiya va grafiklar darhol yangilanadi.

## ✨ Imkoniyatlar

| Bo'lim | Nima qiladi |
|---|---|
| 📊 **Dashboard** | 4 ta KPI (daromad, voronka summasi, win rate, mijozlar), oylik daromad grafigi, voronka, lid manbalari |
| 👥 **Mijozlar** | Qo'shish / tahrirlash / o'chirish, telefon va email validatsiyasi, qidiruv, status filtri, saralash, sahifalash, **Excel (CSV) eksport** |
| 💼 **Bitimlar** | 6 bosqichli Kanban — kartani **sudrab tashlash** yoki tanlov orqali; "Yutildi" bo'lsa mijoz avtomatik "Mijoz" bo'ladi |
| ✅ **Vazifalar** | Muhimlik darajasi, muddat, **muddati o'tganlar qizil** bilan, filtrlar, menyuda ochiq vazifalar soni |
| ⚙️ **Sozlamalar** | Foydalanuvchi ismi, tungi rejim, demo ma'lumotlarni tiklash |
| 💾 **Saqlash** | Barcha o'zgarishlar brauzerda (localStorage) — sahifa yangilansa ham yo'qolmaydi |
| 🔗 **Havolalar** | Har bir bo'limning o'z manzili bor (`#/deals`) — ulashish va "orqaga" tugmasi ishlaydi |
| ♿ **Qulaylik** | Klaviatura bilan boshqarish, Esc bilan modalni yopish, ARIA yorliqlari |

## 🖼 Skrinshotlar

| Yangi lid (validatsiya bilan) | Savdo voronkasi (drag & drop) |
|---|---|
| <img src="docs/contacts-modal.png" alt="Yangi lid formasi"> | <img src="docs/deals.png" alt="Kanban"> |
| **Vazifalar** | **Tungi rejim** |
| <img src="docs/tasks.png" alt="Vazifalar"> | <img src="docs/dashboard-dark.png" alt="Tungi rejim"> |

<p align="center"><b>Telefonda</b><br><img src="docs/mobile.png" alt="Mobil ko'rinish" width="260"></p>

## 🏗 Arxitektura

```
src/
 ├─ App.jsx                 # layout + hash-router (#/dashboard, #/contacts ...)
 ├─ store/
 │   ├─ reducer.js          # BUTUN biznes mantiq — toza funksiya + selektorlar (KPI, voronka)
 │   └─ StoreContext.jsx    # Context + useReducer + localStorage
 ├─ pages/                  # Dashboard, Contacts, Deals, Tasks, Settings
 ├─ components/             # KpiCard, Charts, ContactsTable, ContactForm, Modal
 ├─ utils/format.js         # pul, sana, telefon validatsiyasi, o'zbekcha yorliqlar
 └─ data/mockData.js        # demo ma'lumotlar
tests/
 ├─ reducer.test.js         # biznes qoidalar (13 ta)
 └─ App.test.jsx            # foydalanuvchi ssenariylari (6 ta)
```

**Nega aynan shunday?**
- Biznes mantiq (`reducer.js`) UI'dan to'liq ajratilgan, shuning uchun uni alohida test qilish oson. Backend'ga ulashda faqat `StoreContext` o'zgaradi.
- Redux kabi og'ir kutubxonasiz, lekin xuddi shu tamoyil: bitta holat, aniq action'lar.
- Kutubxonalar alohida `vendor` faylga ajratilgan: brauzer uni keshlaydi, yangilanishda faqat ~9 KB (gzip) ilova kodi qayta yuklanadi.

## 🚀 Ishga tushirish

```bash
git clone https://github.com/Abduaziz2004/crm-react-dashboard.git
cd crm-react-dashboard
npm install
npm run dev       # http://localhost:5173
npm test          # 19 ta test
npm run build     # production build -> dist/
```

## 🧪 Testlar

Vitest + Testing Library. Haqiqiy foydalanuvchi harakatlari tekshiriladi:
- noto'g'ri telefon kiritilsa forma saqlanmaydi, to'g'risi saqlanadi;
- qidiruv jadvalni filtrlaydi;
- vazifa belgilansa menyudagi hisoblagich kamayadi;
- bitim "Yutildi" bo'lsa mijoz statusi o'zgaradi;
- tungi rejim yoqiladi.

Har bir push'da GitHub Actions testlarni o'tkazadi va muvaffaqiyatli bo'lsa, demoni avtomatik yangilaydi.

## 🗺 Rivojlantirish rejasi

- [ ] [crm-backend-api](https://github.com/Abduaziz2004/crm-backend-api) ga ulanish (login, rollar)
- [ ] Mijoz kartasi: qo'ng'iroqlar tarixi va izohlar
- [ ] Davr bo'yicha hisobot filtrlari
- [ ] Rus va ingliz tillari

## 💼 Buyurtmachilar uchun

Bu panel **sizning biznesingiz ma'lumotlariga** ulanib, real vaqtda ishlaydi:
- 🔌 backend: [crm-backend-api](https://github.com/Abduaziz2004/crm-backend-api) yoki mavjud tizimingiz (1C, amoCRM, Bitrix24, Excel import)
- 🤖 lidlar Telegram'dan avtomatik tushadi: [crm-telegram-bot](https://github.com/Abduaziz2004/crm-telegram-bot)
- 🎨 brendingizga mos rang va logotip

📩 Bog'lanish: GitHub profilim orqali yoki issue qoldiring.

---

<div align="center">MIT License · © 2026 Abduaziz Tojiboyev</div>
