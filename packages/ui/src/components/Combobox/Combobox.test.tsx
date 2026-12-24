import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'

import { Combobox } from './Combobox'

describe('Combobox Component', () => {
  const options = [
    { value: 'apple', label: 'Apple' },
    { value: 'banana', label: 'Banana' },
  ]

  it('renders and selects an option', async () => {
    const user = userEvent.setup()
    const onChange = vi.fn()

    render(
      <Combobox options={options} value="" onChange={onChange} placeholder="Select fruit..." />,
    )

    // Trigger should have placeholder text
    const trigger = screen.getByRole('combobox')
    expect(trigger).toHaveTextContent('Select fruit...')

    // Click to open
    await user.click(trigger)

    // Options should be visible
    const appleOption = screen.getByText('Apple')
    expect(appleOption).toBeInTheDocument()

    // Click option
    await user.click(appleOption)

    // OnChange should be called
    expect(onChange).toHaveBeenCalledWith('apple')
  })
})

describe('Combobox search', () => {
  it('matches on the label, not only the value', async () => {
    const user = userEvent.setup()
    render(
      <Combobox
        options={[
          { value: 'fr', label: 'France' },
          { value: 'de', label: 'Germany' },
        ]}
        placeholder="Pick a country"
        searchPlaceholder="Search countries"
      />,
    )

    await user.click(screen.getByRole('combobox'))
    await user.type(screen.getByPlaceholderText('Search countries'), 'Germany')

    expect(screen.getByText('Germany')).toBeInTheDocument()
    expect(screen.queryByText('France')).not.toBeInTheDocument()
  })
})
