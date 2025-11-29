/**
 * A reusable table component built on top of shadcn/ui Table.
 * Provides a flexible way to display tabular data with consistent styling and behavior.
 * Supports column definitions, custom cell renderers, empty states, and loading states.
 *
 * @example
 * ```tsx
 * const columns = [
 *   { key: 'name', label: 'Name' },
 *   { key: 'email', label: 'Email' },
 *   { key: 'actions', label: 'Actions', render: (row) => <Button>Edit</Button> }
 * ];
 *
 * <BaseTable
 *   columns={columns}
 *   data={users}
 *   emptyMessage="No users found"
 *   loading={isLoading}
 * />
 * ```
 */
import type { ReactNode } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export interface TableColumn<T = any> {
  /** Unique key for the column */
  key: string;
  /** Column header label */
  label: string;
  /** Optional custom renderer for cell content */
  render?: (row: T, index: number) => ReactNode;
  /** Optional className for the header cell */
  headerClassName?: string;
  /** Optional className for the data cell */
  cellClassName?: string;
  /** Whether to align content to the right */
  alignRight?: boolean;
}

export interface BaseTableProps<T = any> {
  /** Column definitions */
  columns: TableColumn<T>[];
  /** Data rows to display */
  data: T[];
  /** Message to show when data is empty */
  emptyMessage?: string;
  /** Optional empty state action button */
  emptyAction?: {
    label: string;
    onClick: () => void;
  };
  /** Whether the table is in loading state */
  loading?: boolean;
  /** Loading message */
  loadingMessage?: string;
  /** Optional row key getter (defaults to using index) */
  getRowKey?: (row: T, index: number) => string | number;
  /** Optional className for the table container */
  className?: string;
  /** Whether to wrap table in a Card */
  withCard?: boolean;
  /** Optional className for table rows */
  rowClassName?: string | ((row: T, index: number) => string);
}

/**
 * Base table component that provides a consistent way to display tabular data.
 * Supports column definitions, custom renderers, empty states, and loading states.
 */
export function BaseTable<T = any>({
  columns,
  data,
  emptyMessage = "No data available",
  emptyAction,
  loading = false,
  loadingMessage = "Loading...",
  getRowKey,
  className,
  withCard = true,
  rowClassName,
}: BaseTableProps<T>) {
  const getKey = (row: T, index: number): string | number => {
    if (getRowKey) {
      return getRowKey(row, index);
    }
    // Try to find an 'id' or 'key' property
    if (typeof row === "object" && row !== null) {
      if ("id" in row) return (row as any).id;
      if ("key" in row) return (row as any).key;
    }
    return index;
  };

  const getRowClassName = (row: T, index: number): string => {
    if (typeof rowClassName === "function") {
      return rowClassName(row, index);
    }
    return rowClassName || "";
  };

  const tableContent = (
    <Table className={className}>
      <TableHeader>
        <TableRow>
          {columns.map((column) => (
            <TableHead
              key={column.key}
              className={cn(
                column.alignRight && "text-right",
                column.headerClassName
              )}
            >
              {column.label}
            </TableHead>
          ))}
        </TableRow>
      </TableHeader>
      <TableBody>
        {loading ? (
          <TableRow>
            <TableCell colSpan={columns.length} className="text-center py-12">
              <div className="text-gray-500">{loadingMessage}</div>
            </TableCell>
          </TableRow>
        ) : data.length === 0 ? (
          <TableRow>
            <TableCell colSpan={columns.length} className="text-center py-12">
              <div className="flex flex-col items-center space-y-3">
                <p className="text-gray-500">{emptyMessage}</p>
                {emptyAction && (
                  <Button variant="outline" onClick={emptyAction.onClick}>
                    {emptyAction.label}
                  </Button>
                )}
              </div>
            </TableCell>
          </TableRow>
        ) : (
          data.map((row, index) => (
            <TableRow
              key={getKey(row, index)}
              className={getRowClassName(row, index)}
            >
              {columns.map((column) => (
                <TableCell
                  key={column.key}
                  className={cn(
                    column.alignRight && "text-right",
                    column.cellClassName
                  )}
                >
                  {column.render
                    ? column.render(row, index)
                    : typeof row === "object" && row !== null && column.key in row
                    ? String((row as any)[column.key] ?? "-")
                    : "-"}
                </TableCell>
              ))}
            </TableRow>
          ))
        )}
      </TableBody>
    </Table>
  );

  if (withCard) {
    return <Card className="overflow-hidden">{tableContent}</Card>;
  }

  return tableContent;
}

