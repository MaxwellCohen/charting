import { describe, expect, it, vi } from 'vitest'
import { getResolvedTheme, subscribeResolvedTheme } from './theme'

describe('getResolvedTheme', () => {
  it('returns dark when the dark class is present', () => {
    const root = document.createElement('div')
    root.classList.add('dark')
    expect(getResolvedTheme(root)).toBe('dark')
  })

  it('returns light otherwise', () => {
    const root = document.createElement('div')
    root.classList.add('light')
    expect(getResolvedTheme(root)).toBe('light')
  })
})

describe('subscribeResolvedTheme', () => {
  it('notifies when the class attribute changes', async () => {
    const root = document.createElement('html')
    root.classList.add('light')
    const onChange = vi.fn()

    const unsubscribe = subscribeResolvedTheme(onChange, root)
    root.classList.remove('light')
    root.classList.add('dark')

    await new Promise<void>((resolve) => {
      setTimeout(resolve, 0)
    })

    expect(onChange).toHaveBeenCalled()
    expect(onChange.mock.calls.at(-1)?.[0]).toBe('dark')
    unsubscribe()
  })
})
