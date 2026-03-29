import { useState } from 'react'

interface BookCoverProps {
  title: string
  imageUrl?: string
  size?: 'small' | 'medium' | 'large'
  colorIndex?: number
}

export default function BookCover({
  title,
  imageUrl,
  size = 'medium',
  colorIndex = 0,
}: BookCoverProps) {
  const [imageError, setImageError] = useState(false)
  const [imageLoaded, setImageLoaded] = useState(false)

  const colors = ['cover-a', 'cover-b', 'cover-c', 'cover-d', 'cover-e']
  const colorClass = colors[colorIndex % colors.length]

  const sizeClasses = {
    small: 'book-cover-sm',
    medium: 'book-cover',
    large: 'book-cover-lg',
  }

  const shouldShowImage = imageUrl && !imageError

  // Get shortened title for fallback
  const shortTitle = title.split(' ').slice(0, 2).join(' ')

  return (
    <div className={`${sizeClasses[size]} ${colorClass}`}>
      {shouldShowImage && (
        <img
          src={imageUrl}
          alt={title}
          className={`book-cover-img ${imageLoaded ? 'loaded' : ''}`}
          onLoad={() => setImageLoaded(true)}
          onError={() => setImageError(true)}
          loading="lazy"
        />
      )}
      {!shouldShowImage && (
        <>
          <div className="cover-spine"></div>
          <div className="cover-title">{shortTitle}</div>
        </>
      )}
    </div>
  )
}
