export const COMPARE_TYPES = [
  'line',
  'bar',
  'area',
  'pie',
  'scatter',
  'composed',
] as const

export type CompareType = (typeof COMPARE_TYPES)[number]

export type CompareTypeMeta = {
  id: CompareType
  title: string
  description: string
}

export const COMPARE_TYPE_META: CompareTypeMeta[] = [
  {
    id: 'line',
    title: 'Line',
    description: 'Two time-series lines with shared axes.',
  },
  {
    id: 'bar',
    title: 'Bar',
    description: 'Categorical bars for weekday values.',
  },
  {
    id: 'area',
    title: 'Area',
    description: 'Filled series for weekly totals.',
  },
  {
    id: 'pie',
    title: 'Pie',
    description: 'Team share distribution.',
  },
  {
    id: 'scatter',
    title: 'Scatter',
    description: 'Point cloud with x/y values.',
  },
  {
    id: 'composed',
    title: 'Composed',
    description: 'Bars plus a line for mixed comparisons.',
  },
]

export function isCompareType(value: unknown): value is CompareType {
  return (
    typeof value === 'string' &&
    (COMPARE_TYPES as readonly string[]).includes(value)
  )
}

export function parseCompareType(
  value: unknown,
  fallback: CompareType = 'line',
): CompareType {
  return isCompareType(value) ? value : fallback
}
