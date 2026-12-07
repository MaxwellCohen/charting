import { describe, expect, it } from 'vitest'
import { shouldFocusGalleryFilter } from './gallery-shortcut'

describe('shouldFocusGalleryFilter', () => {
  it('focuses on bare / outside editable fields', () => {
    expect(shouldFocusGalleryFilter('/', document.body)).toBe(true)
  })

  it('ignores modifier combinations and non-slash keys', () => {
    expect(shouldFocusGalleryFilter('a', document.body)).toBe(false)
    expect(
      shouldFocusGalleryFilter('/', document.body, { metaKey: true }),
    ).toBe(false)
  })

  it('does not steal focus from inputs', () => {
    const input = document.createElement('input')
    expect(shouldFocusGalleryFilter('/', input)).toBe(false)
  })
})
