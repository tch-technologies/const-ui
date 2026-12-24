'use client'

import * as React from 'react'
import Zoom from 'react-medium-image-zoom'
import 'react-medium-image-zoom/dist/styles.css'

import { cn } from '../../utils/cn'

export interface ImageZoomProps extends React.ComponentProps<typeof Zoom> {
  /** Classes for the wrapper element around the zoomable content. */
  className?: string
}

/**
 * Click (or focus and press Enter) to view an image full screen. The overlay
 * and buttons follow the theme tokens; see the overrides in index.css.
 */
const ImageZoom = React.forwardRef<HTMLDivElement, ImageZoomProps>(
  ({ className, children, zoomMargin = 40, ...props }, ref) => (
    <div ref={ref} className={cn('group relative inline-block overflow-hidden', className)}>
      <Zoom zoomMargin={zoomMargin} {...props}>
        {children}
      </Zoom>
    </div>
  ),
)

ImageZoom.displayName = 'ImageZoom'

export { ImageZoom }
