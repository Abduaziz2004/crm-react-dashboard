// =============================================================
// Mijozlar jadvali: qidiruv, status filtri, saralash, sahifalash, CSV eksport
// `compact` rejimida (dashboard'da) faqat birinchi 6 ta yozuv ko'rsatiladi.
// =============================================================
import { useMemo, useState } from 'react';
import { money, SOURCE_LABEL, STATUS_LABEL } from '../utils/format.js';

const PAGE_SIZE = 8;

function exportCsv(rows) {
  const head = ['Ism', 'Kompaniya', 'Telefon', 'Email', 'Status', 'Manba', 'Bitim qiymati'];
  const body = rows.map((c) => [c.full_name, c.company, c.phone, c.email, STATUS_LABEL[c.status], SOURCE_LABEL[c.source], c.value]);
  const csv = [head, ...body].map((r) => r.map((v) => `"${String(v ?? '').replace(/"/g, '""')}"`).join(',')).join('\r\n');
  const url = URL.createObjectURL(new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8' }));
  Object.assign(document.createElement('a'), { href: url, download: 'mijozlar.csv' }).click();
  URL.revokeObjectURL(url);
}

export default function ContactsTable({ contacts, onEdit, onDelete, compact = false }) {
  const [query, setQuery] = useState('');
  const [status, setStatus] = useState('all');
  const [sort, setSort] = useState({ key: 'id', dir: 'desc' }); // standart: eng yangi mijozlar yuqorida
  const [page, setPage] = useState(1);

  const rows = useMemo(() => {
    const q = query.toLowerCase();
    return contacts
      .filter((c) => status === 'all' || c.status === status)
      .filter((c) => [c.full_name, c.company, c.phone, c.email].join(' ').toLowerCase().includes(q))
      .sort((a, b) => {
        const v = a[sort.key] > b[sort.key] ? 1 : a[sort.key] < b[sort.key] ? -1 : 0;
        return sort.dir === 'asc' ? v : -v;
      });
  }, [contacts, query, status, sort]);

  const pages = Math.max(1, Math.ceil(rows.length / PAGE_SIZE));
  const current = Math.min(page, pages);
  const visible = compact ? rows.slice(0, 6) : rows.slice((current - 1) * PAGE_SIZE, current * PAGE_SIZE);

  const toggleSort = (key) => setSort((s) => ({ key, dir: s.key === key && s.dir === 'desc' ? 'asc' : 'desc' }));
  const arrow = (key) => (sort.key === key ? (sort.dir === 'asc' ? ' ↑' : ' ↓') : '');
  const th = (key, label) => (
    <th onClick={() => toggleSort(key)} aria-sort={sort.key === key ? (sort.dir === 'asc' ? 'ascending' : 'descending') : 'none'}>
      {label}{arrow(key)}
    </th>
  );

  return (
    <div className="card">
      <div className="table-toolbar">
        <h3>Mijozlar <span className="count">{rows.length}</span></h3>
        <div className="filters">
          <input
            placeholder="🔍 Ism, kompaniya, telefon..."
            value={query}
            onChange={(e) => { setQuery(e.target.value); setPage(1); }}
            aria-label="Qidiruv"
          />
          <select value={status} onChange={(e) => { setStatus(e.target.value); setPage(1); }} aria-label="Status filtri">
            <option value="all">Barchasi</option>
            {Object.entries(STATUS_LABEL).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
          </select>
          {!compact && <button className="ghost" onClick={() => exportCsv(rows)}>⬇ CSV</button>}
        </div>
      </div>

      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              {th('full_name', 'Ism')}
              {th('company', 'Kompaniya')}
              <th>Telefon</th>
              <th>Status</th>
              {th('value', 'Bitim qiymati')}
              {th('lastContact', 'Oxirgi aloqa')}
              {onEdit && <th aria-label="Amallar" />}
            </tr>
          </thead>
          <tbody>
            {visible.map((c) => (
              <tr key={c.id}>
                <td><span className="avatar">{c.full_name[0]}</span>{c.full_name}</td>
                <td>{c.company || '—'}</td>
                <td>{c.phone}</td>
                <td><span className={`badge ${c.status}`}>{STATUS_LABEL[c.status]}</span></td>
                <td>{money(c.value)}</td>
                <td>{c.lastContact}</td>
                {onEdit && (
                  <td className="row-actions">
                    <button className="icon" onClick={() => onEdit(c)} aria-label={`${c.full_name} ni tahrirlash`}>✏️</button>
                    <button className="icon" onClick={() => onDelete(c)} aria-label={`${c.full_name} ni o'chirish`}>🗑</button>
                  </td>
                )}
              </tr>
            ))}
            {!visible.length && (
              <tr><td colSpan={7} className="empty">Hech narsa topilmadi</td></tr>
            )}
          </tbody>
        </table>
      </div>

      {!compact && pages > 1 && (
        <div className="pager">
          <button className="ghost" disabled={current === 1} onClick={() => setPage(current - 1)}>‹</button>
          <span>{current} / {pages}</span>
          <button className="ghost" disabled={current === pages} onClick={() => setPage(current + 1)}>›</button>
        </div>
      )}
    </div>
  );
}
