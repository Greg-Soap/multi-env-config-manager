import { useEffect, useState } from "react";
import { getConfigClient } from "@/services/config.service";
import type { ConfigValue } from "@multi-env-config/config-sdk";

export function useConfig(key: string): ConfigValue | null {
  const [config, setConfig] = useState<ConfigValue | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadConfig() {
      try {
        const client = getConfigClient();
        const data = await client.getConfig(key);
        setConfig(data);
      } catch (error) {
        console.error(`Failed to load config "${key}":`, error);
      } finally {
        setLoading(false);
      }
    }

    loadConfig();

    // Listen for WebSocket updates
    function handleConfigUpdate(event: CustomEvent) {
      const updatedConfig = event.detail as ConfigValue;
      if (updatedConfig.key === key) {
        setConfig(updatedConfig);
      }
    }

    window.addEventListener("config-update", handleConfigUpdate as EventListener);
    return () => {
      window.removeEventListener("config-update", handleConfigUpdate as EventListener);
    };
  }, [key]);

  return config;
}

export function useConfigs(): { configs: ConfigValue[]; loading: boolean } {
  const [configs, setConfigs] = useState<ConfigValue[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadConfigs() {
      try {
        const client = getConfigClient();
        const data = await client.getAllConfigs();
        setConfigs(data);
      } catch (error) {
        console.error("Failed to load configs:", error);
      } finally {
        setLoading(false);
      }
    }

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
    }

    window.addEventListener("config-update", handleConfigUpdate as EventListener);
    return () => {
      window.removeEventListener("config-update", handleConfigUpdate as EventListener);
    };
  }, []);

  return { configs, loading };
}

