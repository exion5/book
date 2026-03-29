import { useNavigate, useLocation } from 'react-router-dom'

export default function BottomNavigation() {
  const navigate = useNavigate()
  const location = useLocation()

  const isActive = (path: string) => {
    if (path === '/' && location.pathname === '/') return true
    if (path !== '/' && location.pathname.startsWith(path)) return true
    return false
  }

  return (
    <div className="tab-bar">
      <div
        className={`tab-item ${isActive('/') ? 'active' : ''}`}
        onClick={() => navigate('/')}
      >
        <div className="tab-dot"></div>
        <svg
          className="tab-icon"
          width="22"
          height="22"
          viewBox="0 0 22 22"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        >
          <rect x="3" y="3" width="6" height="8" rx="1" />
          <rect x="3" y="13" width="6" height="6" rx="1" />
          <rect x="13" y="3" width="6" height="6" rx="1" />
          <rect x="13" y="11" width="6" height="8" rx="1" />
        </svg>
        <span className="tab-label">Library</span>
      </div>
      <div
        className={`tab-item ${isActive('/search') ? 'active' : ''}`}
        onClick={() => navigate('/search')}
      >
        <div className="tab-dot"></div>
        <svg
          className="tab-icon"
          width="22"
          height="22"
          viewBox="0 0 22 22"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        >
          <circle cx="10" cy="10" r="6" />
          <line x1="14.5" y1="14.5" x2="19" y2="19" />
        </svg>
        <span className="tab-label">Search</span>
      </div>
      <div
        className={`tab-item ${isActive('/profile') ? 'active' : ''}`}
        onClick={() => navigate('/profile')}
      >
        <div className="tab-dot"></div>
        <svg
          className="tab-icon"
          width="22"
          height="22"
          viewBox="0 0 22 22"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        >
          <circle cx="11" cy="8" r="4" />
          <path d="M3 19c0-4 3.6-7 8-7s8 3 8 7" />
        </svg>
        <span className="tab-label">Profile</span>
      </div>
    </div>
  )
}
