import { ConfigClient } from "@multi-env-config/config-sdk";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3001";
const WS_URL = import.meta.env.VITE_WS_URL || "ws://localhost:3001/ws";

let configClientInstance: ConfigClient | null = null;

export function getConfigClient(): ConfigClient {
  if (!configClientInstance) {
    configClientInstance = new ConfigClient({
      apiUrl: API_URL,
      wsUrl: WS_URL,
      onConfigUpdate: (config) => {
        // Dispatch custom event for config updates
        window.dispatchEvent(
          new CustomEvent("config-update", { detail: config })
        );
      },
    });

    // Connect WebSocket for real-time updates
    configClientInstance.connectWebSocket();
  }

  return configClientInstance;
}

