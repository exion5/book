import { describe, it, expect, beforeEach, vi } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import userEvent from '@testing-library/user-event'
import Search from './Search'
import { useBookStore } from '../store/bookStore'
import * as bookApi from '../services/bookApi'

vi.mock('../services/bookApi')

const mockBooks = [
  {
    id: 'book1',
    title: 'The Ministry for the Future',
    authors: ['Kim Stanley Robinson'],
    pageCount: 563,
    publishedDate: '2020',
    categories: ['Fiction'],
  },
  {
    id: 'book2',
    title: 'Red Mars',
    authors: ['Kim Stanley Robinson'],
    pageCount: 572,
    publishedDate: '1992',
    categories: ['Sci-fi'],
  },
]

const renderSearch = () => {
  return render(
    <MemoryRouter>
      <Search />
    </MemoryRouter>
  )
}

describe('Search', () => {
  beforeEach(() => {
    useBookStore.setState({ library: [] })
    vi.clearAllMocks()
  })

  it('should render search bar', () => {
    renderSearch()

    const searchInput = screen.getByPlaceholderText(/search for books/i)
    expect(searchInput).toBeInTheDocument()
  })

  it('should display initial empty state', () => {
    renderSearch()

    expect(screen.getByText(/search for books to add to your library/i)).toBeInTheDocument()
  })

  it('should search for books when user types', async () => {
    const user = userEvent.setup()
    vi.mocked(bookApi.searchBooks).mockResolvedValue(mockBooks)

    renderSearch()

    const searchInput = screen.getByPlaceholderText(/search for books/i)
    await user.type(searchInput, 'ministry')

    await waitFor(() => {
      expect(screen.getByText('The Ministry for the Future')).toBeInTheDocument()
    })
  })

  it('should display search results', async () => {
    const user = userEvent.setup()
    vi.mocked(bookApi.searchBooks).mockResolvedValue(mockBooks)

    renderSearch()

    const searchInput = screen.getByPlaceholderText(/search for books/i)
    await user.type(searchInput, 'mars')

    await waitFor(() => {
      expect(screen.getByText('Red Mars')).toBeInTheDocument()
      expect(screen.getByText('Kim Stanley Robinson')).toBeInTheDocument()
    })
  })

  it('should show results count', async () => {
    const user = userEvent.setup()
    vi.mocked(bookApi.searchBooks).mockResolvedValue(mockBooks)

    renderSearch()

    const searchInput = screen.getByPlaceholderText(/search for books/i)
    await user.type(searchInput, 'test')

    await waitFor(() => {
      expect(screen.getByText('2 found')).toBeInTheDocument()
    })
  })

  it('should display book metadata', async () => {
    const user = userEvent.setup()
    vi.mocked(bookApi.searchBooks).mockResolvedValue([mockBooks[0]])

    renderSearch()

    const searchInput = screen.getByPlaceholderText(/search for books/i)
    await user.type(searchInput, 'ministry')

    await waitFor(() => {
      expect(screen.getByText('2020')).toBeInTheDocument()
      expect(screen.getByText('563 pp')).toBeInTheDocument()
      expect(screen.getByText('Fiction')).toBeInTheDocument()
    })
  })

  it('should show add button for each result', async () => {
    const user = userEvent.setup()
    vi.mocked(bookApi.searchBooks).mockResolvedValue(mockBooks)

    const { container } = renderSearch()

    const searchInput = screen.getByPlaceholderText(/search for books/i)
    await user.type(searchInput, 'test')

    await waitFor(() => {
      const addButtons = container.querySelectorAll('.add-btn')
      expect(addButtons.length).toBe(2)
    })
  })

  it('should open bottom sheet when add button is clicked', async () => {
    const user = userEvent.setup()
    vi.mocked(bookApi.searchBooks).mockResolvedValue([mockBooks[0]])

    const { container } = renderSearch()

    const searchInput = screen.getByPlaceholderText(/search for books/i)
    await user.type(searchInput, 'test')

    await waitFor(() => {
      expect(screen.getByText('The Ministry for the Future')).toBeInTheDocument()
    })

    const addButton = container.querySelector('.add-btn')
    await user.click(addButton!)

    expect(screen.getByText('Add to library')).toBeInTheDocument()
    expect(screen.getByText('Want to read')).toBeInTheDocument()
    expect(screen.getByText('Currently reading')).toBeInTheDocument()
    expect(screen.getByText('Finished')).toBeInTheDocument()
  })

  it('should add book to library when status is selected', async () => {
    const user = userEvent.setup()
    vi.mocked(bookApi.searchBooks).mockResolvedValue([mockBooks[0]])

    const { container } = renderSearch()

    const searchInput = screen.getByPlaceholderText(/search for books/i)
    await user.type(searchInput, 'test')

    await waitFor(() => {
      expect(screen.getByText('The Ministry for the Future')).toBeInTheDocument()
    })

    const addButton = container.querySelector('.add-btn')
    await user.click(addButton!)

    const wantToReadOption = screen.getByText('Want to read')
    await user.click(wantToReadOption)

    const library = useBookStore.getState().library
    expect(library).toHaveLength(1)
    expect(library[0].id).toBe('book1')
    expect(library[0].status).toBe('want')
  })

  it('should show checkmark for books already in library', async () => {
    const user = userEvent.setup()
    vi.mocked(bookApi.searchBooks).mockResolvedValue([mockBooks[0]])

    const { addBook } = useBookStore.getState()
    addBook(mockBooks[0], 'want')

    const { container } = renderSearch()

    const searchInput = screen.getByPlaceholderText(/search for books/i)
    await user.type(searchInput, 'test')

    await waitFor(() => {
      const addButton = container.querySelector('.add-btn.added')
      expect(addButton).toBeInTheDocument()
      expect(addButton).toHaveTextContent('✓')
    })
  })

  it('should clear search when clear button is clicked', async () => {
    const user = userEvent.setup()
    vi.mocked(bookApi.searchBooks).mockResolvedValue(mockBooks)

    const { container } = renderSearch()

    const searchInput = screen.getByPlaceholderText(/search for books/i) as HTMLInputElement
    await user.type(searchInput, 'test query')

    await waitFor(() => {
      expect(searchInput.value).toBe('test query')
    })

    const clearButton = container.querySelector('.search-clear')
    await user.click(clearButton!)

    expect(searchInput.value).toBe('')
  })

  it('should show loading state while searching', async () => {
    const user = userEvent.setup()
    vi.mocked(bookApi.searchBooks).mockImplementation(
      () => new Promise((resolve) => setTimeout(() => resolve(mockBooks), 1000))
    )

    renderSearch()

    const searchInput = screen.getByPlaceholderText(/search for books/i)
    await user.type(searchInput, 'test')

    await waitFor(() => {
      expect(screen.getByText(/searching/i)).toBeInTheDocument()
    }, { timeout: 1000 })
  })

  it('should show no results message when no books found', async () => {
    const user = userEvent.setup()
    vi.mocked(bookApi.searchBooks).mockResolvedValue([])

    renderSearch()

    const searchInput = screen.getByPlaceholderText(/search for books/i)
    await user.type(searchInput, 'nonexistent book')

    await waitFor(() => {
      expect(screen.getByText(/no books found/i)).toBeInTheDocument()
    })
  })

  it('should close bottom sheet when cancel is clicked', async () => {
    const user = userEvent.setup()
    vi.mocked(bookApi.searchBooks).mockResolvedValue([mockBooks[0]])

    const { container } = renderSearch()

    const searchInput = screen.getByPlaceholderText(/search for books/i)
    await user.type(searchInput, 'test')

    await waitFor(() => {
      expect(screen.getByText('The Ministry for the Future')).toBeInTheDocument()
    })

    const addButton = container.querySelector('.add-btn')
    await user.click(addButton!)

    expect(screen.getByText('Add to library')).toBeInTheDocument()

    const cancelButton = screen.getByText('Cancel')
    await user.click(cancelButton)

    await waitFor(() => {
      expect(screen.queryByText('Add to library')).not.toBeInTheDocument()
    })
  })
})
