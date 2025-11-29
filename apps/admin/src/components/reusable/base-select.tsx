/**
 * A reusable select component built on top of shadcn/ui Select.
 * Provides a simple wrapper around the default Select component.
 *
 * @example
 * ```tsx
 * <BaseSelect
 *   placeholder="Select an option"
 *   items={[
 *     { value: "1", label: "Option 1" },
 *     { value: "2", label: "Option 2" }
 *   ]}
 *   value={value}
 *   onChange={(value) => setValue(value)}
 * />
 * ```
 */
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  SelectGroup,
  SelectLabel,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";
import type * as React from "react";

export interface ICustomSelectProps {
  /** Default selected value */
  defaultValue?: string;
  /** Placeholder text when no value is selected */
  placeholder?: string;
  /** Array of selectable items */
  items: { value: string; label: string }[];
  /** Controlled selected value */
  value?: string;
  /** Callback when selection changes */
  onChange?: (value: string) => void;
  /** Label text for the select group */
  label?: string;
  /** Additional CSS classes for the trigger element */
  triggerClassName?: string;
  /** Additional CSS classes for the content element */
  contentClassName?: string;
  /** Additional CSS classes for the item elements */
  itemClassName?: string;
  /** Whether the select is disabled */
  disabled?: boolean;
}

/**
 * Base select component that provides a simple wrapper around shadcn/ui Select.
 */
export function BaseSelect({
  defaultValue,
  placeholder = "Select an option",
  items,
  value,
  onChange,
  label,
  triggerClassName,
  contentClassName,
  itemClassName,
  disabled,
}: ICustomSelectProps) {
  const safeItems = Array.isArray(items)
    ? items.filter(
        (item) =>
          item && typeof item === "object" && "value" in item && "label" in item
      )
    : [];

  return (
    <Select
      value={value}
      onValueChange={onChange}
      defaultValue={defaultValue}
      disabled={disabled}
    >
      <SelectTrigger className={triggerClassName}>
        <SelectValue placeholder={placeholder} />
      </SelectTrigger>
      <SelectContent className={contentClassName}>
        <SelectGroup>
          {label && <SelectLabel>{label}</SelectLabel>}
          {safeItems.map((item) => (
            <SelectItem key={item.value} value={item.value} className={itemClassName}>
              {item.label}
            </SelectItem>
          ))}
        </SelectGroup>
      </SelectContent>
    </Select>
  );
}
