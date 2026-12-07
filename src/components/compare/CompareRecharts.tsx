import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ComposedChart,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Scatter,
  ScatterChart,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import {
  areaRows,
  barRows,
  composedRows,
  lineRows,
  pieRows,
  scatterRows,
} from '../../data/compare-datasets'
import type { CompareType } from '../../lib/compare-types'

const tooltipContentStyle: React.CSSProperties = {
  backgroundColor: 'var(--surface-strong)',
  border: '1px solid var(--line)',
  borderRadius: 12,
  padding: 12,
  color: 'var(--foreground)',
}

function ChartShell({ children }: { children: React.ReactNode }) {
  return (
    <ResponsiveContainer width="100%" height={320}>
      {children}
    </ResponsiveContainer>
  )
}

export default function CompareRecharts({ type }: { type: CompareType }) {
  switch (type) {
    case 'line':
      return (
        <ChartShell>
          <LineChart
            data={lineRows}
            margin={{ top: 10, right: 20, left: 0, bottom: 0 }}
          >
            <CartesianGrid stroke="var(--line)" strokeDasharray="3 3" />
            <XAxis
              dataKey="name"
              tick={{ fill: 'var(--sea-ink-soft)' }}
              tickLine={false}
            />
            <YAxis tick={{ fill: 'var(--sea-ink-soft)' }} tickLine={false} />
            <Tooltip contentStyle={tooltipContentStyle} />
            <Legend />
            <Line
              type="monotone"
              dataKey="uv"
              stroke="var(--chart-2)"
              strokeWidth={2}
              dot={{ r: 3 }}
            />
            <Line
              type="monotone"
              dataKey="pv"
              stroke="var(--chart-4)"
              strokeWidth={2}
              dot={{ r: 3 }}
            />
          </LineChart>
        </ChartShell>
      )
    case 'bar':
      return (
        <ChartShell>
          <BarChart
            data={barRows}
            margin={{ top: 10, right: 20, left: 0, bottom: 0 }}
          >
            <CartesianGrid stroke="var(--line)" strokeDasharray="3 3" />
            <XAxis
              dataKey="name"
              tick={{ fill: 'var(--sea-ink-soft)' }}
              tickLine={false}
            />
            <YAxis tick={{ fill: 'var(--sea-ink-soft)' }} tickLine={false} />
            <Tooltip contentStyle={tooltipContentStyle} />
            <Bar dataKey="value" name="Value">
              {barRows.map((entry) => (
                <Cell key={entry.name} fill={entry.color} />
              ))}
            </Bar>
          </BarChart>
        </ChartShell>
      )
    case 'area':
      return (
        <ChartShell>
          <AreaChart
            data={areaRows}
            margin={{ top: 10, right: 20, left: 0, bottom: 0 }}
          >
            <CartesianGrid stroke="var(--line)" strokeDasharray="3 3" />
            <XAxis
              dataKey="name"
              tick={{ fill: 'var(--sea-ink-soft)' }}
              tickLine={false}
            />
            <YAxis tick={{ fill: 'var(--sea-ink-soft)' }} tickLine={false} />
            <Tooltip contentStyle={tooltipContentStyle} />
            <Area
              type="monotone"
              dataKey="value"
              stroke="var(--chart-2)"
              fill="var(--chart-2)"
              fillOpacity={0.22}
            />
          </AreaChart>
        </ChartShell>
      )
    case 'pie':
      return (
        <ChartShell>
          <PieChart>
            <Tooltip contentStyle={tooltipContentStyle} />
            <Legend />
            <Pie
              data={pieRows}
              dataKey="value"
              nameKey="name"
              innerRadius={60}
              outerRadius={105}
              paddingAngle={2}
            >
              {pieRows.map((entry) => (
                <Cell key={entry.name} fill={entry.color} />
              ))}
            </Pie>
          </PieChart>
        </ChartShell>
      )
    case 'scatter':
      return (
        <ChartShell>
          <ScatterChart margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
            <CartesianGrid stroke="var(--line)" strokeDasharray="3 3" />
            <XAxis
              type="number"
              dataKey="x"
              tick={{ fill: 'var(--sea-ink-soft)' }}
              tickLine={false}
            />
            <YAxis
              type="number"
              dataKey="y"
              tick={{ fill: 'var(--sea-ink-soft)' }}
              tickLine={false}
            />
            <Tooltip
              contentStyle={tooltipContentStyle}
              cursor={{ strokeDasharray: '3 3' }}
            />
            <Scatter name="Points" data={scatterRows} fill="var(--chart-2)" />
          </ScatterChart>
        </ChartShell>
      )
    case 'composed':
      return (
        <ChartShell>
          <ComposedChart
            data={composedRows}
            margin={{ top: 10, right: 20, left: 0, bottom: 0 }}
          >
            <CartesianGrid stroke="var(--line)" strokeDasharray="3 3" />
            <XAxis
              dataKey="name"
              tick={{ fill: 'var(--sea-ink-soft)' }}
              tickLine={false}
            />
            <YAxis tick={{ fill: 'var(--sea-ink-soft)' }} tickLine={false} />
            <Tooltip contentStyle={tooltipContentStyle} />
            <Legend />
            <Bar dataKey="bar" name="Bar" fill="var(--chart-2)" />
            <Line
              type="monotone"
              dataKey="line"
              name="Line"
              stroke="var(--chart-4)"
              strokeWidth={2}
              dot={{ r: 3 }}
            />
          </ComposedChart>
        </ChartShell>
      )
  }
}
