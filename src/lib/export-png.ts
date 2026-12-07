const CSS_VAR_PATTERN = /var\(\s*(--[\w-]+)\s*(?:,\s*([^)]+))?\)/g

/** Resolve CSS custom properties so exported SVGs keep chart colors. */
export function resolveCssVars(
  value: string,
  getPropertyValue: (name: string) => string,
): string {
  return value.replace(
    CSS_VAR_PATTERN,
    (_, name: string, fallback?: string) => {
      const resolved = getPropertyValue(name).trim()
      if (resolved) return resolved
      if (fallback) return resolveCssVars(fallback.trim(), getPropertyValue)
      return ''
    },
  )
}

export function prepareSvgForExport(
  svg: SVGSVGElement,
  getPropertyValue: (name: string) => string = (name) =>
    typeof window === 'undefined'
      ? ''
      : getComputedStyle(document.documentElement).getPropertyValue(name),
): SVGSVGElement {
  const clone = svg.cloneNode(true) as SVGSVGElement

  if (!clone.getAttribute('xmlns')) {
    clone.setAttribute('xmlns', 'http://www.w3.org/2000/svg')
  }

  const bbox = svg.getBoundingClientRect()
  const width = Math.max(
    1,
    Math.round(Number(svg.getAttribute('width')) || bbox.width || 640),
  )
  const height = Math.max(
    1,
    Math.round(Number(svg.getAttribute('height')) || bbox.height || 320),
  )
  clone.setAttribute('width', String(width))
  clone.setAttribute('height', String(height))
  if (!clone.getAttribute('viewBox')) {
    clone.setAttribute('viewBox', `0 0 ${width} ${height}`)
  }

  // The rasterized SVG is detached from the page, so inherited text styles
  // (Recharts relies on them) must be copied onto the root.
  if (typeof window !== 'undefined') {
    const computed = getComputedStyle(svg)
    if (computed.fontFamily) clone.style.fontFamily = computed.fontFamily
    if (computed.fontSize) clone.style.fontSize = computed.fontSize
  }

  const walk = (node: Element) => {
    for (const attr of Array.from(node.attributes)) {
      if (attr.value.includes('var(')) {
        node.setAttribute(
          attr.name,
          resolveCssVars(attr.value, getPropertyValue),
        )
      }
    }
    if (node instanceof SVGElement && node.style.cssText.includes('var(')) {
      node.style.cssText = resolveCssVars(node.style.cssText, getPropertyValue)
    }
    for (const child of Array.from(node.children)) {
      walk(child)
    }
  }
  walk(clone)

  return clone
}

function triggerDownload(href: string, filename: string) {
  const anchor = document.createElement('a')
  anchor.href = href
  anchor.download = filename
  anchor.rel = 'noopener'
  document.body.appendChild(anchor)
  anchor.click()
  document.body.removeChild(anchor)
}

function canvasToPngBlob(canvas: HTMLCanvasElement): Promise<Blob> {
  return new Promise((resolve, reject) => {
    canvas.toBlob((blob) => {
      if (!blob) {
        reject(new Error('Could not encode PNG.'))
        return
      }
      resolve(blob)
    }, 'image/png')
  })
}

/** Render at 2x so exports stay sharp on high-density displays. */
const EXPORT_SCALE = 2

async function svgToPngBlob(svg: SVGSVGElement): Promise<Blob> {
  const prepared = prepareSvgForExport(svg)
  const width = Number(prepared.getAttribute('width')) || 640
  const height = Number(prepared.getAttribute('height')) || 320
  const xml = new XMLSerializer().serializeToString(prepared)
  const url = URL.createObjectURL(
    new Blob([xml], { type: 'image/svg+xml;charset=utf-8' }),
  )

  try {
    const image = await new Promise<HTMLImageElement>((resolve, reject) => {
      const img = new Image()
      img.onload = () => resolve(img)
      img.onerror = () => reject(new Error('Could not rasterize chart SVG.'))
      img.src = url
    })

    const canvas = document.createElement('canvas')
    canvas.width = width * EXPORT_SCALE
    canvas.height = height * EXPORT_SCALE
    const ctx = canvas.getContext('2d')
    if (!ctx) throw new Error('Canvas is unavailable.')
    ctx.scale(EXPORT_SCALE, EXPORT_SCALE)

    // Opaque backdrop so transparent chart exports stay readable.
    const isDark = document.documentElement.classList.contains('dark')
    ctx.fillStyle = isDark ? '#0f1b1f' : '#ffffff'
    ctx.fillRect(0, 0, width, height)
    ctx.drawImage(image, 0, 0, width, height)
    return canvasToPngBlob(canvas)
  } finally {
    URL.revokeObjectURL(url)
  }
}

function pickLargestSvg(svgs: SVGSVGElement[]): SVGSVGElement | null {
  if (svgs.length === 0) return null
  return svgs.reduce((best, current) => {
    const bestBox = best.getBoundingClientRect()
    const currentBox = current.getBoundingClientRect()
    const bestArea = bestBox.width * bestBox.height
    const currentArea = currentBox.width * currentBox.height
    return currentArea > bestArea ? current : best
  })
}

/** Prefer the real chart graphic over tiny legend/icon SVGs. */
export function findExportableGraphic(
  element: HTMLElement,
): HTMLCanvasElement | SVGSVGElement | null {
  const canvas = element.querySelector('canvas')
  if (canvas instanceof HTMLCanvasElement && canvas.width > 0) {
    return canvas
  }

  // Recharts legend icons also use `.recharts-surface`, so pick by rendered area.
  const preferred = Array.from(
    element.querySelectorAll(
      'svg.recharts-surface, svg.highcharts-root, .highcharts-container svg',
    ),
  ).filter((node): node is SVGSVGElement => node instanceof SVGSVGElement)
  const preferredMatch = pickLargestSvg(preferred)
  if (preferredMatch) return preferredMatch

  const svgs = Array.from(element.querySelectorAll('svg')).filter(
    (node): node is SVGSVGElement => node instanceof SVGSVGElement,
  )
  return pickLargestSvg(svgs)
}

/** Download the primary SVG or canvas chart inside `element` as a PNG file. */
export async function downloadChartPng(
  element: HTMLElement,
  filename: string,
): Promise<void> {
  const safeName = filename.replace(/[^\w.-]+/g, '-').replace(/^-|-$/g, '')
  const downloadName = `${safeName || 'chart'}.png`

  const graphic = findExportableGraphic(element)
  if (!graphic) {
    throw new Error('No exportable chart graphic found.')
  }

  if (graphic instanceof HTMLCanvasElement) {
    const blob = await canvasToPngBlob(graphic)
    const href = URL.createObjectURL(blob)
    try {
      triggerDownload(href, downloadName)
    } finally {
      URL.revokeObjectURL(href)
    }
    return
  }

  const blob = await svgToPngBlob(graphic)
  const href = URL.createObjectURL(blob)
  try {
    triggerDownload(href, downloadName)
  } finally {
    URL.revokeObjectURL(href)
  }
}
