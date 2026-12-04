import { describe, expect, it } from 'vitest'
import { buildBarChartOptions, sharedChartOptions } from './highcharts-shared'

describe('sharedChartOptions', () => {
  it('disables credits and exporting for clean demos', () => {
    const options = sharedChartOptions()
    expect(options.credits).toEqual({ enabled: false })
    expect(options.exporting).toEqual({ enabled: false })
    expect(options.accessibility).toEqual({ enabled: false })
    expect(options.chart?.backgroundColor).toBe('transparent')
  })
})

describe('buildBarChartOptions', () => {
  const categories = ['Mon', 'Tue', 'Wed']
  const seriesA = [1, 2, 3]
  const seriesB = [4, 5, 6]

  it('puts categories on the xAxis (Highcharts inverts bar axes visually)', () => {
    const options = buildBarChartOptions({ categories, seriesA, seriesB })
    const xAxis = Array.isArray(options.xAxis)
      ? options.xAxis[0]
      : options.xAxis
    const yAxis = Array.isArray(options.yAxis)
      ? options.yAxis[0]
      : options.yAxis

    expect(options.chart?.type).toBe('bar')
    expect(xAxis?.categories).toEqual(categories)
    expect(yAxis && 'categories' in yAxis ? yAxis.categories : undefined).toBe(
      undefined,
    )
  })

  it('labels the value axis and wires both series', () => {
    const options = buildBarChartOptions({ categories, seriesA, seriesB })
    const yAxis = Array.isArray(options.yAxis)
      ? options.yAxis[0]
      : options.yAxis

    expect(yAxis?.title).toMatchObject({ text: 'Value' })
    expect(options.series).toHaveLength(2)
    expect(options.series?.[0]).toMatchObject({
      name: 'Primary',
      type: 'bar',
      data: seriesA,
    })
    expect(options.series?.[1]).toMatchObject({
      name: 'Secondary',
      type: 'bar',
      data: seriesB,
    })
  })
})
