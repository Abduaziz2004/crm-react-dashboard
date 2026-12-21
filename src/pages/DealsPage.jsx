// =============================================================
// Bitimlar bo'limi: bosqichlar bo'yicha ustunlar (Kanban).
// Kartani sudrab boshqa ustunga tashlash yoki tanlov orqali bosqichni o'zgartirish mumkin.
// =============================================================
import { useState } from 'react';
import { useStore } from '../store/StoreContext.jsx';
import { STAGES } from '../store/reducer.js';
import { money, short, STAGE_LABEL } from '../utils/format.js';
import Modal from '../components/Modal.jsx';

const COLORS = { new: '#6366f1', qualified: '#0ea5e9', proposal: '#f59e0b', negotiation: '#ec4899', won: '#22c55e', lost: '#94a3b8' };

export default function DealsPage() {
  const { state, dispatch } = useStore();
  const [adding, setAdding] = useState(false);
  const [over, setOver] = useState(null);
  const contactName = (id) => state.contacts.find((c) => c.id === id)?.full_name ?? '—';

  function addDeal(e) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    dispatch({
      type: 'deal/save',
      payload: { title: f.get('title'), amount: Number(f.get('amount')), contactId: Number(f.get('contactId')) },
    });
    setAdding(false);
  }

  return (
    <>
      <div className="page-actions">
        <p className="muted">Kartani sudrab boshqa bosqichga o'tkazing. "Yutildi"ga o'tsa, mijoz avtomatik "Mijoz" statusini oladi.</p>
        <button className="primary" onClick={() => setAdding(true)}>+ Bitim</button>
      </div>

      <div className="board">
        {STAGES.map((stage) => {
          const items = state.deals.filter((d) => d.stage === stage);
          return (
            <section
              key={stage}
              className={`column ${over === stage ? 'over' : ''}`}
              style={{ '--c': COLORS[stage] }}
              onDragOver={(e) => { e.preventDefault(); setOver(stage); }}
              onDragLeave={() => setOver(null)}
              onDrop={(e) => {
                setOver(null);
                dispatch({ type: 'deal/move', id: Number(e.dataTransfer.getData('text/plain')), stage });
              }}
            >
              <header>
                <span>{STAGE_LABEL[stage]} <em>{items.length}</em></span>
                <small>{short(items.reduce((s, d) => s + d.amount, 0))}</small>
              </header>
              {items.map((d) => (
                <article
                  key={d.id}
                  className="deal"
                  draggable
                  onDragStart={(e) => e.dataTransfer.setData('text/plain', String(d.id))}
                >
                  <b>{d.title}</b>
                  <small>🏢 {contactName(d.contactId)}</small>
                  <div className="deal-foot">
                    <strong title={money(d.amount)}>{short(d.amount)} so'm</strong>
                    <select
                      value={d.stage}
                      aria-label="Bosqich"
                      onChange={(e) => dispatch({ type: 'deal/move', id: d.id, stage: e.target.value })}
                    >
                      {STAGES.map((s) => <option key={s} value={s}>{STAGE_LABEL[s]}</option>)}
                    </select>
                  </div>
                </article>
              ))}
              {!items.length && <p className="empty">Bo'sh</p>}
            </section>
          );
        })}
      </div>

      {adding && (
        <Modal title="Yangi bitim" onClose={() => setAdding(false)}>
          <form className="form" onSubmit={addDeal}>
            <label>Nomi<input name="title" required minLength={3} /></label>
            <label>Summa (so'm)<input name="amount" type="number" min="0" step="1000000" required /></label>
            <label>
              Mijoz
              <select name="contactId">
                {state.contacts.map((c) => <option key={c.id} value={c.id}>{c.full_name}</option>)}
              </select>
            </label>
            <div className="form-actions">
              <button type="button" className="ghost" onClick={() => setAdding(false)}>Bekor qilish</button>
              <button className="primary">Saqlash</button>
            </div>
          </form>
        </Modal>
      )}
    </>
  );
}
