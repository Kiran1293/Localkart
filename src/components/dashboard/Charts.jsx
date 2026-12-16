import { Bar, BarChart, CartesianGrid, Cell, Legend, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'

const COLORS = ['#14513b', '#f57c1f', '#a33d2a', '#8bb8a2', '#c9a227', '#58655f']

export const ChartCard = ({ title, note, children }) => (
  <section className="card panel">
    <h2>{title}</h2>
    {note && <p className="muted small">{note}</p>}
    {children}
  </section>
)

// bars: [[dataKey, legendLabel], ...]
export function BarsChart({ data, bars, stacked = false }) {
  return (
    <ResponsiveContainer width="100%" height={Math.max(220, data.length * (stacked ? 46 : 22 + bars.length * 18))}>
      <BarChart data={data} layout="vertical" margin={{ left: 0, right: 16 }}>
        <CartesianGrid strokeDasharray="3 3" horizontal={false} />
        <XAxis type="number" allowDecimals={false} fontSize={12} />
        <YAxis type="category" dataKey="name" width={112} fontSize={11} interval={0} />
        <Tooltip />
        {bars.length > 1 && <Legend />}
        {bars.map(([key, label], i) => (
          <Bar key={key} dataKey={key} name={label} stackId={stacked ? 'a' : undefined} fill={COLORS[i]} maxBarSize={22} isAnimationActive={false} />
        ))}
      </BarChart>
    </ResponsiveContainer>
  )
}

export function DonutChart({ data }) {
  return (
    <ResponsiveContainer width="100%" height={260}>
      <PieChart>
        <Pie data={data} dataKey="value" nameKey="name" innerRadius={55} outerRadius={85} isAnimationActive={false}>
          {data.map((d, i) => <Cell key={d.name} fill={COLORS[i % COLORS.length]} />)}
        </Pie>
        <Tooltip />
        <Legend />
      </PieChart>
    </ResponsiveContainer>
  )
}
