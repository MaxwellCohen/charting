import { describe, expect, it } from 'vitest'
import {
  findExportableGraphic,
  prepareSvgForExport,
  resolveCssVars,
} from './export-png'

describe('resolveCssVars', () => {
  it('replaces custom properties using the provided getter', () => {
    const vars: Record<string, string> = {
      '--chart-2': '#4fb8b2',
      '--line': 'rgba(0,0,0,0.2)',
    }
    expect(
      resolveCssVars('1px solid var(--line)', (name) => vars[name] ?? ''),
    ).toBe('1px solid rgba(0,0,0,0.2)')
    expect(resolveCssVars('var(--chart-2)', (name) => vars[name] ?? '')).toBe(
      '#4fb8b2',
    )
  })

  it('supports fallbacks when a variable is missing', () => {
    expect(resolveCssVars('var(--missing, #abc)', () => '')).toBe('#abc')
  })
})

describe('findExportableGraphic', () => {
  it('picks the largest recharts-surface when legend icons share the class', () => {
    const root = document.createElement('div')
    const legend = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
    legend.classList.add('recharts-surface')
    Object.defineProperty(legend, 'getBoundingClientRect', {
      value: () => ({
        width: 14,
        height: 14,
        top: 0,
        left: 0,
        right: 14,
        bottom: 14,
      }),
    })
    const surface = document.createElementNS(
      'http://www.w3.org/2000/svg',
      'svg',
    )
    surface.classList.add('recharts-surface')
    Object.defineProperty(surface, 'getBoundingClientRect', {
      value: () => ({
        width: 480,
        height: 320,
        top: 0,
        left: 0,
        right: 480,
        bottom: 320,
      }),
    })
    root.append(legend, surface)

    expect(findExportableGraphic(root)).toBe(surface)
  })
})

describe('prepareSvgForExport', () => {
  it('inlines CSS variables and ensures xmlns/size attributes', () => {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
    svg.setAttribute('width', '200')
    svg.setAttribute('height', '100')
    const rect = document.createElementNS('http://www.w3.org/2000/svg', 'rect')
    rect.setAttribute('fill', 'var(--chart-2)')
    svg.appendChild(rect)
    document.body.appendChild(svg)

    svg.style.fontFamily = 'Manrope, sans-serif'
    svg.style.fontSize = '12px'

    const prepared = prepareSvgForExport(svg, (name) =>
      name === '--chart-2' ? '#328f97' : '',
    )

    expect(prepared.getAttribute('xmlns')).toBe('http://www.w3.org/2000/svg')
    expect(prepared.getAttribute('width')).toBe('200')
    expect(prepared.getAttribute('height')).toBe('100')
    expect(prepared.querySelector('rect')?.getAttribute('fill')).toBe('#328f97')
    expect(prepared.style.fontFamily).toBe('Manrope, sans-serif')
    expect(prepared.style.fontSize).toBe('12px')

    document.body.removeChild(svg)
  })
})
