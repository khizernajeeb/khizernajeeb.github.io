import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import Footer from '@/components/Footer'

describe('Footer', () => {
  it('renders the copyright text', () => {
    render(<Footer />)
    expect(screen.getByText(/All rights reserved/i)).toBeDefined()
  })

  it('renders social media links', () => {
    render(<Footer />)
    expect(screen.getByText('GitHub')).toBeDefined()
    expect(screen.getByText('LinkedIn')).toBeDefined()
    expect(screen.getByText('Twitter')).toBeDefined()
  })
})

