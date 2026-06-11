export interface LibraryItem {
  id: string
  slug: string
  title: string
  category: string
  tags: string[]
  image: string
  analysisMarkdown: string
  cardMarkdown: string
  summary: {
    focalLength?: string
    cameraHeight?: string
    distance?: string
    composition?: string
    action?: string
    prompt?: string
    lut?: string
  }
  searchText: string
}
