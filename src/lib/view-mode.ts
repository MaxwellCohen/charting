export const CHART_VIEW_MODE_KEY = 'chart-card-view'
export const CHART_VIEW_MODE_EVENT = 'chart-card-view'

export const CHART_VIEW_MODES = ['split', 'chart', 'source'] as const

export type ChartViewMode = (typeof CHART_VIEW_MODES)[number]

export function isChartViewMode(value: unknown): value is ChartViewMode {
  return (
    typeof value === 'string' &&
    (CHART_VIEW_MODES as readonly string[]).includes(value)
  )
}

/** Default stays `split` so existing gallery layout remains familiar. */
export function getStoredChartViewMode(
  storage: Pick<Storage, 'getItem'> | null | undefined = typeof window ===
  'undefined'
    ? null
    : window.localStorage,
): ChartViewMode {
  if (!storage) return 'split'
  const stored = storage.getItem(CHART_VIEW_MODE_KEY)
  return isChartViewMode(stored) ? stored : 'split'
}

export function setStoredChartViewMode(
  mode: ChartViewMode,
  storage: Pick<Storage, 'setItem'> | null | undefined = typeof window ===
  'undefined'
    ? null
    : window.localStorage,
): void {
  storage?.setItem(CHART_VIEW_MODE_KEY, mode)
  if (typeof window !== 'undefined') {
    window.dispatchEvent(
      new CustomEvent<ChartViewMode>(CHART_VIEW_MODE_EVENT, { detail: mode }),
    )
  }
}
