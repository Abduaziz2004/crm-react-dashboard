// Bosh sahifa: KPI'lar, grafiklar, so'nggi mijozlar
import { useStore } from '../store/StoreContext.jsx';
import { selectFunnel, selectKpis, selectSources } from '../store/reducer.js';
import { monthlyRevenue } from '../data/mockData.js';
import { short } from '../utils/format.js';
import KpiCard from '../components/KpiCard.jsx';
import ContactsTable from '../components/ContactsTable.jsx';
import { FunnelChart, RevenueChart, SourcesChart } from '../components/Charts.jsx';

export default function DashboardPage() {
  const { state } = useStore();
  const kpi = selectKpis(state);

  return (
    <>
      <section className="kpis">
        <KpiCard icon="💰" title="Yutilgan bitimlar" value={`${short(kpi.revenue)} so'm`} change={18.4} />
        <KpiCard icon="📈" title="Voronkada" value={`${short(kpi.pipeline)} so'm`} hint="ochiq bitimlar summasi" />
        <KpiCard icon="🎯" title="Konversiya (win rate)" value={`${kpi.winRate}%`} hint="yopilgan bitimlardan" />
        <KpiCard icon="👥" title="Faol mijozlar" value={kpi.customers} change={7.2} />
      </section>

      <section className="grid-2">
        <RevenueChart data={monthlyRevenue} />
        <FunnelChart data={selectFunnel(state)} />
      </section>

      <section className="grid-2-1">
        <ContactsTable contacts={state.contacts} compact />
        <SourcesChart data={selectSources(state)} />
      </section>
    </>
  );
}
