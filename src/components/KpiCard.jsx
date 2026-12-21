// KPI karta — bitta asosiy ko'rsatkich, ixtiyoriy izoh yoki o'zgarish foizi bilan
export default function KpiCard({ title, value, change, hint, icon }) {
  const positive = change >= 0;
  return (
    <div className="card kpi">
      <div className="kpi-head">
        <span className="kpi-icon" aria-hidden>{icon}</span>
        <span className="kpi-title">{title}</span>
      </div>
      <div className="kpi-value">{value}</div>
      {change !== undefined ? (
        <div className={`kpi-change ${positive ? 'up' : 'down'}`}>
          {positive ? '▲' : '▼'} {Math.abs(change)}% <span>o'tgan oyga nisbatan</span>
        </div>
      ) : (
        <div className="kpi-change"><span>{hint}</span></div>
      )}
    </div>
  );
}
