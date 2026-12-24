import { withThemeByClassName } from '@storybook/addon-themes'
import type { Decorator, Preview } from '@storybook/react'
import * as React from 'react'

import theme from './theme'
import '@const-ui/react/dist/index.css' // The compiled CSS from the UI package

/**
 * Docs pages draw every story on Storybook's own light page. Wrapping each
 * story in the library's background and text colour means a story viewed in
 * dark mode shows on a dark surface instead of light text on a white page.
 */
const withThemeSurface: Decorator = (Story) => (
  <div
    style={{
      background: 'hsl(var(--background))',
      color: 'hsl(var(--foreground))',
      padding: '1.5rem',
      borderRadius: '0.5rem',
    }}
  >
    <Story />
  </div>
)

const preview: Preview = {
  parameters: {
    actions: { argTypesRegex: '^on[A-Z].*' },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    docs: {
      theme,
    },
    // Colours come from the theme toggle; Storybook's backgrounds tool would
    // paint over them.
    backgrounds: { disable: true },
  },
  decorators: [
    withThemeSurface,
    // Puts the `dark` class on <html>, where the library's tokens look for it.
    // Being on <html> it also reaches portalled content (dialogs, popovers).
    withThemeByClassName({
      themes: { light: '', dark: 'dark' },
      defaultTheme: 'light',
    }),
  ],
}

export default preview
