import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import userEvent from '@testing-library/user-event'
import BottomNavigation from './BottomNavigation'

const renderWithRouter = (initialPath = '/') => {
  return render(
    <MemoryRouter initialEntries={[initialPath]}>
      <BottomNavigation />
    </MemoryRouter>
  )
}

describe('BottomNavigation', () => {
  it('should render all three tabs', () => {
    renderWithRouter()

    expect(screen.getByText('Library')).toBeInTheDocument()
    expect(screen.getByText('Search')).toBeInTheDocument()
    expect(screen.getByText('Profile')).toBeInTheDocument()
  })

  it('should highlight Library tab when on home page', () => {
    const { container } = renderWithRouter('/')
    const tabs = container.querySelectorAll('.tab-item')

    expect(tabs[0]).toHaveClass('active')
    expect(tabs[1]).not.toHaveClass('active')
    expect(tabs[2]).not.toHaveClass('active')
  })

  it('should highlight Search tab when on search page', () => {
    const { container } = renderWithRouter('/search')
    const tabs = container.querySelectorAll('.tab-item')

    expect(tabs[0]).not.toHaveClass('active')
    expect(tabs[1]).toHaveClass('active')
    expect(tabs[2]).not.toHaveClass('active')
  })

  it('should navigate to search when Search tab is clicked', async () => {
    const user = userEvent.setup()
    const { container } = renderWithRouter('/')

    const searchTab = container.querySelectorAll('.tab-item')[1]
    await user.click(searchTab)

    // After navigation, search tab should be active
    expect(searchTab).toHaveClass('active')
  })

  it('should navigate to home when Library tab is clicked', async () => {
    const user = userEvent.setup()
    const { container } = renderWithRouter('/search')

    const libraryTab = container.querySelectorAll('.tab-item')[0]
    await user.click(libraryTab)

    expect(libraryTab).toHaveClass('active')
  })

  it('should render tab icons', () => {
    const { container } = renderWithRouter()
    const icons = container.querySelectorAll('.tab-icon')

    expect(icons).toHaveLength(3)
  })

  it('should render tab dots', () => {
    const { container } = renderWithRouter()
    const dots = container.querySelectorAll('.tab-dot')

    expect(dots).toHaveLength(3)
  })

  it('should show active dot only for active tab', () => {
    const { container } = renderWithRouter('/')
    const dots = container.querySelectorAll('.tab-dot')

    // Active tab's dot should be visible
    expect(dots[0].parentElement).toHaveClass('active')
  })
})
