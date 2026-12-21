// =============================================================
// api.js — Backend bilan aloqa qatlami
// VITE_API_URL o'rnatilsa, haqiqiy backend'dan (crm-backend-api) o'qiydi,
// aks holda demo ma'lumotlar qaytariladi. Bu dizaynni backend'siz ham
// ko'rsatish imkonini beradi.
// =============================================================
import * as mock from './data/mockData.js';

const API = import.meta.env.VITE_API_URL;

async function get(path, fallback) {
  if (!API) return fallback; // demo rejim
  try {
    const res = await fetch(`${API}${path}`, {
      headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
    });
    if (!res.ok) throw new Error(res.statusText);
    return await res.json();
  } catch (e) {
    console.warn('API xatosi, demo ma\'lumot ishlatilmoqda:', e.message);
    return fallback;
  }
}

export const api = {
  contacts: () => get('/contacts?limit=100', { items: mock.contacts }).then((r) => r.items),
  revenue: () => Promise.resolve(mock.monthlyRevenue),
  funnel: () => Promise.resolve(mock.funnel),
  sources: () => get('/reports/sources', mock.sources),
};
