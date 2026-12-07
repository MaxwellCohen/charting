import { describe, expect, it } from 'vitest'
import {
  getStoredChartViewMode,
  isChartViewMode,
  setStoredChartViewMode,
} from './view-mode'

describe('isChartViewMode', () => {
  it('accepts known modes only', () => {
    expect(isChartViewMode('split')).toBe(true)
    expect(isChartViewMode('chart')).toBe(true)
    expect(isChartViewMode('source')).toBe(true)
    expect(isChartViewMode('grid')).toBe(false)
    expect(isChartViewMode(null)).toBe(false)
  })
})

describe('chart view mode storage', () => {
  it('defaults to split when empty or invalid', () => {
    const storage = {
      store: {} as Record<string, string>,
      getItem(key: string) {
        return this.store[key] ?? null
      },
      setItem(key: string, value: string) {
        this.store[key] = value
      },
    }

    expect(getStoredChartViewMode(storage)).toBe('split')
    storage.setItem('chart-card-view', 'nope')
    expect(getStoredChartViewMode(storage)).toBe('split')
  })

  it('round-trips a valid mode', () => {
    const storage = {
      store: {} as Record<string, string>,
      getItem(key: string) {
        return this.store[key] ?? null
      },
      setItem(key: string, value: string) {
        this.store[key] = value
      },
    }

    setStoredChartViewMode('chart', storage)
    expect(getStoredChartViewMode(storage)).toBe('chart')
  })

  it('survives storage that throws', () => {
    const storage = {
      getItem(): string | null {
        throw new Error('SecurityError')
      },
      setItem() {
        throw new Error('QuotaExceededError')
      },
    }

    expect(getStoredChartViewMode(storage)).toBe('split')
    expect(() => setStoredChartViewMode('source', storage)).not.toThrow()
  })
})
