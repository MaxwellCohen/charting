import { Link } from '@tanstack/react-router'
import ThemeToggle from './ThemeToggle'

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-(--line) bg-(--header-bg) px-4 backdrop-blur-lg">
      <nav className="page-wrap flex flex-wrap items-center gap-x-3 gap-y-2 py-3 sm:py-4">
        <Link to="/" className="nav-link text-sm font-semibold">
          Home
        </Link>
        <Link to="/recharts" className="nav-link text-sm font-semibold">
          Recharts
        </Link>
        <Link to="/highcharts" className="nav-link text-sm font-semibold">
          Highcharts
        </Link>

        <div className="ml-auto flex items-center">
          <ThemeToggle />
        </div>
      </nav>
    </header>
  )
}
