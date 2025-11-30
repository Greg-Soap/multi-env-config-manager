import { useEffect, useState } from "react";
import { getConfigClient } from "@/services/config.service";
import type { ConfigValue } from "@multi-env-config/config-sdk";
import type { ConfigKey } from "@/types/config-keys";

export function useConfig(key: ConfigKey): ConfigValue | null {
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

/**
 * Hook to check if a config value is enabled/truthy.
 * Handles different value types: boolean, string "true"/"false", number 1/0.
 * 
 * @param key - The config key to check (must be a valid ConfigKey)
 * @returns boolean indicating if the config is enabled
 * 
 * @example
 * ```tsx
 * const isPricingEnabled = useConfigEnabled('app.pricing.enabled')
 * ```
 */
export function useConfigEnabled(key: ConfigKey): boolean {
  const config = useConfig(key);

  if (!config) return false;
  
  const value = config.value;
  
  // Handle different value types: boolean, string "true"/"false", number 1/0
  if (typeof value === 'boolean') return value;
  if (typeof value === 'string') return value.toLowerCase() === 'true';
  if (typeof value === 'number') return value === 1;
  
  return false;
}

