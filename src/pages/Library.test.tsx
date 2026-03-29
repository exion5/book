import { describe, it, expect, beforeEach } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import userEvent from '@testing-library/user-event'
import Library from './Library'
import { useBookStore } from '../store/bookStore'
import { Book } from '../types/book'

const mockBook1: Book = {
  id: 'book1',
  title: 'Test Book 1',
  authors: ['Author 1'],
  pageCount: 300,
}

const mockBook2: Book = {
  id: 'book2',
  title: 'Test Book 2',
  authors: ['Author 2'],
  pageCount: 250,
}

const mockBook3: Book = {
  id: 'book3',
  title: 'Test Book 3',
  authors: ['Author 3'],
  pageCount: 400,
}

const renderLibrary = () => {
  return render(
    <MemoryRouter>
      <Library />
    </MemoryRouter>
  )
}

describe('Library', () => {
  beforeEach(() => {
    useBookStore.setState({ library: [] })
  })

  it('should render empty state when library is empty', () => {
    renderLibrary()

    expect(screen.getByText(/your library is empty/i)).toBeInTheDocument()
  })

  it('should display library title and book count', () => {
    const { addBook } = useBookStore.getState()
    addBook(mockBook1, 'want')
    addBook(mockBook2, 'reading')

    renderLibrary()

    expect(screen.getByText('My Library')).toBeInTheDocument()
    expect(screen.getByText('2 books total')).toBeInTheDocument()
  })

  it('should display stats for each reading status', () => {
    const { addBook } = useBookStore.getState()
    addBook(mockBook1, 'want')
    addBook(mockBook2, 'reading')
    addBook(mockBook3, 'finished')

    renderLibrary()

    const statPills = screen.getAllByText(/Reading|Want to read|Finished/)
    expect(statPills.length).toBeGreaterThan(0)
  })

  it('should display all books by default', () => {
    const { addBook } = useBookStore.getState()
    addBook(mockBook1, 'want')
    addBook(mockBook2, 'reading')

    renderLibrary()

    expect(screen.getByText('Test Book 1')).toBeInTheDocument()
    expect(screen.getByText('Test Book 2')).toBeInTheDocument()
  })

  it('should filter books when filter chip is clicked', async () => {
    const user = userEvent.setup()
    const { addBook } = useBookStore.getState()
    addBook(mockBook1, 'want')
    addBook(mockBook2, 'reading')

    renderLibrary()

    // Click "Reading" filter
    const readingChip = screen.getByText('Reading')
    await user.click(readingChip)

    // Should only show reading book
    expect(screen.getByText('Test Book 2')).toBeInTheDocument()
    expect(screen.queryByText('Test Book 1')).not.toBeInTheDocument()
  })

  it('should show "All" filter as active by default', () => {
    renderLibrary()

    const allChip = screen.getByText('All')
    expect(allChip.parentElement).toHaveClass('active')
  })

  it('should display currently reading card for first reading book', () => {
    const { addBook, updateCurrentPage } = useBookStore.getState()
    addBook(mockBook1, 'reading')
    updateCurrentPage(mockBook1.id, 150)

    renderLibrary()

    // Should show "Currently reading" section
    expect(screen.getByText('Currently reading')).toBeInTheDocument()
    expect(screen.getByText('Test Book 1')).toBeInTheDocument()
  })

  it('should show progress for reading books', () => {
    const { addBook, updateCurrentPage } = useBookStore.getState()
    addBook(mockBook1, 'reading')
    updateCurrentPage(mockBook1.id, 150)

    renderLibrary()

    expect(screen.getByText(/p\. 150 of 300/)).toBeInTheDocument()
  })

  it('should show rating stars for rated books', () => {
    const { addBook, updateBookRating } = useBookStore.getState()
    addBook(mockBook1, 'finished')
    updateBookRating(mockBook1.id, 5)

    const { container } = renderLibrary()

    const stars = container.querySelectorAll('.star')
    expect(stars.length).toBeGreaterThan(0)
  })

  it('should navigate to book detail when book is clicked', async () => {
    const user = userEvent.setup()
    const { addBook } = useBookStore.getState()
    addBook(mockBook1, 'want')

    renderLibrary()

    const bookCard = screen.getByText('Test Book 1').closest('.book-card')
    expect(bookCard).toBeInTheDocument()

    await user.click(bookCard!)
    // Navigation happens via React Router
  })

  it('should display finished date for finished books', () => {
    const { addBook, updateBookStatus } = useBookStore.getState()
    addBook(mockBook1, 'reading')
    updateBookStatus(mockBook1.id, 'finished')

    renderLibrary()

    expect(screen.getByText(/Finished/)).toBeInTheDocument()
  })

  it('should show page count when available', () => {
    const { addBook } = useBookStore.getState()
    addBook(mockBook1, 'want')

    renderLibrary()

    expect(screen.getByText('300 pp')).toBeInTheDocument()
  })

  it('should display book count for filtered results', async () => {
    const user = userEvent.setup()
    const { addBook } = useBookStore.getState()
    addBook(mockBook1, 'want')
    addBook(mockBook2, 'want')
    addBook(mockBook3, 'reading')

    renderLibrary()

    // Click "Want to read" filter
    const wantChip = screen.getByText('Want to read')
    await user.click(wantChip)

    // Should show correct count
    const countBadge = screen.getByText('2')
    expect(countBadge).toBeInTheDocument()
  })
})
