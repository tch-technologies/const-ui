import * as ProgressPrimitive from '@radix-ui/react-progress'
import { cva, type VariantProps } from 'class-variance-authority'
import * as React from 'react'

import { cn } from '../../utils/cn'

const progressVariants = cva('', {
  variants: {
    variant: {
      bar: 'h-4 w-full overflow-hidden rounded-full bg-secondary',
      circle: 'relative flex items-center justify-center',
      box: 'flex w-full gap-1',
    },
  },
  defaultVariants: {
    variant: 'bar',
  },
})

export interface ProgressProps
  extends
    React.ComponentPropsWithoutRef<typeof ProgressPrimitive.Root>,
    VariantProps<typeof progressVariants> {
  indicatorClassName?: string
  circleSize?: number
  circleStrokeWidth?: number
  boxCount?: number
}

const Progress = React.forwardRef<React.ElementRef<typeof ProgressPrimitive.Root>, ProgressProps>(
  (
    {
      className,
      value,
      max = 100,
      variant = 'bar',
      indicatorClassName,
      circleSize = 64,
      circleStrokeWidth = 8,
      boxCount = 10,
      style,
      ...props
    },
    ref,
  ) => {
    // Radix reads `value` and `max` to set aria-valuenow / aria-valuemax and
    // data-state, so both must reach the Root. Out-of-range values are clamped
    // (Radix treats them as indeterminate and the bar would overflow).
    const safeMax = max > 0 ? max : 100
    const clamped = value == null ? null : Math.min(Math.max(value, 0), safeMax)
    const percent = clamped == null ? 0 : (clamped / safeMax) * 100
    const rootProps = { ref, value: clamped, max: safeMax, ...props }

    if (variant === 'circle') {
      const radius = (circleSize - circleStrokeWidth) / 2
      const circumference = radius * 2 * Math.PI
      const offset = circumference - (percent / 100) * circumference

      return (
        <ProgressPrimitive.Root
          {...rootProps}
          className={cn(progressVariants({ variant }), className)}
          style={{ width: circleSize, height: circleSize, ...style }}
        >
          <svg
            width={circleSize}
            height={circleSize}
            className="rotate-[-90deg]"
            aria-hidden="true"
          >
            <circle
              className="stroke-secondary"
              strokeWidth={circleStrokeWidth}
              fill="transparent"
              r={radius}
              cx={circleSize / 2}
              cy={circleSize / 2}
            />
            <circle
              className={cn(
                'stroke-primary transition-all duration-500 ease-in-out motion-reduce:transition-none',
                indicatorClassName,
              )}
              strokeWidth={circleStrokeWidth}
              strokeDasharray={circumference}
              strokeDashoffset={offset}
              strokeLinecap="round"
              fill="transparent"
              r={radius}
              cx={circleSize / 2}
              cy={circleSize / 2}
            />
          </svg>
        </ProgressPrimitive.Root>
      )
    }

    if (variant === 'box') {
      const filledBoxes = Math.round((percent / 100) * boxCount)

      return (
        <ProgressPrimitive.Root
          {...rootProps}
          className={cn(progressVariants({ variant }), className)}
          {...(style && { style })}
        >
          {Array.from({ length: boxCount }).map((_, i) => (
            <div
              key={i}
              aria-hidden="true"
              className={cn(
                'h-4 flex-1 rounded-sm transition-colors duration-300 motion-reduce:transition-none',
                i < filledBoxes ? 'bg-primary' : 'bg-secondary',
                indicatorClassName && i < filledBoxes ? indicatorClassName : '',
              )}
            />
          ))}
        </ProgressPrimitive.Root>
      )
    }

    // Default bar variant
    return (
      <ProgressPrimitive.Root
        {...rootProps}
        className={cn(progressVariants({ variant }), className)}
        {...(style && { style })}
      >
        <ProgressPrimitive.Indicator
          className={cn(
            'h-full w-full flex-1 bg-primary transition-transform motion-reduce:transition-none',
            indicatorClassName,
          )}
          style={{ transform: `translateX(-${100 - percent}%)` }}
        />
      </ProgressPrimitive.Root>
    )
  },
)
Progress.displayName = ProgressPrimitive.Root.displayName

export { Progress, progressVariants }
