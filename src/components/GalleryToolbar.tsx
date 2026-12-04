import type { GalleryItem } from '../lib/gallery'

type GalleryToolbarProps = {
  items: GalleryItem[]
  visibleItems: GalleryItem[]
  query: string
  onQueryChange: (value: string) => void
}

export default function GalleryToolbar({
  items,
  visibleItems,
  query,
  onQueryChange,
}: GalleryToolbarProps) {
  return (
    <div className="island-shell sticky top-[4.25rem] z-40 mb-5 space-y-3 p-4 sm:p-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <label className="block min-w-0 flex-1">
          <span className="island-kicker">Find an example</span>
          <input
            type="search"
            value={query}
            onChange={(event) => onQueryChange(event.target.value)}
            placeholder="Filter by chart type…"
            className="mt-1.5 w-full rounded-xl border border-(--line) bg-(--chip-bg) px-3 py-2 text-sm text-(--sea-ink) outline-none ring-(--lagoon) transition placeholder:text-(--sea-ink-soft) focus:ring-2"
          />
        </label>
        <p className="text-xs font-semibold tracking-wide text-(--sea-ink-soft) sm:pb-2">
          {visibleItems.length} of {items.length} shown
        </p>
      </div>

      {visibleItems.length > 0 ? (
        <nav
          aria-label="Jump to chart example"
          className="flex flex-wrap gap-2"
        >
          {visibleItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="rounded-full border border-(--chip-line) bg-(--chip-bg) px-3 py-1.5 text-xs font-semibold text-(--sea-ink-soft) no-underline transition hover:bg-(--link-bg-hover) hover:text-(--sea-ink)"
            >
              {item.title}
            </a>
          ))}
        </nav>
      ) : null}
    </div>
  )
}
