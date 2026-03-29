import { Book } from '../types/book'
import { searchMockBooks } from './mockBooks'

const GOOGLE_BOOKS_API_BASE = 'https://www.googleapis.com/books/v1'

// Optional API key - get one from https://console.cloud.google.com/apis/credentials
const API_KEY = import.meta.env.VITE_GOOGLE_BOOKS_API_KEY || ''

// Use mock data if no API key and in development
const USE_MOCK_DATA = !API_KEY && import.meta.env.DEV

interface GoogleBookVolume {
  id: string
  volumeInfo: {
    title: string
    authors?: string[]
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
}

interface GoogleBooksResponse {
  items?: GoogleBookVolume[]
  totalItems: number
}

function transformGoogleBook(volume: GoogleBookVolume): Book {
  return {
    id: volume.id,
    title: volume.volumeInfo.title,
    authors: volume.volumeInfo.authors || [],
    description: volume.volumeInfo.description,
    pageCount: volume.volumeInfo.pageCount,
    publishedDate: volume.volumeInfo.publishedDate,
    publisher: volume.volumeInfo.publisher,
    categories: volume.volumeInfo.categories,
    imageLinks: volume.volumeInfo.imageLinks,
    industryIdentifiers: volume.volumeInfo.industryIdentifiers,
  }
}

export async function searchBooks(query: string, maxResults = 20): Promise<Book[]> {
  if (!query.trim()) {
    return []
  }

  // Use mock data in development when no API key
  if (USE_MOCK_DATA) {
    console.log('📚 Using mock book data (no API key configured)')
    return new Promise((resolve) => {
      setTimeout(() => resolve(searchMockBooks(query)), 500)
    })
  }

  try {
    const apiKeyParam = API_KEY ? `&key=${API_KEY}` : ''
    const response = await fetch(
      `${GOOGLE_BOOKS_API_BASE}/volumes?q=${encodeURIComponent(
        query
      )}&maxResults=${maxResults}${apiKeyParam}`
    )

    if (!response.ok) {
      console.error('Google Books API error:', response.status)
      // Fall back to mock data on API error
      if (import.meta.env.DEV) {
        console.log('📚 Falling back to mock data')
        return searchMockBooks(query)
      }
      throw new Error('Failed to search books')
    }

    const data: GoogleBooksResponse = await response.json()

    if (!data.items || data.items.length === 0) {
      return []
    }

    return data.items.map(transformGoogleBook)
  } catch (error) {
    console.error('Error searching books:', error)
    // Fall back to mock data in development
    if (import.meta.env.DEV) {
      return searchMockBooks(query)
    }
    return []
  }
}

export async function getBookById(bookId: string): Promise<Book | null> {
  try {
    const apiKeyParam = API_KEY ? `?key=${API_KEY}` : ''
    const response = await fetch(`${GOOGLE_BOOKS_API_BASE}/volumes/${bookId}${apiKeyParam}`)

    if (!response.ok) {
      throw new Error('Failed to fetch book details')
    }

    const volume: GoogleBookVolume = await response.json()
    return transformGoogleBook(volume)
  } catch (error) {
    console.error('Error fetching book:', error)
    return null
  }
}
