import { describe, it, expect } from 'vitest'
import { render } from '@testing-library/react'
import StatusBar from './StatusBar'

describe('StatusBar', () => {
  it('should render time', () => {
    const { container } = render(<StatusBar />)
    const time = container.querySelector('.time')

    expect(time).toBeInTheDocument()
    expect(time).toHaveTextContent('9:41')
  })

  it('should render status icons', () => {
    const { container } = render(<StatusBar />)
    const statusIcons = container.querySelector('.status-icons')
    const svgs = statusIcons?.querySelectorAll('svg')

    expect(statusIcons).toBeInTheDocument()
    expect(svgs).toHaveLength(2)
  })

  it('should render with light variant by default', () => {
    const { container } = render(<StatusBar />)
    const statusBar = container.querySelector('.status-bar')

    expect(statusBar).not.toHaveStyle({ color: 'white' })
  })

  it('should render with dark variant', () => {
    const { container } = render(<StatusBar variant="dark" />)
    const statusBar = container.querySelector('.status-bar')

    expect(statusBar).toHaveStyle({ color: 'white' })
  })

  it('should use white color for icons in dark variant', () => {
    const { container } = render(<StatusBar variant="dark" />)
    const rects = container.querySelectorAll('rect')

    // Check that at least one rect has white fill
    const hasWhiteFill = Array.from(rects).some((rect) =>
      rect.getAttribute('fill')?.includes('white')
    )
    expect(hasWhiteFill).toBe(true)
  })
})
