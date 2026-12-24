import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import * as React from 'react'
import { expect, test, describe, vi } from 'vitest'

import { Button } from './Button'

describe('Button', () => {
  test('renders correctly', () => {
    render(<Button>Click me</Button>)
    expect(screen.getByRole('button', { name: 'Click me' })).toBeInTheDocument()
  })

  test('applies correct variant classes', () => {
    render(<Button variant="destructive">Delete</Button>)
    const button = screen.getByRole('button', { name: 'Delete' })
    expect(button.className).toContain('bg-destructive')
  })

  test('shows spinner when isLoading', () => {
    render(<Button isLoading>Submit</Button>)
    const button = screen.getByRole('button')
    // lucide-react renders an svg
    expect(button.querySelector('svg.animate-spin')).toBeInTheDocument()
  })

  test('forwards ref correctly', () => {
    const ref = React.createRef<HTMLButtonElement>()
    render(<Button ref={ref}>Ref Button</Button>)
    expect(ref.current).toBeInstanceOf(HTMLButtonElement)
  })

  test('is disabled when isLoading', () => {
    render(<Button isLoading>Loading</Button>)
    expect(screen.getByRole('button')).toBeDisabled()
  })

  test('calls onClick handler', async () => {
    const onClick = vi.fn()
    render(<Button onClick={onClick}>Click me</Button>)
    await userEvent.click(screen.getByRole('button', { name: 'Click me' }))
    expect(onClick).toHaveBeenCalledTimes(1)
  })
})

describe('Button asChild', () => {
  test('renders the child element in place of a button', () => {
    render(
      <Button asChild>
        <a href="/docs">Docs</a>
      </Button>,
    )
    const link = screen.getByRole('link', { name: 'Docs' })
    expect(link.tagName).toBe('A')
    expect(link.className).toContain('bg-primary')
    expect(screen.queryByRole('button')).not.toBeInTheDocument()
  })

  test('keeps icons inside the child element', () => {
    render(
      <Button asChild leftIcon={<svg data-testid="left" />} rightIcon={<svg data-testid="right" />}>
        <a href="/docs">Docs</a>
      </Button>,
    )
    const link = screen.getByRole('link', { name: 'Docs' })
    expect(link).toContainElement(screen.getByTestId('left'))
    expect(link).toContainElement(screen.getByTestId('right'))
  })

  test('marks a loading button busy', () => {
    render(<Button isLoading>Save</Button>)
    expect(screen.getByRole('button')).toHaveAttribute('aria-busy', 'true')
  })
})
