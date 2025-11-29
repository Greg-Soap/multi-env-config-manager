import { ConfigClient } from "@multi-env-config/config-sdk";
import { getToken } from "@/lib/cookies";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3001";
const WS_URL = import.meta.env.VITE_WS_URL || "ws://localhost:3001/ws";

let configClientInstance: ConfigClient | null = null;

export function getConfigClient(): ConfigClient {
  if (!configClientInstance) {
    const token = getToken();
    configClientInstance = new ConfigClient({
      apiUrl: API_URL,
      wsUrl: WS_URL,
      token: token || undefined,
      onConfigUpdate: (config) => {
        // Dispatch custom event for config updates
        window.dispatchEvent(
          new CustomEvent("config-update", { detail: config })
        );
      },
    });

    if (token) {
      configClientInstance.connectWebSocket();
    }
  }

  return configClientInstance;
}

export function updateConfigClientToken(token: string): void {
  if (configClientInstance) {
    configClientInstance.setToken(token);
    configClientInstance.connectWebSocket();
  } else {
    configClientInstance = new ConfigClient({
      apiUrl: API_URL,
      wsUrl: WS_URL,
      token,
      onConfigUpdate: (config) => {
        window.dispatchEvent(
          new CustomEvent("config-update", { detail: config })
        );
      },
    });
    configClientInstance.connectWebSocket();
  }
}

