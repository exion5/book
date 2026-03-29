import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useBookStore } from '../store/bookStore'
import PhoneWrapper from '../components/PhoneWrapper'
import StatusBar from '../components/StatusBar'
import BottomNavigation from '../components/BottomNavigation'
import BookCover from '../components/BookCover'
import { ReadingStatus, UserBook } from '../types/book'
import './Library.css'

type FilterType = 'all' | ReadingStatus

export default function Library() {
  const navigate = useNavigate()
  const { library, getBooksByStatus } = useBookStore()
  const [filter, setFilter] = useState<FilterType>('all')

  const readingBooks = getBooksByStatus('reading')
  const wantBooks = getBooksByStatus('want')
  const finishedBooks = getBooksByStatus('finished')

  const currentReading = readingBooks[0]

  const filteredBooks =
    filter === 'all' ? library : getBooksByStatus(filter)

  const formatProgress = (book: UserBook) => {
    if (!book.currentPage || !book.pageCount) return null
    const percentage = Math.round((book.currentPage / book.pageCount) * 100)
    return { percentage, text: `p. ${book.currentPage} of ${book.pageCount}` }
  }

  return (
    <PhoneWrapper>
      <StatusBar />

      <div className="header">
        <div>
          <div className="header-title">My Library</div>
          <div className="header-sub">{library.length} books total</div>
        </div>
        <div className="avatar">AK</div>
      </div>

      <div className="stats-row">
        <div className="stat-pill">
          <div className="stat-num">{readingBooks.length}</div>
          <div className="stat-label">Reading</div>
        </div>
        <div className="stat-pill">
          <div className="stat-num">{wantBooks.length}</div>
          <div className="stat-label">Want to read</div>
        </div>
        <div className="stat-pill">
          <div className="stat-num">{finishedBooks.length}</div>
          <div className="stat-label">Finished</div>
        </div>
      </div>

      <div className="filter-row">
        <div
          className={`chip ${filter === 'all' ? 'active' : ''}`}
          onClick={() => setFilter('all')}
        >
          All
        </div>
        <div
          className={`chip ${filter === 'reading' ? 'active' : ''}`}
          onClick={() => setFilter('reading')}
        >
          Reading
        </div>
        <div
          className={`chip ${filter === 'want' ? 'active' : ''}`}
          onClick={() => setFilter('want')}
        >
          Want to read
        </div>
        <div
          className={`chip ${filter === 'finished' ? 'active' : ''}`}
          onClick={() => setFilter('finished')}
        >
          Finished
        </div>
      </div>

      {currentReading && (
        <div className="currently-strip">
          <div
            className="currently-card"
            onClick={() => navigate(`/book/${currentReading.id}`)}
          >
            <BookCover
              title={currentReading.title}
              imageUrl={currentReading.imageLinks?.thumbnail}
              size="small"
              colorIndex={0}
            />
            <div className="currently-info">
              <div className="currently-eyebrow">Currently reading</div>
              <div className="currently-title">{currentReading.title}</div>
              <div className="currently-author">
                {currentReading.authors.join(', ')}
              </div>
              {formatProgress(currentReading) && (
                <>
                  <div className="currently-progress-bar">
                    <div
                      className="currently-progress-fill"
                      style={{
                        width: `${formatProgress(currentReading)!.percentage}%`,
                      }}
                    ></div>
                  </div>
                  <div className="currently-progress-row">
                    <span className="currently-progress-text">
                      {formatProgress(currentReading)!.text}
                    </span>
                    <span className="currently-progress-text">
                      {formatProgress(currentReading)!.percentage}%
                    </span>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      )}

      <div className="section-header">
        <span className="section-title">
          {filter === 'all' ? 'All books' : filter}
        </span>
        <span className="section-count">{filteredBooks.length}</span>
      </div>

      <div className="books-list">
        {filteredBooks.map((book, index) => {
          const progress = formatProgress(book)
          return (
            <div
              key={book.id}
              className="book-card"
              onClick={() => navigate(`/book/${book.id}`)}
            >
              <BookCover
                title={book.title}
                imageUrl={book.imageLinks?.thumbnail}
                size="medium"
                colorIndex={index}
              />
              <div className="book-info">
                <div className="book-title">{book.title}</div>
                <div className="book-author">{book.authors.join(', ')}</div>

                {book.rating && (
                  <div className="stars">
                    {[...Array(5)].map((_, i) => (
                      <svg
                        key={i}
                        className={`star ${
                          i < book.rating! ? 'star-fill' : 'star-empty'
                        }`}
                        viewBox="0 0 12 12"
                      >
                        <polygon
                          points="6,1 7.5,4.5 11,5 8.5,7.5 9.2,11 6,9.3 2.8,11 3.5,7.5 1,5 4.5,4.5"
                          fill={i < book.rating! ? '#BA7517' : 'none'}
                          stroke={i < book.rating! ? 'none' : 'currentColor'}
                          strokeWidth="0.8"
                        />
                      </svg>
                    ))}
                  </div>
                )}

                {book.status === 'reading' && progress && (
                  <div className="progress-wrap">
                    <div className="progress-bar">
                      <div
                        className="progress-fill"
                        style={{ width: `${progress.percentage}%` }}
                      ></div>
                    </div>
                    <div className="progress-text">
                      {progress.text} · {progress.percentage}%
                    </div>
                  </div>
                )}

                {book.status === 'finished' && book.finishedDate && (
                  <span className="status-badge badge-done">
                    Finished{' '}
                    {new Date(book.finishedDate).toLocaleDateString('en-US', {
                      month: 'short',
                      year: 'numeric',
                    })}
                  </span>
                )}
                {book.status === 'want' && (
                  <span className="status-badge badge-want">Want to read</span>
                )}
                {book.status === 'reading' && !progress && (
                  <span className="status-badge badge-reading">Reading</span>
                )}
              </div>
              <div className="book-right">
                <div className="more-btn">···</div>
                {book.pageCount && (
                  <div className="pages">{book.pageCount} pp</div>
                )}
              </div>
            </div>
          )
        })}
      </div>

      {library.length === 0 && (
        <div style={{ padding: '40px 20px', textAlign: 'center' }}>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '15px' }}>
            Your library is empty. Search for books to get started!
          </p>
        </div>
      )}

      <BottomNavigation />
    </PhoneWrapper>
  )
}
