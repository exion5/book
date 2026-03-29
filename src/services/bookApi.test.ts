import { describe, it, expect, beforeEach, vi } from 'vitest'
import { searchBooks, getBookById } from './bookApi'

// Mock fetch globally
global.fetch = vi.fn()

describe('bookApi', () => {
  beforeEach(() => {
    vi.resetAllMocks()
  })

  describe('searchBooks', () => {
    it('should return empty array for empty query', async () => {
      const result = await searchBooks('')
      expect(result).toEqual([])
    })

    it('should return books from API response', async () => {
      const mockResponse = {
        items: [
          {
            id: 'book1',
            volumeInfo: {
              title: 'Test Book',
              authors: ['Test Author'],
              description: 'Test description',
              pageCount: 300,
              publishedDate: '2024-01-01',
              publisher: 'Test Publisher',
              categories: ['Fiction'],
            },
          },
        ],
        totalItems: 1,
      }

      ;(global.fetch as ReturnType<typeof vi.fn>).mockResolvedValueOnce({
        ok: true,
        json: async () => mockResponse,
      })

      const result = await searchBooks('test query')

      expect(result).toHaveLength(1)
      expect(result[0]).toMatchObject({
        id: 'book1',
        title: 'Test Book',
        authors: ['Test Author'],
      })
    })

    it('should return empty array if API returns no items', async () => {
      ;(global.fetch as ReturnType<typeof vi.fn>).mockResolvedValueOnce({
        ok: true,
        json: async () => ({ items: [], totalItems: 0 }),
      })

      const result = await searchBooks('no results')
      expect(result).toEqual([])
    })

    it('should handle API errors gracefully', async () => {
      ;(global.fetch as ReturnType<typeof vi.fn>).mockResolvedValueOnce({
        ok: false,
        status: 500,
      })

      const result = await searchBooks('error query')
      expect(result).toEqual([])
    })

    it('should handle network errors', async () => {
      ;(global.fetch as ReturnType<typeof vi.fn>).mockRejectedValueOnce(
        new Error('Network error')
      )

      const result = await searchBooks('network error')
      expect(result).toEqual([])
    })

    it('should use correct API URL with encoded query', async () => {
      ;(global.fetch as ReturnType<typeof vi.fn>).mockResolvedValueOnce({
        ok: true,
        json: async () => ({ items: [], totalItems: 0 }),
      })

      await searchBooks('test query')

      expect(global.fetch).toHaveBeenCalledWith(
        expect.stringContaining('volumes?q=test%20query')
      )
    })
  })

  describe('getBookById', () => {
    it('should return book details by ID', async () => {
      const mockBook = {
        id: 'book1',
        volumeInfo: {
          title: 'Test Book',
          authors: ['Test Author'],
          description: 'Test description',
          pageCount: 300,
        },
      }

      ;(global.fetch as ReturnType<typeof vi.fn>).mockResolvedValueOnce({
        ok: true,
        json: async () => mockBook,
      })

      const result = await getBookById('book1')

      expect(result).toMatchObject({
        id: 'book1',
        title: 'Test Book',
        authors: ['Test Author'],
      })
    })

    it('should return null if book not found', async () => {
      ;(global.fetch as ReturnType<typeof vi.fn>).mockResolvedValueOnce({
        ok: false,
        status: 404,
      })

      const result = await getBookById('non-existent')
      expect(result).toBeNull()
    })

    it('should handle API errors', async () => {
      ;(global.fetch as ReturnType<typeof vi.fn>).mockRejectedValueOnce(
        new Error('API error')
      )

      const result = await getBookById('error-book')
      expect(result).toBeNull()
    })

    it('should use correct API URL', async () => {
      ;(global.fetch as ReturnType<typeof vi.fn>).mockResolvedValueOnce({
        ok: true,
        json: async () => ({
          id: 'book1',
          volumeInfo: { title: 'Test', authors: [] },
        }),
      })

      await getBookById('book123')

      expect(global.fetch).toHaveBeenCalledWith(
        expect.stringContaining('volumes/book123')
      )
    })
  })
})
