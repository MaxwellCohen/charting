import { useId, useState } from 'react'
import { copyText } from '../lib/clipboard'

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
      <pre className="overflow-auto rounded-xl border border-(--line) bg-[color-mix(in oklab,var(--surface-strong)_62%,black_18%)] p-4 text-xs leading-relaxed text-foreground">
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
  return (
    <section id={id} className="island-shell scroll-mt-36 p-4 sm:p-6">
      <div className="mb-3 flex items-start justify-between gap-3">
        <div>
          <h2 className="display-title text-xl font-semibold tracking-tight">
            {title}
          </h2>
          {description ? (
            <p className="mt-1 text-sm leading-relaxed text-(--sea-ink-soft)">
              {description}
            </p>
          ) : null}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:items-start">
        <div className="rounded-xl border border-(--line) bg-[color-mix(in oklab,var(--surface-strong)_22%,transparent)] p-2">
          {children}
        </div>

        <SourceCodeBlock source={source} />
      </div>
    </section>
  )
}
