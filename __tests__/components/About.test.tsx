import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import About from '@/components/About'

describe('About', () => {
  it('renders the about heading', () => {
    render(<About />)
    expect(screen.getByText('About Me')).toBeDefined()
  })

  it('renders about content', () => {
    render(<About />)
    expect(screen.getByText(/passionate full-stack developer/i)).toBeDefined()
  })
})

