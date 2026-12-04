import { describe, expect, it } from 'vitest'
import { filterGalleryItems } from './gallery'

const items = [
  { id: 'line', title: 'Line chart', description: 'Time series' },
  { id: 'pie', title: 'Pie chart', description: 'Distribution view' },
  { id: 'bar', title: 'Bar chart', description: 'Categories' },
]

describe('filterGalleryItems', () => {
  it('returns all items for an empty query', () => {
    expect(filterGalleryItems(items, '   ')).toEqual(items)
  })

  it('matches title, id, or description case-insensitively', () => {
    expect(filterGalleryItems(items, 'PIE')).toEqual([items[1]])
    expect(filterGalleryItems(items, 'time')).toEqual([items[0]])
    expect(filterGalleryItems(items, 'bar')).toEqual([items[2]])
  })

  it('returns an empty list when nothing matches', () => {
    expect(filterGalleryItems(items, 'sankey')).toEqual([])
  })
})
