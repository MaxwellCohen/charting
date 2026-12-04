import { useEffect, useState } from 'react'
import {
  getResolvedTheme,
  subscribeResolvedTheme,
  type ResolvedTheme,
} from '../lib/theme'

/** Current light/dark class on <html>, updating when ThemeToggle flips modes. */
export function useResolvedTheme(): ResolvedTheme {
  const [theme, setTheme] = useState<ResolvedTheme>(() => getResolvedTheme())

  useEffect(() => {
    setTheme(getResolvedTheme())
    return subscribeResolvedTheme(setTheme)
  }, [])

  return theme
}
