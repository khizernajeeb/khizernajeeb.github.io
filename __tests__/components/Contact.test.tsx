import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import Contact from '@/components/Contact'

describe('Contact', () => {
  it('renders the contact heading', () => {
    render(<Contact />)
    expect(screen.getByText('Get In Touch')).toBeDefined()
  })

  it('renders the contact form', () => {
    render(<Contact />)
    expect(screen.getByLabelText('Name')).toBeDefined()
    expect(screen.getByLabelText('Email')).toBeDefined()
    expect(screen.getByLabelText('Message')).toBeDefined()
    expect(screen.getByText('Send Message')).toBeDefined()
  })
})

