import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useBookStore } from '../store/bookStore'
import PhoneWrapper from '../components/PhoneWrapper'
import StatusBar from '../components/StatusBar'
import BottomNavigation from '../components/BottomNavigation'
import { ReadingStatus } from '../types/book'
import './BookDetail.css'

export default function BookDetail() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { getBookById, updateBookStatus, updateBookRating, updateBookReview } = useBookStore()

  const book = id ? getBookById(id) : null

  const [isEditingReview, setIsEditingReview] = useState(false)
  const [reviewText, setReviewText] = useState('')

  if (!book) {
    return (
      <PhoneWrapper>
        <StatusBar />
        <div style={{ padding: '40px 20px', textAlign: 'center' }}>
          <p style={{ color: 'var(--color-text-secondary)' }}>Book not found</p>
        </div>
        <BottomNavigation />
      </PhoneWrapper>
    )
  }

  const handleStatusChange = (status: ReadingStatus) => {
    updateBookStatus(book.id, status)
  }

  const handleRatingChange = (rating: number) => {
    updateBookRating(book.id, rating)
  }

  const handleEditReview = () => {
    setReviewText(book?.review || '')
    setIsEditingReview(true)
  }

  const handleSaveReview = () => {
    if (book && reviewText.trim()) {
      updateBookReview(book.id, reviewText.trim())
      setIsEditingReview(false)
      setReviewText('')
    }
  }

  const handleCancelReview = () => {
    setIsEditingReview(false)
    setReviewText('')
  }

  return (
    <PhoneWrapper>
      <div className="hero">
        <StatusBar variant="dark" />
        <div className="back-btn" onClick={() => navigate(-1)}>
          <svg
            width="10"
            height="16"
            viewBox="0 0 10 16"
            fill="none"
            stroke="white"
            strokeWidth="2"
          >
            <polyline points="8,2 2,8 8,14" />
          </svg>
        </div>
        <div className="share-btn">
          <svg
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            stroke="white"
            strokeWidth="1.5"
          >
            <circle cx="13" cy="3" r="2" />
            <circle cx="3" cy="8" r="2" />
            <circle cx="13" cy="13" r="2" />
            <line x1="5" y1="7" x2="11" y2="4" />
            <line x1="5" y1="9" x2="11" y2="12" />
          </svg>
        </div>
        <div className="cover-3d">
          {book.imageLinks?.thumbnail ? (
            <img
              src={book.imageLinks.thumbnail.replace('http:', 'https:')}
              alt={book.title}
              className="cover-3d-img"
            />
          ) : (
            <>
              <div className="cover-3d-spine"></div>
              <div className="cover-3d-pattern"></div>
              <div className="cover-3d-highlight"></div>
              <div className="cover-3d-text">
                <div className="cover-3d-title-text">
                  {book.title.split(' ').slice(0, 3).join(' ')}
                </div>
              </div>
            </>
          )}
        </div>
        <div className="hero-overlay"></div>
      </div>

      <div className="content">
        <div className="title-block">
          <div className="book-title">{book.title}</div>
          <div className="book-author">{book.authors.join(', ')}</div>
        </div>

        <div className="status-row">
          <div className="status-selector">
            <div
              className={`status-opt ${book.status === 'want' ? 'active' : ''}`}
              onClick={() => handleStatusChange('want')}
            >
              Want to read
            </div>
            <div
              className={`status-opt ${book.status === 'reading' ? 'active' : ''}`}
              onClick={() => handleStatusChange('reading')}
            >
              Reading
            </div>
            <div
              className={`status-opt ${book.status === 'finished' ? 'active' : ''}`}
              onClick={() => handleStatusChange('finished')}
            >
              Finished
            </div>
          </div>
        </div>

        <div className="rating-block">
          <div className="rating-label">Your rating</div>
          <div className="stars-large">
            {[1, 2, 3, 4, 5].map((star) => (
              <svg
                key={star}
                className="star-lg"
                viewBox="0 0 28 28"
                onClick={() => handleRatingChange(star)}
                style={{ cursor: 'pointer' }}
              >
                <polygon
                  points="14,2 17.5,10.5 26,11.5 19.5,17.5 21.5,26 14,21.7 6.5,26 8.5,17.5 2,11.5 10.5,10.5"
                  fill={book.rating && star <= book.rating ? '#BA7517' : 'none'}
                  stroke={
                    book.rating && star <= book.rating ? 'none' : 'currentColor'
                  }
                  strokeWidth="1.5"
                />
              </svg>
            ))}
          </div>
          {book.rating && book.finishedDate && (
            <div className="rating-caption">
              {book.rating}.0 · Finished{' '}
              {new Date(book.finishedDate).toLocaleDateString('en-US', {
                month: 'short',
                day: 'numeric',
                year: 'numeric',
              })}
            </div>
          )}
          {!book.rating && <div className="rating-caption">Tap to rate</div>}
        </div>

        <div className="divider"></div>

        <div className="meta-grid">
          {book.pageCount && (
            <div className="meta-item">
              <div className="meta-label">Pages</div>
              <div className="meta-value">{book.pageCount}</div>
            </div>
          )}
          {book.publishedDate && (
            <div className="meta-item">
              <div className="meta-label">Published</div>
              <div className="meta-value">
                {book.publishedDate.split('-')[0]}
              </div>
            </div>
          )}
          {book.categories && book.categories[0] && (
            <div className="meta-item">
              <div className="meta-label">Genre</div>
              <div className="meta-value">{book.categories[0]}</div>
            </div>
          )}
          {book.publisher && (
            <div className="meta-item">
              <div className="meta-label">Publisher</div>
              <div className="meta-value">
                {book.publisher.length > 15
                  ? book.publisher.slice(0, 15) + '...'
                  : book.publisher}
              </div>
            </div>
          )}
        </div>

        {book.description && (
          <>
            <div className="section-label">About</div>
            <div className="description">
              {book.description.slice(0, 200)}
              {book.description.length > 200 && '... '}
              {book.description.length > 200 && (
                <span className="read-more">more</span>
              )}
            </div>
          </>
        )}

        {isEditingReview ? (
          <div className="review-box review-edit-mode">
            <div className="review-header">
              <div className="review-label">
                {book.review ? 'Edit review' : 'Add a review'}
              </div>
            </div>
            <textarea
              className="review-textarea"
              placeholder="Write your thoughts about this book..."
              value={reviewText}
              onChange={(e) => setReviewText(e.target.value)}
              autoFocus
              rows={6}
            />
            <div className="review-actions">
              <button className="review-btn cancel" onClick={handleCancelReview}>
                Cancel
              </button>
              <button
                className="review-btn save"
                onClick={handleSaveReview}
                disabled={!reviewText.trim()}
              >
                Save
              </button>
            </div>
          </div>
        ) : (
          <>
            {book.review && (
              <div className="review-box">
                <div className="review-header">
                  <div className="review-label">My review</div>
                  <div className="review-edit" onClick={handleEditReview}>
                    Edit
                  </div>
                </div>
                <div className="review-text">{book.review}</div>
              </div>
            )}

            {!book.review && book.status === 'finished' && (
              <div
                className="review-box"
                style={{ cursor: 'pointer' }}
                onClick={handleEditReview}
              >
                <div className="review-header">
                  <div className="review-label">Add a review</div>
                </div>
                <div className="review-text" style={{ fontStyle: 'italic' }}>
                  Tap to write your thoughts about this book...
                </div>
              </div>
            )}
          </>
        )}

        <div className="action-row">
          <div className="action-btn">
            <svg
              width="14"
              height="14"
              viewBox="0 0 14 14"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
            >
              <path d="M7 1l1.5 3.5L12 5l-2.5 2.5.6 3.5L7 9.2 3.9 11l.6-3.5L2 5l3.5-.5Z" />
            </svg>
            Edit rating
          </div>
          <div className="action-btn primary">
            <svg
              width="14"
              height="14"
              viewBox="0 0 14 14"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
            >
              <circle cx="11" cy="3" r="1.5" />
              <circle cx="3" cy="7" r="1.5" />
              <circle cx="11" cy="11" r="1.5" />
              <line x1="4.5" y1="6.2" x2="9.5" y2="4" />
              <line x1="4.5" y1="7.8" x2="9.5" y2="10" />
            </svg>
            Share book
          </div>
        </div>
      </div>

      <BottomNavigation />
    </PhoneWrapper>
  )
}
