import { Link } from '@tanstack/react-router'
import ThemeToggle from './ThemeToggle'

const linkClass = 'nav-link text-sm font-semibold'

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-(--line) bg-(--header-bg) px-4 backdrop-blur-lg">
      <nav className="page-wrap flex flex-wrap items-center gap-x-3 gap-y-2 py-3 sm:py-4">
        <Link
          to="/"
          className={linkClass}
          activeOptions={{ exact: true }}
          activeProps={{ className: `${linkClass} is-active` }}
        >
          Home
        </Link>
        <Link
          to="/recharts"
          className={linkClass}
          activeProps={{ className: `${linkClass} is-active` }}
        >
          Recharts
        </Link>
        <Link
          to="/highcharts"
          className={linkClass}
          activeProps={{ className: `${linkClass} is-active` }}
        >
          Highcharts
        </Link>
        <Link
          to="/compare"
          search={{ type: 'line' }}
          className={linkClass}
          activeOptions={{ includeSearch: false }}
          activeProps={{ className: `${linkClass} is-active` }}
        >
          Compare
        </Link>

        <div className="ml-auto flex items-center">
          <ThemeToggle />
        </div>
      </nav>
    </header>
  )
}
