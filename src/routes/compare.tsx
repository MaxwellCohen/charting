import { Link, createFileRoute } from '@tanstack/react-router'
import { useEffect, useRef, useState } from 'react'
import CompareHighcharts from '../components/compare/CompareHighcharts'
import CompareRecharts from '../components/compare/CompareRecharts'
import { useResolvedTheme } from '../hooks/useResolvedTheme'
import {
  COMPARE_TYPE_META,
  parseCompareType,
  type CompareType,
} from '../lib/compare-types'
import { downloadChartPng } from '../lib/export-png'

type CompareSearch = {
  type: CompareType
}

export const Route = createFileRoute('/compare')({
  validateSearch: (search: Record<string, unknown>): CompareSearch => ({
    type: parseCompareType(search.type),
  }),
  head: ({ match }) => {
    const type = match.search.type
    const meta = COMPARE_TYPE_META.find((item) => item.id === type)
    return {
      meta: [
        {
          title: `Compare ${meta?.title ?? 'charts'} · Charting App`,
        },
        {
          name: 'description',
          content:
            'Side-by-side Recharts vs Highcharts using the same demo datasets.',
        },
      ],
    }
  },
  component: ComparePage,
})

function ComparePage() {
  const { type } = Route.useSearch()
  const navigate = Route.useNavigate()
  const theme = useResolvedTheme()
  const meta =
    COMPARE_TYPE_META.find((item) => item.id === type) ?? COMPARE_TYPE_META[0]!
  const rechartsRef = useRef<HTMLDivElement>(null)
  const highchartsRef = useRef<HTMLDivElement>(null)
  const exportStatusTimeoutRef = useRef<number | null>(null)
  const [exportStatus, setExportStatus] = useState('')

  useEffect(() => {
    return () => {
      if (exportStatusTimeoutRef.current !== null) {
        window.clearTimeout(exportStatusTimeoutRef.current)
      }
    }
  }, [])

  async function exportSide(
    side: 'recharts' | 'highcharts',
    ref: React.RefObject<HTMLDivElement | null>,
  ) {
    if (!ref.current) return
    try {
      await downloadChartPng(ref.current, `${type}-${side}`)
      setExportStatus(`Saved ${side} ${meta.title} chart as PNG.`)
    } catch {
      setExportStatus(`Could not export the ${side} chart.`)
    }
    if (exportStatusTimeoutRef.current !== null) {
      window.clearTimeout(exportStatusTimeoutRef.current)
    }
    exportStatusTimeoutRef.current = window.setTimeout(() => {
      setExportStatus('')
      exportStatusTimeoutRef.current = null
    }, 2000)
  }

  return (
    <main className="page-wrap px-4 pb-8 pt-14">
      <header className="mb-5 island-shell p-4 sm:p-6">
        <div className="island-kicker">Compare</div>
        <h1 className="display-title text-3xl font-semibold tracking-tight">
          Recharts vs Highcharts
        </h1>
        <p className="mt-2 max-w-3xl text-(--sea-ink-soft)">
          Same data, two libraries—pick a chart type and scan the differences in
          markup, interaction, and theming. Shareable via{' '}
          <code className="text-xs">?type=</code> in the URL.
        </p>
      </header>

      <div
        role="radiogroup"
        aria-label="Chart type"
        className="mb-5 flex flex-wrap gap-2"
      >
        {COMPARE_TYPE_META.map((item) => {
          const selected = item.id === type
          return (
            <button
              key={item.id}
              type="button"
              role="radio"
              aria-checked={selected}
              className={`rounded-full border px-3 py-1.5 text-xs font-semibold transition ${
                selected
                  ? 'border-(--lagoon-deep) bg-(--chip-bg) text-(--sea-ink)'
                  : 'border-(--chip-line) bg-transparent text-(--sea-ink-soft) hover:bg-(--chip-bg)'
              }`}
              onClick={() =>
                navigate({
                  search: (prev) => ({ ...prev, type: item.id }),
                })
              }
            >
              {item.title}
            </button>
          )
        })}
      </div>

      <p className="mb-4 text-sm text-(--sea-ink-soft)">{meta.description}</p>
      <div className="sr-only" aria-live="polite" role="status">
        {exportStatus}
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <ComparePanel
          title="Recharts"
          href="/recharts"
          hash={type}
          onExport={() => exportSide('recharts', rechartsRef)}
        >
          <div ref={rechartsRef}>
            <CompareRecharts type={type} />
          </div>
        </ComparePanel>

        <ComparePanel
          title="Highcharts"
          href="/highcharts"
          hash={type}
          onExport={() => exportSide('highcharts', highchartsRef)}
        >
          <div ref={highchartsRef}>
            <CompareHighcharts type={type} themeKey={theme} />
          </div>
        </ComparePanel>
      </div>
    </main>
  )
}

function ComparePanel({
  title,
  href,
  hash,
  children,
  onExport,
}: {
  title: string
  href: '/recharts' | '/highcharts'
  hash: string
  children: React.ReactNode
  onExport: () => void
}) {
  return (
    <section className="island-shell p-4 sm:p-5">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="display-title text-xl font-semibold tracking-tight">
            {title}
          </h2>
          <Link
            to={href}
            hash={hash}
            className="text-xs font-semibold text-(--sea-ink-soft)"
          >
            Open in gallery
          </Link>
        </div>
        <button
          type="button"
          onClick={onExport}
          className="rounded-lg border border-(--line) bg-(--chip-bg) px-2.5 py-1.5 text-xs font-semibold text-(--sea-ink-soft) transition hover:bg-(--link-bg-hover)"
        >
          Download PNG
        </button>
      </div>
      <div className="rounded-xl border border-(--line) bg-[color-mix(in_oklab,var(--surface-strong)_22%,transparent)] p-2">
        {children}
      </div>
    </section>
  )
}
