/**
 * A reusable modal component built on top of shadcn/ui Dialog.
 * Provides a simple wrapper around the default Dialog component.
 *
 * @example
 * ```tsx
 * <BaseModal
 *   open={isOpen}
 *   onClose={() => setIsOpen(false)}
 *   title="Modal Title"
 *   description="Modal description"
 * >
 *   <div>Modal content goes here</div>
 * </BaseModal>
 * ```
 */
import type { ReactNode } from 'react'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '../ui/dialog'
import { cn } from '@/lib/utils'

interface BaseModalProps {
  /** Modal content */
  children: ReactNode
  /** Controlled open state */
  open?: boolean
  /** Callback when modal closes */
  onClose?: (open: boolean) => void
  /** Modal title */
  title?: string
  /** Modal description */
  description?: string
  /** Footer content (usually buttons) */
  footerContent?: ReactNode
  /** Additional CSS classes for the modal */
  className?: string
  /** Additional CSS classes for the content */
  contentClassName?: string
  /** Modal size variant */
  size?: "small" | "medium" | "large" | "full"
  /** Whether to show footer (deprecated, use footerContent instead) */
  hasFooter?: boolean
}

/** Available modal size options */
const sizeClasses = {
  small: 'sm:max-w-[415px]',
  medium: 'sm:max-w-[600px]',
  large: 'sm:max-w-[768px]',
  full: 'h-full sm:overflow-y-auto w-full max-w-full',
}

/**
 * Base modal component that provides a simple wrapper around shadcn/ui Dialog.
 */
function BaseModal({
  children,
  open,
  onClose,
  title,
  description,
  footerContent,
  className,
  contentClassName,
  size = 'small',
  hasFooter = false,
}: BaseModalProps) {
  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className={cn(sizeClasses[size], contentClassName)}>
        {(title || description) && (
          <DialogHeader className={className}>
            {title && <DialogTitle>{title}</DialogTitle>}
            {description && <DialogDescription>{description}</DialogDescription>}
          </DialogHeader>
        )}
        {children}
        {(footerContent || hasFooter) && <DialogFooter>{footerContent}</DialogFooter>}
      </DialogContent>
    </Dialog>
  )
}

export default BaseModal
