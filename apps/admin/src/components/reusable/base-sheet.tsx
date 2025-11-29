/**
 * A reusable sheet component built on top of shadcn/ui Sheet.
 * Provides a simple wrapper around the default Sheet component.
 *
 * @example
 * ```tsx
 * <BaseSheet
 *   trigger={<Button>Open Sheet</Button>}
 *   title="Sheet Title"
 *   description="Sheet description"
 *   side="right"
 * >
 *   <div>Sheet content goes here</div>
 * </BaseSheet>
 * ```
 */
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  SheetFooter,
} from '@/components/ui/sheet'
import type { ReactNode } from 'react'

interface BaseSheetProps {
  /** Controlled open state */
  open?: boolean
  /** Callback when sheet state changes */
  setOpen?: (open: boolean) => void
  /** Position of the sheet relative to the viewport */
  side?: 'top' | 'right' | 'bottom' | 'left'
  /** Trigger element that opens the sheet */
  trigger?: ReactNode
  /** Sheet title */
  title?: string
  /** Sheet description */
  description?: string
  /** Sheet content */
  children: ReactNode
  /** Footer content */
  footerContent?: ReactNode
  /** Additional CSS classes for the content */
  className?: string
}

export default function BaseSheet({
  open,
  setOpen,
  side = 'right',
  trigger,
  title,
  description,
  children,
  footerContent,
  className,
}: BaseSheetProps) {
  return (
    <Sheet open={open} onOpenChange={setOpen}>
      {trigger && <SheetTrigger asChild>{trigger}</SheetTrigger>}
      <SheetContent side={side} className={className}>
        {(title || description) && (
          <SheetHeader>
            {title && <SheetTitle>{title}</SheetTitle>}
            {description && <SheetDescription>{description}</SheetDescription>}
          </SheetHeader>
        )}
        {children}
        {footerContent && <SheetFooter>{footerContent}</SheetFooter>}
      </SheetContent>
    </Sheet>
  )
}
