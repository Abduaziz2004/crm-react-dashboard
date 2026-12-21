// =============================================================
// Modal — qayta ishlatiladigan dialog oynasi.
// Esc tugmasi va fonni bosish bilan yopiladi; ochilganda birinchi maydonga fokus.
// =============================================================
import { useEffect, useRef } from 'react';

export default function Modal({ title, onClose, children }) {
  const ref = useRef(null);

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    ref.current?.querySelector('input, select, textarea')?.focus();
    return () => document.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <div className="modal-backdrop" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal" role="dialog" aria-modal="true" aria-label={title} ref={ref}>
        <header>
          <h3>{title}</h3>
          <button className="icon" onClick={onClose} aria-label="Yopish">✕</button>
        </header>
        {children}
      </div>
    </div>
  );
}
