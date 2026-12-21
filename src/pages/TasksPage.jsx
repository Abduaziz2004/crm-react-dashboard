// Vazifalar bo'limi: qo'shish, bajarildi belgisi, muddati o'tganlarni ajratish
import { useState } from 'react';
import { useStore } from '../store/StoreContext.jsx';
import { isOverdue, PRIORITY_LABEL } from '../utils/format.js';

const FILTERS = { all: 'Barchasi', open: 'Bajarilmagan', overdue: "Muddati o'tgan", done: 'Bajarilgan' };

export default function TasksPage() {
  const { state, dispatch } = useStore();
  const [filter, setFilter] = useState('open');
  const today = new Date().toISOString().slice(0, 10);

  const list = state.tasks
    .filter((t) =>
      filter === 'all' ? true : filter === 'done' ? t.done : filter === 'overdue' ? isOverdue(t, today) : !t.done
    )
    .sort((a, b) => a.due.localeCompare(b.due));

  function add(e) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    dispatch({ type: 'task/add', payload: { title: f.get('title'), due: f.get('due'), priority: f.get('priority') } });
    e.currentTarget.reset();
  }

  return (
    <div className="card">
      <form className="task-form" onSubmit={add}>
        <input name="title" placeholder="Yangi vazifa, masalan: mijozga qo'ng'iroq qilish" required minLength={3} aria-label="Vazifa" />
        <input name="due" type="date" defaultValue={today} required aria-label="Muddat" />
        <select name="priority" defaultValue="medium" aria-label="Muhimlik">
          {Object.entries(PRIORITY_LABEL).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
        </select>
        <button className="primary">Qo'shish</button>
      </form>

      <div className="tabs" role="tablist">
        {Object.entries(FILTERS).map(([k, v]) => (
          <button key={k} role="tab" aria-selected={filter === k} className={filter === k ? 'active' : ''} onClick={() => setFilter(k)}>
            {v}
          </button>
        ))}
      </div>

      <ul className="tasks">
        {list.map((t) => (
          <li key={t.id} className={`${t.done ? 'done' : ''} ${isOverdue(t, today) ? 'overdue' : ''}`}>
            <input type="checkbox" checked={t.done} onChange={() => dispatch({ type: 'task/toggle', id: t.id })} aria-label="Bajarildi" />
            <span className="task-title">{t.title}</span>
            <span className={`prio ${t.priority}`}>{PRIORITY_LABEL[t.priority]}</span>
            <span className="due">{isOverdue(t, today) ? '⚠ ' : ''}{t.due}</span>
            <button className="icon" onClick={() => dispatch({ type: 'task/delete', id: t.id })} aria-label="O'chirish">🗑</button>
          </li>
        ))}
        {!list.length && <li className="empty">Vazifa yo'q 🎉</li>}
      </ul>
    </div>
  );
}
