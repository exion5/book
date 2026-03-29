import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import PhoneWrapper from './PhoneWrapper'

describe('PhoneWrapper', () => {
  it('should render children inside phone wrapper', () => {
    render(
      <PhoneWrapper>
        <div data-testid="test-child">Test Content</div>
      </PhoneWrapper>
    )

    const child = screen.getByTestId('test-child')
    expect(child).toBeInTheDocument()
    expect(child).toHaveTextContent('Test Content')
  })

  it('should have correct wrapper classes', () => {
    const { container } = render(
      <PhoneWrapper>
        <div>Content</div>
      </PhoneWrapper>
    )

    const phoneWrap = container.querySelector('.phone-wrap')
    const phone = container.querySelector('.phone')

    expect(phoneWrap).toBeInTheDocument()
    expect(phone).toBeInTheDocument()
  })

  it('should render multiple children', () => {
    render(
      <PhoneWrapper>
        <div data-testid="child1">Child 1</div>
        <div data-testid="child2">Child 2</div>
        <div data-testid="child3">Child 3</div>
      </PhoneWrapper>
    )

    expect(screen.getByTestId('child1')).toBeInTheDocument()
    expect(screen.getByTestId('child2')).toBeInTheDocument()
    expect(screen.getByTestId('child3')).toBeInTheDocument()
  })
})
