export type ResolvedTheme = 'light' | 'dark'

export function getResolvedTheme(
  root: Pick<HTMLElement, 'classList'> | null | undefined = typeof document ===
  'undefined'
    ? null
    : document.documentElement,
): ResolvedTheme {
  return root?.classList.contains('dark') ? 'dark' : 'light'
}

/** Observe html class changes so charts can remount when the theme flips. */
export function subscribeResolvedTheme(
  onChange: (theme: ResolvedTheme) => void,
  root: HTMLElement | null | undefined = typeof document === 'undefined'
    ? null
    : document.documentElement,
): () => void {
  if (!root || typeof MutationObserver === 'undefined') {
    return () => {}
  }

  const observer = new MutationObserver(() => {
    onChange(getResolvedTheme(root))
  })

  observer.observe(root, {
    attributes: true,
    attributeFilter: ['class'],
  })

  return () => observer.disconnect()
}
