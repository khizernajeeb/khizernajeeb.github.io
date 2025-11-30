import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import Hero from '@/components/Hero'

describe('Hero', () => {
  it('renders the main heading', () => {
    render(<Hero />)
    expect(screen.getByText(/Hi, I'm/i)).toBeDefined()
  })

  it('renders the call-to-action buttons', () => {
    render(<Hero />)
    expect(screen.getByText('View My Work')).toBeDefined()
    expect(screen.getByText('Contact Me')).toBeDefined()
  })
})

