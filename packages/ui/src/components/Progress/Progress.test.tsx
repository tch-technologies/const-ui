import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { Progress } from './Progress'

describe('Progress Component', () => {
  it('renders standard bar progress', () => {
    render(<Progress data-testid="progress-bar" value={50} />)
    const progress = screen.getByTestId('progress-bar')
    expect(progress).toBeInTheDocument()
  })

  it('renders circle progress', () => {
    const { container } = render(<Progress variant="circle" value={50} />)
    // Should render an SVG for circle
    expect(container.querySelector('svg')).toBeInTheDocument()
  })

  it('renders box progress', () => {
    const { container } = render(<Progress variant="box" value={50} boxCount={10} />)
    // Box variant renders divs inside the root
    // Radix progress renders a div with data-state
    const root = container.firstChild
    // 10 boxes inside
    expect((root as HTMLElement).children.length).toBe(10)
  })
})

describe('Progress accessibility', () => {
  it('exposes its value to assistive technology', () => {
    render(<Progress value={40} />)
    const bar = screen.getByRole('progressbar')
    expect(bar).toHaveAttribute('aria-valuenow', '40')
    expect(bar).toHaveAttribute('aria-valuemax', '100')
    expect(bar).toHaveAttribute('data-state', 'loading')
  })

  it('honours max and clamps out-of-range values', () => {
    const { rerender } = render(<Progress value={5} max={10} />)
    expect(screen.getByRole('progressbar')).toHaveAttribute('aria-valuenow', '5')

    rerender(<Progress value={250} />)
    expect(screen.getByRole('progressbar')).toHaveAttribute('aria-valuenow', '100')
    expect(screen.getByRole('progressbar')).toHaveAttribute('data-state', 'complete')

    rerender(<Progress value={-20} />)
    expect(screen.getByRole('progressbar')).toHaveAttribute('aria-valuenow', '0')
  })

  it('keeps a caller style on the circle variant', () => {
    render(<Progress variant="circle" value={10} style={{ opacity: 0.5 }} />)
    expect(screen.getByRole('progressbar')).toHaveStyle({ opacity: '0.5', width: '64px' })
  })
})
