import { WebSocketServer, WebSocket } from "ws";
import jwt from "jsonwebtoken";
import { JWT_SECRET } from "../middleware/auth.js";
import db from "../db/database.js";
import type { WebSocketMessage, ConfigValue } from "@multi-env-config/config-sdk";

interface AuthenticatedWebSocket extends WebSocket {
  isAlive?: boolean;
  user?: {
    id: number;
    username: string;
    role: string;
  };
}

export function createWebSocketServer(httpServer: any): WebSocketServer {
  const wss = new WebSocketServer({ server: httpServer, path: "/ws" });

  wss.on("connection", (ws: AuthenticatedWebSocket, req) => {
    ws.isAlive = true;

    // Authenticate via query parameter
    const url = new URL(req.url || "", `http://${req.headers.host}`);
    const token = url.searchParams.get("token");

    if (token) {
      try {
        const decoded = jwt.verify(token, JWT_SECRET) as {
          id: number;
          username: string;
          role: string;
        };
        ws.user = decoded;
        console.log(`WebSocket client connected: ${decoded.username}`);
      } catch (error) {
        console.error("WebSocket authentication failed:", error);
        ws.close(1008, "Invalid token");
        return;
      }
    } else {
      console.log("WebSocket client connected (unauthenticated)");
    }

    ws.on("pong", () => {
      ws.isAlive = true;
    });

    ws.on("message", (data: Buffer) => {
      try {
        const message: WebSocketMessage = JSON.parse(data.toString());
        handleWebSocketMessage(ws, message);
      } catch (error) {
        console.error("Error parsing WebSocket message:", error);
      }
    });

    ws.on("close", () => {
      console.log("WebSocket client disconnected");
    });

    ws.on("error", (error) => {
      console.error("WebSocket error:", error);
    });
  });

  // Ping clients every 30 seconds
  const interval = setInterval(() => {
    wss.clients.forEach((ws: AuthenticatedWebSocket) => {
      if (!ws.isAlive) {
        ws.terminate();
        return;
      }

      ws.isAlive = false;
      ws.ping();
    });
  }, 30000);

  wss.on("close", () => {
    clearInterval(interval);
  });

  return wss;
}

function handleWebSocketMessage(
  ws: AuthenticatedWebSocket,
  message: WebSocketMessage
): void {
  if (message.type === "ping") {
    ws.send(JSON.stringify({ type: "pong" }));
    return;
  }

  // Only authenticated users can send other messages
  if (!ws.user) {
    ws.send(
      JSON.stringify({
        type: "error",
        payload: { error: "Authentication required" },
      })
    );
    return;
  }
}

export function broadcastConfigUpdate(
  wss: WebSocketServer,
  config: ConfigValue
): void {
  const message: WebSocketMessage = {
    type: "config_update",
    payload: config,
    timestamp: new Date().toISOString(),
  };

  wss.clients.forEach((client) => {
    if (client.readyState === WebSocket.OPEN) {
      client.send(JSON.stringify(message));
    }
  });
}

export function broadcastConfigDelete(
  wss: WebSocketServer,
  key: string
): void {
  const message: WebSocketMessage = {
    type: "config_delete",
    payload: { key },
    timestamp: new Date().toISOString(),
  };

  wss.clients.forEach((client) => {
    if (client.readyState === WebSocket.OPEN) {
      client.send(JSON.stringify(message));
    }
  });
}

export function broadcastConfigCreate(
  wss: WebSocketServer,
  config: ConfigValue
): void {
  const message: WebSocketMessage = {
    type: "config_create",
    payload: config,
    timestamp: new Date().toISOString(),
  };

  wss.clients.forEach((client) => {
    if (client.readyState === WebSocket.OPEN) {
      client.send(JSON.stringify(message));
    }
  });
}

