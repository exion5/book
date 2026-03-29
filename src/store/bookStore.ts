import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { Book, UserBook, ReadingStatus } from '../types/book'

interface BookStore {
  library: UserBook[]
  addBook: (book: Book, status: ReadingStatus) => void
  removeBook: (bookId: string) => void
  updateBookStatus: (bookId: string, status: ReadingStatus) => void
  updateBookRating: (bookId: string, rating: number) => void
  updateBookReview: (bookId: string, review: string) => void
  updateCurrentPage: (bookId: string, currentPage: number) => void
  getBookById: (bookId: string) => UserBook | undefined
  getBooksByStatus: (status: ReadingStatus) => UserBook[]
  isBookInLibrary: (bookId: string) => boolean
}

export const useBookStore = create<BookStore>()(
  persist(
    (set, get) => ({
      library: [],

      addBook: (book, status) => {
        const existingBook = get().library.find((b) => b.id === book.id)
        if (existingBook) {
          // Update status if book already exists
          set((state) => ({
            library: state.library.map((b) =>
              b.id === book.id ? { ...b, status } : b
            ),
          }))
        } else {
          // Add new book
          const userBook: UserBook = {
            ...book,
            status,
            addedDate: new Date().toISOString(),
          }
          set((state) => ({
            library: [...state.library, userBook],
          }))
        }
      },

      removeBook: (bookId) => {
        set((state) => ({
          library: state.library.filter((b) => b.id !== bookId),
        }))
      },

      updateBookStatus: (bookId, status) => {
        set((state) => ({
          library: state.library.map((b) =>
            b.id === bookId
              ? {
                  ...b,
                  status,
                  finishedDate:
                    status === 'finished' ? new Date().toISOString() : b.finishedDate,
                }
              : b
          ),
        }))
      },

      updateBookRating: (bookId, rating) => {
        set((state) => ({
          library: state.library.map((b) =>
            b.id === bookId ? { ...b, rating } : b
          ),
        }))
      },

      updateBookReview: (bookId, review) => {
        set((state) => ({
          library: state.library.map((b) =>
            b.id === bookId ? { ...b, review } : b
          ),
        }))
      },

      updateCurrentPage: (bookId, currentPage) => {
        set((state) => ({
          library: state.library.map((b) =>
            b.id === bookId ? { ...b, currentPage } : b
          ),
        }))
      },

      getBookById: (bookId) => {
        return get().library.find((b) => b.id === bookId)
      },

      getBooksByStatus: (status) => {
        return get().library.filter((b) => b.status === status)
      },

      isBookInLibrary: (bookId) => {
        return get().library.some((b) => b.id === bookId)
      },
    }),
    {
      name: 'book-library-storage',
    }
  )
)
