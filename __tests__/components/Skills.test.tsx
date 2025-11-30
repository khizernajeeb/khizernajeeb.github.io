import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import Skills from '@/components/Skills'

describe('Skills', () => {
  it('renders the skills heading', () => {
    render(<Skills />)
    expect(screen.getByText('Skills & Technologies')).toBeDefined()
  })

  it('renders skill categories', () => {
    render(<Skills />)
    expect(screen.getByText('Frontend')).toBeDefined()
    expect(screen.getByText('Backend')).toBeDefined()
    expect(screen.getByText('Tools')).toBeDefined()
  })
})

