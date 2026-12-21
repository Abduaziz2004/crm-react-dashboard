// =============================================================
// Grafiklar: oylik daromad (area), savdo voronkasi (bar), lid manbalari (donut)
// Voronka va manbalar real holatdan hisoblanadi — bitim qo'shilsa, grafik darhol o'zgaradi.
// =============================================================
import {
  AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Legend,
} from 'recharts';
import { short, SOURCE_LABEL, STAGE_LABEL } from '../utils/format.js';

const COLORS = ['#6366f1', '#0ea5e9', '#f59e0b', '#ec4899', '#22c55e', '#14b8a6'];
const tooltipStyle = { background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 10, color: 'var(--text)' };

export function RevenueChart({ data }) {
  return (
    <div className="card">
      <h3>Oylik daromad (mln so'm)</h3>
      <ResponsiveContainer width="100%" height={260}>
        <AreaChart data={data}>
          <defs>
            <linearGradient id="rev" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#6366f1" stopOpacity={0.45} />
              <stop offset="100%" stopColor="#6366f1" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
          <XAxis dataKey="month" tickLine={false} axisLine={false} stroke="var(--muted)" />
          <YAxis tickLine={false} axisLine={false} width={40} stroke="var(--muted)" />
          <Tooltip contentStyle={tooltipStyle} formatter={(v) => [`${v} mln`, 'Daromad']} />
          <Area type="monotone" dataKey="revenue" stroke="#6366f1" strokeWidth={2.5} fill="url(#rev)" />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

export function FunnelChart({ data }) {
  const rows = data.map((d) => ({ ...d, label: STAGE_LABEL[d.stage] }));
  return (
    <div className="card">
      <h3>Savdo voronkasi</h3>
      <ResponsiveContainer width="100%" height={260}>
        <BarChart data={rows} layout="vertical" margin={{ left: 10 }}>
          <XAxis type="number" hide />
          <YAxis type="category" dataKey="label" width={80} tickLine={false} axisLine={false} stroke="var(--muted)" />
          <Tooltip contentStyle={tooltipStyle} formatter={(v, _n, p) => [`${v} ta · ${short(p.payload.total)} so'm`, 'Bitimlar']} />
          <Bar dataKey="count" radius={[0, 6, 6, 0]}>
            {rows.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export function SourcesChart({ data }) {
  const rows = data.map((d) => ({ ...d, name: SOURCE_LABEL[d.name] ?? d.name }));
  return (
    <div className="card">
      <h3>Lid manbalari (%)</h3>
      <ResponsiveContainer width="100%" height={260}>
        <PieChart>
          <Pie data={rows} dataKey="value" nameKey="name" innerRadius={55} outerRadius={90} paddingAngle={3}>
            {rows.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
          </Pie>
          <Tooltip contentStyle={tooltipStyle} formatter={(v) => `${v}%`} />
          <Legend verticalAlign="bottom" height={30} />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
