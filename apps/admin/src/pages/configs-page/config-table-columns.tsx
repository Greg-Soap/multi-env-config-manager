import { Button } from "@/components/ui/button";
import BaseDialog from "@/components/reusable/base-dialog";
import type { TableColumn } from "@/components/reusable/base-table";
import type { ConfigValue } from "@multi-env-config/config-sdk";

interface CreateColumnsParams {
  onEdit: (config: ConfigValue) => void;
  onDelete: (key: string) => void;
}

export function createConfigTableColumns({
  onEdit,
  onDelete,
}: CreateColumnsParams): TableColumn<ConfigValue>[] {
  return [
    {
      key: "key",
      label: "Key",
      cellClassName: "font-mono",
    },
    {
      key: "value",
      label: "Value",
      cellClassName: "max-w-xs",
      render: (config) => (
        <code className="text-xs bg-gray-50 px-2 py-1 rounded break-all">
          {typeof config.value === "object"
            ? JSON.stringify(config.value)
            : String(config.value)}
        </code>
      ),
    },
    {
      key: "description",
      label: "Description",
      render: (config) => config.description || "-",
    },
    {
      key: "environment",
      label: "Environment",
      render: (config) => config.environment || "All",
    },
    {
      key: "updatedBy",
      label: "Updated By",
      render: (config) => config.updatedBy || "-",
    },
    {
      key: "actions",
      label: "Actions",
      render: (config) => (
        <div className="flex gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => onEdit(config)}
          >
            Edit
          </Button>
          <BaseDialog
            trigger={
              <Button variant="destructive" size="sm">
                Delete
              </Button>
            }
            title="Delete Configuration"
            description={`Are you sure you want to delete the configuration "${config.key}"? This action cannot be undone.`}
            confirmText="Delete"
            cancelText="Cancel"
            actionVariant="destructive"
            onConfirm={() => onDelete(config.key)}
          />
        </div>
      ),
    },
  ];
}

