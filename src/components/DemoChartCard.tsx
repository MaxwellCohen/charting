import { useState } from 'react'

type DemoChartCardProps = {
  title: string
  description?: string
  source: string
  children: React.ReactNode
}

async function copyText(text: string) {
  if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(text)
    return
  }

  // Fallback for older browsers / environments without Clipboard API.
  const textarea = document.createElement('textarea')
  textarea.value = text
  textarea.setAttribute('readonly', 'true')
  textarea.style.position = 'fixed'
  textarea.style.top = '0'
  textarea.style.left = '0'
  textarea.style.opacity = '0'
  document.body.appendChild(textarea)
  textarea.select()
  document.execCommand('copy')
  document.body.removeChild(textarea)
}

function SourceCodeBlock({ source }: { source: string }) {
  const [copied, setCopied] = useState(false)

  async function onCopy() {
    try {
      await copyText(source)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1500)
    } catch {
      // If copying fails, we silently ignore; the user can still select & copy.
    }
  }

  return (
    <div>
      <div className="mb-2 flex items-center justify-between gap-3">
        <div className="text-xs font-bold uppercase tracking-widest text-(--sea-ink-soft)">
          Source
        </div>
        <button
          type="button"
          onClick={onCopy}
          className="rounded-lg border border-(--line) bg-(--chip-bg) px-2 py-1 text-xs font-semibold text-(--sea-ink-soft) transition hover:bg-(--link-bg-hover)"
        >
          {copied ? 'Copied' : 'Copy'}
        </button>
      </div>
      <pre className="overflow-auto rounded-xl border border-(--line) bg-[color-mix(in oklab,var(--surface-strong)_62%,black_18%)] p-4 text-xs leading-relaxed text-foreground">
        <code className="whitespace-pre">{source}</code>
      </pre>
    </div>
  )
}

export default function DemoChartCard({
  title,
  description,
  source,
  children,
}: DemoChartCardProps) {
  return (
    <section className="island-shell p-4 sm:p-6">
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
