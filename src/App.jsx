// =============================================================
// App.jsx — Dashboard sahifasi: yon menyu, KPI'lar, grafiklar, jadval
// =============================================================
import { useState } from 'react';
import { api } from './api.js';
import { useData } from './hooks/useData.js';
import KpiCard from './components/KpiCard.jsx';
import ContactsTable from './components/ContactsTable.jsx';
import { RevenueChart, FunnelChart, SourcesChart } from './components/Charts.jsx';

const MENU = ['📊 Dashboard', '👥 Mijozlar', '💼 Bitimlar', '✅ Vazifalar', '⚙️ Sozlamalar'];

export default function App() {
  const [active, setActive] = useState(0);
  const [dark, setDark] = useState(false);

  const { data: contacts } = useData(api.contacts);
  const { data: revenue } = useData(api.revenue);
  const { data: funnel } = useData(api.funnel);
  const { data: sources } = useData(api.sources);

  // KPI'larni ma'lumotlardan hisoblaymiz
  const yearRevenue = revenue.reduce((s, m) => s + m.revenue, 0);
  const customers = contacts.filter((c) => c.status === 'customer').length;
  const conversion = funnel.length ? Math.round((funnel.at(-1).count / funnel[0].count) * 100) : 0;

  return (
    <div className={`layout ${dark ? 'dark' : ''}`}>
      <aside className="sidebar">
        <div className="logo">⚡ SmartCRM</div>
        <nav>
          {MENU.map((m, i) => (
            <button key={m} className={i === active ? 'active' : ''} onClick={() => setActive(i)}>{m}</button>
          ))}
        </nav>
        <button className="theme" onClick={() => setDark((d) => !d)}>{dark ? '☀️ Yorug\' rejim' : '🌙 Tungi rejim'}</button>
      </aside>

      <main>
        <header className="topbar">
          <div>
            <h1>Xush kelibsiz, Dilnoza 👋</h1>
            <p>Bugungi savdo ko'rsatkichlaringiz</p>
          </div>
          <button className="primary">+ Yangi lid</button>
        </header>

        <section className="kpis">
          <KpiCard icon="💰" title="Yillik daromad" value={`${yearRevenue} mln`} change={18.4} />
          <KpiCard icon="👥" title="Faol mijozlar" value={customers} change={7.2} />
          <KpiCard icon="🎯" title="Konversiya" value={`${conversion}%`} change={2.1} />
          <KpiCard icon="⏱" title="O'rtacha bitim sikli" value="14 kun" change={-3.5} />
        </section>

        <section className="grid-2">
          <RevenueChart data={revenue} />
          <FunnelChart data={funnel} />
        </section>

        <section className="grid-2-1">
          <ContactsTable contacts={contacts} />
          <SourcesChart data={sources} />
        </section>
      </main>
    </div>
  );
}
