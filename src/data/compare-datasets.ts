/** Shared demo datasets so Recharts and Highcharts compare apples-to-apples. */

export const lineCategories = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
] as const
export const lineUv = [4000, 3000, 2000, 2780, 1890, 2390] as const
export const linePv = [2400, 1398, 9800, 3908, 4800, 3800] as const

export const lineRows = lineCategories.map((name, index) => ({
  name,
  uv: lineUv[index]!,
  pv: linePv[index]!,
}))

export const barCategories = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'] as const
export const barValues = [120, 180, 140, 220, 170] as const
export const barRows = barCategories.map((name, index) => ({
  name,
  value: barValues[index]!,
  color: `var(--chart-${(index % 5) + 1})`,
}))

export const areaCategories = [
  'Week 1',
  'Week 2',
  'Week 3',
  'Week 4',
  'Week 5',
] as const
export const areaValues = [24, 30, 28, 44, 32] as const
export const areaRows = areaCategories.map((name, index) => ({
  name,
  value: areaValues[index]!,
}))

export const pieRows: Array<{
  name: string
  value: number
  y: number
  color: string
}> = [
  { name: 'Design', value: 420, y: 420, color: 'var(--chart-2)' },
  { name: 'Dev', value: 380, y: 380, color: 'var(--chart-4)' },
  { name: 'QA', value: 240, y: 240, color: 'var(--chart-1)' },
  { name: 'Infra', value: 200, y: 200, color: 'var(--chart-5)' },
]

export const scatterRows: Array<{ x: number; y: number }> = [
  { x: 12, y: 45 },
  { x: 16, y: 35 },
  { x: 20, y: 65 },
  { x: 22, y: 52 },
  { x: 26, y: 41 },
  { x: 30, y: 60 },
]

export const composedCategories = ['Q1', 'Q2', 'Q3', 'Q4'] as const
export const composedBars = [120, 160, 140, 210] as const
export const composedLines = [98, 120, 130, 165] as const
export const composedRows = composedCategories.map((name, index) => ({
  name,
  bar: composedBars[index]!,
  line: composedLines[index]!,
}))
