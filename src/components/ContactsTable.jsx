// =============================================================
// Mijozlar jadvali: qidiruv, status filtri, ustun bo'yicha saralash
// =============================================================
import { useMemo, useState } from 'react';

const STATUS_LABEL = {
  lead: 'Lid', prospect: 'Potentsial', customer: 'Mijoz', lost: "Yo'qotilgan",
};
const fmt = (n) => new Intl.NumberFormat('uz-UZ').format(n) + " so'm";

export default function ContactsTable({ contacts }) {
  const [query, setQuery] = useState('');
  const [status, setStatus] = useState('all');
  const [sort, setSort] = useState({ key: 'value', dir: 'desc' });

  // useMemo — filtr faqat bog'liq qiymatlar o'zgarganda qayta hisoblanadi
  const rows = useMemo(() => {
    const q = query.toLowerCase();
    return contacts
      .filter((c) => status === 'all' || c.status === status)
      .filter((c) => [c.full_name, c.company, c.phone].join(' ').toLowerCase().includes(q))
      .sort((a, b) => {
        const v = a[sort.key] > b[sort.key] ? 1 : -1;
        return sort.dir === 'asc' ? v : -v;
      });
  }, [contacts, query, status, sort]);

  const toggleSort = (key) =>
    setSort((s) => ({ key, dir: s.key === key && s.dir === 'desc' ? 'asc' : 'desc' }));

  const arrow = (key) => (sort.key === key ? (sort.dir === 'asc' ? ' ↑' : ' ↓') : '');

  return (
    <div className="card">
      <div className="table-toolbar">
        <h3>Mijozlar ({rows.length})</h3>
        <div className="filters">
          <input placeholder="🔍 Ism, kompaniya, telefon..." value={query} onChange={(e) => setQuery(e.target.value)} />
          <select value={status} onChange={(e) => setStatus(e.target.value)}>
            <option value="all">Barchasi</option>
            {Object.entries(STATUS_LABEL).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
          </select>
        </div>
      </div>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th onClick={() => toggleSort('full_name')}>Ism{arrow('full_name')}</th>
              <th onClick={() => toggleSort('company')}>Kompaniya{arrow('company')}</th>
              <th>Telefon</th>
              <th>Status</th>
              <th onClick={() => toggleSort('value')}>Bitim qiymati{arrow('value')}</th>
              <th onClick={() => toggleSort('lastContact')}>Oxirgi aloqa{arrow('lastContact')}</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((c) => (
              <tr key={c.id}>
                <td><span className="avatar">{c.full_name[0]}</span>{c.full_name}</td>
                <td>{c.company}</td>
                <td>{c.phone}</td>
                <td><span className={`badge ${c.status}`}>{STATUS_LABEL[c.status]}</span></td>
                <td>{fmt(c.value)}</td>
                <td>{c.lastContact}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
