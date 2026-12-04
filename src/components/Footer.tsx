import { Link } from '@tanstack/react-router'

export default function Footer() {
  return (
    <footer className="mt-10 border-t border-(--line) px-4 py-8">
      <div className="page-wrap flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="max-w-xl">
          <div className="display-title text-lg font-semibold tracking-tight">
            Charting App
          </div>
          <p className="mt-1 text-sm leading-relaxed text-(--sea-ink-soft)">
            Demo playground for learning chart patterns. Highcharts is free for
            non-commercial use; check their license before shipping production
            apps.
          </p>
        </div>

        <nav
          aria-label="Footer"
          className="flex flex-wrap gap-x-4 gap-y-2 text-sm font-semibold"
        >
          <Link
            to="/recharts"
            className="text-(--sea-ink-soft) no-underline hover:text-(--sea-ink)"
          >
            Recharts
          </Link>
          <Link
            to="/highcharts"
            className="text-(--sea-ink-soft) no-underline hover:text-(--sea-ink)"
          >
            Highcharts
          </Link>
          <Link
            to="/compare"
            search={{ type: 'line' }}
            className="text-(--sea-ink-soft) no-underline hover:text-(--sea-ink)"
          >
            Compare
          </Link>
        </nav>
      </div>
    </footer>
  )
}
