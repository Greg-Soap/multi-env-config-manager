/**
 * A reusable dropdown menu component built on top of shadcn/ui DropdownMenu.
 * Provides a simple wrapper around the default DropdownMenu component.
 *
 * @example
 * ```tsx
 * <BaseDropdown
 *   trigger={<Button>Menu</Button>}
 *   items={[
 *     { label: 'Profile', onClick: () => handleProfile() },
 *     { label: 'Settings', onClick: () => handleSettings() },
 *     { label: 'Logout', onClick: () => handleLogout() }
 *   ]}
 * />
 * ```
 */
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu";
import { Link } from "react-router-dom";

interface DropdownItemProps {
  /** Optional route path for navigation items */
  to?: string;
  /** Click handler for action items */
  onClick?: () => void;
  /** Display text for the menu item */
  label: string;
}

interface BaseDropdownProps {
  /** The trigger element that opens the dropdown (usually a button) */
  trigger: React.ReactNode;
  /** Array of menu items to display */
  items: DropdownItemProps[];
  /** Additional CSS classes for the dropdown content */
  className?: string;
  /** Horizontal alignment of the dropdown relative to the trigger */
  align?: "start" | "center" | "end";
  /** Position of the dropdown relative to the trigger */
  side?: "top" | "right" | "bottom" | "left";
}

function BaseDropdown({
  trigger,
  items,
  className = "",
  align = "end",
  side = "bottom",
}: BaseDropdownProps) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>{trigger}</DropdownMenuTrigger>
      <DropdownMenuContent className={className} align={align} side={side}>
        {items.map((item) => (
          <DropdownMenuItem
            key={item.label}
            onSelect={(event) => {
              event.preventDefault();
              if (item.onClick) {
                item.onClick();
              }
            }}
          >
            {item.to ? (
              <Link to={item.to} className="w-full">
                {item.label}
              </Link>
            ) : (
              <span className="w-full">{item.label}</span>
            )}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export default BaseDropdown;
