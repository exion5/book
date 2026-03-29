export interface Book {
  id: string
  title: string
  authors: string[]
  description?: string
  pageCount?: number
  publishedDate?: string
  publisher?: string
  categories?: string[]
  imageLinks?: {
    thumbnail?: string
    smallThumbnail?: string
  }
  industryIdentifiers?: {
    type: string
    identifier: string
  }[]
}

export type ReadingStatus = 'want' | 'reading' | 'finished'

export interface UserBook extends Book {
  status: ReadingStatus
  rating?: number
  review?: string
  currentPage?: number
  finishedDate?: string
  addedDate: string
}
