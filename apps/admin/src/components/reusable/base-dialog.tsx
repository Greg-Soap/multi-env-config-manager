/**
 * A reusable dialog component built on top of shadcn/ui AlertDialog.
 * Provides a simple wrapper around the default AlertDialog component.
 *
 * @example
 * ```tsx
 * <BaseDialog
 *   trigger={<Button>Delete Item</Button>}
 *   title="Delete Confirmation"
 *   description="Are you sure you want to delete this item?"
 *   confirmText="Delete"
 *   cancelText="Cancel"
 *   onConfirm={() => handleDelete()}
 * />
 * ```
 */
import {
  AlertDialog,
  AlertDialogTrigger,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogCancel,
  AlertDialogAction,
} from '../ui/alert-dialog'
import type { ButtonProps } from '../ui/button'

interface BaseDialogProps {
  /** The trigger element that opens the dialog (usually a button) */
  trigger: React.ReactNode
  /** The title displayed in the dialog header */
  title: string
  /** The description text displayed in the dialog body */
  description: string
  /** Text for the confirm button (default: 'Confirm') */
  confirmText?: string
  /** Text for the cancel button (default: 'Cancel') */
  cancelText?: string
  /** Variant of the confirm button */
  actionVariant?: ButtonProps['variant']
  /** Callback function executed when the confirm button is clicked */
  onConfirm: () => void
}

function BaseDialog({
  trigger,
  title,
  description,
  confirmText = 'Confirm',
  cancelText = 'Cancel',
  onConfirm,
  actionVariant = 'default',
}: BaseDialogProps) {
  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>{trigger}</AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>{title}</AlertDialogTitle>
          <AlertDialogDescription>{description}</AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>{cancelText}</AlertDialogCancel>
          <AlertDialogAction onClick={onConfirm} variant={actionVariant}>
            {confirmText}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}

export default BaseDialog
