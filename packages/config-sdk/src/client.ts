import type { ConfigValue, ConfigUpdate, ConfigResponse, WebSocketMessage } from "./types";

export interface ConfigClientOptions {
  apiUrl: string;
  wsUrl?: string;
  token?: string;
  onConfigUpdate?: (config: ConfigValue) => void;
}

export class ConfigClient {
  private apiUrl: string;
  private wsUrl?: string;
  private token?: string;
  private ws?: WebSocket;
  private onConfigUpdate?: (config: ConfigValue) => void;
  private reconnectAttempts = 0;
  private maxReconnectAttempts = 5;
  private reconnectDelay = 1000;

  constructor(options: ConfigClientOptions) {
    this.apiUrl = options.apiUrl;
    this.wsUrl = options.wsUrl;
    this.token = options.token;
    this.onConfigUpdate = options.onConfigUpdate;
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<T> {
    const headers: Record<string, string> = {
      "Content-Type": "application/json",
      ...(options.headers as Record<string, string> || {}),
    };

    if (this.token) {
      headers.Authorization = `Bearer ${this.token}`;
    }

    const response = await fetch(`${this.apiUrl}${endpoint}`, {
      ...options,
      headers,
    });

    if (!response.ok) {
      const error = (await response.json().catch(() => ({ error: "Unknown error" }))) as { error?: string };
      throw new Error(error.error || `HTTP ${response.status}`);
    }

    return response.json() as Promise<T>;
  }

  async getAllConfigs(): Promise<ConfigValue[]> {
    const response = await this.request<ConfigResponse>("/api/config");
    return (response.data as ConfigValue[]) || [];
  }

  async getConfig(key: string): Promise<ConfigValue | null> {
    try {
      const response = await this.request<ConfigResponse>(`/api/config/${key}`);
      return (response.data as ConfigValue) || null;
    } catch (error) {
      return null;
    }
  }

  async updateConfig(update: ConfigUpdate): Promise<ConfigValue> {
    const response = await this.request<ConfigResponse>(`/api/config/${update.key}`, {
      method: "PUT",
      body: JSON.stringify(update),
    });
    return response.data as ConfigValue;
  }

  async createConfig(update: ConfigUpdate): Promise<ConfigValue> {
    const response = await this.request<ConfigResponse>("/api/config", {
      method: "POST",
      body: JSON.stringify(update),
    });
    return response.data as ConfigValue;
  }

  async deleteConfig(key: string): Promise<void> {
    await this.request(`/api/config/${key}`, {
      method: "DELETE",
    });
  }

  connectWebSocket(): void {
    if (!this.wsUrl) {
      console.warn("WebSocket URL not provided");
      return;
    }

    const wsUrl = this.token
      ? `${this.wsUrl}?token=${this.token}`
      : this.wsUrl;

    this.ws = new WebSocket(wsUrl);

    this.ws.onopen = () => {
      console.log("WebSocket connected");
      this.reconnectAttempts = 0;
    };

    this.ws.onmessage = (event) => {
      try {
        const message: WebSocketMessage = JSON.parse(event.data);
        this.handleWebSocketMessage(message);
      } catch (error) {
        console.error("Error parsing WebSocket message:", error);
      }
    };

    this.ws.onerror = (error) => {
      console.error("WebSocket error:", error);
    };

    this.ws.onclose = () => {
      console.log("WebSocket disconnected");
      this.attemptReconnect();
    };
  }

  private handleWebSocketMessage(message: WebSocketMessage): void {
    if (message.type === "pong") {
      return;
    }

    if (message.type === "ping") {
      this.sendWebSocketMessage({ type: "pong" });
      return;
    }

    if (
      (message.type === "config_update" ||
        message.type === "config_create") &&
      message.payload &&
      this.onConfigUpdate
    ) {
      this.onConfigUpdate(message.payload as ConfigValue);
    }
  }

  private sendWebSocketMessage(message: WebSocketMessage): void {
    if (this.ws && this.ws.readyState === WebSocket.OPEN) {
      this.ws.send(JSON.stringify(message));
    }
  }

  private attemptReconnect(): void {
    if (this.reconnectAttempts < this.maxReconnectAttempts) {
      this.reconnectAttempts++;
      setTimeout(() => {
        console.log(`Attempting to reconnect (${this.reconnectAttempts}/${this.maxReconnectAttempts})...`);
        this.connectWebSocket();
      }, this.reconnectDelay * this.reconnectAttempts);
    }
  }

  disconnectWebSocket(): void {
    if (this.ws) {
      this.ws.close();
      this.ws = undefined;
    }
  }

  setToken(token: string): void {
    this.token = token;
    if (this.ws) {
      this.disconnectWebSocket();
      this.connectWebSocket();
    }
  }
}

