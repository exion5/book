import { describe, it, expect, beforeEach } from 'vitest'
import { useBookStore } from './bookStore'
import { Book } from '../types/book'

const mockBook: Book = {
  id: 'test-book-1',
  title: 'Test Book',
  authors: ['Test Author'],
  description: 'A test book description',
  pageCount: 300,
  publishedDate: '2024-01-01',
  publisher: 'Test Publisher',
  categories: ['Fiction'],
}

describe('bookStore', () => {
  beforeEach(() => {
    // Reset store before each test
    useBookStore.setState({ library: [] })
    localStorage.clear()
  })

  describe('addBook', () => {
    it('should add a book to the library', () => {
      const { addBook } = useBookStore.getState()

      addBook(mockBook, 'want')

      const updatedLibrary = useBookStore.getState().library
      expect(updatedLibrary).toHaveLength(1)
      expect(updatedLibrary[0]).toMatchObject({
        id: mockBook.id,
        title: mockBook.title,
        status: 'want',
      })
      expect(updatedLibrary[0].addedDate).toBeDefined()
    })

    it('should update status if book already exists', () => {
      const { addBook } = useBookStore.getState()

      addBook(mockBook, 'want')
      addBook(mockBook, 'reading')

      const library = useBookStore.getState().library
      expect(library).toHaveLength(1)
      expect(library[0].status).toBe('reading')
    })
  })

  describe('removeBook', () => {
    it('should remove a book from the library', () => {
      const { addBook, removeBook } = useBookStore.getState()

      addBook(mockBook, 'want')
      expect(useBookStore.getState().library).toHaveLength(1)

      removeBook(mockBook.id)
      expect(useBookStore.getState().library).toHaveLength(0)
    })
  })

  describe('updateBookStatus', () => {
    it('should update the status of a book', () => {
      const { addBook, updateBookStatus } = useBookStore.getState()

      addBook(mockBook, 'want')
      updateBookStatus(mockBook.id, 'reading')

      const book = useBookStore.getState().library[0]
      expect(book.status).toBe('reading')
    })

    it('should set finishedDate when status is changed to finished', () => {
      const { addBook, updateBookStatus } = useBookStore.getState()

      addBook(mockBook, 'reading')
      updateBookStatus(mockBook.id, 'finished')

      const book = useBookStore.getState().library[0]
      expect(book.status).toBe('finished')
      expect(book.finishedDate).toBeDefined()
    })
  })

  describe('updateBookRating', () => {
    it('should update the rating of a book', () => {
      const { addBook, updateBookRating } = useBookStore.getState()

      addBook(mockBook, 'finished')
      updateBookRating(mockBook.id, 5)

      const book = useBookStore.getState().library[0]
      expect(book.rating).toBe(5)
    })
  })

  describe('updateBookReview', () => {
    it('should update the review of a book', () => {
      const { addBook, updateBookReview } = useBookStore.getState()

      addBook(mockBook, 'finished')
      updateBookReview(mockBook.id, 'Great book!')

      const book = useBookStore.getState().library[0]
      expect(book.review).toBe('Great book!')
    })
  })

  describe('updateCurrentPage', () => {
    it('should update the current page of a book', () => {
      const { addBook, updateCurrentPage } = useBookStore.getState()

      addBook(mockBook, 'reading')
      updateCurrentPage(mockBook.id, 150)

      const book = useBookStore.getState().library[0]
      expect(book.currentPage).toBe(150)
    })
  })

  describe('getBookById', () => {
    it('should return a book by id', () => {
      const { addBook, getBookById } = useBookStore.getState()

      addBook(mockBook, 'want')
      const book = getBookById(mockBook.id)

      expect(book).toBeDefined()
      expect(book?.id).toBe(mockBook.id)
    })

    it('should return undefined if book not found', () => {
      const { getBookById } = useBookStore.getState()

      const book = getBookById('non-existent-id')
      expect(book).toBeUndefined()
    })
  })

  describe('getBooksByStatus', () => {
    it('should return books filtered by status', () => {
      const { addBook, getBooksByStatus } = useBookStore.getState()

      const book2: Book = { ...mockBook, id: 'test-book-2', title: 'Book 2' }
      const book3: Book = { ...mockBook, id: 'test-book-3', title: 'Book 3' }

      addBook(mockBook, 'want')
      addBook(book2, 'reading')
      addBook(book3, 'want')

      const wantBooks = getBooksByStatus('want')
      const readingBooks = getBooksByStatus('reading')

      expect(wantBooks).toHaveLength(2)
      expect(readingBooks).toHaveLength(1)
      expect(wantBooks[0].status).toBe('want')
      expect(readingBooks[0].status).toBe('reading')
    })
  })

  describe('isBookInLibrary', () => {
    it('should return true if book is in library', () => {
      const { addBook, isBookInLibrary } = useBookStore.getState()

      addBook(mockBook, 'want')
      expect(isBookInLibrary(mockBook.id)).toBe(true)
    })

    it('should return false if book is not in library', () => {
      const { isBookInLibrary } = useBookStore.getState()

      expect(isBookInLibrary('non-existent-id')).toBe(false)
    })
  })

  describe('localStorage persistence', () => {
    it('should persist library to localStorage', () => {
      const { addBook } = useBookStore.getState()

      addBook(mockBook, 'want')

      const stored = localStorage.getItem('book-library-storage')
      expect(stored).toBeDefined()

      const parsed = JSON.parse(stored!)
      expect(parsed.state.library).toHaveLength(1)
    })
  })
})
