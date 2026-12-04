import { createFileRoute, Link } from '@tanstack/react-router'
import {
  ArrowRight,
  ChartColumnBig,
  Code2,
  Columns2,
  MousePointerClick,
  Palette,
  Sparkles,
} from 'lucide-react'

export const Route = createFileRoute('/')({
  head: () => ({
    meta: [
      { title: 'Charting App · Recharts & Highcharts playground' },
      {
        name: 'description',
        content:
          'Explore Recharts and Highcharts demos with themed, copyable source examples.',
      },
    ],
  }),
  component: HomePage,
})

function HomePage() {
  return (
    <main className="page-wrap px-4 pb-10 pt-12 sm:pt-14">
      <section className="island-shell rise-in relative overflow-hidden p-5 sm:p-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-28 -top-28 h-72 w-72 rounded-full blur-3xl"
          style={{
            background:
              'radial-gradient(circle at 30% 30%, color-mix(in oklab, var(--lagoon) 65%, white 35%), transparent 65%)',
            opacity: 0.55,
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-32 -right-24 h-96 w-96 rounded-full blur-3xl"
          style={{
            background:
              'radial-gradient(circle at 30% 30%, color-mix(in oklab, var(--palm) 55%, white 45%), transparent 62%)',
            opacity: 0.45,
          }}
        />

        <div className="relative">
          <div className="island-kicker flex items-center gap-2">
            <Sparkles className="h-4 w-4" aria-hidden="true" />
            Chart demos starter
          </div>

          <h1 className="display-title mt-2 text-3xl font-semibold tracking-tight sm:text-5xl">
            A clean chart playground for{' '}
            <span className="whitespace-nowrap">Recharts</span> &{' '}
            <span className="whitespace-nowrap">Highcharts</span>.
          </h1>

          <p className="mt-3 max-w-3xl text-base leading-relaxed text-(--sea-ink-soft) sm:text-lg">
            Pick a library, scan patterns, copy source, and iterate fast—with a
            consistent theme, responsive layout, and a pleasant “demo gallery”
            vibe.
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-3">
            <Link
              to="/recharts"
              className="inline-flex items-center gap-2 rounded-xl border border-(--line) bg-(--chip-bg) px-4 py-2.5 text-sm font-semibold text-(--sea-ink) shadow-sm transition hover:bg-(--link-bg-hover)"
            >
              Explore Recharts
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              to="/highcharts"
              className="inline-flex items-center gap-2 rounded-xl border border-(--line) bg-transparent px-4 py-2.5 text-sm font-semibold text-(--sea-ink-soft) transition hover:bg-(--chip-bg)"
            >
              Explore Highcharts
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              to="/compare"
              search={{ type: 'line' }}
              className="inline-flex items-center gap-2 rounded-xl border border-(--line) bg-transparent px-4 py-2.5 text-sm font-semibold text-(--sea-ink-soft) transition hover:bg-(--chip-bg)"
            >
              Compare libraries
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-6 flex flex-wrap gap-2 text-xs font-semibold tracking-wide text-(--sea-ink-soft) sm:text-sm">
            <span className="rounded-full border border-(--chip-line) bg-(--chip-bg) px-3 py-1.5">
              Copyable source blocks
            </span>
            <span className="rounded-full border border-(--chip-line) bg-(--chip-bg) px-3 py-1.5">
              PNG export
            </span>
            <span className="rounded-full border border-(--chip-line) bg-(--chip-bg) px-3 py-1.5">
              Side-by-side compare
            </span>
          </div>
        </div>
      </section>

      <section className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <Link
          to="/recharts"
          className="feature-card rise-in group rounded-2xl border border-(--line) p-5 sm:p-6"
          style={{ animationDelay: '90ms' }}
        >
          <div className="flex items-start gap-4">
            <div className="rounded-2xl border border-(--line) bg-[color-mix(in_oklab,var(--surface-strong)_68%,transparent)] p-3">
              <ChartColumnBig
                className="h-5 w-5 text-(--lagoon-deep)"
                aria-hidden="true"
              />
            </div>
            <div className="min-w-0">
              <div className="island-kicker">Recharts</div>
              <h2 className="display-title mt-1 text-xl font-semibold tracking-tight">
                Practical primitives
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-(--sea-ink-soft)">
                Line, bar, area, pie, scatter, composed—each with a themed
                tooltip and clean JSX you can paste into your app.
              </p>
              <div className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-(--sea-ink)">
                Open gallery
                <ArrowRight
                  className="h-4 w-4 transition group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </div>
            </div>
          </div>
        </Link>

        <Link
          to="/highcharts"
          className="feature-card rise-in group rounded-2xl border border-(--line) p-5 sm:p-6"
          style={{ animationDelay: '150ms' }}
        >
          <div className="flex items-start gap-4">
            <div className="rounded-2xl border border-(--line) bg-[color-mix(in_oklab,var(--surface-strong)_68%,transparent)] p-3">
              <Palette className="h-5 w-5 text-(--palm)" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <div className="island-kicker">Highcharts</div>
              <h2 className="display-title mt-1 text-xl font-semibold tracking-tight">
                Themed options
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-(--sea-ink-soft)">
                A gallery of Highcharts configs styled with CSS variables so the
                charts naturally match light/dark mode.
              </p>
              <div className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-(--sea-ink)">
                Open gallery
                <ArrowRight
                  className="h-4 w-4 transition group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </div>
            </div>
          </div>
        </Link>

        <Link
          to="/compare"
          search={{ type: 'line' }}
          className="feature-card rise-in group rounded-2xl border border-(--line) p-5 sm:p-6 md:col-span-2 lg:col-span-1"
          style={{ animationDelay: '180ms' }}
        >
          <div className="flex items-start gap-4">
            <div className="rounded-2xl border border-(--line) bg-[color-mix(in_oklab,var(--surface-strong)_68%,transparent)] p-3">
              <Columns2
                className="h-5 w-5 text-(--lagoon-deep)"
                aria-hidden="true"
              />
            </div>
            <div className="min-w-0">
              <div className="island-kicker">Compare</div>
              <h2 className="display-title mt-1 text-xl font-semibold tracking-tight">
                Same data, both libraries
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-(--sea-ink-soft)">
                Flip through shared chart types and see Recharts JSX beside
                Highcharts options with one dataset each.
              </p>
              <div className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-(--sea-ink)">
                Open compare
                <ArrowRight
                  className="h-4 w-4 transition group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </div>
            </div>
          </div>
        </Link>
      </section>

      <section
        className="mt-6 island-shell rise-in p-5 sm:p-6"
        style={{ animationDelay: '210ms' }}
      >
        <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
          <div className="max-w-2xl">
            <div className="island-kicker">What you get</div>
            <h2 className="display-title mt-1 text-2xl font-semibold tracking-tight">
              A tiny app that’s optimized for learning.
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-(--sea-ink-soft)">
              Each gallery is designed to be scanned quickly: the rendered chart
              sits next to the code that made it.
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 md:w-110 md:flex-none">
            <MiniFeature
              icon={<Code2 className="h-4 w-4" aria-hidden="true" />}
              title="Copy source"
              description="One-click copy for every example."
            />
            <MiniFeature
              icon={
                <MousePointerClick className="h-4 w-4" aria-hidden="true" />
              }
              title="Fast navigation"
              description="Intent preloading via the router."
            />
          </div>
        </div>
      </section>
    </main>
  )
}

function MiniFeature({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode
  title: string
  description: string
}) {
  return (
    <div className="rounded-2xl border border-(--line) bg-[color-mix(in_oklab,var(--surface-strong)_48%,transparent)] p-4">
      <div className="flex items-start gap-3">
        <div className="mt-0.5 rounded-xl border border-(--line) bg-(--chip-bg) p-2 text-(--sea-ink-soft)">
          {icon}
        </div>
        <div className="min-w-0">
          <div className="text-sm font-semibold text-(--sea-ink)">{title}</div>
          <div className="mt-1 text-xs leading-relaxed text-(--sea-ink-soft)">
            {description}
          </div>
        </div>
      </div>
    </div>
  )
}
