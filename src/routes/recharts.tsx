import { useMemo, useState } from 'react'
import { createFileRoute } from '@tanstack/react-router'
import type {
  ValueType,
  NameType,
} from 'recharts/types/component/DefaultTooltipContent'
import {
  ResponsiveContainer,
  LineChart,
  Line,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  BarChart,
  Bar,
  AreaChart,
  Area,
  PieChart,
  Pie,
  Cell,
  ScatterChart,
  Scatter,
  ComposedChart,
  RadarChart,
  Radar,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  RadialBarChart,
  RadialBar,
  FunnelChart,
  Funnel,
  Sankey,
  Treemap,
  Rectangle,
} from 'recharts'
import DemoChartCard from '../components/DemoChartCard'
import GalleryToolbar from '../components/GalleryToolbar'
import { useResolvedTheme } from '../hooks/useResolvedTheme'
import { filterGalleryItems } from '../lib/gallery'

type TooltipPayloadItem = {
  value?: ValueType
  name?: NameType
  payload?: unknown
}

function TooltipBody({
  label,
  payload,
}: {
  label?: string
  payload?: TooltipPayloadItem[]
}) {
  if (!payload?.length) return null

  return (
    <div className="text-sm">
      {label ? <div className="mb-1 font-semibold">{label}</div> : null}
      <div className="grid gap-1">
        {payload.map((p, idx) => {
          const markerColor =
            (p as any)?.color ??
            (p.payload as any)?.color ??
            (p.payload as any)?.fill ??
            (p.payload as any)?.payload?.color ??
            (p.payload as any)?.payload?.fill ??
            (p.payload as any)?.source?.color ??
            (p.payload as any)?.target?.color ??
            (payload[idx] as any)?.payload?.color ??
            (payload[idx] as any)?.payload?.fill
          return (
            <div
              key={`${String(p.name)}-${idx}`}
              className="flex items-center gap-2"
            >
              <span
                aria-hidden="true"
                className="inline-block h-2 w-2 rounded-full"
                style={{
                  backgroundColor:
                    typeof markerColor === 'string'
                      ? markerColor
                      : 'var(--line)',
                }}
              />
              <span className="text-(--sea-ink-soft)">
                {p.name ? String(p.name) : 'Value'}
              </span>
              <span className="ml-auto font-semibold">
                {p.value === undefined ? '-' : String(p.value)}
              </span>
            </div>
          )
        })}
      </div>
    </div>
  )
}

const tooltipContentStyle: React.CSSProperties = {
  backgroundColor: 'var(--surface-strong)',
  border: '1px solid var(--line)',
  borderRadius: 12,
  padding: 12,
  color: 'var(--foreground)',
  boxShadow: '0 16px 40px rgba(0,0,0,0.12)',
}

const tooltipWrapperStyle: React.CSSProperties = {
  outline: 'none',
}

export const Route = createFileRoute('/recharts')({
  head: () => ({
    meta: [
      { title: 'Recharts examples · Charting App' },
      {
        name: 'description',
        content:
          'Recharts gallery with copyable JSX for line, bar, area, pie, scatter, composed, radar, funnel, sankey, and treemap charts.',
      },
    ],
  }),
  component: RechartsExamplesPage,
})

function RechartsExamplesPage() {
  const theme = useResolvedTheme()
  const [query, setQuery] = useState('')

  const lineData = useMemo(
    () => [
      { name: 'Jan', uv: 4000, pv: 2400, amt: 2400, color: 'var(--chart-1)' },
      { name: 'Feb', uv: 3000, pv: 1398, amt: 2210, color: 'var(--chart-2)' },
      { name: 'Mar', uv: 2000, pv: 9800, amt: 2290, color: 'var(--chart-3)' },
      { name: 'Apr', uv: 2780, pv: 3908, amt: 2000, color: 'var(--chart-4)' },
      { name: 'May', uv: 1890, pv: 4800, amt: 2181, color: 'var(--chart-5)' },
      { name: 'Jun', uv: 2390, pv: 3800, amt: 2500, color: 'var(--chart-2)' },
    ],
    [],
  )

  const barData = useMemo(
    () => [
      { name: 'Mon', value: 120, color: 'var(--chart-2)' },
      { name: 'Tue', value: 180, color: 'var(--chart-4)' },
      { name: 'Wed', value: 140, color: 'var(--chart-1)' },
      { name: 'Thu', value: 220, color: 'var(--chart-5)' },
      { name: 'Fri', value: 170, color: 'var(--chart-3)' },
    ],
    [],
  )

  const areaData = useMemo(
    () => [
      { name: 'Week 1', value: 24, color: 'var(--chart-2)' },
      { name: 'Week 2', value: 30, color: 'var(--chart-4)' },
      { name: 'Week 3', value: 28, color: 'var(--chart-1)' },
      { name: 'Week 4', value: 44, color: 'var(--chart-5)' },
      { name: 'Week 5', value: 32, color: 'var(--chart-3)' },
    ],
    [],
  )

  const pieData = useMemo(
    () => [
      { name: 'Design', value: 420, color: 'var(--chart-2)' },
      { name: 'Dev', value: 380, color: 'var(--chart-4)' },
      { name: 'QA', value: 240, color: 'var(--chart-1)' },
      { name: 'Infra', value: 200, color: 'var(--chart-5)' },
    ],
    [],
  )

  const scatterData = useMemo(
    () => [
      { x: 12, y: 45, color: 'var(--chart-2)' },
      { x: 16, y: 35, color: 'var(--chart-4)' },
      { x: 20, y: 65, color: 'var(--chart-1)' },
      { x: 22, y: 52, color: 'var(--chart-5)' },
      { x: 26, y: 41, color: 'var(--chart-3)' },
      { x: 30, y: 60, color: 'var(--chart-2)' },
    ],
    [],
  )

  const composedData = useMemo(
    () => [
      { name: 'Q1', bar: 120, line: 98, color: 'var(--chart-2)' },
      { name: 'Q2', bar: 160, line: 120, color: 'var(--chart-4)' },
      { name: 'Q3', bar: 140, line: 130, color: 'var(--chart-1)' },
      { name: 'Q4', bar: 210, line: 165, color: 'var(--chart-5)' },
    ],
    [],
  )

  const radarData = useMemo(
    () => [
      { subject: 'Math', score: 150, color: 'var(--chart-2)' },
      { subject: 'Science', score: 140, color: 'var(--chart-4)' },
      { subject: 'Art', score: 120, color: 'var(--chart-1)' },
      { subject: 'History', score: 110, color: 'var(--chart-5)' },
      { subject: 'Sports', score: 130, color: 'var(--chart-3)' },
    ],
    [],
  )

  const radialBarData = useMemo(
    () => [
      { name: 'A', value: 420, color: 'var(--chart-2)' },
      { name: 'B', value: 320, color: 'var(--chart-2)' },
      { name: 'C', value: 260, color: 'var(--chart-2)' },
      { name: 'D', value: 200, color: 'var(--chart-2)' },
      { name: 'E', value: 280, color: 'var(--chart-2)' },
    ],
    [],
  )

  const funnelData = useMemo(
    () => [
      { name: 'Visitors', value: 900, color: 'var(--chart-2)' },
      { name: 'Signups', value: 650, color: 'var(--chart-2)' },
      { name: 'Trials', value: 380, color: 'var(--chart-2)' },
      { name: 'Paid', value: 210, color: 'var(--chart-2)' },
    ],
    [],
  )

  const sankeyData = useMemo(
    () => ({
      nodes: [
        { name: 'Visit', color: 'var(--chart-2)' },
        { name: 'Signup', color: 'var(--chart-4)' },
        { name: 'Trial', color: 'var(--chart-1)' },
        { name: 'Paid', color: 'var(--chart-5)' },
      ],
      links: [
        { source: 0, target: 1, value: 4200 },
        { source: 0, target: 2, value: 1800 },
        { source: 1, target: 2, value: 2400 },
        { source: 2, target: 3, value: 1500 },
      ],
    }),
    [],
  )

  const treemapData = useMemo(
    () => [
      {
        name: 'Group A',
        value: 550,
        children: [
          { name: 'Alpha', value: 200, color: 'var(--chart-2)' },
          { name: 'Beta', value: 140, color: 'var(--chart-4)' },
          { name: 'Gamma', value: 210, color: 'var(--chart-1)' },
        ],
      },
      {
        name: 'Group B',
        value: 430,
        children: [
          { name: 'Delta', value: 160, color: 'var(--chart-5)' },
          { name: 'Epsilon', value: 130, color: 'var(--chart-3)' },
          { name: 'Zeta', value: 140, color: 'var(--chart-2)' },
        ],
      },
      {
        name: 'Group C',
        value: 290,
        children: [
          { name: 'Eta', value: 120, color: 'var(--chart-4)' },
          { name: 'Theta', value: 95, color: 'var(--chart-1)' },
          { name: 'Iota', value: 75, color: 'var(--chart-5)' },
        ],
      },
    ],
    [],
  )

  const examples = useMemo(
    () => [
      {
        id: 'line' as const,
        title: 'Line chart',
        description: 'Two time-series lines with shared axes.',
        source: `const lineData = [
  { name: 'Jan', uv: 4000, pv: 2400, amt: 2400, color: 'var(--chart-1)' },
  { name: 'Feb', uv: 3000, pv: 1398, amt: 2210, color: 'var(--chart-2)' },
  { name: 'Mar', uv: 2000, pv: 9800, amt: 2290, color: 'var(--chart-3)' },
  { name: 'Apr', uv: 2780, pv: 3908, amt: 2000, color: 'var(--chart-4)' },
  { name: 'May', uv: 1890, pv: 4800, amt: 2181, color: 'var(--chart-5)' },
  { name: 'Jun', uv: 2390, pv: 3800, amt: 2500, color: 'var(--chart-2)' },
]

<ResponsiveContainer width="100%" height={320}>
  <LineChart
    data={lineData}
    margin={{ top: 10, right: 20, left: 0, bottom: 0 }}
  >
    <CartesianGrid stroke="var(--line)" strokeDasharray="3 3" />
    <XAxis
      dataKey="name"
      tick={{ fill: 'var(--sea-ink-soft)' }}
      axisLine={{ stroke: 'var(--line)' }}
      tickLine={false}
    />
    <YAxis
      tick={{ fill: 'var(--sea-ink-soft)' }}
      axisLine={{ stroke: 'var(--line)' }}
      tickLine={false}
    />
    <Tooltip
      wrapperStyle={tooltipWrapperStyle}
      contentStyle={tooltipContentStyle}
      content={<TooltipBody />}
      cursor={{ fill: 'rgba(79,184,178,0.10)' }}
    />
    <Legend wrapperStyle={{ color: 'var(--sea-ink-soft)' }} />
    <Line
      type="monotone"
      dataKey="uv"
      stroke="var(--chart-2)"
      strokeWidth={2}
      dot={{ r: 3, fill: 'var(--chart-2)' }}
      activeDot={{ r: 5 }}
    />
    <Line
      type="monotone"
      dataKey="pv"
      stroke="var(--chart-4)"
      strokeWidth={2}
      dot={{ r: 3, fill: 'var(--chart-4)' }}
      activeDot={{ r: 5 }}
    />
  </LineChart>
</ResponsiveContainer>`,
        render: (
          <ResponsiveContainer width="100%" height={320}>
            <LineChart
              data={lineData}
              margin={{ top: 10, right: 20, left: 0, bottom: 0 }}
            >
              <CartesianGrid stroke="var(--line)" strokeDasharray="3 3" />
              <XAxis
                dataKey="name"
                tick={{ fill: 'var(--sea-ink-soft)' }}
                axisLine={{ stroke: 'var(--line)' }}
                tickLine={false}
              />
              <YAxis
                tick={{ fill: 'var(--sea-ink-soft)' }}
                axisLine={{ stroke: 'var(--line)' }}
                tickLine={false}
              />
              <Tooltip
                wrapperStyle={tooltipWrapperStyle}
                contentStyle={tooltipContentStyle}
                content={<TooltipBody />}
                cursor={{ fill: 'rgba(79,184,178,0.10)' }}
              />
              <Legend wrapperStyle={{ color: 'var(--sea-ink-soft)' }} />
              <Line
                type="monotone"
                dataKey="uv"
                stroke="var(--chart-2)"
                strokeWidth={2}
                dot={{ r: 3, fill: 'var(--chart-2)' }}
                activeDot={{ r: 5 }}
              />
              <Line
                type="monotone"
                dataKey="pv"
                stroke="var(--chart-4)"
                strokeWidth={2}
                dot={{ r: 3, fill: 'var(--chart-4)' }}
                activeDot={{ r: 5 }}
              />
            </LineChart>
          </ResponsiveContainer>
        ),
      },
      {
        id: 'bar' as const,
        title: 'Bar chart',
        description: 'Categorical bars with a themed tooltip.',
        source: `const barData = [
  { name: 'Mon', value: 120, color: 'var(--chart-2)' },
  { name: 'Tue', value: 180, color: 'var(--chart-4)' },
  { name: 'Wed', value: 140, color: 'var(--chart-1)' },
  { name: 'Thu', value: 220, color: 'var(--chart-5)' },
  { name: 'Fri', value: 170, color: 'var(--chart-3)' },
]

<ResponsiveContainer width="100%" height={320}>
  <BarChart
    data={barData}
    margin={{ top: 10, right: 20, left: 0, bottom: 0 }}
  >
    <CartesianGrid stroke="var(--line)" strokeDasharray="3 3" />
    <XAxis
      dataKey="name"
      tick={{ fill: 'var(--sea-ink-soft)' }}
      axisLine={{ stroke: 'var(--line)' }}
      tickLine={false}
    />
    <YAxis
      tick={{ fill: 'var(--sea-ink-soft)' }}
      axisLine={{ stroke: 'var(--line)' }}
      tickLine={false}
    />
    <Tooltip
      wrapperStyle={tooltipWrapperStyle}
      contentStyle={tooltipContentStyle}
      content={<TooltipBody />}
      cursor={{ fill: 'rgba(79,184,178,0.10)' }}
    />
    <Legend wrapperStyle={{ color: 'var(--sea-ink-soft)' }} />
    <Bar dataKey="value" name="Value" fill="var(--chart-2)">
      {barData.map((entry, idx) => (
        <Cell key={\`cell-\${idx}\`} fill={entry.color} />
      ))}
    </Bar>
  </BarChart>
</ResponsiveContainer>`,
        render: (
          <ResponsiveContainer width="100%" height={320}>
            <BarChart
              data={barData}
              margin={{ top: 10, right: 20, left: 0, bottom: 0 }}
            >
              <CartesianGrid stroke="var(--line)" strokeDasharray="3 3" />
              <XAxis
                dataKey="name"
                tick={{ fill: 'var(--sea-ink-soft)' }}
                axisLine={{ stroke: 'var(--line)' }}
                tickLine={false}
              />
              <YAxis
                tick={{ fill: 'var(--sea-ink-soft)' }}
                axisLine={{ stroke: 'var(--line)' }}
                tickLine={false}
              />
              <Tooltip
                wrapperStyle={tooltipWrapperStyle}
                contentStyle={tooltipContentStyle}
                content={<TooltipBody />}
                cursor={{ fill: 'rgba(79,184,178,0.10)' }}
              />
              <Legend wrapperStyle={{ color: 'var(--sea-ink-soft)' }} />
              <Bar dataKey="value" name="Value" fill="var(--chart-2)">
                {barData.map((entry, idx) => (
                  <Cell key={`cell-${idx}`} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        ),
      },
      {
        id: 'area' as const,
        title: 'Area chart',
        description: 'An area fill that scales with responsive sizing.',
        source: `const areaData = [
  { name: 'Week 1', value: 24, color: 'var(--chart-2)' },
  { name: 'Week 2', value: 30, color: 'var(--chart-4)' },
  { name: 'Week 3', value: 28, color: 'var(--chart-1)' },
  { name: 'Week 4', value: 44, color: 'var(--chart-5)' },
  { name: 'Week 5', value: 32, color: 'var(--chart-3)' },
]

<ResponsiveContainer width="100%" height={320}>
  <AreaChart
    data={areaData}
    margin={{ top: 10, right: 20, left: 0, bottom: 0 }}
  >
    <CartesianGrid stroke="var(--line)" strokeDasharray="3 3" />
    <XAxis
      dataKey="name"
      tick={{ fill: 'var(--sea-ink-soft)' }}
      axisLine={{ stroke: 'var(--line)' }}
      tickLine={false}
    />
    <YAxis
      tick={{ fill: 'var(--sea-ink-soft)' }}
      axisLine={{ stroke: 'var(--line)' }}
      tickLine={false}
    />
    <Tooltip
      wrapperStyle={tooltipWrapperStyle}
      contentStyle={tooltipContentStyle}
      content={<TooltipBody />}
      cursor={{ stroke: 'var(--lagoon-deep)', strokeWidth: 2 }}
    />
    <Area
      type="monotone"
      dataKey="value"
      name="Value"
      stroke="var(--chart-2)"
      strokeWidth={2}
      fill="var(--chart-2)"
      fillOpacity={0.22}
      dot={{ r: 3, fill: 'var(--chart-2)' }}
    />
  </AreaChart>
</ResponsiveContainer>`,
        render: (
          <ResponsiveContainer width="100%" height={320}>
            <AreaChart
              data={areaData}
              margin={{ top: 10, right: 20, left: 0, bottom: 0 }}
            >
              <CartesianGrid stroke="var(--line)" strokeDasharray="3 3" />
              <XAxis
                dataKey="name"
                tick={{ fill: 'var(--sea-ink-soft)' }}
                axisLine={{ stroke: 'var(--line)' }}
                tickLine={false}
              />
              <YAxis
                tick={{ fill: 'var(--sea-ink-soft)' }}
                axisLine={{ stroke: 'var(--line)' }}
                tickLine={false}
              />
              <Tooltip
                wrapperStyle={tooltipWrapperStyle}
                contentStyle={tooltipContentStyle}
                content={<TooltipBody />}
                cursor={{ stroke: 'var(--lagoon-deep)', strokeWidth: 2 }}
              />
              <Area
                type="monotone"
                dataKey="value"
                name="Value"
                stroke="var(--chart-2)"
                strokeWidth={2}
                fill="var(--chart-2)"
                fillOpacity={0.22}
                dot={{ r: 3, fill: 'var(--chart-2)' }}
              />
            </AreaChart>
          </ResponsiveContainer>
        ),
      },
      {
        id: 'pie' as const,
        title: 'Pie chart',
        description: 'A quick distribution view with segment colors.',
        source: `const pieData = [
  { name: 'Design', value: 420, color: 'var(--chart-2)' },
  { name: 'Dev', value: 380, color: 'var(--chart-4)' },
  { name: 'QA', value: 240, color: 'var(--chart-1)' },
  { name: 'Infra', value: 200, color: 'var(--chart-5)' },
]

<ResponsiveContainer width="100%" height={320}>
  <PieChart>
    <Tooltip
      wrapperStyle={tooltipWrapperStyle}
      contentStyle={tooltipContentStyle}
      content={<TooltipBody />}
    />
    <Legend wrapperStyle={{ color: 'var(--sea-ink-soft)' }} />
    <Pie
      data={pieData}
      dataKey="value"
      nameKey="name"
      innerRadius={60}
      outerRadius={105}
      paddingAngle={2}
    >
      {pieData.map((entry) => (
        <Cell key={entry.name} fill={entry.color} />
      ))}
    </Pie>
  </PieChart>
</ResponsiveContainer>`,
        render: (
          <ResponsiveContainer width="100%" height={320}>
            <PieChart>
              <Tooltip
                wrapperStyle={tooltipWrapperStyle}
                contentStyle={tooltipContentStyle}
                content={<TooltipBody />}
              />
              <Legend wrapperStyle={{ color: 'var(--sea-ink-soft)' }} />
              <Pie
                data={pieData}
                dataKey="value"
                nameKey="name"
                innerRadius={60}
                outerRadius={105}
                paddingAngle={2}
              >
                {pieData.map((entry) => (
                  <Cell key={entry.name} fill={entry.color} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
        ),
      },
      {
        id: 'scatter' as const,
        title: 'Scatter chart',
        description: 'Point cloud with themed dots.',
        source: `const scatterData = [
  { x: 12, y: 45, color: 'var(--chart-2)' },
  { x: 16, y: 35, color: 'var(--chart-4)' },
  { x: 20, y: 65, color: 'var(--chart-1)' },
  { x: 22, y: 52, color: 'var(--chart-5)' },
  { x: 26, y: 41, color: 'var(--chart-3)' },
  { x: 30, y: 60, color: 'var(--chart-2)' },
]

<ResponsiveContainer width="100%" height={320}>
  <ScatterChart margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
    <CartesianGrid stroke="var(--line)" strokeDasharray="3 3" />
    <XAxis
      type="number"
      dataKey="x"
      tick={{ fill: 'var(--sea-ink-soft)' }}
      axisLine={{ stroke: 'var(--line)' }}
      tickLine={false}
    />
    <YAxis
      type="number"
      dataKey="y"
      tick={{ fill: 'var(--sea-ink-soft)' }}
      axisLine={{ stroke: 'var(--line)' }}
      tickLine={false}
    />
    <Tooltip
      wrapperStyle={tooltipWrapperStyle}
      contentStyle={tooltipContentStyle}
      content={<TooltipBody />}
      cursor={
        <Rectangle
          fill="rgba(79,184,178,0.10)"
          stroke="var(--line)"
        />
      }
    />
    <Scatter name="Points" data={scatterData} fill="var(--chart-2)">
      {scatterData.map((entry, idx) => (
        <Cell key={\`p-\${idx}\`} fill={entry.color} />
      ))}
    </Scatter>
  </ScatterChart>
</ResponsiveContainer>`,
        render: (
          <ResponsiveContainer width="100%" height={320}>
            <ScatterChart margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
              <CartesianGrid stroke="var(--line)" strokeDasharray="3 3" />
              <XAxis
                type="number"
                dataKey="x"
                tick={{ fill: 'var(--sea-ink-soft)' }}
                axisLine={{ stroke: 'var(--line)' }}
                tickLine={false}
              />
              <YAxis
                type="number"
                dataKey="y"
                tick={{ fill: 'var(--sea-ink-soft)' }}
                axisLine={{ stroke: 'var(--line)' }}
                tickLine={false}
              />
              <Tooltip
                wrapperStyle={tooltipWrapperStyle}
                contentStyle={tooltipContentStyle}
                content={<TooltipBody />}
                cursor={
                  <Rectangle
                    fill="rgba(79,184,178,0.10)"
                    stroke="var(--line)"
                  />
                }
              />
              <Scatter name="Points" data={scatterData} fill="var(--chart-2)">
                {scatterData.map((entry, idx) => (
                  <Cell key={`p-${idx}`} fill={entry.color} />
                ))}
              </Scatter>
            </ScatterChart>
          </ResponsiveContainer>
        ),
      },
      {
        id: 'composed' as const,
        title: 'Composed chart',
        description: 'Bars plus a line for quick comparisons.',
        source: `const composedData = [
  { name: 'Q1', bar: 120, line: 98, color: 'var(--chart-2)' },
  { name: 'Q2', bar: 160, line: 120, color: 'var(--chart-4)' },
  { name: 'Q3', bar: 140, line: 130, color: 'var(--chart-1)' },
  { name: 'Q4', bar: 210, line: 165, color: 'var(--chart-5)' },
]

<ResponsiveContainer width="100%" height={320}>
  <ComposedChart
    data={composedData}
    margin={{ top: 10, right: 20, left: 0, bottom: 0 }}
  >
    <CartesianGrid stroke="var(--line)" strokeDasharray="3 3" />
    <XAxis
      dataKey="name"
      tick={{ fill: 'var(--sea-ink-soft)' }}
      axisLine={{ stroke: 'var(--line)' }}
      tickLine={false}
    />
    <YAxis
      tick={{ fill: 'var(--sea-ink-soft)' }}
      axisLine={{ stroke: 'var(--line)' }}
      tickLine={false}
    />
    <Tooltip
      wrapperStyle={tooltipWrapperStyle}
      contentStyle={tooltipContentStyle}
      content={<TooltipBody />}
    />
    <Legend wrapperStyle={{ color: 'var(--sea-ink-soft)' }} />
    <Bar dataKey="bar" name="Bar" fill="var(--chart-2)">
      {composedData.map((entry, idx) => (
        <Cell key={\`cb-\${idx}\`} fill={entry.color} />
      ))}
    </Bar>
    <Line
      type="monotone"
      dataKey="line"
      name="Line"
      stroke="var(--chart-4)"
      strokeWidth={2}
      dot={{ r: 3, fill: 'var(--chart-4)' }}
      activeDot={{ r: 5 }}
    />
  </ComposedChart>
</ResponsiveContainer>`,
        render: (
          <ResponsiveContainer width="100%" height={320}>
            <ComposedChart
              data={composedData}
              margin={{ top: 10, right: 20, left: 0, bottom: 0 }}
            >
              <CartesianGrid stroke="var(--line)" strokeDasharray="3 3" />
              <XAxis
                dataKey="name"
                tick={{ fill: 'var(--sea-ink-soft)' }}
                axisLine={{ stroke: 'var(--line)' }}
                tickLine={false}
              />
              <YAxis
                tick={{ fill: 'var(--sea-ink-soft)' }}
                axisLine={{ stroke: 'var(--line)' }}
                tickLine={false}
              />
              <Tooltip
                wrapperStyle={tooltipWrapperStyle}
                contentStyle={tooltipContentStyle}
                content={<TooltipBody />}
              />
              <Legend wrapperStyle={{ color: 'var(--sea-ink-soft)' }} />
              <Bar dataKey="bar" name="Bar" fill="var(--chart-2)">
                {composedData.map((entry, idx) => (
                  <Cell key={`cb-${idx}`} fill={entry.color} />
                ))}
              </Bar>
              <Line
                type="monotone"
                dataKey="line"
                name="Line"
                stroke="var(--chart-4)"
                strokeWidth={2}
                dot={{ r: 3, fill: 'var(--chart-4)' }}
                activeDot={{ r: 5 }}
              />
            </ComposedChart>
          </ResponsiveContainer>
        ),
      },
      {
        id: 'radar' as const,
        title: 'Radar chart',
        description: 'Polar grid with a single radar series.',
        source: `const radarData = [
  { subject: 'Math', score: 150, color: 'var(--chart-2)' },
  { subject: 'Science', score: 140, color: 'var(--chart-4)' },
  { subject: 'Art', score: 120, color: 'var(--chart-1)' },
  { subject: 'History', score: 110, color: 'var(--chart-5)' },
  { subject: 'Sports', score: 130, color: 'var(--chart-3)' },
]

<ResponsiveContainer width="100%" height={320}>
  <RadarChart
    data={radarData}
    margin={{ top: 10, right: 20, left: 0, bottom: 0 }}
  >
    <PolarGrid stroke="var(--line)" strokeDasharray="3 3" />
    <PolarAngleAxis
      dataKey="subject"
      tick={{ fill: 'var(--sea-ink-soft)' }}
      axisLine={{ stroke: 'var(--line)' }}
    />
    <PolarRadiusAxis
      tick={{ fill: 'var(--sea-ink-soft)' }}
      axisLine={{ stroke: 'var(--line)' }}
    />
    <Tooltip
      wrapperStyle={tooltipWrapperStyle}
      contentStyle={tooltipContentStyle}
      content={<TooltipBody />}
    />
    <Legend wrapperStyle={{ color: 'var(--sea-ink-soft)' }} />
    <Radar
      name="Score"
      dataKey="score"
      stroke="var(--chart-2)"
      fill="var(--chart-2)"
      fillOpacity={0.22}
      dot={{ r: 3, fill: 'var(--chart-2)' }}
      activeDot={{ r: 5 }}
    />
  </RadarChart>
</ResponsiveContainer>`,
        render: (
          <ResponsiveContainer width="100%" height={320}>
            <RadarChart
              data={radarData}
              margin={{ top: 10, right: 20, left: 0, bottom: 0 }}
            >
              <PolarGrid stroke="var(--line)" strokeDasharray="3 3" />
              <PolarAngleAxis
                dataKey="subject"
                tick={{ fill: 'var(--sea-ink-soft)' }}
                axisLine={{ stroke: 'var(--line)' }}
              />
              <PolarRadiusAxis
                tick={{ fill: 'var(--sea-ink-soft)' }}
                axisLine={{ stroke: 'var(--line)' }}
              />
              <Tooltip
                wrapperStyle={tooltipWrapperStyle}
                contentStyle={tooltipContentStyle}
                content={<TooltipBody />}
              />
              <Legend wrapperStyle={{ color: 'var(--sea-ink-soft)' }} />
              <Radar
                name="Score"
                dataKey="score"
                stroke="var(--chart-2)"
                fill="var(--chart-2)"
                fillOpacity={0.22}
                dot={{ r: 3, fill: 'var(--chart-2)' }}
                activeDot={{ r: 5 }}
              />
            </RadarChart>
          </ResponsiveContainer>
        ),
      },
      {
        id: 'radialBar' as const,
        title: 'Radial bar chart',
        description: 'Circular bars with polar axes.',
        source: `const radialBarData = [
  { name: 'A', value: 420, color: 'var(--chart-2)' },
  { name: 'B', value: 320, color: 'var(--chart-2)' },
  { name: 'C', value: 260, color: 'var(--chart-2)' },
  { name: 'D', value: 200, color: 'var(--chart-2)' },
  { name: 'E', value: 280, color: 'var(--chart-2)' },
]

<ResponsiveContainer width="100%" height={320}>
  <RadialBarChart
    data={radialBarData}
    innerRadius="20%"
    outerRadius="80%"
  >
    <PolarGrid stroke="var(--line)" strokeDasharray="3 3" />
    <PolarAngleAxis
      type="category"
      dataKey="name"
      tick={{ fill: 'var(--sea-ink-soft)' }}
      axisLine={{ stroke: 'var(--line)' }}
    />
    <PolarRadiusAxis
      domain={[0, 'dataMax']}
      tick={{ fill: 'var(--sea-ink-soft)' }}
      axisLine={{ stroke: 'var(--line)' }}
    />
    <Tooltip
      wrapperStyle={tooltipWrapperStyle}
      contentStyle={tooltipContentStyle}
      content={<TooltipBody />}
    />
    <Legend wrapperStyle={{ color: 'var(--sea-ink-soft)' }} />
    <RadialBar
      dataKey="value"
      name="Value"
      fill="var(--chart-2)"
      background
    />
  </RadialBarChart>
</ResponsiveContainer>`,
        render: (
          <ResponsiveContainer width="100%" height={320}>
            <RadialBarChart
              data={radialBarData}
              innerRadius="20%"
              outerRadius="80%"
            >
              <PolarGrid stroke="var(--line)" strokeDasharray="3 3" />
              <PolarAngleAxis
                type="category"
                dataKey="name"
                tick={{ fill: 'var(--sea-ink-soft)' }}
                axisLine={{ stroke: 'var(--line)' }}
              />
              <PolarRadiusAxis
                domain={[0, 'dataMax']}
                tick={{ fill: 'var(--sea-ink-soft)' }}
                axisLine={{ stroke: 'var(--line)' }}
              />
              <Tooltip
                wrapperStyle={tooltipWrapperStyle}
                contentStyle={tooltipContentStyle}
                content={<TooltipBody />}
              />
              <Legend wrapperStyle={{ color: 'var(--sea-ink-soft)' }} />
              <RadialBar
                dataKey="value"
                name="Value"
                fill="var(--chart-2)"
                background
              />
            </RadialBarChart>
          </ResponsiveContainer>
        ),
      },
      {
        id: 'funnel' as const,
        title: 'Funnel chart',
        description: 'Step funnel for conversion-like data.',
        source: `const funnelData = [
  { name: 'Visitors', value: 900, color: 'var(--chart-2)' },
  { name: 'Signups', value: 650, color: 'var(--chart-2)' },
  { name: 'Trials', value: 380, color: 'var(--chart-2)' },
  { name: 'Paid', value: 210, color: 'var(--chart-2)' },
]

<ResponsiveContainer width="100%" height={320}>
  <FunnelChart
    data={funnelData}
    margin={{ top: 10, right: 20, left: 0, bottom: 0 }}
  >
    <Tooltip
      wrapperStyle={tooltipWrapperStyle}
      contentStyle={tooltipContentStyle}
      content={<TooltipBody />}
    />
    <Legend wrapperStyle={{ color: 'var(--sea-ink-soft)' }} />
    <Funnel
      dataKey="value"
      nameKey="name"
      fill="var(--chart-2)"
      stroke="var(--line)"
    />
  </FunnelChart>
</ResponsiveContainer>`,
        render: (
          <ResponsiveContainer width="100%" height={320}>
            <FunnelChart
              data={funnelData}
              margin={{ top: 10, right: 20, left: 0, bottom: 0 }}
            >
              <Tooltip
                wrapperStyle={tooltipWrapperStyle}
                contentStyle={tooltipContentStyle}
                content={<TooltipBody />}
              />
              <Legend wrapperStyle={{ color: 'var(--sea-ink-soft)' }} />
              <Funnel
                dataKey="value"
                nameKey="name"
                fill="var(--chart-2)"
                stroke="var(--line)"
              />
            </FunnelChart>
          </ResponsiveContainer>
        ),
      },
      {
        id: 'sankey' as const,
        title: 'Sankey diagram',
        description: 'Flow diagram with node and link tooltips.',
        source: `const sankeyData = {
  nodes: [
    { name: 'Visit', color: 'var(--chart-2)' },
    { name: 'Signup', color: 'var(--chart-4)' },
    { name: 'Trial', color: 'var(--chart-1)' },
    { name: 'Paid', color: 'var(--chart-5)' },
  ],
  links: [
    { source: 0, target: 1, value: 4200 },
    { source: 0, target: 2, value: 1800 },
    { source: 1, target: 2, value: 2400 },
    { source: 2, target: 3, value: 1500 },
  ],
}

<ResponsiveContainer width="100%" height={320}>
  <Sankey
    data={sankeyData}
    node={{ stroke: 'var(--line)', strokeWidth: 1 }}
    link={{ stroke: 'var(--line)', strokeWidth: 1, fill: 'none' }}
  >
    <Tooltip
      wrapperStyle={tooltipWrapperStyle}
      contentStyle={tooltipContentStyle}
      content={<TooltipBody />}
    />
  </Sankey>
</ResponsiveContainer>`,
        render: (
          <ResponsiveContainer width="100%" height={320}>
            <Sankey
              data={sankeyData}
              node={(nodeProps: any) => (
                <Rectangle
                  x={nodeProps.x}
                  y={nodeProps.y}
                  width={nodeProps.width}
                  height={nodeProps.height}
                  fill={nodeProps.payload?.color ?? 'var(--chart-2)'}
                  stroke="var(--line)"
                  strokeWidth={1}
                  radius={4}
                />
              )}
              link={{ stroke: 'var(--line)', strokeWidth: 1, fill: 'none' }}
            >
              <Tooltip
                wrapperStyle={tooltipWrapperStyle}
                contentStyle={tooltipContentStyle}
                content={<TooltipBody />}
              />
            </Sankey>
          </ResponsiveContainer>
        ),
      },
      {
        id: 'treemap' as const,
        title: 'Treemap',
        description: 'Nested rectangles with hierarchy.',
        source: `const treemapData = [
  {
    name: 'Group A',
    value: 550,
    children: [
      { name: 'Alpha', value: 200, color: 'var(--chart-2)' },
      { name: 'Beta', value: 140, color: 'var(--chart-4)' },
      { name: 'Gamma', value: 210, color: 'var(--chart-1)' },
    ],
  },
  {
    name: 'Group B',
    value: 430,
    children: [
      { name: 'Delta', value: 160, color: 'var(--chart-5)' },
      { name: 'Epsilon', value: 130, color: 'var(--chart-3)' },
      { name: 'Zeta', value: 140, color: 'var(--chart-2)' },
    ],
  },
  {
    name: 'Group C',
    value: 290,
    children: [
      { name: 'Eta', value: 120, color: 'var(--chart-4)' },
      { name: 'Theta', value: 95, color: 'var(--chart-1)' },
      { name: 'Iota', value: 75, color: 'var(--chart-5)' },
    ],
  },
]

<ResponsiveContainer width="100%" height={320}>
  <Treemap
    data={treemapData}
    dataKey="value"
    nameKey="name"
    type="nest"
    stroke="var(--line)"
    fill="var(--chart-2)"
    colorPanel={[
      'var(--chart-2)',
      'var(--chart-4)',
      'var(--chart-1)',
      'var(--chart-5)',
      'var(--chart-3)',
    ]}
  >
    <Tooltip
      wrapperStyle={tooltipWrapperStyle}
      contentStyle={tooltipContentStyle}
      content={<TooltipBody />}
    />
  </Treemap>
</ResponsiveContainer>`,
        render: (
          <ResponsiveContainer width="100%" height={320}>
            <Treemap
              data={treemapData}
              dataKey="value"
              nameKey="name"
              type="nest"
              stroke="var(--line)"
              fill="var(--chart-2)"
              colorPanel={[
                'var(--chart-2)',
                'var(--chart-4)',
                'var(--chart-1)',
                'var(--chart-5)',
                'var(--chart-3)',
              ]}
            >
              <Tooltip
                wrapperStyle={tooltipWrapperStyle}
                contentStyle={tooltipContentStyle}
                content={<TooltipBody />}
              />
            </Treemap>
          </ResponsiveContainer>
        ),
      },
    ],
    [
      areaData,
      barData,
      composedData,
      funnelData,
      lineData,
      pieData,
      radarData,
      radialBarData,
      sankeyData,
      scatterData,
      treemapData,
    ],
  )

  const visibleExamples = useMemo(
    () => filterGalleryItems(examples, query),
    [examples, query],
  )

  return (
    <main className="page-wrap px-4 pb-8 pt-14">
      <header className="mb-5">
        <div className="mb-2 island-shell p-4 sm:p-6">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="island-kicker">Recharts</div>
              <h1 className="display-title text-3xl font-semibold tracking-tight">
                Examples Gallery
              </h1>
              <p className="mt-2 max-w-3xl text-(--sea-ink-soft)">
                One page with multiple Recharts primitives (line, bar, area,
                pie, scatter, composed, radar, radial bar, funnel, sankey,
                treemap) plus the JSX source for each.
              </p>
            </div>
          </div>
        </div>
      </header>

      <GalleryToolbar
        items={examples}
        visibleItems={visibleExamples}
        query={query}
        onQueryChange={setQuery}
      />

      <div className="space-y-6">
        {visibleExamples.length === 0 ? (
          <p className="island-shell p-5 text-sm text-(--sea-ink-soft)">
            No charts match “{query.trim()}”. Try another keyword.
          </p>
        ) : (
          visibleExamples.map((e) => (
            <DemoChartCard
              key={`${e.id}-${theme}`}
              id={e.id}
              title={e.title}
              description={e.description}
              source={e.source}
            >
              {e.render}
            </DemoChartCard>
          ))
        )}
      </div>
    </main>
  )
}
