/**
 * A reusable conditional rendering component.
 * Only renders children when the condition is true.
 *
 * @example
 * ```tsx
 * <ShowIf condition={isLoggedIn}>
 *   <UserDashboard />
 * </ShowIf>
 *
 * <ShowIf condition={items.length > 0} fallback={<EmptyState />}>
 *   <ItemList items={items} />
 * </ShowIf>
 * ```
 */
import type { ReactNode } from 'react'

interface ShowIfProps {
  /** Condition to check - if true, children are rendered */
  condition: boolean
  /** Content to render when condition is true */
  children: ReactNode
  /** Optional content to render when condition is false */
  fallback?: ReactNode
}

/**
 * Conditionally renders children based on a boolean condition.
 * If condition is false and fallback is provided, renders fallback instead.
 */
export function ShowIf({ condition, children, fallback = null }: ShowIfProps) {
  if (condition) {
    return <>{children}</>
  }
  return <>{fallback}</>
}

