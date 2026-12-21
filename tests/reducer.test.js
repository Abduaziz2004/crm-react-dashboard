// Biznes mantiq testlari — UI'siz, faqat toza funksiyalar
import { describe, expect, test } from 'vitest';
import { initialState, reducer, selectFunnel, selectKpis, selectSources } from '../src/store/reducer.js';
import { isOverdue, isUzPhone, short, uzDate } from '../src/utils/format.js';

const base = {
  contacts: [
    { id: 1, full_name: 'Ali Valiyev', status: 'lead', source: 'instagram', value: 0 },
    { id: 2, full_name: 'Vali Aliyev', status: 'lead', source: 'telegram', value: 0 },
  ],
  deals: [
    { id: 1, title: 'A', contactId: 1, amount: 100, stage: 'proposal' },
    { id: 2, title: 'B', contactId: 2, amount: 50, stage: 'lost' },
  ],
  tasks: [],
  settings: { dark: false, userName: 'Test' },
};

describe('reducer', () => {
  test('yangi mijozga noyob ID beriladi va ro\'yxat boshiga qo\'shiladi', () => {
    const s = reducer(base, { type: 'contact/save', payload: { full_name: 'Yangi', status: 'lead' } });
    expect(s.contacts[0]).toMatchObject({ id: 3, full_name: 'Yangi' });
  });

  test('mavjud mijozni tahrirlash', () => {
    const s = reducer(base, { type: 'contact/save', payload: { id: 1, company: 'Artel' } });
    expect(s.contacts.find((c) => c.id === 1)).toMatchObject({ full_name: 'Ali Valiyev', company: 'Artel' });
  });

  test('bitim "won" bo\'lsa, mijoz "customer" bo\'ladi', () => {
    const s = reducer(base, { type: 'deal/move', id: 1, stage: 'won' });
    expect(s.deals[0].stage).toBe('won');
    expect(s.contacts[0].status).toBe('customer');
    expect(s.contacts[1].status).toBe('lead'); // boshqa mijozga tegmaydi
  });

  test('mijoz o\'chirilsa, uning bitimlari ham o\'chadi', () => {
    const s = reducer(base, { type: 'contact/delete', id: 1 });
    expect(s.contacts).toHaveLength(1);
    expect(s.deals.map((d) => d.id)).toEqual([2]);
  });

  test('vazifa qo\'shish va belgilash', () => {
    let s = reducer(base, { type: 'task/add', payload: { title: "Qo'ng'iroq", due: '2026-12-30' } });
    expect(s.tasks[0]).toMatchObject({ id: 1, done: false, priority: 'medium' });
    s = reducer(s, { type: 'task/toggle', id: 1 });
    expect(s.tasks[0].done).toBe(true);
  });

  test('noma\'lum action holatni o\'zgartirmaydi, reset demo holatga qaytaradi', () => {
    expect(reducer(base, { type: 'nimadir' })).toBe(base);
    expect(reducer(base, { type: 'reset' })).toBe(initialState);
  });
});

describe('selektorlar', () => {
  test('KPI: daromad, voronka va win rate', () => {
    const s = reducer(base, { type: 'deal/move', id: 1, stage: 'won' });
    expect(selectKpis(s)).toMatchObject({ revenue: 100, pipeline: 0, winRate: 50, customers: 1 });
  });

  test('voronkada "lost" bosqichi ko\'rsatilmaydi', () => {
    const f = selectFunnel(base);
    expect(f.map((x) => x.stage)).not.toContain('lost');
    expect(f.find((x) => x.stage === 'proposal')).toMatchObject({ count: 1, total: 100 });
  });

  test('lid manbalari foizda', () => {
    expect(selectSources(base)).toEqual(
      expect.arrayContaining([{ name: 'instagram', value: 50 }, { name: 'telegram', value: 50 }])
    );
  });
});

describe('formatlash', () => {
  test('telefon validatsiyasi', () => {
    expect(isUzPhone('+998 90 123-45-67')).toBe(true);
    expect(isUzPhone('901234567')).toBe(false);
  });

  test('qisqa summa', () => {
    expect(short(45_000_000)).toBe('45 mln');
    expect(short(1_250_000_000)).toBe('1.3 mlrd');
  });

  test('o\'zbekcha sana', () => {
    expect(uzDate(new Date(2026, 11, 21))).toBe('Dushanba, 21-dekabr');
  });

  test('muddati o\'tgan vazifa', () => {
    expect(isOverdue({ due: '2026-12-01', done: false }, '2026-12-10')).toBe(true);
    expect(isOverdue({ due: '2026-12-01', done: true }, '2026-12-10')).toBe(false);
  });
});
