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
/** Storage can throw (blocked cookies, private mode, quota); treat as absent. */
function defaultStorage(): Storage | null {
  try {
    return typeof window === 'undefined' ? null : window.localStorage
  } catch {
    return null
  }
}

export function getStoredChartViewMode(
  storage: Pick<Storage, 'getItem'> | null | undefined = defaultStorage(),
): ChartViewMode {
  try {
    const stored = storage?.getItem(CHART_VIEW_MODE_KEY)
    return isChartViewMode(stored) ? stored : 'split'
  } catch {
    return 'split'
  }
}

export function setStoredChartViewMode(
  mode: ChartViewMode,
  storage: Pick<Storage, 'setItem'> | null | undefined = defaultStorage(),
): void {
  try {
    storage?.setItem(CHART_VIEW_MODE_KEY, mode)
  } catch {
    // Preference just won't persist; still sync the open cards below.
  }
  if (typeof window !== 'undefined') {
    window.dispatchEvent(
      new CustomEvent<ChartViewMode>(CHART_VIEW_MODE_EVENT, { detail: mode }),
    )
  }
}
