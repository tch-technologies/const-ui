'use client'

import * as TabsPrimitive from '@radix-ui/react-tabs'
import { cva, type VariantProps } from 'class-variance-authority'
import * as React from 'react'

import { cn } from '../../utils/cn'

type TabsVariant = VariantProps<typeof tabsListVariants>['variant']

const TabsContext = React.createContext<{ variant?: TabsVariant }>({})

export interface TabsProps extends React.ComponentPropsWithoutRef<typeof TabsPrimitive.Root> {
  /**
   * Visual style shared by every `TabsList`, `TabsTrigger` and `TabsContent`
   * inside. Each of them can still override it with its own `variant`.
   */
  variant?: TabsVariant
}

const Tabs = React.forwardRef<React.ElementRef<typeof TabsPrimitive.Root>, TabsProps>(
  ({ variant, ...props }, ref) => {
    const context = React.useMemo(() => ({ variant }), [variant])
    return (
      <TabsContext.Provider value={context}>
        <TabsPrimitive.Root ref={ref} {...props} />
      </TabsContext.Provider>
    )
  },
)
Tabs.displayName = TabsPrimitive.Root.displayName

const tabsListVariants = cva(
  'inline-flex items-center justify-center rounded-lg bg-muted p-1 text-muted-foreground',
  {
    variants: {
      variant: {
        default: '',
        underline: 'w-full justify-start rounded-none border-b bg-transparent p-0',
        // The side padding keeps the concave corners of an active first or last
        // tab on the panel's flat edge instead of hanging past its rounded corner.
        curved:
          'w-full items-end justify-start gap-0 rounded-none bg-transparent p-0 px-[calc(var(--tab-corner-radius)+0.75rem)]',
        // pr-7 leaves room for the last tab's curved edge, which hangs outside it.
        folder: 'w-full items-end justify-start gap-0 rounded-none bg-transparent p-0 pr-7',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  },
)

const TabsList = React.forwardRef<
  React.ElementRef<typeof TabsPrimitive.List>,
  React.ComponentPropsWithoutRef<typeof TabsPrimitive.List> & VariantProps<typeof tabsListVariants>
>(({ className, variant, ...props }, ref) => {
  const context = React.useContext(TabsContext)
  return (
    <TabsPrimitive.List
      ref={ref}
      className={cn(tabsListVariants({ variant: variant || context.variant }), className)}
      {...props}
    />
  )
})
TabsList.displayName = TabsPrimitive.List.displayName

const tabsTriggerVariants = cva(
  'inline-flex items-center justify-center whitespace-nowrap px-3 py-1.5 text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50',
  {
    variants: {
      variant: {
        default:
          'rounded-md hover:text-foreground data-[state=active]:bg-background data-[state=active]:text-foreground data-[state=active]:shadow-sm',
        underline:
          '-mb-px rounded-none border-b-2 border-transparent bg-transparent px-4 py-2 hover:text-foreground data-[state=active]:border-primary data-[state=active]:text-foreground',
        curved: [
          'tabs-trigger-curved relative h-12 gap-2 rounded-b-none rounded-t-[var(--tab-corner-radius)] bg-transparent px-6 py-0 [&_svg]:size-4 [&_svg]:shrink-0',
          'text-foreground/70 hover:text-foreground',
          'data-[state=active]:z-10 data-[state=active]:bg-[hsl(var(--tab-curved-bg))] data-[state=active]:text-[hsl(var(--tab-curved-fg))]',
        ],
        folder: [
          // Colours, outline and the curved edge come from .tabs-trigger-folder in
          // index.css. Every tab after the first starts under the curved edge of
          // the one before it, hence the wider left padding.
          'tabs-trigger-folder relative isolate h-11 min-w-[6.5rem] gap-2 rounded-none rounded-tl-lg py-0 pl-5 pr-3 [&:not(:first-child)]:pl-11 [&_svg]:size-4 [&_svg]:shrink-0',
          // The active tab is not raised: tabs keep their overlap when selected.
          'text-[hsl(var(--tab-folder-fg))] data-[state=active]:text-[hsl(var(--tab-folder-active-fg))]',
          // Raise a focused tab so its ring is not hidden under its neighbours.
          'focus-visible:z-30',
        ],
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  },
)

const TabsTrigger = React.forwardRef<
  React.ElementRef<typeof TabsPrimitive.Trigger>,
  React.ComponentPropsWithoutRef<typeof TabsPrimitive.Trigger> &
    VariantProps<typeof tabsTriggerVariants>
>(({ className, variant, ...props }, ref) => {
  const context = React.useContext(TabsContext)
  return (
    <TabsPrimitive.Trigger
      ref={ref}
      className={cn(tabsTriggerVariants({ variant: variant || context.variant }), className)}
      {...props}
    />
  )
})
TabsTrigger.displayName = TabsPrimitive.Trigger.displayName

const tabsContentVariants = cva(
  'mt-2 ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2',
  {
    variants: {
      variant: {
        default: '',
        underline: '',
        // -mt-px tucks the panel under the tab so no hairline shows between them.
        curved:
          '-mt-px min-h-[100px] rounded-xl bg-[hsl(var(--tab-curved-bg))] p-8 text-[hsl(var(--tab-curved-fg))] shadow-lg',
        folder:
          // z-0 keeps the panel behind every tab; inactive tabs redraw its top edge.
          'relative z-0 -mt-px rounded-xl rounded-tl-none border border-[hsl(var(--tab-folder-active-edge))] bg-[hsl(var(--tab-folder-active-bg))] p-8 text-[hsl(var(--tab-folder-active-fg))] shadow-[0_16px_32px_-16px_rgb(0_0_0/0.3)]',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  },
)

const TabsContent = React.forwardRef<
  React.ElementRef<typeof TabsPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof TabsPrimitive.Content> &
    VariantProps<typeof tabsContentVariants>
>(({ className, variant, ...props }, ref) => {
  const context = React.useContext(TabsContext)
  return (
    <TabsPrimitive.Content
      ref={ref}
      className={cn(tabsContentVariants({ variant: variant || context.variant }), className)}
      {...props}
    />
  )
})
TabsContent.displayName = TabsPrimitive.Content.displayName

export {
  Tabs,
  TabsList,
  TabsTrigger,
  TabsContent,
  tabsListVariants,
  tabsTriggerVariants,
  tabsContentVariants,
}
