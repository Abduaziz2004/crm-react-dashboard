// =============================================================
// ContactForm — yangi mijoz qo'shish va tahrirlash formasi (validatsiya bilan)
// =============================================================
import { useState } from 'react';
import { isUzPhone, SOURCE_LABEL, STATUS_LABEL } from '../utils/format.js';

const EMPTY = { full_name: '', phone: '+998', email: '', company: '', status: 'lead', source: 'instagram', value: 0 };

export default function ContactForm({ initial, onSubmit, onCancel }) {
  const [form, setForm] = useState({ ...EMPTY, ...initial });
  const [errors, setErrors] = useState({});

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  function submit(e) {
    e.preventDefault();
    const errs = {};
    if (form.full_name.trim().length < 3) errs.full_name = 'Ism kamida 3 harf';
    if (!isUzPhone(form.phone)) errs.phone = 'Format: +998901234567';
    if (form.email && !/^\S+@\S+\.\S+$/.test(form.email)) errs.email = "Email noto'g'ri";
    setErrors(errs);
    if (Object.keys(errs).length) return;
    onSubmit({ ...form, full_name: form.full_name.trim(), phone: form.phone.replace(/[\s-]/g, ''), value: Number(form.value) });
  }

  return (
    <form className="form" onSubmit={submit} noValidate>
      <label>
        Ism familiya
        <input value={form.full_name} onChange={set('full_name')} aria-invalid={!!errors.full_name} />
        {errors.full_name && <small className="err">{errors.full_name}</small>}
      </label>
      <div className="form-row">
        <label>
          Telefon
          <input value={form.phone} onChange={set('phone')} aria-invalid={!!errors.phone} />
          {errors.phone && <small className="err">{errors.phone}</small>}
        </label>
        <label>
          Email
          <input value={form.email} onChange={set('email')} aria-invalid={!!errors.email} />
          {errors.email && <small className="err">{errors.email}</small>}
        </label>
      </div>
      <div className="form-row">
        <label>Kompaniya<input value={form.company} onChange={set('company')} /></label>
        <label>Kutilayotgan bitim (so'm)<input type="number" min="0" step="1000000" value={form.value} onChange={set('value')} /></label>
      </div>
      <div className="form-row">
        <label>
          Status
          <select value={form.status} onChange={set('status')}>
            {Object.entries(STATUS_LABEL).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
          </select>
        </label>
        <label>
          Manba
          <select value={form.source} onChange={set('source')}>
            {Object.entries(SOURCE_LABEL).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
          </select>
        </label>
      </div>
      <div className="form-actions">
        <button type="button" className="ghost" onClick={onCancel}>Bekor qilish</button>
        <button className="primary">Saqlash</button>
      </div>
    </form>
  );
}
