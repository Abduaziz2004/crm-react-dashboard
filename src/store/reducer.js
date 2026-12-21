// =============================================================
// reducer.js — Ilovaning butun biznes mantiqi bitta toza (pure) funksiyada.
// Toza funksiya bo'lgani uchun uni UI'siz, alohida test qilish oson
// (tests/reducer.test.js ga qarang).
// =============================================================
import * as demo from '../data/mockData.js';

export const initialState = {
  contacts: demo.contacts,
  deals: demo.deals,
  tasks: demo.tasks,
  settings: { dark: false, userName: 'Dilnoza' },
};

/** Keyingi bo'sh ID */
const nextId = (list) => Math.max(0, ...list.map((x) => x.id)) + 1;

export function reducer(state, action) {
  switch (action.type) {
    // ---------- Mijozlar ----------
    case 'contact/save': {
      const c = action.payload;
      if (c.id) {
        return { ...state, contacts: state.contacts.map((x) => (x.id === c.id ? { ...x, ...c } : x)) };
      }
      const created = { value: 0, lastContact: new Date().toISOString().slice(0, 10), ...c, id: nextId(state.contacts) };
      return { ...state, contacts: [created, ...state.contacts] };
    }
    case 'contact/delete':
      // Mijoz o'chirilsa, uning bitimlari ham o'chadi (bazadagi CASCADE kabi)
      return {
        ...state,
        contacts: state.contacts.filter((c) => c.id !== action.id),
        deals: state.deals.filter((d) => d.contactId !== action.id),
      };

    // ---------- Bitimlar ----------
    case 'deal/save': {
      const d = action.payload;
      if (d.id) return { ...state, deals: state.deals.map((x) => (x.id === d.id ? { ...x, ...d } : x)) };
      return { ...state, deals: [...state.deals, { stage: 'new', ...d, id: nextId(state.deals) }] };
    }
    case 'deal/move': {
      const deal = state.deals.find((d) => d.id === action.id);
      if (!deal) return state;
      const deals = state.deals.map((d) => (d.id === action.id ? { ...d, stage: action.stage } : d));
      // Biznes qoida: bitim yutilsa, mijoz "customer" statusiga o'tadi
      const contacts =
        action.stage === 'won'
          ? state.contacts.map((c) => (c.id === deal.contactId ? { ...c, status: 'customer' } : c))
          : state.contacts;
      return { ...state, deals, contacts };
    }
    case 'deal/delete':
      return { ...state, deals: state.deals.filter((d) => d.id !== action.id) };

    // ---------- Vazifalar ----------
    case 'task/add':
      return {
        ...state,
        tasks: [{ done: false, priority: 'medium', ...action.payload, id: nextId(state.tasks) }, ...state.tasks],
      };
    case 'task/toggle':
      return { ...state, tasks: state.tasks.map((t) => (t.id === action.id ? { ...t, done: !t.done } : t)) };
    case 'task/delete':
      return { ...state, tasks: state.tasks.filter((t) => t.id !== action.id) };

    // ---------- Sozlamalar ----------
    case 'settings/update':
      return { ...state, settings: { ...state.settings, ...action.payload } };
    case 'reset':
      return initialState;

    default:
      return state;
  }
}

// ---------- Selektorlar: holatdan hisoblanadigan ko'rsatkichlar ----------

export const STAGES = ['new', 'qualified', 'proposal', 'negotiation', 'won', 'lost'];

export function selectKpis(state) {
  const won = state.deals.filter((d) => d.stage === 'won');
  const lost = state.deals.filter((d) => d.stage === 'lost');
  const open = state.deals.filter((d) => d.stage !== 'won' && d.stage !== 'lost');
  const closed = won.length + lost.length;
  return {
    revenue: won.reduce((s, d) => s + d.amount, 0),
    pipeline: open.reduce((s, d) => s + d.amount, 0),
    customers: state.contacts.filter((c) => c.status === 'customer').length,
    winRate: closed ? Math.round((won.length / closed) * 100) : 0,
    openTasks: state.tasks.filter((t) => !t.done).length,
  };
}

/** Voronka: har bir bosqichdagi bitimlar soni va summasi */
export const selectFunnel = (state) =>
  STAGES.filter((s) => s !== 'lost').map((stage) => {
    const items = state.deals.filter((d) => d.stage === stage);
    return { stage, count: items.length, total: items.reduce((s, d) => s + d.amount, 0) };
  });

/** Lid manbalari ulushi (%) */
export function selectSources(state) {
  const counts = {};
  state.contacts.forEach((c) => (counts[c.source] = (counts[c.source] || 0) + 1));
  const total = state.contacts.length || 1;
  return Object.entries(counts)
    .map(([name, n]) => ({ name, value: Math.round((n / total) * 100) }))
    .sort((a, b) => b.value - a.value);
}
