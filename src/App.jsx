// =============================================================
// App.jsx — yon menyu, yuqori panel va bo'limlar orasida navigatsiya.
// URL hash (#/contacts) ishlatiladi: sahifani yangilash yoki havolani ulashish
// mumkin, GitHub Pages kabi statik hostingda ham to'g'ri ishlaydi.
// =============================================================
import { useEffect, useState } from 'react';
import { StoreProvider, useStore } from './store/StoreContext.jsx';
import { selectKpis } from './store/reducer.js';
import { uzDate } from './utils/format.js';
import DashboardPage from './pages/DashboardPage.jsx';
import ContactsPage from './pages/ContactsPage.jsx';
import DealsPage from './pages/DealsPage.jsx';
import TasksPage from './pages/TasksPage.jsx';
import SettingsPage from './pages/SettingsPage.jsx';

const ROUTES = {
  dashboard: { icon: '📊', label: 'Dashboard', title: 'Bugungi ko\'rsatkichlar' },
  contacts: { icon: '👥', label: 'Mijozlar', title: 'Mijozlar bazasi' },
  deals: { icon: '💼', label: 'Bitimlar', title: 'Savdo voronkasi' },
  tasks: { icon: '✅', label: 'Vazifalar', title: 'Vazifalar' },
  settings: { icon: '⚙️', label: 'Sozlamalar', title: 'Sozlamalar' },
};

/** URL hash'ni kuzatuvchi kichik hook: '#/deals' -> 'deals' */
function useHashRoute() {
  const read = () => {
    const r = window.location.hash.replace('#/', '');
    return ROUTES[r] ? r : 'dashboard';
  };
  const [route, setRoute] = useState(read);
  useEffect(() => {
    const onChange = () => setRoute(read());
    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
  }, []);
  return route;
}

function Shell() {
  const { state } = useStore();
  const route = useHashRoute();
  const [newLead, setNewLead] = useState(false);
  const openTasks = selectKpis(state).openTasks;

  // Tungi rejim klassi butun sahifaga qo'yiladi (body foni ham o'zgaradi)
  useEffect(() => {
    document.documentElement.classList.toggle('dark', state.settings.dark);
  }, [state.settings.dark]);

  function openNewLead() {
    window.location.hash = '#/contacts';
    setNewLead(true);
  }

  return (
    <div className="layout">
      <aside className="sidebar">
        <div className="logo">⚡ SmartCRM</div>
        <nav>
          {Object.entries(ROUTES).map(([key, r]) => (
            <a key={key} href={`#/${key}`} className={route === key ? 'active' : ''} aria-current={route === key ? 'page' : undefined}>
              <span aria-hidden>{r.icon}</span> {r.label}
              {key === 'tasks' && openTasks > 0 && <span className="pill">{openTasks}</span>}
            </a>
          ))}
        </nav>
        <div className="sidebar-foot">Demo · ma'lumotlar brauzerda saqlanadi</div>
      </aside>

      <main>
        <header className="topbar">
          <div>
            <h1>{route === 'dashboard' ? `Xush kelibsiz, ${state.settings.userName} 👋` : ROUTES[route].title}</h1>
            <p>{uzDate()}</p>
          </div>
          <button className="primary" onClick={openNewLead}>+ Yangi lid</button>
        </header>

        {route === 'dashboard' && <DashboardPage />}
        {route === 'contacts' && <ContactsPage openNew={newLead} onCloseNew={() => setNewLead(false)} />}
        {route === 'deals' && <DealsPage />}
        {route === 'tasks' && <TasksPage />}
        {route === 'settings' && <SettingsPage />}
      </main>
    </div>
  );
}

export default function App() {
  return (
    <StoreProvider>
      <Shell />
    </StoreProvider>
  );
}
