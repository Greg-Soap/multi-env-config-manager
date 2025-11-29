/**
 * A reusable tooltip component built on top of shadcn/ui Tooltip.
 * Provides a simple wrapper around the default Tooltip component.
 *
 * @example
 * ```tsx
 * <BaseTooltip content="This is a helpful tooltip" side="top">
 *   <Button>Hover me</Button>
 * </BaseTooltip>
 * ```
 */
import type React from 'react'
import { Tooltip, TooltipContent, TooltipTrigger } from '../ui/tooltip'

interface BaseTooltipProps {
  /** Content to display in the tooltip */
  content: React.ReactNode
  /** Element that triggers the tooltip on hover */
  children: React.ReactNode
  /** Position of the tooltip relative to the trigger element */
  side?: 'top' | 'right' | 'bottom' | 'left'
  /** Additional CSS classes for the tooltip content */
  className?: string
}

function BaseTooltip({
  content,
  children,
  side = 'top',
  className,
}: BaseTooltipProps) {
  return (
    <Tooltip>
      <TooltipTrigger asChild>{children}</TooltipTrigger>
      <TooltipContent side={side} className={className}>
        {content}
      </TooltipContent>
    </Tooltip>
  )
}

export default BaseTooltip
