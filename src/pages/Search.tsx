import { useState, useEffect } from 'react'
import { searchBooks } from '../services/bookApi'
import { useBookStore } from '../store/bookStore'
import PhoneWrapper from '../components/PhoneWrapper'
import StatusBar from '../components/StatusBar'
import BottomNavigation from '../components/BottomNavigation'
import BookCover from '../components/BookCover'
import { Book, ReadingStatus } from '../types/book'
import './Search.css'

export default function Search() {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState<Book[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [selectedBook, setSelectedBook] = useState<Book | null>(null)
  const [showSheet, setShowSheet] = useState(false)

  const { addBook, isBookInLibrary } = useBookStore()

  useEffect(() => {
    const delaySearch = setTimeout(() => {
      if (query.trim()) {
        performSearch()
      } else {
        setResults([])
      }
    }, 500)

    return () => clearTimeout(delaySearch)
  }, [query])

  const performSearch = async () => {
    setIsLoading(true)
    const books = await searchBooks(query)
    setResults(books)
    setIsLoading(false)
  }

  const handleAddBook = (book: Book) => {
    setSelectedBook(book)
    setShowSheet(true)
  }

  const handleSelectStatus = (status: ReadingStatus) => {
    if (selectedBook) {
      addBook(selectedBook, status)
      setShowSheet(false)
      setSelectedBook(null)
    }
  }

  return (
    <PhoneWrapper>
      <StatusBar />

      <div className="header">
        <div className="header-title">Discover</div>
        <div className="search-bar">
          <svg
            className="search-icon"
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          >
            <circle cx="7" cy="7" r="5" />
            <line x1="10.5" y1="10.5" x2="14" y2="14" />
          </svg>
          <input
            type="text"
            className="search-input"
            placeholder="Search for books..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            autoFocus
          />
          {query && (
            <div className="search-clear" onClick={() => setQuery('')}>
              <svg
                width="8"
                height="8"
                viewBox="0 0 8 8"
                fill="none"
                stroke="white"
                strokeWidth="1.5"
              >
                <line x1="1" y1="1" x2="7" y2="7" />
                <line x1="7" y1="1" x2="1" y2="7" />
              </svg>
            </div>
          )}
        </div>
      </div>

      {results.length > 0 && (
        <>
          <div className="results-header">
            <span className="results-label">Results</span>
            <span className="results-count">{results.length} found</span>
          </div>

          <div className="results-list">
            {results.map((book, index) => {
              const inLibrary = isBookInLibrary(book.id)
              return (
                <div key={book.id} className="result-card">
                  <BookCover
                    title={book.title}
                    imageUrl={book.imageLinks?.thumbnail}
                    size="medium"
                    colorIndex={index}
                  />
                  <div className="result-info">
                    <div className="result-title">{book.title}</div>
                    <div className="result-author">
                      {book.authors.join(', ')}
                    </div>
                    <div className="result-meta">
                      {book.publishedDate && (
                        <span className="meta-chip">
                          {book.publishedDate.split('-')[0]}
                        </span>
                      )}
                      {book.pageCount && (
                        <span className="meta-chip">{book.pageCount} pp</span>
                      )}
                      {book.categories && book.categories[0] && (
                        <span className="meta-chip">{book.categories[0]}</span>
                      )}
                    </div>
                  </div>
                  <button
                    className={`add-btn ${inLibrary ? 'added' : ''}`}
                    onClick={() => !inLibrary && handleAddBook(book)}
                    disabled={inLibrary}
                  >
                    {inLibrary ? '✓' : '+'}
                  </button>
                </div>
              )
            })}
          </div>
        </>
      )}

      {isLoading && (
        <div style={{ padding: '40px 20px', textAlign: 'center' }}>
          <p style={{ color: 'var(--color-text-secondary)' }}>Searching...</p>
        </div>
      )}

      {!isLoading && query && results.length === 0 && (
        <div style={{ padding: '40px 20px', textAlign: 'center' }}>
          <p style={{ color: 'var(--color-text-secondary)' }}>
            No books found for "{query}"
          </p>
        </div>
      )}

      {!query && (
        <div style={{ padding: '40px 20px', textAlign: 'center' }}>
          <p style={{ color: 'var(--color-text-secondary)' }}>
            Search for books to add to your library
          </p>
        </div>
      )}

      {showSheet && (
        <div className="bottom-sheet-bg" onClick={() => setShowSheet(false)}>
          <div className="bottom-sheet" onClick={(e) => e.stopPropagation()}>
            <div className="sheet-handle"></div>
            <div className="sheet-title">Add to library</div>
            <div
              className="sheet-option"
              onClick={() => handleSelectStatus('want')}
            >
              <div className="sheet-option-icon icon-want">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 18 18"
                  fill="none"
                  stroke="#185FA5"
                  strokeWidth="1.5"
                >
                  <path d="M9 2L10.8 6.8L16 7.3L12.2 10.7L13.4 16L9 13.2L4.6 16L5.8 10.7L2 7.3L7.2 6.8Z" />
                </svg>
              </div>
              <div>
                <div className="sheet-option-text">Want to read</div>
                <div className="sheet-option-sub">Add to your reading wishlist</div>
              </div>
            </div>
            <div
              className="sheet-option"
              onClick={() => handleSelectStatus('reading')}
            >
              <div className="sheet-option-icon icon-reading">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 18 18"
                  fill="none"
                  stroke="#0F6E56"
                  strokeWidth="1.5"
                >
                  <rect x="3" y="2" width="12" height="14" rx="2" />
                  <line x1="6" y1="6" x2="12" y2="6" />
                  <line x1="6" y1="9" x2="12" y2="9" />
                  <line x1="6" y1="12" x2="10" y2="12" />
                </svg>
              </div>
              <div>
                <div className="sheet-option-text">Currently reading</div>
                <div className="sheet-option-sub">Start reading now</div>
              </div>
            </div>
            <div
              className="sheet-option"
              onClick={() => handleSelectStatus('finished')}
            >
              <div className="sheet-option-icon icon-finished">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 18 18"
                  fill="none"
                  stroke="#3B6D11"
                  strokeWidth="1.5"
                >
                  <circle cx="9" cy="9" r="7" />
                  <polyline points="6,9 8,11 12,7" />
                </svg>
              </div>
              <div>
                <div className="sheet-option-text">Finished</div>
                <div className="sheet-option-sub">Mark as already read</div>
              </div>
            </div>
            <div className="sheet-cancel" onClick={() => setShowSheet(false)}>
              Cancel
            </div>
          </div>
        </div>
      )}

      <BottomNavigation />
    </PhoneWrapper>
  )
}
