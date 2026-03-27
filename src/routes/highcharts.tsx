import Highcharts from 'highcharts'
import HighchartsReact from 'highcharts-react-official'
import { createFileRoute } from '@tanstack/react-router'
import DemoChartCard from '../components/DemoChartCard'

function sharedChartOptions(): Highcharts.Options {
  return {
    chart: {
      backgroundColor: 'transparent',
    },
    credits: { enabled: false },
    exporting: { enabled: false },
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

export const Route = createFileRoute('/highcharts')({
  component: HighchartsExamplesPage,
})

function HighchartsExamplesPage() {
  const lineCategories = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun']
  const lineUv = [4000, 3000, 2000, 2780, 1890, 2390]
  const linePv = [2400, 1398, 9800, 3908, 4800, 3800]

  const columnCategories = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri']
  const columnSeriesA = [120, 180, 140, 220, 170]
  const columnSeriesB = [80, 150, 120, 200, 130]

  const barCategories = columnCategories
  const barSeriesA = columnSeriesA
  const barSeriesB = columnSeriesB

  const composedColumnSeries = [120, 180, 140, 220, 170, 210]
  const composedSplineSeries = [400, 300, 200, 278, 189, 239]

  const pieData = [
    { name: 'Design', y: 420, color: 'var(--chart-2)' },
    { name: 'Dev', y: 380, color: 'var(--chart-4)' },
    { name: 'QA', y: 240, color: 'var(--chart-1)' },
    { name: 'Infra', y: 200, color: 'var(--chart-5)' },
  ]

  const scatterPoints = [
    [12, 45],
    [16, 35],
    [20, 65],
    [22, 52],
    [26, 41],
    [30, 60],
  ] as const

  const areaCategories = lineCategories
  const areaSeries = [3200, 2800, 4200, 3600, 4100, 3900]

  const examples: Array<{
    id: string
    title: string
    description: string
    options: Highcharts.Options
    source: string
  }> = [
    {
      id: 'line',
      title: 'Line chart',
      description: 'Two time-series lines using CSS-var colors.',
      options: {
        ...sharedChartOptions(),
        chart: { type: 'line', backgroundColor: 'transparent' },
        xAxis: {
          ...sharedChartOptions().xAxis,
          categories: lineCategories,
        },
        series: [
          { name: 'UV', type: 'line', color: 'var(--chart-2)', data: lineUv },
          { name: 'PV', type: 'line', color: 'var(--chart-4)', data: linePv },
        ],
      },
      source: `const lineCategories = ['Jan','Feb','Mar','Apr','May','Jun']
const lineUv = [4000, 3000, 2000, 2780, 1890, 2390]
const linePv = [2400, 1398, 9800, 3908, 4800, 3800]

const options: Highcharts.Options = {
  chart: { type: 'line' },
  xAxis: { categories: lineCategories },
  yAxis: { title: { text: '' } },
  tooltip: { shared: true },
  series: [
    { name: 'UV', type: 'line', color: 'var(--chart-2)', data: lineUv },
    { name: 'PV', type: 'line', color: 'var(--chart-4)', data: linePv },
  ],
}

<HighchartsReact
  highcharts={Highcharts}
  options={options}
  containerProps={{ style: { width: '100%', height: 320 } }}
/>`,
    },
    {
      id: 'spline',
      title: 'Spline chart',
      description: 'Two smooth time-series lines using CSS-var colors.',
      options: {
        ...sharedChartOptions(),
        chart: { type: 'spline', backgroundColor: 'transparent' },
        xAxis: {
          ...sharedChartOptions().xAxis,
          categories: lineCategories,
        },
        series: [
          { name: 'UV', type: 'spline', color: 'var(--chart-2)', data: lineUv },
          { name: 'PV', type: 'spline', color: 'var(--chart-4)', data: linePv },
        ],
      },
      source: `const lineCategories = ['Jan','Feb','Mar','Apr','May','Jun']
const lineUv = [4000, 3000, 2000, 2780, 1890, 2390]
const linePv = [2400, 1398, 9800, 3908, 4800, 3800]

const options: Highcharts.Options = {
  chart: { type: 'spline' },
  xAxis: { categories: lineCategories },
  yAxis: { title: { text: '' } },
  tooltip: { shared: true },
  series: [
    { name: 'UV', type: 'spline', color: 'var(--chart-2)', data: lineUv },
    { name: 'PV', type: 'spline', color: 'var(--chart-4)', data: linePv },
  ],
}

<HighchartsReact
  highcharts={Highcharts}
  options={options}
  containerProps={{ style: { width: '100%', height: 320 } }}
/>`,
    },
    {
      id: 'column',
      title: 'Column chart',
      description: 'Categorical columns with a second series.',
      options: {
        ...sharedChartOptions(),
        chart: { type: 'column', backgroundColor: 'transparent' },
        xAxis: {
          ...sharedChartOptions().xAxis,
          categories: columnCategories,
        },
        plotOptions: {
          column: {
            borderRadius: 8,
            dataLabels: { enabled: false },
          },
          series: {
            states: { hover: { brightness: 0.05 } },
          },
        },
        series: [
          {
            name: 'Primary',
            type: 'column',
            color: 'var(--chart-2)',
            data: columnSeriesA,
          },
          {
            name: 'Secondary',
            type: 'column',
            color: 'var(--chart-4)',
            data: columnSeriesB,
          },
        ],
      },
      source: `const columnCategories = ['Mon','Tue','Wed','Thu','Fri']
const columnSeriesA = [120, 180, 140, 220, 170]
const columnSeriesB = [80, 150, 120, 200, 130]

const options: Highcharts.Options = {
  chart: { type: 'column' },
  xAxis: { categories: columnCategories },
  plotOptions: { column: { borderRadius: 8 } },
  series: [
    { name: 'Primary', color: 'var(--chart-2)', data: columnSeriesA },
    { name: 'Secondary', color: 'var(--chart-4)', data: columnSeriesB },
  ],
}

<HighchartsReact
  highcharts={Highcharts}
  options={options}
  containerProps={{ style: { width: '100%', height: 320 } }}
/>`,
    },
    {
      id: 'bar',
      title: 'Bar chart',
      description: 'Horizontal bars with a second series.',
      options: {
        ...sharedChartOptions(),
        chart: { type: 'bar', backgroundColor: 'transparent' },
        xAxis: {
          ...sharedChartOptions().xAxis,
          title: { text: 'Value', style: { color: 'var(--sea-ink-soft)' } },
        },
        yAxis: {
          ...sharedChartOptions().yAxis,
          categories: barCategories,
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
            data: barSeriesA,
          },
          {
            name: 'Secondary',
            type: 'bar',
            color: 'var(--chart-4)',
            data: barSeriesB,
          },
        ],
      },
      source: `const barCategories = ['Mon','Tue','Wed','Thu','Fri']
const barSeriesA = [120, 180, 140, 220, 170]
const barSeriesB = [80, 150, 120, 200, 130]

const options: Highcharts.Options = {
  chart: { type: 'bar' },
  yAxis: { categories: barCategories },
  plotOptions: { bar: { borderRadius: 8 } },
  series: [
    { name: 'Primary', type: 'bar', color: 'var(--chart-2)', data: barSeriesA },
    { name: 'Secondary', type: 'bar', color: 'var(--chart-4)', data: barSeriesB },
  ],
}

<HighchartsReact
  highcharts={Highcharts}
  options={options}
  containerProps={{ style: { width: '100%', height: 320 } }}
/>`,
    },
    {
      id: 'area',
      title: 'Area chart',
      description: 'Area fill with an area series.',
      options: {
        ...sharedChartOptions(),
        chart: { type: 'area', backgroundColor: 'transparent' },
        xAxis: {
          ...sharedChartOptions().xAxis,
          categories: areaCategories,
        },
        series: [
          {
            name: 'Total',
            type: 'area',
            color: 'var(--chart-2)',
            data: areaSeries,
            fillOpacity: 0.25,
          },
        ],
        tooltip: {
          ...sharedChartOptions().tooltip,
          valueSuffix: '',
        },
      },
      source: `const areaCategories = ['Jan','Feb','Mar','Apr','May','Jun']
const areaSeries = [3200, 2800, 4200, 3600, 4100, 3900]

const options: Highcharts.Options = {
  chart: { type: 'area' },
  xAxis: { categories: areaCategories },
  series: [
    {
      name: 'Total',
      type: 'area',
      color: 'var(--chart-2)',
      data: areaSeries,
      fillOpacity: 0.25
    }
  ],
}

<HighchartsReact
  highcharts={Highcharts}
  options={options}
  containerProps={{ style: { width: '100%', height: 320 } }}
/>`,
    },
    {
      id: 'areaspline',
      title: 'AreaSpline chart',
      description: 'Smooth area fill using an areaspline series.',
      options: {
        ...sharedChartOptions(),
        chart: { type: 'areaspline', backgroundColor: 'transparent' },
        xAxis: {
          ...sharedChartOptions().xAxis,
          categories: areaCategories,
        },
        series: [
          {
            name: 'Total',
            type: 'areaspline',
            color: 'var(--chart-2)',
            data: areaSeries,
            fillOpacity: 0.25,
          },
        ],
        tooltip: {
          ...sharedChartOptions().tooltip,
          valueSuffix: '',
        },
      },
      source: `const areaCategories = ['Jan','Feb','Mar','Apr','May','Jun']
const areaSeries = [3200, 2800, 4200, 3600, 4100, 3900]

const options: Highcharts.Options = {
  chart: { type: 'areaspline' },
  xAxis: { categories: areaCategories },
  series: [
    {
      name: 'Total',
      type: 'areaspline',
      color: 'var(--chart-2)',
      data: areaSeries,
      fillOpacity: 0.25
    }
  ],
}

<HighchartsReact
  highcharts={Highcharts}
  options={options}
  containerProps={{ style: { width: '100%', height: 320 } }}
/>`,
    },
    {
      id: 'pie',
      title: 'Pie chart',
      description: 'Distribution view with inner radius.',
      options: {
        chart: { type: 'pie', backgroundColor: 'transparent' },
        credits: { enabled: false },
        exporting: { enabled: false },
        title: { text: '' },
        legend: {
          itemStyle: { color: 'var(--sea-ink-soft)' },
          align: 'center',
          verticalAlign: 'bottom',
        },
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
              formatter: function () {
                return this.point.name
              },
            },
          },
        },
        series: [
          {
            name: 'Share',
            type: 'pie',
            data: pieData,
          },
        ],
      },
      source: `const pieData = [
  { name: 'Design', y: 420, color: 'var(--chart-2)' },
  { name: 'Dev', y: 380, color: 'var(--chart-4)' },
  { name: 'QA', y: 240, color: 'var(--chart-1)' },
  { name: 'Infra', y: 200, color: 'var(--chart-5)' },
]

const options: Highcharts.Options = {
  chart: { type: 'pie' },
  plotOptions: {
    pie: { innerSize: '60%' },
  },
  series: [{ name: 'Share', type: 'pie', data: pieData }],
}

<HighchartsReact
  highcharts={Highcharts}
  options={options}
  containerProps={{ style: { width: '100%', height: 320 } }}
/>`,
    },
    {
      id: 'scatter',
      title: 'Scatter chart',
      description: 'Point cloud with themed markers.',
      options: {
        ...sharedChartOptions(),
        chart: { type: 'scatter', backgroundColor: 'transparent' },
        xAxis: {
          ...sharedChartOptions().xAxis,
          title: { text: 'X', style: { color: 'var(--sea-ink-soft)' } },
        },
        yAxis: {
          ...sharedChartOptions().yAxis,
          title: { text: 'Y', style: { color: 'var(--sea-ink-soft)' } },
        },
        tooltip: {
          ...sharedChartOptions().tooltip,
          pointFormat: '<b>x</b>: {point.x}<br/><b>y</b>: {point.y}',
        },
        series: [
          {
            name: 'Points',
            type: 'scatter',
            color: 'var(--chart-2)',
            data: scatterPoints as unknown as Highcharts.SeriesScatterDataOptions,
            marker: {
              radius: 5,
              fillColor: 'var(--chart-2)',
              lineColor: 'var(--chart-2)',
            },
          },
        ],
      },
      source: `const scatterPoints = [
  [12, 45],
  [16, 35],
  [20, 65],
  [22, 52],
  [26, 41],
  [30, 60],
]

const options: Highcharts.Options = {
  chart: { type: 'scatter' },
  series: [
    {
      name: 'Points',
      type: 'scatter',
      data: scatterPoints,
      marker: { radius: 5 }
    }
  ],
}

<HighchartsReact
  highcharts={Highcharts}
  options={options}
  containerProps={{ style: { width: '100%', height: 320 } }}
/>`,
    },
    {
      id: 'composed',
      title: 'Composed chart',
      description: 'Columns plus a spline line for quick comparisons.',
      options: {
        ...sharedChartOptions(),
        chart: { type: 'column', backgroundColor: 'transparent' },
        xAxis: {
          ...sharedChartOptions().xAxis,
          categories: lineCategories,
        },
        tooltip: {
          ...sharedChartOptions().tooltip,
          shared: true,
        },
        plotOptions: {
          column: {
            borderRadius: 8,
            dataLabels: { enabled: false },
          },
          series: {
            states: { hover: { brightness: 0.05 } },
          },
        },
        series: [
          {
            name: 'Primary',
            type: 'column',
            color: 'var(--chart-2)',
            data: composedColumnSeries,
          },
          {
            name: 'Secondary',
            type: 'spline',
            color: 'var(--chart-4)',
            data: composedSplineSeries,
          },
        ],
      },
      source: `const composedColumnSeries = [120, 180, 140, 220, 170, 210]
const composedSplineSeries = [400, 300, 200, 278, 189, 239]
const lineCategories = ['Jan','Feb','Mar','Apr','May','Jun']

const options: Highcharts.Options = {
  chart: { type: 'column' },
  xAxis: { categories: lineCategories },
  tooltip: { shared: true },
  plotOptions: { column: { borderRadius: 8 } },
  series: [
    { name: 'Primary', type: 'column', color: 'var(--chart-2)', data: composedColumnSeries },
    { name: 'Secondary', type: 'spline', color: 'var(--chart-4)', data: composedSplineSeries },
  ],
}

<HighchartsReact
  highcharts={Highcharts}
  options={options}
  containerProps={{ style: { width: '100%', height: 320 } }}
/>`,
    },
  ]

  return (
    <main className="page-wrap px-4 pb-8 pt-14">
      <header className="mb-5">
        <div className="mb-2 island-shell p-4 sm:p-6">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="island-kicker">Highcharts</div>
              <h1 className="display-title text-3xl font-semibold tracking-tight">
                Examples Gallery
              </h1>
              <p className="mt-2 max-w-3xl text-(--sea-ink-soft)">
                One page with multiple Highcharts primitives (line, column, bar, area,
                pie, scatter) plus a composed (column + spline) example and the
                options source for each.
              </p>
            </div>
          </div>
        </div>
      </header>

      <div className="space-y-6">
        {examples.map((e) => (
          <DemoChartCard
            key={e.id}
            title={e.title}
            description={e.description}
            source={e.source}
          >
            <HighchartsReact
              highcharts={Highcharts}
              options={e.options}
              containerProps={{ style: { width: '100%', height: 320 } }}
            />
          </DemoChartCard>
        ))}
      </div>
    </main>
  )
}

