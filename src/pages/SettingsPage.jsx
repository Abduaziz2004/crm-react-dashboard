// Sozlamalar: foydalanuvchi ismi, tungi rejim, demo ma'lumotlarni tiklash
import { useStore } from '../store/StoreContext.jsx';

export default function SettingsPage() {
  const { state, dispatch } = useStore();
  const update = (payload) => dispatch({ type: 'settings/update', payload });

  return (
    <div className="card settings">
      <label>
        Ismingiz
        <input value={state.settings.userName} onChange={(e) => update({ userName: e.target.value })} />
      </label>
      <label className="switch">
        <input type="checkbox" checked={state.settings.dark} onChange={(e) => update({ dark: e.target.checked })} />
        Tungi rejim
      </label>
      <hr />
      <p className="muted">
        Barcha o'zgarishlar brauzeringizda (localStorage) saqlanadi. Demo holatga qaytish uchun:
      </p>
      <button
        className="danger"
        onClick={() => confirm("Barcha o'zgarishlar o'chib, demo ma'lumotlar tiklansinmi?") && dispatch({ type: 'reset' })}
      >
        Demo ma'lumotlarni tiklash
      </button>
    </div>
  );
}
