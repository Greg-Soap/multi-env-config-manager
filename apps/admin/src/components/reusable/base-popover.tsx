/**
 * A reusable popover component built on top of shadcn/ui Popover.
 * Provides a simple wrapper around the default Popover component.
 *
 * @example
 * ```tsx
 * <BasePopover
 *   trigger={<Button>Open Popover</Button>}
 *   content={
 *     <div className="p-4">
 *       <p>Popover content goes here</p>
 *     </div>
 *   }
 * />
 * ```
 */
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

interface BasePopoverProps {
  /** The trigger element that opens the popover (usually a button) */
  trigger: React.ReactNode;
  /** The content to display in the popover */
  content: React.ReactNode;
}

export function BasePopover({ trigger, content }: BasePopoverProps) {
  return (
    <Popover>
      <PopoverTrigger asChild>{trigger}</PopoverTrigger>
      <PopoverContent>{content}</PopoverContent>
    </Popover>
  );
}
