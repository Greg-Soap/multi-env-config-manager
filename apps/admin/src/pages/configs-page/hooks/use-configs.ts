import { useEffect, useState } from "react";
import { getConfigClient } from "@/services/config.service";
import type { ConfigValue } from "@multi-env-config/config-sdk";
import { toast } from "sonner";

export function useConfigs() {
  const [configs, setConfigs] = useState<ConfigValue[]>([]);
  const [loading, setLoading] = useState(true);
  const configClient = getConfigClient();

  const loadConfigs = async () => {
    try {
      setLoading(true);
      const data = await configClient.getAllConfigs();
      setConfigs(data);
    } catch (error) {
      const message = error instanceof Error ? error.message : "Failed to load configs";
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadConfigs();

    // Listen for WebSocket updates
    function handleConfigUpdate(event: CustomEvent) {
      const updatedConfig = event.detail as ConfigValue;
      setConfigs((prev) => {
        const index = prev.findIndex((c) => c.key === updatedConfig.key);
        if (index >= 0) {
          const newConfigs = [...prev];
          newConfigs[index] = updatedConfig;
          return newConfigs;
        }
        return [...prev, updatedConfig];
      });
      toast.success(`Config "${updatedConfig.key}" updated`);
    }

    window.addEventListener("config-update", handleConfigUpdate as EventListener);
    return () => {
      window.removeEventListener("config-update", handleConfigUpdate as EventListener);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return {
    configs,
    loading,
    loadConfigs,
  };
}

