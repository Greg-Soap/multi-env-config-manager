import { useState } from "react";
import { Button } from "@/components/ui/button";
import { getConfigClient } from "@/services/config.service";
import type { ConfigValue, ConfigUpdate } from "@multi-env-config/config-sdk";
import { SEO } from "@/components/seo";
import { toast } from "sonner";
import { BaseTable } from "@/components/reusable/base-table";
import { useConfigs } from "./hooks/use-configs";
import { createConfigTableColumns } from "./config-table-columns";
import { ConfigModal } from "./config-modal";

export default function ConfigsPage() {
  const { configs, loading, loadConfigs } = useConfigs();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingConfig, setEditingConfig] = useState<ConfigValue | null>(null);
  const configClient = getConfigClient();

  function openCreateDialog() {
    setEditingConfig(null);
    setDialogOpen(true);
  }

  function openEditDialog(config: ConfigValue) {
    setEditingConfig(config);
    setDialogOpen(true);
  }

  async function handleSubmit(updateData: ConfigUpdate) {
    try {
      if (editingConfig) {
        await configClient.updateConfig(updateData);
        toast.success("Config updated successfully");
      } else {
        await configClient.createConfig(updateData);
        toast.success("Config created successfully");
      }

      setDialogOpen(false);
      await loadConfigs();
    } catch (error) {
      const message = error instanceof Error ? error.message : "Failed to save config";
      toast.error(message);
    }
  }

  async function handleDelete(key: string) {
    try {
      await configClient.deleteConfig(key);
      toast.success("Config deleted successfully");
      await loadConfigs();
    } catch (error) {
      const message = error instanceof Error ? error.message : "Failed to delete config";
      toast.error(message);
    }
  }

  const columns = createConfigTableColumns({
    onEdit: openEditDialog,
    onDelete: handleDelete,
  });

  return (
    <>
      <SEO title="Configurations" description="Manage configuration values" />
      <div>
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Configurations</h1>
            <p className="text-gray-600">Manage application configuration values</p>
          </div>
          <Button onClick={openCreateDialog} size="lg">
            Create Config
          </Button>
        </div>

        <ConfigModal
          open={dialogOpen}
          onClose={() => setDialogOpen(false)}
          editingConfig={editingConfig}
          onSubmit={handleSubmit}
        />

        <BaseTable
          columns={columns}
          data={configs}
          loading={loading}
          loadingMessage="Loading configurations..."
          emptyMessage="No configurations found"
          emptyAction={{
            label: "Create your first config",
            onClick: openCreateDialog,
          }}
          getRowKey={(config) => config.key}
        />
      </div>
    </>
  );
}
