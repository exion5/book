interface StatusBarProps {
  variant?: 'light' | 'dark'
}

export default function StatusBar({ variant = 'light' }: StatusBarProps) {
  const color = variant === 'dark' ? 'white' : 'currentColor'
  const style = variant === 'dark' ? { color: 'white' } : {}

  return (
    <div className="status-bar" style={style}>
      <span className="time">9:41</span>
      <div className="status-icons">
        <svg width="16" height="11" viewBox="0 0 16 11" fill="none">
          <rect x="0" y="5" width="3" height="6" rx="0.5" fill={color} />
          <rect x="4.5" y="3" width="3" height="8" rx="0.5" fill={color} />
          <rect x="9" y="1" width="3" height="10" rx="0.5" fill={color} />
          <rect x="13.5" y="0" width="2.5" height="11" rx="0.5" fill={color} opacity="0.3" />
        </svg>
        <svg width="25" height="12" viewBox="0 0 25 12" fill="none">
          <rect
            x="0.5"
            y="0.5"
            width="21"
            height="11"
            rx="3.5"
            stroke={color}
            strokeOpacity="0.35"
          />
          <rect x="2" y="2" width="16" height="8" rx="2" fill={color} />
          <path
            d="M23 4V8C23.8 7.7 24.5 7 24.5 6C24.5 5 23.8 4.3 23 4Z"
            fill={color}
            opacity="0.4"
          />
        </svg>
      </div>
    </div>
  )
}
