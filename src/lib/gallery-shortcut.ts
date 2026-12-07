/** Whether `/` should focus the gallery filter instead of typing into the page. */
export function shouldFocusGalleryFilter(
  key: string,
  target: EventTarget | null,
  modifiers: { metaKey?: boolean; ctrlKey?: boolean; altKey?: boolean } = {},
): boolean {
  if (key !== '/') return false
  if (modifiers.metaKey || modifiers.ctrlKey || modifiers.altKey) return false
  if (!(target instanceof HTMLElement)) return true
  if (target.isContentEditable) return false
  const tag = target.tagName
  return tag !== 'INPUT' && tag !== 'TEXTAREA' && tag !== 'SELECT'
}
