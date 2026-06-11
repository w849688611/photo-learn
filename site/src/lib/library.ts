import Fuse from 'fuse.js'
import rawItems from '../data/library.json'
import type { LibraryItem } from './types'

export const items = rawItems as LibraryItem[]

export const categories = Array.from(new Set(items.map((item) => item.category))).sort((a, b) =>
  a.localeCompare(b, 'zh-CN'),
)

export const tags = Array.from(new Set(items.flatMap((item) => item.tags))).sort((a, b) =>
  a.localeCompare(b, 'zh-CN'),
)

export const fuse = new Fuse(items, {
  includeScore: true,
  threshold: 0.34,
  ignoreLocation: true,
  keys: [
    { name: 'title', weight: 0.3 },
    { name: 'category', weight: 0.16 },
    { name: 'tags', weight: 0.24 },
    { name: 'searchText', weight: 0.3 },
  ],
})

export function findItem(id: string): LibraryItem | undefined {
  return items.find((item) => item.id === id || item.slug === id)
}
