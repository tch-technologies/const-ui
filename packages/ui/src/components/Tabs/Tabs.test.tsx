import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'

import { Tabs, TabsList, TabsTrigger, TabsContent } from './Tabs'

describe('Tabs Component', () => {
  it('renders and switches tabs correctly', async () => {
    const user = userEvent.setup()

    render(
      <Tabs defaultValue="tab1">
        <TabsList>
          <TabsTrigger value="tab1">Tab 1</TabsTrigger>
          <TabsTrigger value="tab2">Tab 2</TabsTrigger>
        </TabsList>
        <TabsContent value="tab1">Content 1</TabsContent>
        <TabsContent value="tab2">Content 2</TabsContent>
      </Tabs>,
    )

    // Check initial state
    expect(screen.getByText('Content 1')).toBeInTheDocument()
    // Content 2 should not be visible (Radix hides it, but in DOM it may be present without layout, typically we check text or visibility)
    // Radix UI unmounts or hides inactive content
    const content2 = screen.queryByText('Content 2')
    expect(content2).not.toBeInTheDocument()

    // Click Tab 2
    const tab2Trigger = screen.getByRole('tab', { name: 'Tab 2' })
    await user.click(tab2Trigger)

    // Check new state
    expect(screen.getByText('Content 2')).toBeInTheDocument()
    expect(screen.queryByText('Content 1')).not.toBeInTheDocument()
  })

  it('respects disabled state on triggers', async () => {
    const user = userEvent.setup()

    render(
      <Tabs defaultValue="tab1">
        <TabsList>
          <TabsTrigger value="tab1">Tab 1</TabsTrigger>
          <TabsTrigger value="tab2" disabled>
            Tab 2
          </TabsTrigger>
        </TabsList>
        <TabsContent value="tab1">Content 1</TabsContent>
        <TabsContent value="tab2">Content 2</TabsContent>
      </Tabs>,
    )

    // Attempt to click disabled tab
    const tab2Trigger = screen.getByRole('tab', { name: 'Tab 2' })
    await user.click(tab2Trigger)

    // Should remain on Tab 1
    expect(screen.getByText('Content 1')).toBeInTheDocument()
    expect(screen.queryByText('Content 2')).not.toBeInTheDocument()
  })
})

describe('Tabs variants', () => {
  const renderTabs = (variant: 'curved' | 'folder') =>
    render(
      <Tabs defaultValue="a" variant={variant}>
        <TabsList data-testid="list">
          <TabsTrigger value="a">A</TabsTrigger>
          <TabsTrigger value="b" variant="default">
            B
          </TabsTrigger>
        </TabsList>
        <TabsContent value="a">Panel A</TabsContent>
      </Tabs>,
    )

  it('passes the variant from Tabs to its parts', () => {
    renderTabs('curved')
    expect(screen.getByRole('tab', { name: 'A' }).className).toContain('tabs-trigger-curved')
    expect(screen.getByRole('tabpanel').className).toContain('bg-[hsl(var(--tab-curved-bg))]')
    expect(screen.getByTestId('list').className).toContain('items-end')
  })

  it('lets a part override the shared variant', () => {
    renderTabs('folder')
    expect(screen.getByRole('tab', { name: 'A' }).className).toContain('tabs-trigger-folder')
    expect(screen.getByRole('tab', { name: 'B' }).className).not.toContain('tabs-trigger-folder')
  })

  it('lets className override variant padding', () => {
    render(
      <Tabs defaultValue="a" variant="curved">
        <TabsList data-testid="list" className="px-2">
          <TabsTrigger value="a">A</TabsTrigger>
        </TabsList>
      </Tabs>,
    )
    const list = screen.getByTestId('list')
    expect(list.className).toContain('px-2')
    expect(list.className).not.toContain('px-[calc(')
  })
})
