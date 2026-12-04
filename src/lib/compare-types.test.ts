import { describe, expect, it } from 'vitest'
import { COMPARE_TYPES, isCompareType, parseCompareType } from './compare-types'

describe('compare types', () => {
  it('lists the shared chart kinds both libraries demo', () => {
    expect(COMPARE_TYPES).toEqual([
      'line',
      'bar',
      'area',
      'pie',
      'scatter',
      'composed',
    ])
  })

  it('parses valid types and falls back otherwise', () => {
    expect(isCompareType('pie')).toBe(true)
    expect(isCompareType('radar')).toBe(false)
    expect(parseCompareType('bar')).toBe('bar')
    expect(parseCompareType('nope')).toBe('line')
    expect(parseCompareType(undefined, 'area')).toBe('area')
  })
})
