import { useState } from 'react'
import { useBookStore } from '../store/bookStore'
import PhoneWrapper from '../components/PhoneWrapper'
import StatusBar from '../components/StatusBar'
import BottomNavigation from '../components/BottomNavigation'
import './Profile.css'

export default function Profile() {
  const { library, getBooksByStatus } = useBookStore()
  const [showGoalEditor, setShowGoalEditor] = useState(false)
  const [yearlyGoal, setYearlyGoal] = useState(24)

  const readingBooks = getBooksByStatus('reading')
  const finishedBooks = getBooksByStatus('finished')
  const finishedThisYear = finishedBooks.filter((book) => {
    if (!book.finishedDate) return false
    const finishedYear = new Date(book.finishedDate).getFullYear()
    return finishedYear === new Date().getFullYear()
  })

  const totalPages = library.reduce((sum, book) => sum + (book.pageCount || 0), 0)
  const averageRating =
    finishedBooks.filter((b) => b.rating).length > 0
      ? (
          finishedBooks.reduce((sum, b) => sum + (b.rating || 0), 0) /
          finishedBooks.filter((b) => b.rating).length
        ).toFixed(1)
      : '0.0'

  const currentStreak = readingBooks.length > 0 ? 7 : 0

  return (
    <PhoneWrapper>
      <StatusBar />

      <div className="profile-header">
        <div className="profile-avatar">JX</div>
        <div className="profile-name">Jessie</div>
        <div className="profile-tagline">Book lover & reader</div>
      </div>

      <div className="profile-content">
        {/* Reading Stats */}
        <div className="profile-section">
          <div className="profile-section-title">Reading Stats</div>
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-icon">📚</div>
              <div className="stat-value">{library.length}</div>
              <div className="stat-label">Total Books</div>
            </div>
            <div className="stat-card">
              <div className="stat-icon">✅</div>
              <div className="stat-value">{finishedBooks.length}</div>
              <div className="stat-label">Finished</div>
            </div>
            <div className="stat-card">
              <div className="stat-icon">📖</div>
              <div className="stat-value">{readingBooks.length}</div>
              <div className="stat-label">Reading</div>
            </div>
            <div className="stat-card">
              <div className="stat-icon">⭐</div>
              <div className="stat-value">{averageRating}</div>
              <div className="stat-label">Avg Rating</div>
            </div>
          </div>
        </div>

        {/* 2026 Goal */}
        <div className="profile-section">
          <div className="profile-section-header">
            <div className="profile-section-title">2026 Reading Goal</div>
            <button className="edit-goal-btn" onClick={() => setShowGoalEditor(true)}>
              Edit
            </button>
          </div>
          <div className="goal-card">
            <div className="goal-progress-ring">
              <svg viewBox="0 0 120 120" className="progress-ring">
                <circle
                  cx="60"
                  cy="60"
                  r="54"
                  fill="none"
                  stroke="var(--color-border-tertiary)"
                  strokeWidth="8"
                />
                <circle
                  cx="60"
                  cy="60"
                  r="54"
                  fill="none"
                  stroke="var(--color-accent)"
                  strokeWidth="8"
                  strokeDasharray={`${(finishedThisYear.length / yearlyGoal) * 339} 339`}
                  strokeDashoffset="0"
                  transform="rotate(-90 60 60)"
                  className="progress-circle"
                />
              </svg>
              <div className="goal-progress-text">
                <div className="goal-current">{finishedThisYear.length}</div>
                <div className="goal-total">of {yearlyGoal}</div>
              </div>
            </div>
            <div className="goal-info">
              <div className="goal-title">Books Read This Year</div>
              <div className="goal-description">
                {yearlyGoal - finishedThisYear.length > 0
                  ? `${yearlyGoal - finishedThisYear.length} more to reach your goal!`
                  : '🎉 Goal achieved!'}
              </div>
            </div>
          </div>
        </div>

        {/* Reading Insights */}
        <div className="profile-section">
          <div className="profile-section-title">Reading Insights</div>
          <div className="insight-list">
            <div className="insight-item">
              <div className="insight-icon">📄</div>
              <div className="insight-content">
                <div className="insight-label">Total Pages</div>
                <div className="insight-value">{totalPages.toLocaleString()}</div>
              </div>
            </div>
            <div className="insight-item">
              <div className="insight-icon">🔥</div>
              <div className="insight-content">
                <div className="insight-label">Current Streak</div>
                <div className="insight-value">{currentStreak} days</div>
              </div>
            </div>
            <div className="insight-item">
              <div className="insight-icon">💭</div>
              <div className="insight-content">
                <div className="insight-label">Reviews Written</div>
                <div className="insight-value">
                  {library.filter((b) => b.review).length}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Achievements */}
        <div className="profile-section">
          <div className="profile-section-title">Achievements</div>
          <div className="achievements-grid">
            <div
              className={`achievement-badge ${finishedBooks.length >= 1 ? 'unlocked' : ''}`}
            >
              <div className="achievement-icon">🎯</div>
              <div className="achievement-name">First Book</div>
            </div>
            <div
              className={`achievement-badge ${finishedBooks.length >= 5 ? 'unlocked' : ''}`}
            >
              <div className="achievement-icon">📚</div>
              <div className="achievement-name">5 Books</div>
            </div>
            <div
              className={`achievement-badge ${finishedBooks.length >= 10 ? 'unlocked' : ''}`}
            >
              <div className="achievement-icon">🏆</div>
              <div className="achievement-name">10 Books</div>
            </div>
            <div
              className={`achievement-badge ${
                library.filter((b) => b.review).length >= 5 ? 'unlocked' : ''
              }`}
            >
              <div className="achievement-icon">✍️</div>
              <div className="achievement-name">Reviewer</div>
            </div>
          </div>
        </div>

        {/* Settings */}
        <div className="profile-section">
          <div className="profile-section-title">Settings</div>
          <div className="settings-list">
            <div className="settings-item">
              <div className="settings-icon">👤</div>
              <div className="settings-label">Edit Profile</div>
              <div className="settings-arrow">›</div>
            </div>
            <div className="settings-item">
              <div className="settings-icon">🔔</div>
              <div className="settings-label">Notifications</div>
              <div className="settings-arrow">›</div>
            </div>
            <div className="settings-item">
              <div className="settings-icon">🎨</div>
              <div className="settings-label">Appearance</div>
              <div className="settings-arrow">›</div>
            </div>
            <div className="settings-item">
              <div className="settings-icon">📊</div>
              <div className="settings-label">Export Data</div>
              <div className="settings-arrow">›</div>
            </div>
          </div>
        </div>

        {/* About */}
        <div className="profile-section">
          <div className="about-app">
            <div className="app-info">Book Tracker v1.0.0</div>
            <div className="app-links">
              <a href="#" className="app-link">
                Privacy
              </a>
              {' · '}
              <a href="#" className="app-link">
                Terms
              </a>
              {' · '}
              <a href="#" className="app-link">
                Help
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Goal Editor Modal */}
      {showGoalEditor && (
        <div className="modal-overlay" onClick={() => setShowGoalEditor(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div className="modal-title">Set Reading Goal</div>
              <button className="modal-close" onClick={() => setShowGoalEditor(false)}>
                ✕
              </button>
            </div>
            <div className="modal-body">
              <div className="goal-input-label">Books to read in 2026</div>
              <input
                type="number"
                className="goal-input"
                value={yearlyGoal}
                onChange={(e) => setYearlyGoal(Number(e.target.value))}
                min="1"
                max="365"
              />
              <div className="goal-suggestions">
                <button
                  className="goal-suggestion"
                  onClick={() => setYearlyGoal(12)}
                >
                  12 books
                </button>
                <button
                  className="goal-suggestion"
                  onClick={() => setYearlyGoal(24)}
                >
                  24 books
                </button>
                <button
                  className="goal-suggestion"
                  onClick={() => setYearlyGoal(52)}
                >
                  52 books
                </button>
              </div>
            </div>
            <div className="modal-footer">
              <button
                className="modal-btn cancel"
                onClick={() => setShowGoalEditor(false)}
              >
                Cancel
              </button>
              <button
                className="modal-btn save"
                onClick={() => setShowGoalEditor(false)}
              >
                Save Goal
              </button>
            </div>
          </div>
        </div>
      )}

      <BottomNavigation />
    </PhoneWrapper>
  )
}
