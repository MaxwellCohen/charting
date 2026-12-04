import { useEffect, useId, useRef, useState } from 'react'
import { copyText } from '../lib/clipboard'
import { downloadChartPng } from '../lib/export-png'
import {
  CHART_VIEW_MODE_EVENT,
  CHART_VIEW_MODES,
  getStoredChartViewMode,
  isChartViewMode,
  setStoredChartViewMode,
  type ChartViewMode,
} from '../lib/view-mode'

type DemoChartCardProps = {
  id?: string
  title: string
  description?: string
  source: string
  children: React.ReactNode
}

function SourceCodeBlock({ source }: { source: string }) {
  const [copied, setCopied] = useState(false)
  const [copyError, setCopyError] = useState(false)
  const statusId = useId()

  async function onCopy() {
    try {
      await copyText(source)
      setCopied(true)
      setCopyError(false)
      window.setTimeout(() => setCopied(false), 1500)
    } catch {
      setCopied(false)
      setCopyError(true)
      window.setTimeout(() => setCopyError(false), 2000)
    }
  }

  const statusMessage = copyError
    ? 'Copy failed. Select the code and copy manually.'
    : copied
      ? 'Copied to clipboard.'
      : ''

  return (
    <div>
      <div className="mb-2 flex items-center justify-between gap-3">
        <div className="text-xs font-bold uppercase tracking-widest text-(--sea-ink-soft)">
          Source
        </div>
        <button
          type="button"
          onClick={onCopy}
          aria-describedby={statusId}
          className="rounded-lg border border-(--line) bg-(--chip-bg) px-2 py-1 text-xs font-semibold text-(--sea-ink-soft) transition hover:bg-(--link-bg-hover)"
        >
          {copied ? 'Copied' : copyError ? 'Copy failed' : 'Copy'}
        </button>
      </div>
      <div id={statusId} className="sr-only" aria-live="polite" role="status">
        {statusMessage}
      </div>
      <pre className="max-h-[28rem] overflow-auto rounded-xl border border-(--line) bg-[color-mix(in oklab,var(--surface-strong)_62%,black_18%)] p-4 text-xs leading-relaxed text-foreground">
        <code className="whitespace-pre">{source}</code>
      </pre>
    </div>
  )
}

export default function DemoChartCard({
  id,
  title,
  description,
  source,
  children,
}: DemoChartCardProps) {
  const [viewMode, setViewMode] = useState<ChartViewMode>('split')
  const [exportStatus, setExportStatus] = useState('')
  const chartRef = useRef<HTMLDivElement>(null)
  const exportStatusTimeoutRef = useRef<number | null>(null)
  const viewStatusId = useId()

  useEffect(() => {
    setViewMode(getStoredChartViewMode())

    function onViewModeEvent(event: Event) {
      const detail = (event as CustomEvent<unknown>).detail
      if (isChartViewMode(detail)) setViewMode(detail)
    }

    window.addEventListener(CHART_VIEW_MODE_EVENT, onViewModeEvent)
    return () => {
      window.removeEventListener(CHART_VIEW_MODE_EVENT, onViewModeEvent)
      if (exportStatusTimeoutRef.current !== null) {
        window.clearTimeout(exportStatusTimeoutRef.current)
      }
    }
  }, [])

  function changeViewMode(mode: ChartViewMode) {
    setViewMode(mode)
    setStoredChartViewMode(mode)
  }

  async function onExportPng() {
    if (!chartRef.current) return
    try {
      await downloadChartPng(chartRef.current, id ? `${id}-chart` : title)
      setExportStatus('PNG downloaded.')
    } catch {
      setExportStatus('PNG export failed.')
    }
    if (exportStatusTimeoutRef.current !== null) {
      window.clearTimeout(exportStatusTimeoutRef.current)
    }
    exportStatusTimeoutRef.current = window.setTimeout(() => {
      setExportStatus('')
      exportStatusTimeoutRef.current = null
    }, 2000)
  }

  const showChart = viewMode === 'split' || viewMode === 'chart'
  const showSource = viewMode === 'split' || viewMode === 'source'

  return (
    <section id={id} className="island-shell scroll-mt-36 p-4 sm:p-6">
      <div className="mb-3 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          <h2 className="display-title text-xl font-semibold tracking-tight">
            {title}
          </h2>
          {description ? (
            <p className="mt-1 text-sm leading-relaxed text-(--sea-ink-soft)">
              {description}
            </p>
          ) : null}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div
            role="group"
            aria-label="Card layout"
            className="inline-flex rounded-xl border border-(--line) bg-(--chip-bg) p-0.5"
          >
            {CHART_VIEW_MODES.map((mode) => {
              const selected = viewMode === mode
              const label =
                mode === 'split'
                  ? 'Split'
                  : mode === 'chart'
                    ? 'Chart'
                    : 'Source'
              return (
                <button
                  key={mode}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => changeViewMode(mode)}
                  className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
                    selected
                      ? 'bg-(--surface-strong) text-(--sea-ink) shadow-sm'
                      : 'text-(--sea-ink-soft) hover:text-(--sea-ink)'
                  }`}
                >
                  {label}
                </button>
              )
            })}
          </div>

          <button
            type="button"
            onClick={onExportPng}
            disabled={!showChart}
            className="rounded-lg border border-(--line) bg-(--chip-bg) px-2.5 py-1 text-xs font-semibold text-(--sea-ink-soft) transition hover:bg-(--link-bg-hover) disabled:cursor-not-allowed disabled:opacity-50"
          >
            PNG
          </button>
        </div>
      </div>

      <div
        id={viewStatusId}
        className="sr-only"
        aria-live="polite"
        role="status"
      >
        {exportStatus}
      </div>

      <div
        className={
          viewMode === 'split'
            ? 'grid grid-cols-1 gap-4 md:grid-cols-2 md:items-start'
            : 'grid grid-cols-1 gap-4'
        }
      >
        {showChart ? (
          <div
            ref={chartRef}
            className="rounded-xl border border-(--line) bg-[color-mix(in oklab,var(--surface-strong)_22%,transparent)] p-2"
          >
            {children}
          </div>
        ) : null}

        {showSource ? <SourceCodeBlock source={source} /> : null}
      </div>
    </section>
  )
}
