import type Highcharts from 'highcharts'

/** Shared theme-aware defaults for Highcharts demos. */
export function sharedChartOptions(): Highcharts.Options {
  return {
    chart: {
      backgroundColor: 'transparent',
    },
    credits: { enabled: false },
    exporting: { enabled: false },
    accessibility: { enabled: false },
    legend: {
      itemStyle: { color: 'var(--sea-ink-soft)' },
    },
    title: { text: '' },
    xAxis: {
      gridLineColor: 'var(--line)',
      labels: {
        style: { color: 'var(--sea-ink-soft)' },
      },
      lineColor: 'var(--line)',
    },
    yAxis: {
      gridLineColor: 'var(--line)',
      labels: {
        style: { color: 'var(--sea-ink-soft)' },
      },
      title: { text: '' },
      lineColor: 'var(--line)',
    },
    tooltip: {
      backgroundColor: 'var(--surface-strong)',
      borderColor: 'var(--line)',
      borderWidth: 1,
      shadow: false,
      style: { color: 'var(--foreground)' },
    },
  }
}

/**
 * Build a horizontal bar chart.
 * In Highcharts, `type: 'bar'` inverts the axes visually, but categories still
 * belong on the xAxis (shown vertically after inversion).
 */
export function buildBarChartOptions({
  categories,
  seriesA,
  seriesB,
}: {
  categories: string[]
  seriesA: number[]
  seriesB: number[]
}): Highcharts.Options {
  return {
    ...sharedChartOptions(),
    chart: { type: 'bar', backgroundColor: 'transparent' },
    xAxis: {
      ...sharedChartOptions().xAxis,
      categories,
    },
    yAxis: {
      ...sharedChartOptions().yAxis,
      title: { text: 'Value', style: { color: 'var(--sea-ink-soft)' } },
    },
    plotOptions: {
      bar: {
        borderRadius: 8,
        dataLabels: { enabled: false },
      },
      series: {
        states: { hover: { brightness: 0.05 } },
      },
    },
    tooltip: {
      ...sharedChartOptions().tooltip,
      pointFormat: '<b>{point.category}</b>: {point.y}',
    },
    series: [
      {
        name: 'Primary',
        type: 'bar',
        color: 'var(--chart-2)',
        data: seriesA,
      },
      {
        name: 'Secondary',
        type: 'bar',
        color: 'var(--chart-4)',
        data: seriesB,
      },
    ],
  }
}
