import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import Projects from '@/components/Projects'

describe('Projects', () => {
  it('renders the projects heading', () => {
    render(<Projects />)
    expect(screen.getByText('My Projects')).toBeDefined()
  })

  it('renders at least one project', () => {
    render(<Projects />)
    expect(screen.getByText('E-Commerce Platform')).toBeDefined()
  })
})

