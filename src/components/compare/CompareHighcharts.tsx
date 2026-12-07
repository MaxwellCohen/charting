import Highcharts from 'highcharts'
import HighchartsReact from 'highcharts-react-official'
import {
  areaCategories,
  areaValues,
  barCategories,
  barValues,
  composedBars,
  composedCategories,
  composedLines,
  lineCategories,
  linePv,
  lineUv,
  pieRows,
  scatterRows,
} from '../../data/compare-datasets'
import type { CompareType } from '../../lib/compare-types'
import { sharedChartOptions } from '../../lib/highcharts-shared'

function optionsFor(type: CompareType): Highcharts.Options {
  switch (type) {
    case 'line':
      return {
        ...sharedChartOptions(),
        chart: { type: 'line', backgroundColor: 'transparent' },
        xAxis: {
          ...sharedChartOptions().xAxis,
          categories: [...lineCategories],
        },
        series: [
          {
            name: 'UV',
            type: 'line',
            color: 'var(--chart-2)',
            data: [...lineUv],
          },
          {
            name: 'PV',
            type: 'line',
            color: 'var(--chart-4)',
            data: [...linePv],
          },
        ],
      }
    case 'bar':
      return {
        ...sharedChartOptions(),
        chart: { type: 'column', backgroundColor: 'transparent' },
        xAxis: {
          ...sharedChartOptions().xAxis,
          categories: [...barCategories],
        },
        plotOptions: {
          column: { borderRadius: 8 },
        },
        series: [
          {
            name: 'Value',
            type: 'column',
            color: 'var(--chart-2)',
            data: [...barValues],
          },
        ],
      }
    case 'area':
      return {
        ...sharedChartOptions(),
        chart: { type: 'area', backgroundColor: 'transparent' },
        xAxis: {
          ...sharedChartOptions().xAxis,
          categories: [...areaCategories],
        },
        series: [
          {
            name: 'Value',
            type: 'area',
            color: 'var(--chart-2)',
            data: [...areaValues],
            fillOpacity: 0.25,
          },
        ],
      }
    case 'pie':
      return {
        chart: { type: 'pie', backgroundColor: 'transparent' },
        credits: { enabled: false },
        exporting: { enabled: false },
        accessibility: { enabled: false },
        title: { text: '' },
        legend: { itemStyle: { color: 'var(--sea-ink-soft)' } },
        tooltip: {
          backgroundColor: 'var(--surface-strong)',
          borderColor: 'var(--line)',
          borderWidth: 1,
          shadow: false,
          style: { color: 'var(--foreground)' },
          pointFormat: '<b>{point.y}</b> ({point.percentage:.1f}%)',
        },
        plotOptions: {
          pie: {
            innerSize: '60%',
            borderColor: 'var(--background)',
            dataLabels: {
              enabled: true,
              style: { color: 'var(--sea-ink-soft)' },
              format: '{point.name}',
            },
          },
        },
        series: [
          {
            name: 'Share',
            type: 'pie',
            data: pieRows.map((row) => ({
              name: row.name,
              y: row.y,
              color: row.color,
            })),
          },
        ],
      }
    case 'scatter':
      return {
        ...sharedChartOptions(),
        chart: { type: 'scatter', backgroundColor: 'transparent' },
        series: [
          {
            name: 'Points',
            type: 'scatter',
            color: 'var(--chart-2)',
            data: scatterRows.map((point) => [point.x, point.y]),
            marker: { radius: 5 },
          },
        ],
      }
    case 'composed':
      return {
        ...sharedChartOptions(),
        chart: { type: 'column', backgroundColor: 'transparent' },
        xAxis: {
          ...sharedChartOptions().xAxis,
          categories: [...composedCategories],
        },
        tooltip: { ...sharedChartOptions().tooltip, shared: true },
        series: [
          {
            name: 'Bar',
            type: 'column',
            color: 'var(--chart-2)',
            data: [...composedBars],
          },
          {
            name: 'Line',
            type: 'spline',
            color: 'var(--chart-4)',
            data: [...composedLines],
          },
        ],
      }
  }
}

export default function CompareHighcharts({
  type,
  themeKey,
}: {
  type: CompareType
  themeKey: string
}) {
  return (
    <HighchartsReact
      key={`${type}-${themeKey}`}
      highcharts={Highcharts}
      options={optionsFor(type)}
      containerProps={{ style: { width: '100%', height: 320 } }}
    />
  )
}
