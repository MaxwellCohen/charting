export type GalleryItem = {
  id: string
  title: string
  description?: string
}

/** Case-insensitive filter for chart gallery titles and descriptions. */
export function filterGalleryItems<T extends GalleryItem>(
  items: T[],
  query: string,
): T[] {
  const normalized = query.trim().toLowerCase()
  if (!normalized) return items

  return items.filter((item) => {
    const haystack =
      `${item.id} ${item.title} ${item.description ?? ''}`.toLowerCase()
    return haystack.includes(normalized)
  })
}
