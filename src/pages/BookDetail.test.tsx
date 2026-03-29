import { describe, it, expect, beforeEach } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import userEvent from '@testing-library/user-event'
import BookDetail from './BookDetail'
import { useBookStore } from '../store/bookStore'
import { Book } from '../types/book'

const mockBook: Book = {
  id: 'book1',
  title: 'Braiding Sweetgrass',
  authors: ['Robin Wall Kimmerer'],
  description:
    'As a botanist and member of the Citizen Potawatomi Nation, Robin Wall Kimmerer braids together indigenous wisdom and scientific knowledge.',
  pageCount: 380,
  publishedDate: '2013',
  publisher: 'Milkweed Editions',
  categories: ['Nature'],
}

const renderBookDetail = (bookId = 'book1') => {
  return render(
    <MemoryRouter initialEntries={[`/book/${bookId}`]}>
      <Routes>
        <Route path="/book/:id" element={<BookDetail />} />
      </Routes>
    </MemoryRouter>
  )
}

describe('BookDetail', () => {
  beforeEach(() => {
    useBookStore.setState({ library: [] })
  })

  it('should show not found message for non-existent book', () => {
    renderBookDetail('non-existent')

    expect(screen.getByText('Book not found')).toBeInTheDocument()
  })

  it('should display book title and author', () => {
    const { addBook } = useBookStore.getState()
    addBook(mockBook, 'finished')

    renderBookDetail()

    expect(screen.getByText('Braiding Sweetgrass')).toBeInTheDocument()
    expect(screen.getByText('Robin Wall Kimmerer')).toBeInTheDocument()
  })

  it('should display book metadata', () => {
    const { addBook } = useBookStore.getState()
    addBook(mockBook, 'finished')

    renderBookDetail()

    expect(screen.getByText('380')).toBeInTheDocument()
    expect(screen.getByText('2013')).toBeInTheDocument()
    expect(screen.getByText('Nature')).toBeInTheDocument()
  })

  it('should display book description', () => {
    const { addBook } = useBookStore.getState()
    addBook(mockBook, 'finished')

    renderBookDetail()

    expect(screen.getByText(/indigenous wisdom/)).toBeInTheDocument()
  })

  it('should show active status selector', () => {
    const { addBook } = useBookStore.getState()
    addBook(mockBook, 'reading')

    const { container } = renderBookDetail()

    const statusOpts = container.querySelectorAll('.status-opt')
    const readingOpt = Array.from(statusOpts).find((opt) =>
      opt.textContent?.includes('Reading')
    )

    expect(readingOpt).toHaveClass('active')
  })

  it('should change status when status option is clicked', async () => {
    const user = userEvent.setup()
    const { addBook } = useBookStore.getState()
    addBook(mockBook, 'want')

    const { container } = renderBookDetail()

    const statusOpts = container.querySelectorAll('.status-opt')
    const readingOpt = Array.from(statusOpts).find((opt) =>
      opt.textContent?.includes('Reading')
    )

    await user.click(readingOpt!)

    const book = useBookStore.getState().getBookById('book1')
    expect(book?.status).toBe('reading')
  })

  it('should allow rating the book', async () => {
    const user = userEvent.setup()
    const { addBook } = useBookStore.getState()
    addBook(mockBook, 'finished')

    const { container } = renderBookDetail()

    const stars = container.querySelectorAll('.star-lg')
    await user.click(stars[3]) // Click 4th star for 4 rating

    const book = useBookStore.getState().getBookById('book1')
    expect(book?.rating).toBe(4)
  })

  it('should display existing rating', () => {
    const { addBook, updateBookRating } = useBookStore.getState()
    addBook(mockBook, 'finished')
    updateBookRating('book1', 5)

    renderBookDetail()

    expect(screen.getByText(/5\.0/)).toBeInTheDocument()
  })

  it('should show "Add a review" for finished books without review', () => {
    const { addBook } = useBookStore.getState()
    addBook(mockBook, 'finished')

    renderBookDetail()

    expect(screen.getByText('Add a review')).toBeInTheDocument()
    expect(screen.getByText(/Tap to write your thoughts/)).toBeInTheDocument()
  })

  it('should open review editor when "Add a review" is clicked', async () => {
    const user = userEvent.setup()
    const { addBook } = useBookStore.getState()
    addBook(mockBook, 'finished')

    renderBookDetail()

    const addReviewBox = screen.getByText(/Tap to write your thoughts/).closest('.review-box')
    await user.click(addReviewBox!)

    await waitFor(() => {
      expect(screen.getByPlaceholderText(/Write your thoughts/)).toBeInTheDocument()
    })
  })

  it('should save review when Save button is clicked', async () => {
    const user = userEvent.setup()
    const { addBook } = useBookStore.getState()
    addBook(mockBook, 'finished')

    renderBookDetail()

    const addReviewBox = screen.getByText(/Tap to write your thoughts/).closest('.review-box')
    await user.click(addReviewBox!)

    const textarea = await screen.findByPlaceholderText(/Write your thoughts/)
    await user.type(textarea, 'Great book about nature!')

    const saveButton = screen.getByText('Save')
    await user.click(saveButton)

    await waitFor(() => {
      const book = useBookStore.getState().getBookById('book1')
      expect(book?.review).toBe('Great book about nature!')
    })
  })

  it('should cancel review editing when Cancel button is clicked', async () => {
    const user = userEvent.setup()
    const { addBook } = useBookStore.getState()
    addBook(mockBook, 'finished')

    renderBookDetail()

    const addReviewBox = screen.getByText(/Tap to write your thoughts/).closest('.review-box')
    await user.click(addReviewBox!)

    const textarea = await screen.findByPlaceholderText(/Write your thoughts/)
    await user.type(textarea, 'Some text')

    const cancelButton = screen.getByText('Cancel')
    await user.click(cancelButton)

    await waitFor(() => {
      expect(screen.queryByPlaceholderText(/Write your thoughts/)).not.toBeInTheDocument()
    })

    const book = useBookStore.getState().getBookById('book1')
    expect(book?.review).toBeUndefined()
  })

  it('should display existing review', () => {
    const { addBook, updateBookReview } = useBookStore.getState()
    addBook(mockBook, 'finished')
    updateBookReview('book1', 'Wonderful book about indigenous wisdom!')

    renderBookDetail()

    expect(screen.getByText('My review')).toBeInTheDocument()
    expect(screen.getByText(/Wonderful book about indigenous wisdom/)).toBeInTheDocument()
  })

  it('should allow editing existing review', async () => {
    const user = userEvent.setup()
    const { addBook, updateBookReview } = useBookStore.getState()
    addBook(mockBook, 'finished')
    updateBookReview('book1', 'Original review')

    renderBookDetail()

    const editButton = screen.getByText('Edit')
    await user.click(editButton)

    const textarea = await screen.findByDisplayValue('Original review')
    expect(textarea).toBeInTheDocument()
  })

  it('should disable Save button when review is empty', async () => {
    const user = userEvent.setup()
    const { addBook } = useBookStore.getState()
    addBook(mockBook, 'finished')

    renderBookDetail()

    const addReviewBox = screen.getByText(/Tap to write your thoughts/).closest('.review-box')
    await user.click(addReviewBox!)

    await waitFor(() => {
      const saveButton = screen.getByText('Save')
      expect(saveButton).toBeDisabled()
    })
  })

  it('should display action buttons', () => {
    const { addBook } = useBookStore.getState()
    addBook(mockBook, 'finished')

    renderBookDetail()

    expect(screen.getByText('Edit rating')).toBeInTheDocument()
    expect(screen.getByText('Share book')).toBeInTheDocument()
  })

  it('should render back button', () => {
    const { addBook } = useBookStore.getState()
    addBook(mockBook, 'finished')

    const { container } = renderBookDetail()

    const backButton = container.querySelector('.back-btn')
    expect(backButton).toBeInTheDocument()
  })

  it('should render share button', () => {
    const { addBook } = useBookStore.getState()
    addBook(mockBook, 'finished')

    const { container } = renderBookDetail()

    const shareButton = container.querySelector('.share-btn')
    expect(shareButton).toBeInTheDocument()
  })

  it('should show finished date for finished books with rating', () => {
    const { addBook, updateBookRating } = useBookStore.getState()
    addBook(mockBook, 'finished')
    updateBookRating('book1', 5)

    renderBookDetail()

    expect(screen.getByText(/Finished/)).toBeInTheDocument()
  })

  it('should not show review section for non-finished books', () => {
    const { addBook } = useBookStore.getState()
    addBook(mockBook, 'reading')

    renderBookDetail()

    expect(screen.queryByText('Add a review')).not.toBeInTheDocument()
    expect(screen.queryByText('My review')).not.toBeInTheDocument()
  })
})
